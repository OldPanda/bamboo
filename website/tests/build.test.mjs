/** Exercise the real builder in disposable repositories, without deployment credentials. */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { translations } from "../content.js";
import { renderPage } from "../scripts/website-render.mjs";

const source = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), "bamboo-website-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "website/scripts"), { recursive: true });
  for (const file of [
    "index.html",
    "docs.html",
    "docs.css",
    "styles.css",
    "site.js",
    "content.js",
    "downloads.json",
    "scripts/download-catalog.mjs",
    "_headers",
    "assets",
    "scripts/website-build.mjs",
    "scripts/website-render.mjs",
  ])
    await cp(join(source, file), join(root, "website", file), {
      recursive: true,
    });
  return {
    root,
    site: join(root, "build/website"),
    build(...args) {
      return spawnSync(
        process.execPath,
        [join(root, "website/scripts/website-build.mjs"), ...args],
        {
          cwd: tmpdir(),
          encoding: "utf8",
          timeout: 15000,
        },
      );
    },
  };
}
function success(result) {
  assert.equal(result.status, 0, result.stderr || String(result.error));
}
function languageNavigation(html) {
  const select = html.match(
    /<select\b[^>]*id="language-select"[\s\S]*?<\/select>/,
  )?.[0];
  assert(select, "Keep the header language selector");
  assert(select.includes('value="en"') && select.includes('value="zh"'));
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert(footer);
  assert(!/<a\b[^>]*hreflang=|>English<|>中文</.test(footer));
}
async function files(root, prefix = "") {
  const result = [];
  for (const entry of await readdir(join(root, prefix), {
    withFileTypes: true,
  })) {
    const path = join(prefix, entry.name);
    if (entry.isDirectory()) result.push(...(await files(root, path)));
    else result.push(path);
  }
  return result.sort();
}
async function snapshot(root) {
  return Promise.all(
    (await files(root)).map(async (path) => [
      path,
      digest(await readFile(join(root, path))),
    ]),
  );
}

test("deployment includes only public files and removes stale build contents", async (t) => {
  const f = await fixture(t);
  for (const path of [
    "website/.env",
    "website/README.md",
    "website/performance-provenance.json",
    "website/node_modules/private.txt",
    "build/website/stale/private.txt",
  ]) {
    await mkdir(dirname(join(f.root, path)), { recursive: true });
    await writeFile(join(f.root, path), "DO_NOT_DEPLOY_TEST_SENTINEL");
  }
  success(f.build());
  const output = await files(f.site);
  assert.deepEqual(
    output.filter((path) => !path.startsWith("assets/")),
    [
      "_headers",
      "docs/index.html",
      "en/docs/index.html",
      "en/index.html",
      "index.html",
      "robots.txt",
      "sitemap.xml",
      "zh/docs/index.html",
      "zh/index.html",
    ],
  );
  assert.equal(output.filter((path) => /\.(css|js)$/.test(path)).length, 2);
  assert.equal(
    output.length,
    (await readdir(join(source, "assets"))).length + 11,
  );
  for (const path of output) {
    assert(!path.includes("private"));
    assert(
      !(await readFile(join(f.site, path))).includes(
        Buffer.from("DO_NOT_DEPLOY_TEST_SENTINEL"),
      ),
    );
  }
  assert.deepEqual(
    await readFile(join(f.site, "_headers")),
    await readFile(join(source, "_headers")),
  );
});

test("all deployed asset names match their bytes and HTML references resolve", async (t) => {
  const f = await fixture(t);
  success(f.build());
  for (const name of await readdir(join(f.site, "assets"))) {
    const hash = name.match(/-([a-f0-9]{16})\.(png|svg|css|js)$/)?.[1];
    assert.equal(
      hash,
      digest(await readFile(join(f.site, "assets", name))).slice(0, 16),
      name,
    );
  }
  const html = await readFile(join(f.site, "index.html"), "utf8");
  const refs = [...html.matchAll(/(?:src|href)="(\/assets\/[^"\s]+)"/g)].map(
    (match) => match[1],
  );
  assert(
    refs.some((ref) => ref.endsWith(".css")) &&
      refs.some((ref) => ref.endsWith(".js")),
  );
  for (const ref of refs)
    assert((await readFile(join(f.site, ref))).length > 0, ref);
});

