import assert from "node:assert/strict";
import test from "node:test";
import { collectDownloadStatistics } from "../scripts/download-statistics.mjs";
import {
  assetPage,
  fixtureReleases,
  numericReleasesURL,
  pageResponse,
  releasesURL,
} from "./fixtures/download-statistics.mjs";

const next = (url) => `<${url}&page=2>; rel="next"`;
const date = "2026-12-24";

function collect(pages, options = {}, currentTag = "v0.2.9") {
  return collectDownloadStatistics(currentTag, {
    async request(url, init) {
      assert.equal(init.redirect, "manual");
      assert(!Object.hasOwn(init.headers, "Authorization"));
      assert(pages.has(url), `unexpected request to ${url}`);
      const page = pages.get(url);
      return typeof page === "function" ? page(init) : pageResponse(page);
    },
    now: () => new Date("2026-12-23T18:00:00-08:00"),
    ...options,
  });
}

test("sums exactly 22 across public release pages, including the first DMG and the prerelease", async () => {
  const releases = fixtureReleases();
  const pages = new Map([
    [
      releasesURL,
      () => pageResponse(releases.slice(0, 10), next(numericReleasesURL)),
    ],
    [numericReleasesURL + "&page=2", releases.slice(10)],
  ]);
  for (let build = 0; build < 2; build++)
    assert.deepEqual(await collect(pages), { total: 22, date });
});

test("replaces incomplete embedded assets with all asset pages and deduplicates identical IDs", async () => {
  const releases = fixtureReleases();
  const current = releases.find((release) => release.tag_name === "v0.2.9");
  const assets = current.assets;
  current.assets = [{ ...assets[0], download_count: 1_000 }];
  const first = assetPage(current.id);
  const second = first.replace(
    "/repos/OldPanda/bamboo/",
    "/repositories/1437598384/",
  );
  const pages = new Map([
    [releasesURL, releases],
    [first, () => pageResponse(assets.slice(0, 3), next(second))],
    [second + "&page=2", assets.slice(2)],
  ]);
  assert.deepEqual(await collect(pages), { total: 22, date });
  pages.set(second + "&page=2", assets.slice(0, 3));
  await assert.rejects(collect(pages), /v0\.2\.9 assets.*page 2: repeated/);
  pages.set(
    second + "&page=2",
    assets.slice(3).filter((asset) => !asset.name.endsWith("linux-x64.deb")),
  );
  await assert.rejects(
    collect(pages),
    /v0\.2\.9: missing.*Bamboo-0\.2\.9-linux-x64\.deb/,
  );
  pages.set(
    second + "&page=2",
    ({ signal }) =>
      new Promise((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason), {
          once: true,
        });
      }),
  );
  const controller = new AbortController();
  const abort = setTimeout(() => controller.abort(), 30);
  try {
    await assert.rejects(
      collect(pages, { signal: controller.signal }),
      /v0\.2\.9 assets.*page 2: collection timed out/,
    );
  } finally {
    clearTimeout(abort);
  }
});

test("rejects missing historical and catalog releases, and duplicate release pages", async () => {
  const releases = fixtureReleases();
  await assert.rejects(
    collect(new Map([[releasesURL, releases.slice(1)]]), {}, "v0.8.0"),
    /missing public releases: v0\.1\.0, v0\.8\.0/,
  );
  const repeated = new Map([
    [releasesURL, () => pageResponse(releases.slice(0, 3), next(releasesURL))],
    [releasesURL + "&page=2", releases],
  ]);
  await assert.rejects(collect(repeated), /v0\.1\.0: repeated public release/);
});

test("rejects package conflicts, invalid counts, and totals outside the integer range", async () => {
  for (const [change, reason] of [
    [
      (a) => {
        a[0].download_count = -1;
      },
      /invalid download count/,
    ],
    [
      (a) => {
        a[0].download_count = 1.5;
      },
      /invalid download count/,
    ],
    [
      (a) => {
        a[0].download_count = "7";
      },
      /invalid download count/,
    ],
    [
      (a) => {
        a[0].download_count = Number.MAX_SAFE_INTEGER + 1;
      },
      /invalid download count/,
    ],
    [
      (a) => {
        a[0].download_count = Number.MAX_SAFE_INTEGER;
      },
      /total exceeds safe integer range/,
    ],
    [(a) => a.push({ ...a[0], id: 1 }), /conflicting assets/],
    [(a) => a.push({ ...a[0], download_count: 0 }), /conflicting assets/],
    [
      (a) => {
        a[1].id = a[0].id;
      },
      /asset ID.*conflicts/,
    ],
  ]) {
    const releases = fixtureReleases();
    const current = releases.find((release) => release.tag_name === "v0.2.9");
    change(current.assets);
    await assert.rejects(collect(new Map([[releasesURL, releases]])), reason);
  }
});

