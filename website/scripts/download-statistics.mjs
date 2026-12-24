import { packageSuffixes } from "./download-catalog.mjs";

const apiOrigin = "https://api.github.com";
const releasePaths = [
  "/repos/OldPanda/bamboo/releases",
  "/repositories/1437598384/releases",
];
const pageSize = 100;
const pageLimit = 100;

// Public Releases verified when the counter was introduced. Git tags alone
// (such as v0.1.1) are not evidence of a public Release.
const historicalTags = [
  "v0.1.0",
  "v0.1.2",
  "v0.1.3",
  "v0.1.4",
  "v0.1.5",
  "v0.2.0",
  "v0.2.1",
  "v0.2.2",
  "v0.2.3",
  "v0.2.4",
  "v0.2.5",
  "v0.2.6",
  "v0.2.7",
  "v0.2.8",
  "v0.2.9",
];

function pagination(link, paths, page, context) {
  const pages = new Map();
  for (const entry of link?.split(",") ?? []) {
    const match = entry
      .trim()
      .match(/^<([^<>]+)>;\s*rel="(next|last|prev|first)"$/);
    const url = match && URL.parse(match[1]);
    const relation = match?.[2];
    const value = url?.searchParams.get("page");
    if (
      !url ||
      url.origin !== apiOrigin ||
      url.username ||
      url.password ||
      url.hash ||
      !paths.includes(url.pathname) ||
      url.searchParams.size !== 2 ||
      url.searchParams.get("per_page") !== String(pageSize) ||
      !/^[1-9]\d*$/.test(value ?? "") ||
      !Number.isSafeInteger(Number(value)) ||
      pages.has(relation)
    ) {
      throw Error(`${context}: invalid pagination Link`);
    }
    pages.set(relation, { number: Number(value), url });
  }
  const next = pages.get("next");
  if (next && next.number !== page + 1) {
    throw Error(`${context}: repeated or incomplete pagination`);
  }
  return { next: next?.url, last: pages.get("last")?.number };
}

const validId = (id) => Number.isSafeInteger(id) && id > 0;

async function listPages(paths, label, request, signal, indexPage) {
  const items = [];
  const ids = new Set();
  let url = `${apiOrigin}${paths[0]}?per_page=${pageSize}`;
  let lastPage;
  for (let page = 1; page <= pageLimit; page++) {
    const context = `${label}, page ${page}`;
    let response;
    let data;
    try {
      signal.throwIfAborted();
      response = await request(url, {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        redirect: "manual",
        signal,
      });
      if (!response.ok) {
        await response.body?.cancel();
        throw Error(`HTTP ${response.status}`);
      }
      data = await response.json();
      signal.throwIfAborted();
    } catch (error) {
      if (signal.aborted) throw Error(`${context}: collection timed out`);
      const reason =
        response?.ok && error instanceof SyntaxError
          ? "invalid JSON"
          : error.message;
      throw Error(`${context}: ${reason}`);
    }
    if (!Array.isArray(data) || data.length > pageSize)
      throw Error(`${context}: invalid list`);
    if (indexPage) indexPage(data, context);
    else if (data.some((item) => !validId(item?.id)))
      throw Error(`${context}: invalid item ID`);
    const { next, last } = pagination(
      response.headers.get("link"),
      paths,
      page,
      context,
    );
    if (last !== undefined && lastPage !== undefined && last !== lastPage) {
      throw Error(`${context}: conflicting last page`);
    }
    lastPage ??= last;
    if (
      lastPage !== undefined &&
      (page > lastPage || Boolean(next) !== page < lastPage)
    ) {
      throw Error(
        `${context}: incomplete pagination (expected ${lastPage} pages)`,
      );
    }
    const previousSize = ids.size;
    for (const item of data) ids.add(item.id);
    if ((page > 1 || next) && ids.size === previousSize) {
      throw Error(`${context}: repeated or empty pagination page`);
    }
    if (!indexPage) items.push(...data);
    if (!next) return items;
    url = next.href;
  }
  throw Error(`${label}: pagination exceeded ${pageLimit} pages`);
}

