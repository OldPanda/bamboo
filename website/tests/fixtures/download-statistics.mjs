const tags = [
  "v0.1.0", "v0.1.2", "v0.1.3", "v0.1.4", "v0.1.5",
  "v0.2.0", "v0.2.1", "v0.2.2", "v0.2.3", "v0.2.4",
  "v0.2.5", "v0.2.6", "v0.2.7", "v0.2.8", "v0.2.9", "v0.2.10", "v0.2.11", "v0.3.0-rc.1",
];
const suffixes = [
  "macOS-arm64.dmg", "windows-x64-setup.exe", "windows-x64.zip",
  "linux-x64.deb", "linux-x64.tar.gz",
];
export const releasesURL = "https://api.github.com/repos/OldPanda/bamboo/releases?per_page=100";
export const numericReleasesURL = "https://api.github.com/repositories/1437598384/releases?per_page=100";
export const assetPage = (id) => releasesURL.replace("?", `/${id}/assets?`);

/** Historical baseline with zero-count packages plus the three scored releases. */
export function fixtureReleases() {
  const releases = tags.map((tag, index) => {
    const id = index + 100;
    const count = { "v0.1.0": 7, "v0.2.9": 2, "v0.3.0-rc.1": 1 }[tag] ?? 0;
    const version = tag.slice(1);
    return {
      id, tag_name: tag, draft: false, prerelease: tag.includes("-"),
      published_at: "2026-12-22T00:00:00Z",
      assets: (index ? suffixes : suffixes.slice(0, 1)).map((suffix, position) => ({
        id: id * 100 + position,
        name: `Bamboo-${version}-${suffix}`,
        state: "uploaded",
        size: 120,
        download_count: count,
      })),
    };
  });
  const current = releases.find((release) => release.tag_name === "v0.2.9");
  current.assets.push(
    ...["appcast.xml", "Bamboo-0.2.9-macOS-arm64.dmg.sha256", "source.zip", "Bamboo-0.2.8-windows-x64.zip", "Bamboo-0.2.9-linux-x64.tar.gz.sig"].map((name, i) => ({
      ...current.assets[0], id: 20_000 + i, name, download_count: 99_000,
    })),
  );
  releases.push(
    { ...current, id: 130, tag_name: "v0.4.0", draft: true },
    { ...current, id: 131, tag_name: "v0.4.1", published_at: null },
  );
  return releases;
}

export const pageResponse = (data, link) => Response.json(data, {
  headers: link ? { link } : {},
});

// Subprocess fixture for the real build entry. Every unexpected fetch fails,
// including in tests that deliberately verify the offline build modes.
const scenario = process.env.BAMBOO_DOWNLOAD_STATISTICS_FIXTURE;
if (scenario) {
  const releases = fixtureReleases();
  if (scenario === "visual") releases[0].assets[0].download_count += 12_323;
  const current = releases.find((release) => release.tag_name === "v0.2.9");
  const assets = current.assets;
  const manifest = assets.find((asset) => asset.name === "appcast.xml");
  const fallback = assetPage(current.id);
  if (scenario === "embedded-conflict" || scenario === "fallback-conflict") {
    manifest.id = assets[0].id;
    if (scenario === "fallback-conflict") current.assets = [];
  }
  let requested = false;
  process.on("exit", () => {
    if (requested === (scenario === "offline")) process.exitCode = 1;
  });
  globalThis.fetch = async (url) => {
    requested = true;
    if (scenario === "offline") throw Error("unexpected network request in an offline build");
    if (scenario === "failure" && url === numericReleasesURL + "&page=2") {
      return new Response(null, { status: 429 });
    }
    if (url === releasesURL) {
      return pageResponse(releases.slice(0, 10), `<${numericReleasesURL}&page=2>; rel="next"`);
    }
    if (url === numericReleasesURL + "&page=2") return pageResponse(releases.slice(10));
    if (scenario === "fallback-conflict" && url === fallback) {
      return pageResponse(assets.filter((asset) => asset !== manifest), `<${fallback}&page=2>; rel="next"`);
    }
    if (scenario === "fallback-conflict" && url === fallback + "&page=2") return pageResponse([manifest]);
    throw Error(`unexpected fixture request: ${url}`);
  };
}
