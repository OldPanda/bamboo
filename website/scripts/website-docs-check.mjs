/** Exercise the real documentation overview and topic routes, including static HTML and responsive layouts. */
import assert from "node:assert/strict";
import { docsTopics, translations } from "../content.js";

export async function checkDocs({ send, evaluate, origin, screenshot }) {
  const navigate = async (path, scripted = true, expectedTopic = "") => {
    const url = origin + path;
    await send("Page.navigate", { url });
    for (let attempt = 0; attempt < 100; attempt++) {
      if (
        await evaluate(
          `location.href === ${JSON.stringify(url)} && document.readyState === 'complete' && document.body?.dataset.page === 'docs' && (document.body?.dataset.docsTopic || '') === ${JSON.stringify(expectedTopic)} && ${scripted ? "document.documentElement?.dataset.downloadReady === 'true'" : "true"}`,
        )
      )
        return;
      await new Promise((done) => setTimeout(done, 30));
    }
    assert.fail(`Documentation did not load: ${path}`);
  };
  const snapshot = () =>
    evaluate(`(() => {
    const ids = [...document.querySelectorAll('[id]')].map(n => n.id);
    const meta = name => document.querySelector('meta[property="'+name+'"],meta[name="'+name+'"]')?.content;
    const schema = JSON.parse(document.getElementById('structured-data').textContent);
    const article = schema['@graph'].find(n => n['@type'] === 'TechArticle');
    const breadcrumb = schema['@graph'].find(n => n['@type'] === 'BreadcrumbList');
    const webPage = schema['@graph'].find(n => n['@type'] === 'WebPage');
    const sourceCode = schema['@graph'].find(n => n['@type'] === 'SoftwareSourceCode');
    return {
      lang: document.documentElement.lang,
      topic: document.body.dataset.docsTopic || '',
      heading: document.querySelector('h1').textContent,
      h1Count: document.querySelectorAll('h1').length,
      title: document.title,
      canonical: document.querySelector('link[rel="canonical"]').href,
      ogURL: meta('og:url'), ogTitle: meta('og:title'), twitterTitle: meta('twitter:title'),
      schemaURL: webPage.url,
      mainEntityId: webPage.mainEntity?.['@id'] || null,
      articleId: article?.['@id'] || null,
      articleLang: article?.inLanguage || null,
      sourceCodeRepo: sourceCode?.codeRepository || null,
      hasLegacyDecimal: Boolean(document.getElementById('legacy-decimal')),
      breadcrumbs: breadcrumb?.itemListElement?.map(item => [item.position, item.name, item.item]) || [],
      topicCards: [...document.querySelectorAll('.docs-topics a[data-route^="docs/"]')].map(node => node.getAttribute('href')),
      copy: [...document.querySelectorAll('[data-i18n]')].map(n => n.textContent),
      missingAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(n => !ids.includes(n.hash.slice(1))).map(n => n.hash),
      packages: [...document.querySelectorAll('[data-package]')].map(n => n.dataset.package),
      sectionCount: document.querySelectorAll('.docs-content > section').length,
      overflow: document.documentElement.scrollWidth > innerWidth,
      home: document.querySelector('.brand').getAttribute('href'),
      docsLink: document.querySelector('header a[data-route="docs"]').getAttribute('href'),
      alternates: [...document.querySelectorAll('head link[rel="alternate"][hreflang]')].map(node => new URL(node.href).pathname),
      language: document.getElementById('language-select').value,
      languageOptions: [...document.querySelectorAll('#language-select option')].map(node => node.value).sort(),
      footerLanguageLinks: [...document.querySelectorAll('footer a')].filter(node => node.hasAttribute('hreflang') || ['English', '中文'].includes(node.textContent.trim())).length,
    };
  })()`);
  const assertAnchorVisible = async () => {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (
        await evaluate(`(() => {
          const top = document.getElementById('int96').getBoundingClientRect().top;
          return top >= 60 && top < 220;
        })()`)
      )
        return;
      await new Promise((done) => setTimeout(done, 50));
    }
    assert.fail(
      "INT96 deep link must bring its heading below the sticky header",
    );
  };
  const assertLocale = (state, language) => {
    const canonical = `https://getbamboo.app/${language}/docs/`;
    assert.equal(state.lang, language === "en" ? "en" : "zh-CN");
    assert(
      state.heading.includes(
        language === "en" ? "first SQL query" : "第一条 SQL",
      ),
    );
    for (const key of ["canonical", "ogURL", "schemaURL"])
      assert.equal(state[key], canonical, key);
    assert.equal(state.mainEntityId, `${canonical}#article`);
    assert.equal(state.articleId, `${canonical}#article`);
    assert.equal(state.articleLang, language === "en" ? "en" : "zh-CN");
    assert.equal(state.sourceCodeRepo, "https://github.com/OldPanda/bamboo");
    assert.equal(state.hasLegacyDecimal, true);
    assert.deepEqual(state.breadcrumbs, [
      [1, "Bamboo", `https://getbamboo.app/${language}/`],
      [2, language === "en" ? "Docs" : "文档", canonical],
    ]);
    assert.equal(state.ogTitle, state.title);
    assert.equal(state.twitterTitle, state.title);
    assert.equal(state.overflow, false, "No document-wide scrolling");
    assert.equal(state.sectionCount, 3);
    assert.equal(state.h1Count, 1);
    assert.deepEqual(
      state.topicCards,
      docsTopics.map((topic) => `/${language}/docs/${topic.slug}/`),
    );
    assert.equal(state.home, `/${language}/`);
    assert.equal(state.docsLink, `/${language}/docs/`);
    assert.deepEqual(state.alternates, ["/en/docs/", "/zh/docs/", "/docs/"]);
    assert.equal(state.language, language);
    assert.deepEqual(state.languageOptions, ["en", "zh"]);
    assert.equal(state.footerLanguageLinks, 0);
    assert.deepEqual(state.missingAnchors, []);
    assert.equal(state.packages.length, 5);
    assert(state.copy.every((t) => t.trim() && t !== "undefined"));
    if (language === "en")
      assert(!state.copy.some((t) => /[\u4e00-\u9fff]/.test(t)));
  };
  const results = [];
  for (const width of [320, 1280]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const language of ["en", "zh"]) {
      for (const disabled of [true, false]) {
        await send("Emulation.setScriptExecutionDisabled", { value: disabled });
        try {
          if (width === 1280 && language === "en" && disabled) {
            // /docs/ statically defaults to English with canonical /en/docs/.
            await navigate("/docs/", false);
            assertLocale(await snapshot(), "en");
          }
          await navigate(`/${language}/docs/`, !disabled);
          assertLocale(await snapshot(), language);
          if (!disabled) {
            for (const theme of ["light", "dark"]) {
              await evaluate(
                `document.documentElement.dataset.theme = '${theme}'`,
              );
              assertLocale(await snapshot(), language);
              await screenshot(`docs-${language}-${width}-${theme}`);
            }
            if (width === 320) {
              await evaluate("document.getElementById('menu-toggle').click()");
              assert.equal(
                await evaluate("document.getElementById('mobile-nav').hidden"),
                false,
              );
              await send("Input.dispatchKeyEvent", {
                type: "keyDown",
                key: "Escape",
                code: "Escape",
                windowsVirtualKeyCode: 27,
              });
              assert.equal(
                await evaluate("document.getElementById('mobile-nav').hidden"),
                true,
              );
            }
            await evaluate(
              "document.querySelector('.docs-toc a[href=\"#int96\"]').click()",
            );
            assert.equal(await evaluate("document.activeElement.id"), "int96");
            await assertAnchorVisible();
            const other = language === "en" ? "zh" : "en";
            await evaluate(
              `(() => {const select=document.getElementById('language-select'); select.value='${other}'; select.dispatchEvent(new Event('change'));})()`,
            );
            assertLocale(await snapshot(), other);
            assert.equal(await evaluate("location.hash"), "#int96");
            await assertAnchorVisible();
            await navigate(`/${other}/docs/?check=deep-link#int96`);
            assertLocale(await snapshot(), other);
            await assertAnchorVisible();
            await screenshot(`docs-int96-${other}-${width}`);
            await evaluate("document.getElementById('theme-toggle').click()");
            const chosen = await evaluate(
              "document.documentElement.dataset.theme",
            );
            await navigate(`/${other}/docs/?reload=theme`);
            assert.equal(
              await evaluate("document.documentElement.dataset.theme"),
              chosen,
            );
            await evaluate(
              "document.querySelector('footer').scrollIntoView({behavior: 'instant', block: 'end'})",
            );
            await screenshot(`docs-footer-${other}-${width}`);
          }
          results.push({ width, language, javascript: !disabled });
        } finally {
          await send("Emulation.setScriptExecutionDisabled", { value: false });
        }
      }
    }
  }
  await evaluate("localStorage.removeItem('bamboo-site-language')");
  await send("Emulation.setUserAgentOverride", {
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
    acceptLanguage: "zh-CN,zh",
  });
  await navigate("/docs/?check=zh-browser-auto", true);
  assertLocale(await snapshot(), "zh");
  await send("Emulation.setUserAgentOverride", {
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    platform: "MacIntel",
  });

  // Verify all 4 bilingual topic subpages: static JS-off, responsive 320/390/768/1280 light/dark,
  // in-topic language switching, 3-level breadcrumbs, and Chinese browser auto-switch on root fallback.
  const assertTopicLocale = (state, topic, language) => {
    const canonical = `https://getbamboo.app/${language}/docs/${topic.slug}/`;
    assert.equal(state.topic, topic.slug);
    assert.equal(state.lang, language === "en" ? "en" : "zh-CN");
    assert.equal(state.h1Count, 1);
    assert.equal(state.title, topic.metadata[language].title);
    for (const key of ["canonical", "ogURL", "schemaURL"])
      assert.equal(state[key], canonical, `${topic.slug} ${key}`);
    assert.equal(state.mainEntityId, `${canonical}#article`);
    assert.equal(state.articleId, `${canonical}#article`);
    assert.equal(state.articleLang, language === "en" ? "en" : "zh-CN");
    assert.equal(state.sourceCodeRepo, "https://github.com/OldPanda/bamboo");
    assert.deepEqual(state.breadcrumbs, [
      [1, "Bamboo", `https://getbamboo.app/${language}/`],
      [
        2,
        language === "en" ? "Docs" : "文档",
        `https://getbamboo.app/${language}/docs/`,
      ],
      [3, translations[topic.navKey][language], canonical],
    ]);
    assert.equal(state.ogTitle, state.title);
    assert.equal(state.twitterTitle, state.title);
    assert.equal(
      state.overflow,
      false,
      `No horizontal overflow on ${topic.slug} (${language})`,
    );
    assert.equal(state.home, `/${language}/`);
    assert.equal(state.docsLink, `/${language}/docs/`);
    assert.deepEqual(state.alternates, [
      `/en/docs/${topic.slug}/`,
      `/zh/docs/${topic.slug}/`,
      `/docs/${topic.slug}/`,
    ]);
    assert.equal(state.language, language);
    assert.deepEqual(state.languageOptions, ["en", "zh"]);
    assert.equal(state.footerLanguageLinks, 0);
    assert.deepEqual(state.missingAnchors, []);
    assert(state.copy.every((t) => t.trim() && t !== "undefined"));
    if (language === "en")
      assert(
        !state.copy.some((t) => /[\u4e00-\u9fff]/.test(t)),
        `Untranslated Chinese in ${topic.slug}`,
      );
  };
  for (const topic of docsTopics) {
    // 1) Static JS-disabled verification on /docs/<slug>/, /en/docs/<slug>/, /zh/docs/<slug>/.
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send("Emulation.setScriptExecutionDisabled", { value: true });
    try {
      await navigate(`/docs/${topic.slug}/`, false, topic.slug);
      assertTopicLocale(await snapshot(), topic, "en");
      for (const language of ["en", "zh"]) {
        await navigate(`/${language}/docs/${topic.slug}/`, false, topic.slug);
        assertTopicLocale(await snapshot(), topic, language);
      }
    } finally {
      await send("Emulation.setScriptExecutionDisabled", { value: false });
    }
    // 2) Full responsive matrix: 320, 390, 768, 1280 in both light and dark, both EN and ZH.
    for (const language of ["en", "zh"]) {
      await navigate(`/${language}/docs/${topic.slug}/`, true, topic.slug);
      for (const width of [320, 390, 768, 1280]) {
        await send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 900,
          deviceScaleFactor: 1,
          mobile: false,
        });
        for (const theme of ["light", "dark"]) {
          await evaluate(`document.documentElement.dataset.theme = '${theme}'`);
          assertTopicLocale(await snapshot(), topic, language);
          if ((width === 320 || width === 1280) && theme === "light") {
            await screenshot(
              `docs-${topic.slug}-${language}-${width}-${theme}`,
            );
          }
        }
      }
      // 3) In-topic EN <-> ZH switch updates pathname precisely to sibling locale topic.
      const other = language === "en" ? "zh" : "en";
      await evaluate(
        `(() => { const s = document.getElementById('language-select'); s.value = '${other}'; s.dispatchEvent(new Event('change')); })()`,
      );
      assertTopicLocale(await snapshot(), topic, other);
      assert.equal(
        await evaluate("location.pathname"),
        `/${other}/docs/${topic.slug}/`,
      );
      results.push({ topic: topic.slug, language, responsive: true });
    }
    // 4) Chinese browser auto-switch on root fallback /docs/<slug>/.
    await evaluate("localStorage.removeItem('bamboo-site-language')");
    await send("Emulation.setUserAgentOverride", {
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
      acceptLanguage: "zh-CN,zh",
    });
    await navigate(
      `/docs/${topic.slug}/?check=zh-browser-auto`,
      true,
      topic.slug,
    );
    assertTopicLocale(await snapshot(), topic, "zh");
    await send("Emulation.setUserAgentOverride", {
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      platform: "MacIntel",
    });
  }
  // Verify sticky TOC stays within short desktop viewports and scrolls internally.
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 520,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await navigate(
    "/en/docs/cloud-s3-r2/?check=short-viewport",
    true,
    "cloud-s3-r2",
  );
  const shortToc = await evaluate(`(() => {
    window.scrollTo({ top: 500, behavior: 'instant' });
    const toc = document.querySelector('.docs-toc');
    const style = getComputedStyle(toc);
    const rect = toc.getBoundingClientRect();
    return {
      overflowY: style.overflowY,
      top: rect.top,
      bottom: rect.bottom,
      height: rect.height,
      innerHeight,
      scrollable: toc.scrollHeight > toc.clientHeight,
      docOverflow: document.documentElement.scrollWidth > innerWidth,
    };
  })()`);
  assert.equal(shortToc.overflowY, "auto");
  assert(
    shortToc.top >= 110 && shortToc.bottom <= shortToc.innerHeight,
    `Sticky TOC overflowed short viewport: ${JSON.stringify(shortToc)}`,
  );
  assert.equal(shortToc.scrollable, true);
  assert.equal(shortToc.docOverflow, false);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  return results;
}
