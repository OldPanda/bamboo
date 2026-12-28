/** Render the site's constrained leaf-text translation markup without a runtime dependency. */
import {
  pageMetadata,
  docsMetadata,
  docsTopics,
  softwareFeatures,
  siteOrigin,
  translations,
  downloadStatisticsText,
} from "../content.js";

const docsTopicsBySlug = new Map(
  docsTopics.map((topic) => [topic.slug, topic]),
);

export const canonicalRoutes = [
  { language: "en", path: "/en/", isDocs: false, topic: null },
  { language: "zh", path: "/zh/", isDocs: false, topic: null },
  { language: "en", path: "/en/docs/", isDocs: true, topic: null },
  { language: "zh", path: "/zh/docs/", isDocs: true, topic: null },
  ...docsTopics.flatMap((topic) => [
    { language: "en", path: `/en/docs/${topic.slug}/`, isDocs: true, topic },
    { language: "zh", path: `/zh/docs/${topic.slug}/`, isDocs: true, topic },
  ]),
];

const author = {
  "@type": "Person",
  name: "OldPanda",
  url: "https://github.com/OldPanda",
  sameAs: ["https://x.com/OldPanda"],
};

const packageLabels = [
  ["macosDmg", "macOS Apple Silicon DMG"],
  ["windowsSetup", "Windows x64 EXE installer"],
  ["windowsZip", "Windows x64 portable ZIP"],
  ["linuxDeb", "Linux x64 DEB package"],
  ["linuxTar", "Linux x64 portable tar.gz"],
];

function releaseVersion(catalog) {
  const tag = catalog?.tag;
  return typeof tag === "string" && /^v\d+\.\d+\.\d+$/.test(tag)
    ? tag.slice(1)
    : null;
}

const escapeHTML = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function translated(key, language) {
  const value = translations[key]?.[language];
  if (typeof value !== "string" || !value.trim())
    throw Error(`Missing ${language} translation: ${key}`);
  return escapeHTML(value);
}

function downloadStatisticsHTML(snapshot, language) {
  if (!snapshot) return "";
  const copy = downloadStatisticsText(snapshot, language);
  const part = (key) =>
    `<span data-download-stat="${key}">${escapeHTML(copy[key])}</span>`;
  return `<p class="download-statistics" data-total="${escapeHTML(snapshot.total)}">
    <span class="download-statistics-total">
      <svg aria-hidden="true"><use href="#i-github" /></svg>
      <span>${part("prefix")}<span class="download-statistics-quantity">${part("count")}${part("unit")}</span>${part("suffix")}</span>
    </span>
    <span class="download-statistics-separator" aria-hidden="true">·</span>
    <time datetime="${escapeHTML(snapshot.date)}" data-download-stat="date">${escapeHTML(copy.date)}</time>
  </p>`;
}