test("benchmark size labels stay fixed in both locales and the standalone preview", async (t) => {
  const f = await fixture(t);
  success(f.build("--standalone"));
  for (const path of [
    join(f.site, "index.html"),
    join(f.site, "en/index.html"),
    join(f.site, "zh/index.html"),
    join(f.root, "build/bamboo-website-preview.html"),
  ]) {
    const html = await readFile(path, "utf8");
    const table = html.match(
      /<table\b[^>]*class="performance-table"[\s\S]*?<\/table>/,
    )?.[0];
    assert(table, `Missing performance table: ${path}`);
    const sizes = [...table.matchAll(/<th scope="row">([^<]+)<\/th>/g)].map(
      (match) => match[1],
    );
    assert.deepEqual(sizes, ["128MB", "512MB", "1GB", "2GB"], path);
  }
});

test("identical sources produce identical deployment bytes", async (t) => {
  const f = await fixture(t);
  success(f.build());
  const first = await snapshot(f.site);
  success(f.build());
  assert.deepEqual(await snapshot(f.site), first);
});

test("standalone preview embeds unchanged assets and has no local runtime dependencies", async (t) => {
  const f = await fixture(t);
  success(f.build("--standalone"));
  const preview = await readFile(
    join(f.root, "build/bamboo-website-preview.html"),
    "utf8",
  );
  assert(
    preview.includes("<style>") && preview.includes('<script type="module">'),
  );
  assert(
    !/(?:src|href)="\/?assets\/|<script[^>]+src=|<link[^>]+rel="stylesheet"/.test(
      preview,
    ),
  );
  for (const name of await readdir(join(source, "assets"))) {
    const bytes = await readFile(join(source, "assets", name));
    const mime = name.endsWith(".svg") ? "image/svg+xml" : "image/png";
    assert(
      preview.includes(`data:${mime};base64,${bytes.toString("base64")}`),
      name,
    );
  }
});

test("modified screenshot bytes fail the build instead of bypassing the content hash", async (t) => {
  const f = await fixture(t);
  const name = (await readdir(join(source, "assets"))).find((name) =>
    name.endsWith(".png"),
  );
  await writeFile(join(f.root, "website/assets", name), "tampered image");
  const result = f.build();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Asset hash mismatch/);
});

test("unexpected files in the public asset directory fail the build", async (t) => {
  const f = await fixture(t);
  await writeFile(
    join(f.root, "website/assets/credentials.json"),
    "test-only sentinel",
  );
  const result = f.build();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unexpected public asset/);
});

