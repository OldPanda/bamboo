import {
  translations,
  pageMetadata,
  docsMetadata,
  docsTopics,
  softwareFeatures,
  siteOrigin,
  downloadStatisticsText,
} from "./content.js";

(() => {
  "use strict";
  const isDocs = document.body.dataset.page === "docs";
  const topicSlug = document.body.dataset.docsTopic || "";
  const topic = topicSlug
    ? docsTopics.find((item) => item.slug === topicSlug) || null
    : null;
  const suffix = isDocs ? (topic ? `docs/${topic.slug}/` : "docs/") : "";
  const metadata = topic
    ? topic.metadata
    : isDocs
      ? docsMetadata
      : pageMetadata;
  const macOSScreenshots = {
    zh: {
      src: "assets/macos-security-zh-f1d34417f67cbfa7.png",
      width: 1430,
      height: 1196,
    },
    en: {
      src: "assets/macos-security-en-3048b460a1e0d943.png",
      width: 1430,
      height: 1226,
    },
  };
  const nativeScreenshots = {
    zh: {
      light: "assets/bamboo-zh-light-2a213558990ae26a.png",
      dark: "assets/bamboo-zh-dark-721eb8c4e8b4230f.png",
    },
    en: {
      light: "assets/bamboo-en-light-f277933fc4b586f1.png",
      dark: "assets/bamboo-en-dark-2560126fc2435be5.png",
    },
  };
  const languageSelect = document.getElementById("language-select");
  const downloadStatistics = document.querySelector(".download-statistics");
  let language = "zh";
  const ui = (zh, en) => (language === "en" ? en : zh);
  const setLanguage = (
    next,
    path = `/${next === "en" ? "en" : "zh"}/${suffix}`,
  ) => {
    language = next === "en" ? "en" : "zh";
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
    languageSelect.value = language;
    const permissionImage = document.querySelector(
      ".permission-screenshot img",
    );
    const permissionSource = macOSScreenshots[language];
    if (permissionImage) {
      permissionImage.src = permissionSource.src;
      permissionImage.width = permissionSource.width;
      permissionImage.height = permissionSource.height;
    }
    document.querySelectorAll("[data-apple-support]").forEach((link) => {
      link.href =
        language === "en"
          ? "https://support.apple.com/en-us/102445"
          : "https://support.apple.com/zh-cn/102445";
    });
    document.querySelectorAll(".native-shot").forEach((image) => {
      const mode = image.classList.contains("native-shot-dark")
        ? "dark"
        : "light";
      image.src = nativeScreenshots[language][mode];
    });
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = translations[node.dataset.i18n][language];
    });
    if (downloadStatistics) {
      const copy = downloadStatisticsText(
        {
          total: Number(downloadStatistics.dataset.total),
          date: downloadStatistics.querySelector("time").dateTime,
        },
        language,
      );
      for (const node of downloadStatistics.querySelectorAll(
        "[data-download-stat]",
      )) {
        node.textContent = copy[node.dataset.downloadStat];
      }
    }
    for (const name of ["aria-label", "alt", "title"]) {
      document.querySelectorAll(`[data-i18n-${name}]`).forEach((node) => {
        node.setAttribute(
          name,
          translations[node.getAttribute(`data-i18n-${name}`)][language],
        );
      });
    }
    const { title, description, locale, image, imageAlt } = metadata[language];
    const url = `${siteOrigin}${path}`;
    document.title = title;
    for (const [selector, content] of [
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[property="og:url"]', url],
      ['meta[property="og:locale"]', locale],
      [
        'meta[property="og:locale:alternate"]',
        metadata[language === "en" ? "zh" : "en"].locale,
      ],
      ['meta[property="og:image"]', image],
      ['meta[property="og:image:alt"]', imageAlt],
      ['meta[name="twitter:title"]', title],
      ['meta[name="twitter:description"]', description],
      ['meta[name="twitter:image"]', image],
      ['meta[name="twitter:image:alt"]', imageAlt],
    ])
      document.querySelector(selector).content = content;
    document.querySelector('link[rel="canonical"]').href = url;
    const schemaNode = document.getElementById("structured-data");
    const schema = JSON.parse(schemaNode.textContent);
    const page = schema["@graph"].find((item) => item["@type"] === "WebPage");
    Object.assign(page, {
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: document.documentElement.lang,
    });
    const software = schema["@graph"].find(
      (item) => item["@type"] === "SoftwareApplication",
    );
    if (software) software.featureList = softwareFeatures[language];
    if (isDocs) {
      page.mainEntity = { "@id": `${url}#article` };
      page.breadcrumb = { "@id": `${url}#breadcrumb` };
      const article = schema["@graph"].find(
        (item) => item["@type"] === "TechArticle",
      );
      if (article) {
        Object.assign(article, {
          "@id": `${url}#article`,
          url,
          headline: title,
          description,
          inLanguage: document.documentElement.lang,
          mainEntityOfPage: { "@id": `${url}#webpage` },
        });
      }
      const breadcrumb = schema["@graph"].find(
        (item) => item["@type"] === "BreadcrumbList",
      );
      if (breadcrumb) {
        breadcrumb["@id"] = `${url}#breadcrumb`;
        breadcrumb.itemListElement = [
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
      }
    }
    schemaNode.textContent = JSON.stringify(schema);
    document.querySelectorAll("a[data-route]").forEach((link) => {
      const target = link.dataset.route;
      const routeSuffix = target === "home" ? "" : `${target}/`;
      const route = `/${language}/${routeSuffix}${link.hash}`;
      link.href =
        location.protocol === "file:" ? `${siteOrigin}${route}` : route;
    });
    updateThemeLabel();
    menuButton.setAttribute(
      "aria-label",
      menu.hidden
        ? ui("展开导航", "Open navigation")
        : ui("收起导航", "Close navigation"),
    );
    updateDownloads();
    // Translation changes the height of preceding sections; keep deep links in view.
    if (isDocs) {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.closest(".docs-content"))
        target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  };
  const legalDialogs = [...document.querySelectorAll(".legal-dialog")];
  const syncLegalRoute = () => {
    for (const dialog of legalDialogs) {
      if (location.hash === `#${dialog.id}`) {
        if (!dialog.open) dialog.showModal();
      } else if (dialog.open) dialog.close();
    }
  };
  for (const dialog of legalDialogs) {
    dialog
      .querySelector("[data-close-legal]")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      if (location.hash === `#${dialog.id}`) {
        history.replaceState(null, "", location.pathname + location.search);
      }
    });
  }
  window.addEventListener("hashchange", syncLegalRoute);
  syncLegalRoute();
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const currentDark = () =>
    root.dataset.theme ? root.dataset.theme === "dark" : media.matches;
  const updateThemeLabel = () => {
    themeButton
      .querySelector("use")
      .setAttribute("href", currentDark() ? "#i-sun" : "#i-moon");
    themeButton.setAttribute(
      "aria-label",
      currentDark()
        ? ui("切换至浅色主题", "Switch to light theme")
        : ui("切换至深色主题", "Switch to dark theme"),
    );
    themeButton.setAttribute("aria-pressed", String(currentDark()));
  };
  try {
    const saved = localStorage.getItem("bamboo-site-theme");
    if (["light", "dark"].includes(saved)) root.dataset.theme = saved;
  } catch {
    /* Browsing preferences are optional. */
  }
  updateThemeLabel();
  media.addEventListener("change", updateThemeLabel);
  themeButton.addEventListener("click", () => {
    root.dataset.theme = currentDark() ? "light" : "dark";
    try {
      localStorage.setItem("bamboo-site-theme", root.dataset.theme);
    } catch {
      /* The page also works without storage. */
    }
    updateThemeLabel();
  });
  const menuButton = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-nav");
  const closeMenu = () => {
    menu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", ui("展开导航", "Open navigation"));
  };
  menuButton.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    menuButton.setAttribute("aria-expanded", String(!menu.hidden));
    menuButton.setAttribute(
      "aria-label",
      menu.hidden
        ? ui("展开导航", "Open navigation")
        : ui("收起导航", "Close navigation"),
    );
  });
  menu
    .querySelectorAll("a")
    .forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      closeMenu();
      menuButton.focus();
    }
  });
  const menuMedia = window.matchMedia("(min-width: 700px)");
  menuMedia.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });

  const catalog = /* DOWNLOAD_CATALOG */ null;
  const platformNames = { macos: "macOS", windows: "Windows", linux: "Linux" };
  const platformIcons = { macos: "apple", windows: "windows", linux: "linux" };
  // iPadOS can advertise itself as a Mac; mobile systems must not auto-select a desktop build.
  const detectPlatform = () => {
    const ua = navigator.userAgent;
    const platform =
      navigator.userAgentData?.platform || navigator.platform || "";
    if (
      navigator.userAgentData?.mobile ||
      /Android|iPhone|iPad|iPod|CrOS/i.test(ua) ||
      (/Mac/i.test(platform) && navigator.maxTouchPoints > 1)
    )
      return "";
    if (/Windows|Win32|Win64/i.test(platform + " " + ua)) return "windows";
    if (/Mac/i.test(platform + " " + ua)) return "macos";
    if (/Linux/i.test(platform + " " + ua)) return "linux";
    return "";
  };
  const detectedPlatform = detectPlatform();
  let guidePlatform = detectedPlatform;
  const guideSelect = document.getElementById("install-platform-select");
  const packagesFor = {
    macos: ["macosDmg"],
    windows: ["windowsSetup", "windowsZip"],
    linux: ["linuxDeb", "linuxTar"],
  };
  const primaryAsset = (platform) =>
    packagesFor[platform]?.map((key) => catalog?.packages[key]).find(Boolean);
  const updateDownloads = () => {
    if (isDocs) {
      document.documentElement.dataset.downloadReady = "true";
      return;
    }
    const name = platformNames[detectedPlatform];
    const asset = primaryAsset(detectedPlatform);
    const link = document.querySelector(".download-link");
    link.href =
      asset?.url || (name ? `#download-${detectedPlatform}` : "#downloads");
    link.querySelector("[data-download-label]").textContent = !name
      ? translations.downloadChooseLabel[language]
      : asset
        ? ui(`免费下载 ${name} 版`, `Download for ${name}`)
        : ui(`查看 ${name} 下载`, `${name} downloads`);
    link
      .querySelector("[data-download-action-icon]")
      .setAttribute("href", asset ? "#i-down" : "#i-arrow");
    link
      .querySelector("[data-platform-icon]")
      .setAttribute("href", `#i-${platformIcons[detectedPlatform] || "down"}`);
    const requirements = {
      macos: ui(
        "Apple Silicon · macOS 12+ · 不支持 Intel Mac",
        "Apple Silicon · macOS 12+ · Intel Macs not supported",
      ),
      windows: "Windows 10/11 · x64 · WebView2",
      linux: "Ubuntu 22.04 · x64 · GTK 3 / WebKitGTK 4.1",
    };
    document.getElementById("download-status").textContent = name
      ? requirements[detectedPlatform]
      : ui(
          "桌面应用 · 请选择目标电脑的安装包",
          "Desktop app · Choose a package for your computer",
        );
    document.getElementById("other-platforms-label").textContent =
      translations[name ? "otherPlatforms" : "allPlatforms"][language];
    document.querySelectorAll("[data-other-platform]").forEach((other) => {
      other.hidden = other.dataset.otherPlatform === detectedPlatform;
    });
    guideSelect.value = guidePlatform;
    const guideName = platformNames[guidePlatform];
    document.getElementById("install-availability").textContent = !guideName
      ? ui(
          "请先选择目标电脑的系统。",
          "Choose the target computer’s platform first.",
        )
      : primaryAsset(guidePlatform)
        ? requirements[guidePlatform]
        : ui(
            `${guideName} 安装包尚未正式发布。以下为安装前提。`,
            `No published ${guideName} package yet. Installation requirements are below.`,
          );
    document.querySelectorAll("[data-install-platform]").forEach((panel) => {
      panel.hidden = panel.dataset.installPlatform !== guidePlatform;
    });
    document.querySelectorAll("[data-macos-download]").forEach((link) => {
      link.href = primaryAsset("macos")?.url || "#download-macos";
      link.querySelector("span").textContent = primaryAsset("macos")
        ? translations.t10[language]
        : ui("查看 macOS 下载", "macOS downloads");
    });
    document.documentElement.dataset.downloadReady = "true";
  };
  guideSelect?.addEventListener("change", () => {
    guidePlatform = Object.hasOwn(platformNames, guideSelect.value)
      ? guideSelect.value
      : "";
    updateDownloads();
  });
  document.querySelectorAll("[data-guide-platform]").forEach((link) => {
    link.addEventListener("click", () => {
      guidePlatform = link.dataset.guidePlatform;
      updateDownloads();
      guideSelect.focus({ preventScroll: true });
    });
  });
  // Keep native anchor navigation/history while moving keyboard focus with the viewport.
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    const hash = link?.getAttribute("href");
    if (
      !(
        isDocs
          ? /^#[a-z][a-z0-9-]*$/
          : /^#downloads?$|^#download-(macos|windows|linux)$/
      ).test(hash || "")
    )
      return;
    document.getElementById(hash.slice(1))?.focus({ preventScroll: true });
  });
  const applyPreferredLanguage = () => {
    let preferredLanguage = navigator.language.toLowerCase().startsWith("zh")
      ? "zh"
      : "en";
    try {
      const savedLanguage = localStorage.getItem("bamboo-site-language");
      if (["zh", "en"].includes(savedLanguage))
        preferredLanguage = savedLanguage;
    } catch {
      /* Language preferences remain optional. */
    }
    const routeLanguage = location.pathname.match(
      /^\/(en|zh)(?:\/docs(?:\/[a-z0-9-]+)?)?\/?$/,
    )?.[1];
    if (routeLanguage) preferredLanguage = routeLanguage;
    const requestedLanguage = new URLSearchParams(location.search).get("lang");
    if (["zh", "en"].includes(requestedLanguage))
      preferredLanguage = requestedLanguage;
    setLanguage(preferredLanguage);
  };
  applyPreferredLanguage();
  window.addEventListener("popstate", applyPreferredLanguage);
  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value);
    try {
      localStorage.setItem("bamboo-site-language", language);
    } catch {
      /* The page works without persistent storage. */
    }
    // Keep shared URLs, legal hashes and unrelated query parameters intact.
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", language);
    }
    if (location.protocol !== "file:") url.pathname = `/${language}/${suffix}`;
    history.replaceState(null, "", url);
  });
})();
