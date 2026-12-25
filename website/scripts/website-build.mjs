/** Build only public website files; optionally emit a standalone review copy. */
import { validateCatalog, renderPackages } from "./download-catalog.mjs";
import { collectDownloadStatistics } from "./download-statistics.mjs";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderPage, sitemap, llmsTxt } from "./website-render.mjs";
import { docsTopics, siteOrigin } from "../content.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const source = join(root, "website");
const output = join(root, "build/website");
const hash = (bytes) =>
  createHash("sha256").update(bytes).digest("hex").slice(0, 16);
await rm(output, { recursive: true, force: true });
await mkdir(join(output, "assets"), { recursive: true });
const sourceTemplate = await readFile(join(source, "index.html"), "utf8");
const css =
  (await readFile(join(source, "styles.css"), "utf8")) +
  "\n" +
  (await readFile(join(source, "docs.css"), "utf8"));
const catalog = validateCatalog(
  JSON.parse(await readFile(join(source, "downloads.json"), "utf8")),
);
const standalonePreview = process.argv.includes("--standalone");
let downloadStatistics = null;
if (
  !standalonePreview &&
  process.env.CF_PAGES === "1" &&
  process.env.CF_PAGES_BRANCH === "main"
) {
  try {
    downloadStatistics = await collectDownloadStatistics(catalog.tag);
  } catch (error) {
    console.warn(`[download statistics] Counter omitted: ${error.message}`);
  }
}
const template = renderPackages(sourceTemplate, catalog);
const replacePackageNames = (html) =>
  html
    .replaceAll(
      "<!-- MACOS_DMG_NAME -->",
      catalog.packages.macosDmg?.name ||
        "Bamboo-&lt;version&gt;-macOS-arm64.dmg",
    )
    .replaceAll(
      "<!-- WINDOWS_SETUP_NAME -->",
      catalog.packages.windowsSetup?.name ||
        "Bamboo-&lt;version&gt;-windows-x64-setup.exe",
    )
    .replaceAll(
      "<!-- LINUX_DEB_NAME -->",
      catalog.packages.linuxDeb?.name || "Bamboo-&lt;version&gt;-linux-x64.deb",
    );
// Share the actual header, footer and preference controls with the homepage.
const buildDocsTemplate = (mainHtml, topicSlug = "") => {
  const navMarker = topicSlug
    ? 'data-docs-active="true" data-route="docs"'
    : 'aria-current="page" data-route="docs"';
  const bodyTag = topicSlug
    ? `<body data-page="docs" data-docs-topic="${topicSlug}">`
    : '<body data-page="docs">';
  const shell = sourceTemplate
    .replace("<body>", bodyTag)
    .replaceAll('href="#"', 'data-route="home" href="/zh/"')
    .replace(
      /href="#(features|install|faq|download)"/g,
      'data-route="home" href="/zh/#$1"',
    )
    .replaceAll('data-route="docs"', navMarker)
    .replace(/<main id="main">[\s\S]*?<\/main>/, () => mainHtml);
  return replacePackageNames(renderPackages(shell, catalog));
};
const docsMain = await readFile(join(source, "docs.html"), "utf8");
const docsTemplate = buildDocsTemplate(docsMain);
const topicTemplates = new Map();
for (const topic of docsTopics) {
  const topicMain = await readFile(
    join(source, "docs", `${topic.slug}.html`),
    "utf8",
  );
  topicTemplates.set(topic.slug, buildDocsTemplate(topicMain, topic.slug));
}
// Bundle shared copy and the verified catalog without runtime network requests.
const content = (await readFile(join(source, "content.js"), "utf8")).replaceAll(
  "export const ",
  "const ",
);
const entry = (await readFile(join(source, "site.js"), "utf8")).replace(
  "/* DOWNLOAD_CATALOG */ null",
  JSON.stringify(catalog),
);
const importLine =
  /^import\s*\{\s*translations,\s*pageMetadata,\s*docsMetadata,\s*docsTopics,\s*softwareFeatures,\s*siteOrigin,\s*downloadStatisticsText\s*,?\s*\}\s*from "\.\/content\.js";\s*/;