/** Emit complete translated HTML; fail if a translation would replace nested markup. */
export function renderPage(
  template,
  language,
  _path,
  catalog = null,
  downloadStatistics = null,
) {
  const isDocs = template.includes('data-page="docs"');
  const topicSlug = template.match(/data-docs-topic="([a-z0-9-]+)"/)?.[1] || "";
  const topic = topicSlug ? docsTopicsBySlug.get(topicSlug) : null;
  if (topicSlug && !topic) throw Error(`Unknown docs topic: ${topicSlug}`);
  const suffix = isDocs ? (topic ? `docs/${topic.slug}/` : "docs/") : "";
  const metaSource = topic
    ? topic.metadata
    : isDocs
      ? docsMetadata
      : pageMetadata;
  const meta = metaSource[language];
  const url = `${siteOrigin}/${language}/${suffix}`;
  const lang = language === "en" ? "en" : "zh-CN";
  const version = releaseVersion(catalog);
  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: lang,
    isPartOf: { "@id": `${siteOrigin}/#website` },
    about: { "@id": `${siteOrigin}/#software` },
  };
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Bamboo",
      item: `${siteOrigin}/${language}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: translations.docsNav[language],
      item: `${siteOrigin}/${language}/docs/`,
    },
    ...(topic
      ? [
          {
            "@type": "ListItem",
            position: 3,
            name: translations[topic.navKey][language],
            item: url,
          },
        ]
      : []),
  ];
  const docsEntities = isDocs
    ? [
        {
          "@type": "TechArticle",
          "@id": `${url}#article`,
          url,
          headline: meta.title,
          description: meta.description,
          inLanguage: lang,
          author,
          about: { "@id": `${siteOrigin}/#software` },
          mainEntityOfPage: { "@id": `${url}#webpage` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: breadcrumbItems,
        },
      ]
    : [];
  if (isDocs) {
    webPage.mainEntity = { "@id": `${url}#article` };
    webPage.breadcrumb = { "@id": `${url}#breadcrumb` };
  }
  const software = {
    "@type": "SoftwareApplication",
    "@id": `${siteOrigin}/#software`,
    name: "Bamboo",
    url: `${siteOrigin}/`,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Data Analytics / Database Workbench",
    operatingSystem: [
      "macOS (Apple Silicon)",
      "Windows 10/11 (x64)",
      "Linux (Ubuntu 22.04+ x64)",
    ],
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    license: "https://github.com/OldPanda/bamboo/blob/main/LICENSE",
    sameAs: ["https://github.com/OldPanda/bamboo"],
    author,
    featureList: softwareFeatures[language],
    ...(version ? { softwareVersion: version } : {}),
  };
  const sourceCode = {
    "@type": "SoftwareSourceCode",
    "@id": `${siteOrigin}/#source`,
    name: "Bamboo",
    codeRepository: "https://github.com/OldPanda/bamboo",
    license: "https://github.com/OldPanda/bamboo/blob/main/LICENSE",
    author,
    targetProduct: { "@id": `${siteOrigin}/#software` },
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteOrigin}/#website`,
        url: `${siteOrigin}/`,
        name: "Bamboo",
        inLanguage: ["en", "zh-CN"],
      },
      webPage,
      ...docsEntities,
      software,
      sourceCode,
    ],
  };
  const tags = [
    `<title>${escapeHTML(meta.title)}</title>`,
    `<meta name="description" content="${escapeHTML(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...[
      ["en", `/en/${suffix}`],
      ["zh-CN", `/zh/${suffix}`],
      ["x-default", `/${suffix}`],
    ].map(
      ([code, route]) =>
        `<link rel="alternate" hreflang="${code}" href="${siteOrigin}${route}" />`,
    ),
    ...Object.entries({
      "og:type": "website",
      "og:site_name": "Bamboo",
      "og:title": meta.title,
      "og:description": meta.description,
      "og:url": url,
      "og:locale": meta.locale,
      "og:locale:alternate": metaSource[language === "en" ? "zh" : "en"].locale,
      "og:image": meta.image,
      "og:image:alt": meta.imageAlt,
      "og:image:type": "image/png",
      "og:image:width": "2560",
      "og:image:height": "1576",
    }).map(
      ([property, value]) =>
        `<meta property="${property}" content="${escapeHTML(value)}" />`,
    ),
    ...Object.entries({
      "twitter:card": "summary_large_image",
      "twitter:title": meta.title,
      "twitter:description": meta.description,
      "twitter:image": meta.image,
      "twitter:image:alt": meta.imageAlt,
    }).map(
      ([name, value]) =>
        `<meta name="${name}" content="${escapeHTML(value)}" />`,
    ),
    `<script id="structured-data" type="application/ld+json">${JSON.stringify(graph).replaceAll("<", "\\u003c")}</script>`,
  ];
  let html = template
    .replace('<html lang="zh-CN">', `<html lang="${lang}">`)
    .replace("<!-- SEO_HEAD -->", tags.join("\n    "))
    .replace("<!-- DOWNLOAD_STATISTICS -->", () =>
      downloadStatisticsHTML(downloadStatistics, language),
    );
  let count = 0;
  html = html.replace(
    /(<([a-z][a-z0-9]*)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2\s*>)/g,
    (_, open, _tag, key, _text, close) => {
      count++;
      return open + translated(key, language) + close;
    },
  );
  if (count !== [...template.matchAll(/\bdata-i18n="/g)].length)
    throw Error(
      "Translations must be leaf text nodes; nested or unsupported markup found",
    );
  html = html.replace(
    /<[a-z][^>]*\bdata-i18n-(?:aria-label|alt|title)="[^>]*>/g,
    (tag) => {
      for (const name of ["aria-label", "alt", "title"]) {
        const key = tag.match(new RegExp(`data-i18n-${name}="([^"]+)"`))?.[1];
        if (!key) continue;
        const attr = new RegExp(`(\\s${name}=")[^"]*(")`);
        if (!attr.test(tag))
          throw Error(`Missing translated attribute: ${name}`);
        tag = tag.replace(
          attr,
          (_, start, end) => start + translated(key, language) + end,
        );
      }
      return tag;
    },
  );
  html = html.replace(
    `<option value="${language}">`,
    `<option value="${language}" selected>`,
  );
  html = html.replace(
    /<a\b[^>]*data-route="(home|docs(?:\/[a-z0-9-]+)?)"[^>]*>/g,
    (tag, route) => {
      const fragment = tag.match(/href="[^"]*(#[^"]*)"/)?.[1] || "";
      const target = route === "home" ? "" : `${route}/`;
      return tag.replace(
        /href="[^"]*"/,
        `href="/${language}/${target}${fragment}"`,
      );
    },
  );
  if (language === "en") {
    html = html
      .replaceAll(
        "bamboo-zh-light-2a213558990ae26a.png",
        "bamboo-en-light-f277933fc4b586f1.png",
      )
      .replaceAll(
        "bamboo-zh-dark-721eb8c4e8b4230f.png",
        "bamboo-en-dark-2560126fc2435be5.png",
      )
      .replaceAll(
        "macos-security-zh-f1d34417f67cbfa7.png",
        "macos-security-en-3048b460a1e0d943.png",
      )
      .replaceAll('height="1196"', 'height="1226"')
      .replaceAll(
        "https://support.apple.com/zh-cn/102445",
        "https://support.apple.com/en-us/102445",
      );
  }
  return html;
}

