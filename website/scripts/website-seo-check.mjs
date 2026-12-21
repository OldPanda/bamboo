/** Check raw locale routes and browser metadata with and without JavaScript. */
import assert from "node:assert/strict";
import { pageMetadata, softwareFeatures } from "../content.js";

export async function checkSEO({ send, evaluate, origin }) {
  const navigate = async (path) => {
    const url = origin + path;
    await send("Page.navigate", { url });
    for (let attempt = 0; attempt < 100; attempt++) {
      if (
        await evaluate(
          `location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`,
        )
      )
        return;
      await new Promise((done) => setTimeout(done, 30));
    }
    assert.fail(`Locale route did not load: ${path}`);
  };
  const snapshot = () =>
    evaluate(`(() => {
    const meta = (name) => document.querySelector('meta[property="' + name + '"],meta[name="' + name + '"]')?.content;
    const schema = JSON.parse(document.getElementById('structured-data').textContent);
    const software = schema['@graph'].find(item => item['@type'] === 'SoftwareApplication');
    const sourceCode = schema['@graph'].find(item => item['@type'] === 'SoftwareSourceCode');
    return {
      lang: document.documentElement.lang,
      title: document.title,
      heading: document.getElementById('hero-heading').textContent,
      canonical: document.querySelector('link[rel="canonical"]').href,
      ogURL: meta('og:url'), ogTitle: meta('og:title'), twitterTitle: meta('twitter:title'),
      image: meta('og:image'), twitterImage: meta('twitter:image'),
      schemaURL: schema['@graph'].find(item => item['@type'] === 'WebPage').url,
      softwareVersion: software?.softwareVersion || null,
      softwareHasCodeRepo: Boolean(software && Object.hasOwn(software, 'codeRepository')),
      sourceCodeRepo: sourceCode?.codeRepository || null,
      featureList: software?.featureList || [],
      faqCompatHrefs: [...document.querySelectorAll('.faq-list a[data-route="docs"]')].map(node => node.getAttribute('href')),
      compareRows: document.querySelectorAll('.compare-table tbody tr').length,
      compareChecks: document.querySelectorAll('.compare-table use[href="#i-check"]').length,
      compareCrosses: document.querySelectorAll('.compare-table use[href="#i-cross"]').length,
      compareSrYes: [...document.querySelectorAll('.compare-table .sr-only[data-i18n="compareYes"]')].map(node => node.textContent),
      compareSrNo: [...document.querySelectorAll('.compare-table .sr-only[data-i18n="compareNo"]')].map(node => node.textContent),
      compareEmoji: /[\u2705\u274c]/.test(document.querySelector('.compare-table')?.textContent || ''),
      translatedText: [...document.querySelectorAll('[data-i18n]')].map(node => node.textContent),
      alternates: [...document.querySelectorAll('head link[rel="alternate"][hreflang]')].map(node => new URL(node.href).pathname),
      language: document.getElementById('language-select').value,
      languageOptions: [...document.querySelectorAll('#language-select option')].map(node => node.value).sort(),
      footerLanguageLinks: [...document.querySelectorAll('footer a')].filter(node => node.hasAttribute('hreflang') || ['English', '中文'].includes(node.textContent.trim())).length,
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  })()`);
  const assertLocale = (state, language) => {
    const url = `https://getbamboo.app/${language}/`;
    assert.equal(state.lang, language === "en" ? "en" : "zh-CN");
    for (const key of ["canonical", "ogURL", "schemaURL"])
      assert.equal(state[key], url, key);
    assert.equal(state.ogTitle, state.title);
    assert.equal(state.twitterTitle, state.title);
    assert.equal(state.image, state.twitterImage);
    assert(state.image.startsWith("https://getbamboo.app/assets/"));
    const heading =
      language === "en"
        ? "Open-source desktop Parquet viewer"
        : "开源桌面 Parquet 查看器";
    assert.equal(state.heading.trim().replace(/\s+/g, " "), heading);
    assert.equal(state.title, pageMetadata[language].title);
    assert.match(state.softwareVersion || "", /^\d+\.\d+\.\d+$/);
    assert.equal(state.softwareHasCodeRepo, false);
    assert.equal(state.sourceCodeRepo, "https://github.com/OldPanda/bamboo");
    assert.deepEqual(state.featureList, softwareFeatures[language]);
    assert.deepEqual(state.faqCompatHrefs, [
      `/${language}/docs/#int96`,
      `/${language}/docs/#legacy-decimal`,
    ]);
    assert.equal(state.compareRows, 5);
    assert.equal(state.compareChecks, 9);
    assert.equal(state.compareCrosses, 11);
    assert.equal(state.compareEmoji, false);
    assert.deepEqual(
      state.compareSrYes,
      Array(9).fill(language === "en" ? "Supported" : "支持"),
    );
    assert.deepEqual(
      state.compareSrNo,
      Array(11).fill(language === "en" ? "Not supported" : "不支持"),
    );
    assert.deepEqual(state.alternates, ["/en/", "/zh/", "/"]);
    assert.equal(state.language, language);
    assert.deepEqual(state.languageOptions, ["en", "zh"]);
    assert.equal(state.footerLanguageLinks, 0);
    assert(
      !state.translatedText.some(
        (text) => !text.trim() || text === "undefined",
      ),
    );
    if (language === "en")
      assert(
        !state.translatedText.some((text) => /[\u4e00-\u9fff]/.test(text)),
      );
    assert.equal(state.overflow, false);
  };

  for (const disabled of [true, false]) {
    await send("Emulation.setScriptExecutionDisabled", { value: disabled });
    try {
      if (disabled) {
        // Root "/" defaults statically to English with canonical pointing to /en/.
        await navigate("/");
        assertLocale(await snapshot(), "en");
      }
      for (const language of ["en", "zh"]) {
        await navigate(`/${language}/`);
        assertLocale(await snapshot(), language);
        if (!disabled) {
          const other = language === "en" ? "zh" : "en";
          // Explicit routes win over a conflicting saved preference on reload.
          await evaluate(
            `localStorage.setItem('bamboo-site-language', '${other}')`,
          );
          await navigate(`/${language}/?check=route-priority`);
          assertLocale(await snapshot(), language);
          await evaluate(
            `(() => { const select = document.getElementById('language-select'); select.value = '${other}'; select.dispatchEvent(new Event('change')); })()`,
          );
          assertLocale(await snapshot(), other);
          assert.equal(await evaluate("location.pathname"), `/${other}/`);
          await navigate(`/${other}/?check=reload`);
          assertLocale(await snapshot(), other);
        }
      }
    } finally {
      await send("Emulation.setScriptExecutionDisabled", { value: false });
    }
  }
  await navigate("/en/?check=history");
  await evaluate("location.hash = 'features'");
  await evaluate(
    `(() => { const select = document.getElementById('language-select'); select.value = 'zh'; select.dispatchEvent(new Event('change')); })()`,
  );
  assertLocale(await snapshot(), "zh");
  await evaluate(
    "new Promise(resolve => { window.addEventListener('popstate', () => resolve(true), {once:true}); history.back(); })",
  );
  assertLocale(await snapshot(), "en");
  await navigate("/en/?lang=zh#privacy");
  assertLocale(await snapshot(), "zh");
  assert.equal(await evaluate("document.getElementById('privacy').open"), true);
  await evaluate("localStorage.removeItem('bamboo-site-language')");
  await send("Emulation.setUserAgentOverride", {
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
    acceptLanguage: "zh-CN,zh",
  });
  await navigate("/?check=zh-browser-auto");
  assertLocale(await snapshot(), "zh");
  await send("Emulation.setUserAgentOverride", {
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    platform: "MacIntel",
  });
  return [
    "locale-html-without-javascript",
    "root-default-english-canonical",
    "zh-browser-root-autoswitch",
    "route-precedence",
    "locale-switch-and-reload",
    "legacy-query-links",
    "back-navigation-restores-locale",
    "metadata-consistency",
  ];
}