if (!importLine.test(entry)) throw Error("Unexpected website content import");
const js = content + "\n" + entry.replace(importLine, "");
const images = new Map();
for (const file of await readdir(join(source, "assets"))) {
  if (!/^[a-z0-9-]+-[a-f0-9]{16}\.(png|svg)$/.test(file))
    throw Error(`Unexpected public asset: ${file}`);
  const bytes = await readFile(join(source, "assets", file));
  if (!file.includes(`-${hash(bytes)}.`))
    throw Error(`Asset hash mismatch: ${file}`);
  images.set(`assets/${file}`, bytes);
  await writeFile(join(output, "assets", file), bytes);
}
const builtCSS = css.replaceAll("assets/", "./");
const cssName = `assets/styles-${hash(builtCSS)}.css`;
const builtJS =
  content +
  "\n" +
  entry.replace(importLine, "").replaceAll('"assets/', '"/assets/');
const jsName = `assets/site-${hash(builtJS)}.js`;
await writeFile(join(output, cssName), builtCSS);
await writeFile(join(output, jsName), builtJS);
const pages = [
  ["en", "/", "index.html", template],
  ["en", "/en/", "en/index.html", template],
  ["zh", "/zh/", "zh/index.html", template],
  ["en", "/docs/", "docs/index.html", docsTemplate],
  ["en", "/en/docs/", "en/docs/index.html", docsTemplate],
  ["zh", "/zh/docs/", "zh/docs/index.html", docsTemplate],
  ...docsTopics.flatMap((topic) => {
    const page = topicTemplates.get(topic.slug);
    return [
      ["en", `/docs/${topic.slug}/`, `docs/${topic.slug}/index.html`, page],
      [
        "en",
        `/en/docs/${topic.slug}/`,
        `en/docs/${topic.slug}/index.html`,
        page,
      ],
      [
        "zh",
        `/zh/docs/${topic.slug}/`,
        `zh/docs/${topic.slug}/index.html`,
        page,
      ],
    ];
  }),
];
for (const [language, path, file, page] of pages) {
  const html = renderPage(page, language, path, catalog, downloadStatistics)
    .replace('href="styles.css"', `href="${cssName}"`)
    .replace('src="site.js"', `src="${jsName}"`)
    .replaceAll('="assets/', '="/assets/');
  await mkdir(dirname(join(output, file)), { recursive: true });
  await writeFile(join(output, file), html);
}
await writeFile(join(output, "sitemap.xml"), sitemap());
await writeFile(join(output, "llms.txt"), llmsTxt(catalog));
await writeFile(
  join(output, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`,
);
await writeFile(
  join(output, "_headers"),
  await readFile(join(source, "_headers")),
);
if (standalonePreview) {
  for (const [page, path, filename] of [
    [template, "/", "bamboo-website-preview.html"],
    [docsTemplate, "/docs/", "bamboo-docs-preview.html"],
  ]) {
    let standalone = renderPage(page, "en", path, catalog)
      .replace(
        '<link rel="stylesheet" href="styles.css" />',
        () => `<style>\n${css}</style>`,
      )
      .replace(
        '<script type="module" src="site.js"></script>',
        () => `<script type="module">\n${js}</script>`,
      );
    for (const [name, bytes] of images) {
      const mime = name.endsWith(".svg") ? "image/svg+xml" : "image/png";
      standalone = standalone.replaceAll(
        new RegExp(`(?<!/)${name.replaceAll(".", "\\.")}`, "g"),
        `data:${mime};base64,${bytes.toString("base64")}`,
      );
    }
    await writeFile(join(root, "build", filename), standalone);
  }
}
console.log(`Built ${images.size} images, CSS, JS and HTML into build/website`);