test("both locale routes serve translated content and reciprocal SEO without JavaScript", async (t) => {
  const f = await fixture(t);
  success(f.build());
  for (const [language, file, route] of [
    ["en", "en/index.html", "/en/"],
    ["zh", "zh/index.html", "/zh/"],
    ["zh", "index.html", "/"],
  ]) {
    const html = await readFile(join(f.site, file), "utf8");
    languageNavigation(html);
    const canonical = `https://getbamboo.app${route}`;
    assert(
      html.includes(`<html lang="${language === "en" ? "en" : "zh-CN"}">`),
    );
    assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1);
    assert(html.includes(`<link rel="canonical" href="${canonical}"`));
    for (const [code, path] of [
      ["en", "/en/"],
      ["zh-CN", "/zh/"],
      ["x-default", "/"],
    ])
      assert(
        html.includes(`hreflang="${code}" href="https://getbamboo.app${path}"`),
      );
    for (const match of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
      const expected = translations[match[1]][language]
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
      assert.equal(match[2], expected, `${language}: ${match[1]}`);
    }
    const hero = html.match(/<h1 id="hero-heading">([\s\S]+?)<\/h1>/)[1];
    assert.match(hero, language === "en" ? /Parquet viewer/ : /Parquet 查看器/);
    assert.match(
      html,
      language === "en"
        ? /Inspect schemas and run SQL/
        : /文件结构，并用 SQL 查询数据/,
    );
    assert(html.includes(language === "en" ? "Privacy Policy" : "隐私政策"));
    assert(
      !/noindex|nofollow|SEO_HEAD|undefined|\/Users\/|\/home\//.test(html),
    );
    const meta = (name) =>
      html.match(
        new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`),
      )?.[1];
    assert.equal(meta("og:url"), canonical);
    assert.equal(meta("og:title"), html.match(/<title>([^<]+)<\/title>/)[1]);
    assert.equal(meta("twitter:title"), meta("og:title"));
    assert.match(
      meta("og:title"),
      language === "en"
        ? /Open-source desktop Parquet viewer/
        : /开源桌面 Parquet 查看器/,
    );
    assert.equal(meta("description"), meta("og:description"));
    assert.equal(meta("twitter:description"), meta("description"));
    assert.equal(meta("twitter:image"), meta("og:image"));
    const imagePath = new URL(meta("og:image")).pathname;
    const imageBytes = await readFile(join(f.site, imagePath));
    assert.equal(String(imageBytes.readUInt32BE(16)), meta("og:image:width"));
    assert.equal(String(imageBytes.readUInt32BE(20)), meta("og:image:height"));
    const schema = JSON.parse(
      html.match(
        /<script id="structured-data" type="application\/ld\+json">([^<]+)<\/script>/,
      )[1],
    );
    assert.equal(schema["@context"], "https://schema.org");
    assert.equal(
      schema["@graph"].find((item) => item["@type"] === "WebPage").url,
      canonical,
    );
    assert(
      !/aggregateRating|reviewCount|ratingValue|downloadUrl|softwareVersion/.test(
        JSON.stringify(schema),
      ),
    );
    for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"\s]+)"/g))
      assert((await readFile(join(f.site, match[1]))).length > 0);
  }
  const xml = await readFile(join(f.site, "sitemap.xml"), "utf8");
  assert.deepEqual(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
    [
      "https://getbamboo.app/",
      "https://getbamboo.app/en/",
      "https://getbamboo.app/zh/",
      "https://getbamboo.app/docs/",
      "https://getbamboo.app/en/docs/",
      "https://getbamboo.app/zh/docs/",
    ],
  );
  assert(!/lastmod|priority|changefreq|\?lang=|#privacy/.test(xml));
  assert.equal(
    await readFile(join(f.site, "robots.txt"), "utf8"),
    "User-agent: *\nAllow: /\n\nSitemap: https://getbamboo.app/sitemap.xml\n",
  );
});

test("static translations fail closed on missing copy or nested markup", () => {
  assert.throws(
    () => renderPage('<span data-i18n="missing">test</span>', "en", "/en/"),
    /Missing en translation/,
  );
  assert.throws(
    () =>
      renderPage(
        '<span data-i18n="t0"><strong>test</strong></span>',
        "en",
        "/en/",
      ),
    /leaf text nodes/,
  );
});

test("download catalog is embedded in deployment and standalone preview", async (t) => {
  const f = await fixture(t);
  success(f.build("--standalone"));
  const catalog = JSON.parse(
    await readFile(join(source, "downloads.json"), "utf8"),
  );
  const script = (await files(f.site)).find((name) => name.endsWith(".js"));
  for (const code of [
    await readFile(join(f.site, script), "utf8"),
    await readFile(join(f.root, "build/bamboo-website-preview.html"), "utf8"),
  ]) {
    assert(!code.includes("/* DOWNLOAD_CATALOG */ null"));
    assert(code.includes(JSON.stringify(catalog)));
  }
});

test("invalid download targets stop the real build", async (t) => {
  const f = await fixture(t);
  const catalog = JSON.parse(
    await readFile(join(source, "downloads.json"), "utf8"),
  );
  catalog.packages.macosDmg.url = "https://example.com/installer.dmg";
  await writeFile(
    join(f.root, "website/downloads.json"),
    JSON.stringify(catalog),
  );
  const result = f.build();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Invalid download catalog/);
});

test("documentation has static bilingual content, working routes and page-specific SEO", async (t) => {
  const f = await fixture(t);
  success(f.build());
  for (const [language, route] of [
    ["en", "/en/docs/"],
    ["zh", "/zh/docs/"],
    ["zh", "/docs/"],
  ]) {
    const html = await readFile(join(f.site, route, "index.html"), "utf8");
    languageNavigation(html);
    assert(html.includes('data-page="docs"'));
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    assert(!html.includes('id="hero-heading"'));
    assert(
      html.includes(
        `<link rel="canonical" href="https://getbamboo.app${route}"`,
      ),
    );
    for (const [code, path] of [
      ["en", "/en/docs/"],
      ["zh-CN", "/zh/docs/"],
      ["x-default", "/docs/"],
    ]) {
      assert(
        html.includes(`hreflang="${code}" href="https://getbamboo.app${path}"`),
      );
    }
    for (const id of [
      "installation",
      "install-macos",
      "install-windows",
      "install-linux",
      "opening-files",
      "amazon-s3",
      "cloudflare-r2",
      "sql",
      "int96",
      "text-files",
      "analysis",
      "display",
    ]) {
      assert(html.includes(`id="${id}"`), id);
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, "Unique anchors");
    for (const match of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
      const expected = translations[match[1]][language]
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
      assert.equal(match[2], expected, match[1]);
    }
    assert(html.includes(`href="/${language}/#download"`));
    for (const match of html.matchAll(/<a\b[^>]*href="(#[^"]+)"/g))
      assert(ids.includes(match[1].slice(1)), match[1]);
    assert(!/<!-- (?:PACKAGE|LINUX_DEB_NAME)|undefined|\/Users\//.test(html));
    assert.match(
      html.replace(/<[^>]*>/g, "").replaceAll("&#x27;", "'"),
      /int96_as='struct'/,
    );
    assert.match(html, /1970-01-01 00:00:00\.123456789/);
    assert(
      html.includes(
        language === "en" ? "keep only microseconds" : "但只保留微秒",
      ),
    );
    assert(
      html.includes(
        language === "en"
          ? "does not add a cloud precision switch"
          : "不提供云端高精度开关",
      ),
    );
    const home = await readFile(join(f.site, language, "index.html"), "utf8");
    assert.equal(
      [
        ...home.matchAll(
          new RegExp(`data-route="docs" href="/${language}/docs/"`, "g"),
        ),
      ].length,
      2,
      "Keep the desktop and mobile documentation links",
    );
  }
});

test("documentation downloads follow the catalog and its preview is self-contained", async (t) => {
  const f = await fixture(t);
  success(f.build("--standalone"));
  const catalog = JSON.parse(
    await readFile(join(source, "downloads.json"), "utf8"),
  );
  const preview = await readFile(
    join(f.root, "build/bamboo-docs-preview.html"),
    "utf8",
  );
  assert(preview.includes('<body data-page="docs">'));
  assert(
    !/(?:src|href)="\/?assets\/|<script[^>]+src=|<link[^>]+rel="stylesheet"/.test(
      preview,
    ),
  );
  languageNavigation(preview);
  for (const [key, asset] of Object.entries(catalog.packages)) {
    if (asset)
      assert(preview.includes(`data-package="${key}" href="${asset.url}"`));
  }
  if (catalog.packages.linuxDeb)
    assert(
      preview.includes(`sudo apt install ./${catalog.packages.linuxDeb.name}`),
    );
  for (const key of Object.keys(catalog.packages)) catalog.packages[key] = null;
  await writeFile(
    join(f.root, "website/downloads.json"),
    JSON.stringify(catalog),
  );
  success(f.build());
  const html = await readFile(join(f.site, "en/docs/index.html"), "utf8");
  assert.equal([...html.matchAll(/class="package-unavailable"/g)].length, 5);
  assert(
    !html.includes(
      'href="https://github.com/OldPanda/bamboo/releases/download/',
    ),
  );
});

test("static locale pages expose every package and truthful availability without a hero selector", async (t) => {
  const f = await fixture(t);
  const published = JSON.parse(
    await readFile(join(source, "downloads.json"), "utf8"),
  );
  // Exercise missing installers independently of the current published release.
  for (const available of [Object.keys(published.packages), ["macosDmg"], []]) {
    const catalog = structuredClone(published);
    for (const key of Object.keys(catalog.packages))
      if (!available.includes(key)) catalog.packages[key] = null;
    await writeFile(
      join(f.root, "website/downloads.json"),
      JSON.stringify(catalog),
    );
    success(f.build());
    for (const lang of ["en", "zh"]) {
      const html = await readFile(join(f.site, lang, "index.html"), "utf8");
      assert(!html.includes('id="platform-select"'));
      assert(!html.includes("<!-- PACKAGE:"));
      assert.equal([...html.matchAll(/data-package="/g)].length, 5);
      for (const platform of ["macos", "windows", "linux"]) {
        assert(html.includes(`href="#download-${platform}"`));
        assert(html.includes(`id="download-${platform}"`));
      }
      assert.match(html, lang === "en" ? /Portable ZIP/ : /ZIP 便携包/);
      assert.match(html, lang === "en" ? /Portable tar.gz/ : /tar.gz 便携包/);
      assert.equal(
        [...html.matchAll(/class="package-unavailable"/g)].length,
        Object.values(catalog.packages).filter((asset) => !asset).length,
      );
      for (const [key, asset] of Object.entries(catalog.packages)) {
        if (asset)
          assert(html.includes(`data-package="${key}" href="${asset.url}"`));
        else {
          assert(
            html.includes(
              `<span class="package-unavailable" data-package="${key}">`,
            ),
          );
          const original = published.packages[key];
          if (original) assert(!html.includes(`href="${original.url}"`));
        }
      }
    }
  }
});