test("rejects a package and an excluded attachment claiming the same ID on every collection path", async (t) => {
  for (const source of [
    "embedded list",
    "release pages",
    "asset fallback pages",
    "embedded and fallback",
  ]) {
    await t.test(source, async () => {
      const releases = fixtureReleases();
      const current = releases.find((release) => release.tag_name === "v0.2.9");
      const assets = current.assets;
      const dmg = assets[0];
      const manifest = assets.find((asset) => asset.name === "appcast.xml");
      manifest.id = dmg.id;
      const pages = new Map([[releasesURL, releases]]);
      if (source === "release pages") {
        const previous = releases[0];
        previous.assets.push(manifest);
        current.assets = assets.filter((asset) => asset !== manifest);
        pages.set(releasesURL, () =>
          pageResponse(releases.slice(0, 10), next(releasesURL)),
        );
        pages.set(releasesURL + "&page=2", releases.slice(10));
      }
      const fallback = assetPage(current.id);
      if (source === "asset fallback pages") {
        current.assets = [];
        pages.set(fallback, () =>
          pageResponse(
            assets.filter((asset) => asset !== manifest),
            next(fallback),
          ),
        );
        // This page introduces no new ID. The file-level error must still win.
        pages.set(fallback + "&page=2", [manifest]);
      } else if (source === "embedded and fallback") {
        current.assets = [manifest];
        pages.set(
          fallback,
          assets.filter((asset) => asset !== manifest),
        );
      }
      await assert.rejects(collect(pages), (error) => {
        for (const detail of [
          "v0.2.9",
          String(dmg.id),
          dmg.name,
          manifest.name,
        ]) {
          assert(error.message.includes(detail), error.message);
        }
        if (source === "release pages")
          assert(error.message.includes("v0.1.0"), error.message);
        return true;
      });
    });
  }
});

test("validates excluded attachment metadata and deduplicates identical records", async () => {
  const releases = fixtureReleases();
  const assets = releases.find(
    (release) => release.tag_name === "v0.2.9",
  ).assets;
  const manifest = assets.find((asset) => asset.name === "appcast.xml");
  const pages = new Map([[releasesURL, releases]]);
  assets.push({ ...manifest }, { ...assets[0] });
  assert.deepEqual(await collect(pages), { total: 22, date });
  for (const [field, value] of [
    ["id", 0],
    ["name", ""],
    ["size", -1],
    ["state", null],
    ["download_count", -1],
  ]) {
    assets.splice(-2, 1, { ...manifest, [field]: value });
    await assert.rejects(collect(pages), /v0\.2\.9.*invalid/);
  }
  assets.splice(-2, 1, { ...manifest, size: manifest.size + 1 });
  await assert.rejects(collect(pages), /v0\.2\.9.*20000.*appcast\.xml/);
  assets.splice(-2, 1, { ...manifest, id: 42 });
  await assert.rejects(
    collect(pages),
    /v0\.2\.9.*20000.*appcast\.xml.*42.*appcast\.xml/,
  );
});

test("fails closed on malformed, foreign, skipped, or unfinished pagination", async () => {
  const releases = fixtureReleases();
  for (const link of [
    next("https://example.com/repos/OldPanda/bamboo/releases?per_page=100"),
    next(numericReleasesURL.replace("1437598384", "1437598385")),
    `<${releasesURL}&page=3>; rel="next"`,
    `<${releasesURL}&page=1>; rel="next"`,
    next(releasesURL) + ", " + next(numericReleasesURL),
    "broken",
    `<${releasesURL}&page=2>; rel="last"`,
  ]) {
    await assert.rejects(
      collect(new Map([[releasesURL, () => pageResponse(releases, link)]])),
      /pagination/,
    );
  }
  const link = `${next(releasesURL)}, <${releasesURL}&page=3>; rel="last"`;
  await assert.rejects(
    collect(
      new Map([
        [releasesURL, () => pageResponse(releases.slice(0, 3), link)],
        [releasesURL + "&page=2", releases.slice(3)],
      ]),
    ),
    /expected 3 pages/,
  );
});

test("rejects redirects, rate limits, HTTP failures and malformed responses with page context", async () => {
  for (const status of [301, 403, 429, 503]) {
    await assert.rejects(
      collect(new Map([[releasesURL, () => new Response(null, { status })]])),
      new RegExp(`GitHub releases, page 1: HTTP ${status}`),
    );
  }
  await assert.rejects(
    collect(new Map([[releasesURL, () => new Response("bad json")]])),
    /page 1: invalid JSON/,
  );
  await assert.rejects(
    collect(new Map([[releasesURL, {}]])),
    /page 1: invalid list/,
  );
});