/** Canonical locale pages only; no fallback aliases, query variants, dialog fragments or invented dates. */
export function sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalRoutes.map(({ path }) => `  <url><loc>${siteOrigin}${path}</loc></url>`).join("\n")}\n</urlset>\n`;
}

/** Deterministic plain-text summary for AI crawlers derived from verified catalog, copy and routes. */
export function llmsTxt(catalog) {
  const version = releaseVersion(catalog);
  const releaseLine = version
    ? `- Latest verified stable version: ${catalog.tag} (${version})`
    : "- Latest verified stable version: Not published yet";
  const packageLines = packageLabels.map(([key, label]) => {
    const asset = catalog?.packages?.[key];
    return asset
      ? `- ${label}: ${asset.name} (${(asset.size / 1000000).toFixed(1)} MB) — ${asset.url}`
      : `- ${label}: Not published yet`;
  });
  const pageLines = canonicalRoutes.map(({ language, path, isDocs, topic }) => {
    const locale = language === "en" ? "English" : "Chinese";
    if (topic) {
      const label = translations[topic.navKey][language];
      const summary =
        language === "en"
          ? topic.llmsSummary
          : translations[topic.summaryKey].zh;
      return `- [Bamboo Docs — ${label} (${locale})](${siteOrigin}${path}): ${summary}`;
    }
    const meta = (isDocs ? docsMetadata : pageMetadata)[language];
    const kind = isDocs ? "Docs Overview" : "Home";
    return `- [Bamboo ${kind} (${locale})](${siteOrigin}${path}): ${meta.title}`;
  });
  return [
    "# Bamboo",
    "",
    "> Bamboo is a free, open-source (MIT) desktop Parquet viewer and read-only DuckDB SQL workbench for macOS (Apple Silicon), Windows x64, and Linux x64.",
    "",
    `- Website: ${siteOrigin}/en/`,
    `- Chinese website: ${siteOrigin}/zh/`,
    "- Repository: https://github.com/OldPanda/bamboo",
    "- License: MIT (https://github.com/OldPanda/bamboo/blob/main/LICENSE)",
    "- Author: OldPanda (https://github.com/OldPanda)",
    "",
    "## Current Stable Release",
    "",
    releaseLine,
    "- Releases: https://github.com/OldPanda/bamboo/releases",
    ...packageLines,
    "",
    "## Core Capabilities",
    "",
    ...softwareFeatures.en.map((item) => `- ${item}`),
    "",
    "## Supported and Unsupported Boundaries",
    "",
    "- Supported platforms: macOS (Apple Silicon, minimum version depends on the release), Windows 10/11 (x64, requires WebView2 Runtime), Linux x64 (validated on Ubuntu 22.04 x64; intended for Ubuntu 22.04+ and Debian-compatible desktops with GTK 3, WebKitGTK 4.1, and libsecret).",
    "- Unverified platforms: Other Linux x64 distributions have not been validated.",
    "- Platforms without packages: Intel Macs, Windows ARM64/32-bit, and Linux ARM64.",
    "- Supported input formats: Local Parquet, UTF-8 CSV, and UTF-8 TSV; Amazon S3 and Cloudflare R2 Parquet only. Excel and JSON input are not supported.",
    "- Export formats: CSV, TSV, JSON, and JSONL (current page, complete query result, or pivot snapshot). Existing files are never overwritten.",
    "- Parquet compatibility: Legacy DECIMAL annotations with omitted scale default to scale 0 (precision above 38 is rejected rather than approximated). Legacy INT96 timestamps open as TIMESTAMP with microsecond precision by default; local files support explicit `read_parquet(..., int96_as='struct')` for full 9-digit nanosecond precision.",
    "- Signing and updates: macOS builds are ad-hoc signed (not Apple-notarized) and support background update checks via Sparkle with user-confirmed installation; Windows packages are unsigned and may trigger SmartScreen; Windows and Linux open GitHub Releases for manual updates.",
    "",
    "## Security and Privacy Architecture",
    "",
    "- Zero backend and zero telemetry: No user account, analytics, ad tracking, or file upload server. All queries execute locally on your computer.",
    "- Read-only SQL enforcement: User SQL passes both a lexical gate and DuckDB's independent parser before execution to permit only a single SELECT/WITH query. Source files and cloud objects are never modified.",
    "- Cloud credential isolation: S3 and R2 credentials stay in the OS vault (macOS Keychain, Windows Credential Manager, or Linux Secret Service) and are never exposed to DuckDB, SQL text, or logs. DuckDB only reads scoped objects through a loopback read-only gateway using ETag-checked HTTP Range requests, without requiring S3/R2 bucket CORS.",
    "- Bounded execution: Configurable memory, temporary disk spill, and timeout budgets with query cancellation. SQL validation is an application boundary, not an OS sandbox.",
    "",
    "## Pages",
    "",
    ...pageLines,
    "",
    "## Source Documentation",
    "",
    "- [README](https://github.com/OldPanda/bamboo/blob/main/README.md)",
    "- [Security](https://github.com/OldPanda/bamboo/blob/main/SECURITY.md)",
    "- [Exact Parquet Values (INT96 and DECIMAL)](https://github.com/OldPanda/bamboo/blob/main/docs/parquet-compatibility.md)",
    "- [Workspace SQL](https://github.com/OldPanda/bamboo/blob/main/WORKSPACE_SQL.md)",
    "- [Amazon S3 Workspaces](https://github.com/OldPanda/bamboo/blob/main/S3_WORKSPACES.md)",
    "- [Cloudflare R2 Workspaces](https://github.com/OldPanda/bamboo/blob/main/R2_WORKSPACES.md)",
    "",
  ].join("\n");
}