function assetSnapshot(tag, assetIds, knownNames) {
  const byName = new Map();
  return {
    byName,
    add(assets, context = tag) {
      for (const asset of assets) {
        const { id, name, size, state, download_count: count } = asset ?? {};
        const file = JSON.stringify(name);
        if (!validId(id) || typeof name !== "string" || !name.trim()) {
          throw Error(
            `${context}: invalid attachment ID ${id} or name ${file}`,
          );
        }
        const owner = assetIds.get(id);
        if (owner && (owner.tag !== tag || owner.name !== name)) {
          throw Error(
            `${context}: asset ID ${id} conflicts between ${owner.tag}/${JSON.stringify(owner.name)} and ${tag}/${file}`,
          );
        }
        const knownId = knownNames.get(name);
        if (knownId !== undefined && knownId !== id) {
          throw Error(
            `${context}: conflicting assets ${knownId} ${file} and ${id} ${file}`,
          );
        }
        if (
          !Number.isSafeInteger(size) ||
          size < 0 ||
          typeof state !== "string" ||
          !state.trim()
        ) {
          throw Error(
            `${context}: invalid attachment size or state for asset ID ${id} ${file}`,
          );
        }
        if (!Number.isSafeInteger(count) || count < 0) {
          throw Error(
            `${context}: invalid download count for asset ID ${id} ${file}`,
          );
        }
        const prior = byName.get(name);
        if (
          prior &&
          (prior.size !== size ||
            prior.state !== state ||
            prior.download_count !== count)
        ) {
          throw Error(
            `${context}: conflicting assets metadata for ID ${id} ${file}`,
          );
        }
        assetIds.set(id, { tag, name });
        knownNames.set(name, id);
        byName.set(name, asset);
      }
    },
  };
}

function selectPackages(tag, byName) {
  const suffixes =
    tag === "v0.1.0"
      ? [packageSuffixes.macosDmg]
      : Object.values(packageSuffixes);
  const version = tag.replace(/^v/, "");
  const matches = [];
  const missing = [];
  for (const suffix of suffixes) {
    const name = `Bamboo-${version}-${suffix}`;
    const asset = byName.get(name);
    if (asset?.state === "uploaded" && asset.size > 0) matches.push(asset);
    else missing.push(name);
  }
  return { matches, missing };
}

/** Collect a complete snapshot, or let the caller omit the counter on failure. */
export async function collectDownloadStatistics(
  currentTag,
  {
    request = fetch,
    signal = AbortSignal.timeout(10_000),
    now = () => new Date(),
  } = {},
) {
  const releases = await listPages(
    releasePaths,
    "GitHub releases",
    request,
    signal,
  );
  const publicReleases = new Map();
  const releaseIds = new Set();
  for (const release of releases) {
    if (release.draft === true || release.published_at === null) continue;
    const tag = release.tag_name;
    if (
      release.draft !== false ||
      typeof tag !== "string" ||
      !/^v?\d+\.\d+\.\d+(?:[-+][\w.+-]+)?$/.test(tag) ||
      typeof release.published_at !== "string" ||
      !Number.isFinite(Date.parse(release.published_at))
    ) {
      throw Error(
        `GitHub release ${release.id}: invalid public release metadata`,
      );
    }
    if (publicReleases.has(tag) || releaseIds.has(release.id)) {
      throw Error(`${tag}: repeated public release (ID ${release.id})`);
    }
    publicReleases.set(tag, release);
    releaseIds.add(release.id);
  }
  const required = new Set([...historicalTags, currentTag].filter(Boolean));
  const missing = [...required].filter((tag) => !publicReleases.has(tag));
  if (missing.length)
    throw Error(`missing public releases: ${missing.join(", ")}`);

  const assetIds = new Map();
  let total = 0;
  for (const [tag, release] of publicReleases) {
    const embedded = Array.isArray(release.assets) ? release.assets : [];
    const knownNames = new Map();
    const embeddedSnapshot = assetSnapshot(tag, assetIds, knownNames);
    embeddedSnapshot.add(embedded);
    let packages = selectPackages(tag, embeddedSnapshot.byName);
    if (packages.missing.length || embedded.length >= pageSize) {
      const paths = releasePaths.map((path) => `${path}/${release.id}/assets`);
      const context = packages.missing.length
        ? `${tag} assets (checking ${packages.missing.join(", ")})`
        : `${tag} assets (checking truncated embedded list)`;
      // The fallback is a later snapshot. Keep identities across both reads,
      // and take counts and upload states from the complete asset listing.
      const fallbackSnapshot = assetSnapshot(tag, assetIds, knownNames);
      await listPages(paths, context, request, signal, fallbackSnapshot.add);
      packages = selectPackages(tag, fallbackSnapshot.byName);
    }
    if (packages.missing.length) {
      throw Error(
        `${tag}: missing or unusable packages: ${packages.missing.join(", ")}`,
      );
    }
    for (const asset of packages.matches) {
      total += asset.download_count;
      if (!Number.isSafeInteger(total))
        throw Error(
          `${tag}: total exceeds safe integer range at ${asset.name}`,
        );
    }
  }
  return { total, date: now().toISOString().slice(0, 10) };
}
