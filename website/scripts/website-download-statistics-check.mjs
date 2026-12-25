import assert from "node:assert/strict";

/** Check the counter rendered by a real build backed by an offline API fixture. */
export async function checkDownloadStatistics({
  send,
  evaluate,
  origin,
  screenshot,
  catalog,
}) {
  const checks = [];
  let navigation = 0;
  const navigate = async (path) => {
    const url = `${origin}${path}?download-statistics-fixture=${++navigation}`;
    await send("Page.navigate", { url });
    for (let attempt = 0; attempt < 100; attempt++) {
      if (
        await evaluate(
          `location.href === ${JSON.stringify(url)} && document.readyState === 'complete' && !!document.querySelector('.download-statistics')`,
        )
      )
        return;
      await new Promise((done) => setTimeout(done, 30));
    }
    throw Error(`Download statistics page did not load: ${path}`);
  };
  const verify = async (language, width) => {
    const layout = await evaluate(`(() => {
      const counter = document.querySelector('.download-statistics');
      const count = counter.querySelector('[data-download-stat="count"]');
      const unit = counter.querySelector('[data-download-stat="unit"]');
      const quantity = count.parentElement;
      const separator = counter.querySelector('.download-statistics-separator');
      const time = counter.querySelector('time');
      const total = counter.querySelector('.download-statistics-total');
      const totalText = total.lastElementChild;
      const cards = counter.nextElementSibling;
      const rect = (el) => el.getBoundingClientRect();
      const middle = (el) => (rect(el).left + rect(el).right) / 2;
      const width = document.documentElement.clientWidth;
      const dateRange = document.createRange();
      dateRange.selectNodeContents(time);
      // A zero-size inline block exposes the baseline of its text line.
      const baseline = (el) => {
        const marker = document.createElement('span');
        Object.assign(marker.style, {
          display: 'inline-block', width: '0', height: '0', verticalAlign: 'baseline',
        });
        el.append(marker);
        const top = rect(marker).top;
        marker.remove();
        return top;
      };
      return {
        count: count.textContent, unit: unit.textContent, date: time.dateTime,
        copy: total.textContent.trim(), dateCopy: time.textContent,
        rows: document.querySelectorAll('.download-statistics').length,
        icon: total.querySelector('use').getAttribute('href'),
        accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
        color: getComputedStyle(count).color,
        separator: getComputedStyle(separator).display,
        baselines: ${width > 480} ? [totalText, separator, time].map(baseline) : [],
        secondLine: rect(time).top >= rect(total).bottom,
        centered: Math.abs(middle(total) - width / 2) < 1 && Math.abs(middle(dateRange) - width / 2) < 1,
        fits: rect(total).left >= 0 && rect(total).right <= width && document.documentElement.scrollWidth <= innerWidth,
        quantityUnbroken: Math.abs(rect(count).top - rect(unit).top) < 1 && getComputedStyle(quantity).whiteSpace === 'nowrap',
        between: counter.previousElementSibling.querySelector('[data-i18n="t92"]') && rect(counter).bottom <= rect(cards).top,
        links: [...cards.querySelectorAll('a[data-package]')].map((a) => [a.dataset.package, a.href]),
      };
    })()`);
    const label = `${language}, ${width}px`;
    assert.equal(layout.rows, 1, label);
    assert.equal(layout.icon, "#i-github", label);
    assert.equal(layout.count, "12,345", label);
    assert.match(layout.date, /^\d{4}-\d\d-\d\d$/, label);
    if (language === "zh") {
      assert.match(layout.copy, /GitHub Releases 累计下载 12,345 次/, label);
      assert.match(
        layout.dateCopy,
        /^截至 \d{4} 年 \d{1,2} 月 \d{1,2} 日$/,
        label,
      );
      assert.equal(layout.unit, " 次", label);
      assert(layout.quantityUnbroken, label);
    } else {
      assert.match(
        layout.copy,
        /12,345 total downloads on GitHub Releases/,
        label,
      );
      assert.match(
        layout.dateCopy,
        /^As of [A-Z][a-z]+ \d{1,2}, \d{4}$/,
        label,
      );
    }
    const rgb = layout.accent
      .slice(1)
      .match(/../g)
      .map((channel) => parseInt(channel, 16));
    assert.equal(layout.color, `rgb(${rgb.join(", ")})`, label);
    assert(
      layout.between,
      `${label}: counter belongs between the intro and cards`,
    );
    assert(layout.fits, `${label}: counter and page fit within the viewport`);
    assert.deepEqual(
      Object.fromEntries(layout.links),
      Object.fromEntries(
        Object.entries(catalog.packages)
          .filter(([, asset]) => asset)
          .map(([key, asset]) => [key, asset.url]),
      ),
      label,
    );
    if (width === 320) {
      assert.equal(layout.separator, "none", label);
      assert(layout.secondLine && layout.centered, label);
    } else {
      assert.notEqual(layout.separator, "none", label);
      assert(!layout.secondLine, label);
      const [total, separator, date] = layout.baselines;
      assert(
        Math.max(total, separator, date) - Math.min(total, separator, date) < 1,
        `${label}: total, separator and date should share a baseline (got ${layout.baselines.join(", ")}px)`,
      );
    }
    return layout;
  };

  for (const width of [1280, 320]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 560,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const theme of ["light", "dark"]) {
      await send("Emulation.setEmulatedMedia", {
        features: [
          { name: "prefers-color-scheme", value: theme },
          { name: "prefers-reduced-motion", value: "reduce" },
        ],
      });
      await send("Emulation.setScriptExecutionDisabled", { value: true });
      try {
        for (const [path, language] of [
          ["/", "en"],
          ["/en/", "en"],
          ["/zh/", "zh"],
        ]) {
          await navigate(path);
          await verify(language, width);
          checks.push({ path, language, width, theme, scripts: false });
          if (path !== "/") {
            const headingTop = `document.getElementById('downloads-heading').getBoundingClientRect().top`;
            for (let attempt = 0; attempt < 5; attempt++) {
              await evaluate(
                `window.scrollBy({top: ${headingTop} - 112, behavior: 'instant'})`,
              );
              await new Promise((done) => setTimeout(done, 50));
              if (Math.abs((await evaluate(headingTop)) - 112) < 2) break;
            }
            assert(
              Math.abs((await evaluate(headingTop)) - 112) < 2,
              "Frame the download area in the screenshot",
            );
            await screenshot(
              `bamboo-download-statistics-${language}-${width}-${theme}`,
            );
          }
        }
      } finally {
        await send("Emulation.setScriptExecutionDisabled", { value: false });
      }
      await navigate("/en/");
      await evaluate(`(() => {
        localStorage.removeItem('bamboo-site-theme');
        delete document.documentElement.dataset.theme;
        const select = document.getElementById('language-select');
        select.value = 'zh';
        select.dispatchEvent(new Event('change'));
      })()`);
      assert.equal(await evaluate("location.pathname"), "/zh/");
      const zh = await verify("zh", width);
      await evaluate(`(() => {
        const select = document.getElementById('language-select');
        select.value = 'en';
        select.dispatchEvent(new Event('change'));
      })()`);
      const en = await verify("en", width);
      assert.equal(await evaluate("location.pathname"), "/en/");
      assert.equal(en.date, zh.date);
      checks.push({
        path: "/en/",
        language: "en → zh → en",
        width,
        theme,
        scripts: true,
      });
    }
  }
  return checks;
}
