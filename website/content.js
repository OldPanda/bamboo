/** Shared copy for static HTML generation and browser language switching. */
export const siteOrigin = "https://getbamboo.app";

/** Format a build snapshot identically for static HTML and language changes. */
export const downloadStatisticsText = ({ total, date }, language) => {
  const chinese = language === "zh";
  const locale = chinese ? "zh-CN" : "en-US";
  const utc = new Date(date);
  const day = chinese
    ? `${utc.getUTCFullYear()} 年 ${utc.getUTCMonth() + 1} 月 ${utc.getUTCDate()} 日`
    : new Intl.DateTimeFormat(locale, {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(utc);
  return {
    prefix: chinese ? "GitHub Releases 累计下载 " : "",
    count: new Intl.NumberFormat(locale).format(total),
    unit: chinese ? " 次" : "",
    suffix: chinese ? "" : " total downloads on GitHub Releases",
    date: chinese ? `截至 ${day}` : `As of ${day}`,
  };
};

export const pageMetadata = {
  en: {
    title: "Bamboo — Open-Source Desktop Parquet Viewer & DuckDB SQL Workbench",
    description:
      "Inspect schemas, profile columns, and run read-only DuckDB SQL within a local Parquet/CSV/TSV folder workspace or an Amazon S3 / Cloudflare R2 Parquet workspace. Free desktop app for macOS (Apple Silicon), Windows x64, and Linux x64.",
    locale: "en_US",
    image: `${siteOrigin}/assets/bamboo-en-light-f277933fc4b586f1.png`,
    imageAlt:
      "Bamboo SQL workbench showing a query on synthetic Parquet orders data",
  },
  zh: {
    title: "Bamboo — 开源桌面 Parquet 查看器与 DuckDB SQL 工作台",
    description:
      "免建库查看本地 Parquet/CSV/TSV 及 Amazon S3、Cloudflare R2 上的 Parquet 结构，在单个工作区内用只读 DuckDB SQL 跨文件查询，查看列统计并导出结果与透视。支持 macOS（Apple 芯片）、Windows x64 和 Linux x64。",
    locale: "zh_CN",
    image: `${siteOrigin}/assets/bamboo-zh-light-2a213558990ae26a.png`,
    imageAlt: "Bamboo SQL 工作台：查询合成的 Parquet 订单数据",
  },
};
export const softwareFeatures = {
  en: [
    "Inspect local Parquet, CSV, and TSV files and folder workspaces without database setup",
    "Direct read-only Amazon S3 and Cloudflare R2 Parquet browsing with HTTP range reads",
    "System credential vault storage and short-lived loopback read-only gateway isolation",
    "Read-only DuckDB SQL queries including cross-file JOIN and UNION within a workspace",
    "Full-query column statistics, pivots, and export to CSV, TSV, JSON, and JSONL",
  ],
  zh: [
    "免建库预览本地 Parquet、CSV、TSV 文件与文件夹工作区",
    "通过按需 HTTP Range 只读直连 Amazon S3 与 Cloudflare R2 上的 Parquet 文件",
    "凭据保存在系统凭据库，DuckDB 仅通过本机短生命周期只读网关访问授权对象",
    "使用只读 DuckDB SQL 进行同工作区跨文件 JOIN、UNION 与聚合查询",
    "支持全量列统计、透视分析与 CSV、TSV、JSON、JSONL 导出",
  ],
};
export const translations = {
  downloadChooseLabel: { zh: "查看所有下载", en: "View all downloads" },
  t0: { zh: "跳转至正文", en: "Skip to content" },
  t1: { zh: "功能介绍", en: "Features" },
  t2: { zh: "安装指引", en: "Installation" },
  t3: { zh: "常见问题", en: "FAQ" },
  t4: { zh: "下载", en: "Download" },
  t5: { zh: "开源桌面", en: "Open-source desktop" },
  t7: { zh: "Parquet 查看器", en: "Parquet viewer" },
  t8: {
    zh: "查看本地、Amazon S3 和 Cloudflare R2 上的 Parquet 文件结构，并用只读 DuckDB SQL 查询数据。",
    en: "Inspect schemas and run read-only DuckDB SQL on Parquet files from your computer, Amazon S3 or Cloudflare R2.",
  },
  t9: {
    zh: "支持搭载 Apple 芯片的 Mac、Windows x64 和 Linux x64。",
    en: "Available for macOS (Apple Silicon), Windows x64 and Linux x64.",
  },
  t10: { zh: "免费下载 macOS 版", en: "Download for macOS" },
  t11: { zh: "首次安装指引", en: "First-time installation" },
  t15: {
    zh: "文件在哪里，工作台就在哪里。",
    en: "Where your files are, your workbench follows.",
  },
  t16: { zh: "本地文件与文件夹", en: "Local files and folders" },
  t17: {
    zh: "少一点准备，多一点发现",
    en: "Less setup. More discovery.",
  },
  t18: { zh: "你的文件，你的 SQL。", en: "Your files. Your SQL." },
  t19: { zh: "一个轻巧的工作台。", en: "One lightweight workbench." },
  t20: {
    zh: "不必先建库、写脚本。打开 Parquet 或本地 CSV/TSV，就能开始探索。",
    en: "No database setup or scripts. Open Parquet or local CSV/TSV and start exploring.",
  },
  t21: { zh: "会写 SQL，就会用。", en: "Know SQL? You're ready." },
  t22: {
    zh: "预览、筛选和排序，用 DuckDB SQL 跨文件关联与聚合。导出可选当前页或完整结果，支持 CSV、TSV、JSON 和 JSONL，并可取消。",
    en: "Preview, filter and sort. Join and aggregate across files with DuckDB SQL. Export the current page or complete result as CSV, TSV, JSON or JSONL, with cancellation.",
  },
  analysisFeature: {
    zh: "主动查看完整查询的列统计，生成并导出 COUNT/SUM/AVG/MIN/MAX 透视；不把当前页当作全量。",
    en: "Request full-query column statistics, then build and export a COUNT/SUM/AVG/MIN/MAX pivot. Analysis is complete, never a page-only summary.",
  },
  displayFeature: {
    zh: "在设置中调整 75%–200% 应用缩放与数据字号，重启后继续使用。",
    en: "Set app zoom from 75% to 200% and adjust data text size. Your choices restore after restart.",
  },
  t23: { zh: "本地", en: "Local" },
  t24: {
    zh: "本地、云端，一样顺手。",
    en: "Local or cloud. Equally simple.",
  },
  t25: {
    zh: "打开电脑上的文件或整个文件夹，也能直接连接 Amazon S3 和 Cloudflare R2。多个工作区，在同一个窗口里切换。",
    en: "Open a file or an entire folder on your computer, or connect directly to Amazon S3 and Cloudflare R2. Switch between workspaces in one window.",
  },
  t26: {
    zh: "打开并返回前 100 行，不含界面绘制。本地为历史 3 次中位数；S3 / R2 均为随机顺序 5 轮中位数。云端含连接初始化，未控制缓存与网络。",
    en: "Open + first 100 rows; excludes UI rendering. Local: historical median of 3. S3 / R2: medians of 5 randomized rounds each. Cloud includes connection setup; caches and network uncontrolled.",
  },
  t27: { zh: "文件大小", en: "File size" },
  t28: { zh: "本地耗时", en: "Local time" },
  t29: { zh: "S3 耗时", en: "S3 time" },
  t30: { zh: "R2 耗时", en: "R2 time" },
  t32: { zh: "大文件，秒开预览。", en: "Big files. Fast previews." },
  t33: {
    zh: "Parquet 按需读取需要的数据，不用先把整个文件塞进内存。GB 级 Parquet 也能快速看见首屏，内存与临时磁盘预算由你掌握。以下性能数据仅适用于 Parquet。",
    en: "Read the Parquet data you need without loading the whole file into memory. Preview GB-scale Parquet quickly, with control over memory and temporary disk budgets. The measurements below apply only to Parquet.",
  },
  t34: {
    zh: "从下载，到第一条查询",
    en: "From download to your first query",
  },
  t35: {
    zh: "几步，开始读懂你的数据。",
    en: "A few steps to understand your data.",
  },
  t36: {
    zh: "选择平台，查看系统要求与首次安装步骤。",
    en: "Choose a platform for requirements and first-time installation.",
  },
  t38: { zh: "下载 Bamboo", en: "Download Bamboo" },
  t39: { zh: "点击", en: "Click " },
  t40: { zh: "，获取", en: " to get the " },
  t41: {
    zh: "安装文件。M1、M2、M3、M4 等 Apple 芯片 Mac 均属于 Apple Silicon；目前不提供 Intel 版。",
    en: " installer. M1, M2, M3, M4 and other Apple Silicon Macs are supported; there is no Intel build yet.",
  },
  t42: { zh: "拖入「应用程序」", en: "Drag to Applications" },
  t43: {
    zh: "双击下载的 DMG，把",
    en: "Double-click the downloaded DMG, then drag ",
  },
  t44: { zh: "拖到", en: " into " },
  t45: { zh: "Applications（应用程序）", en: "Applications" },
  t46: {
    zh: "。复制完成后，推出安装磁盘，从「应用程序」打开 Bamboo。",
    en: ". Once copying finishes, eject the installer disk and open Bamboo from Applications.",
  },
  t47: { zh: "打开文件，写下 SQL", en: "Open a file. Write SQL." },
  t48: { zh: "将", en: "Drag a " },
  t49: {
    zh: "文件拖进欢迎页的大框，或点击",
    en: " file into the welcome drop zone, or click ",
  },
  t50: { zh: "Open data（打开数据）", en: "Open data" },
  t51: {
    zh: "。也可以选择文件夹，或连接 S3 / R2 工作区。",
    en: ". You can also open a folder or connect an S3 / R2 workspace.",
  },
  t52: {
    zh: "第一次打开被 macOS 拦住？看这里。",
    en: "Blocked by macOS on first launch? Start here.",
  },
  t53: {
    zh: "当前版本尚未经过 Apple 公证，首次打开时可能提示“无法验证开发者”或“Apple 无法检查其是否包含恶意软件”。确认你从本页链接的 GitHub Release 下载后，可以按以下步骤允许打开。",
    en: "The current release is not Apple-notarized. On first launch, macOS may say the developer cannot be verified or Apple cannot check it for malicious software. After confirming you downloaded it from the GitHub Release linked here, follow these steps to allow it to open.",
  },
  t54: {
    zh: "先从「应用程序」打开一次 Bamboo；若出现验证提示，关闭该提示。",
    en: "Try opening Bamboo from Applications once. If a verification alert appears, dismiss it.",
  },
  t55: { zh: "打开", en: "Open " },
  t56: {
    zh: "系统设置 → 隐私与安全性",
    en: "System Settings → Privacy & Security",
  },
  t57: {
    zh: "，向下滚动到“安全性”（旧版系统可能在“安全性与隐私 → 通用”）。",
    en: " and scroll to Security (older versions may use Security & Privacy → General).",
  },
  t58: {
    zh: "找到关于 Bamboo 的提示，点击",
    en: "Find the message about Bamboo and click ",
  },
  t59: { zh: "仍要打开（Open Anyway）", en: "Open Anyway" },
  t60: {
    zh: "按系统要求验证身份，再在确认窗口点击",
    en: "Verify your identity if requested, then click ",
  },
  t61: { zh: "打开（Open）", en: "Open" },
  t62: { zh: "macOS 真实界面 ·", en: "Actual macOS interface · " },
  t63: { zh: "图片来源：Apple 支持", en: "Image: Apple Support" },
  t64: {
    zh: "。图中的“示例 App”在安装时对应 Bamboo。",
    en: ". The “Example App” shown here represents Bamboo during installation.",
  },
  t65: {
    zh: "如果没有出现“仍要打开”，先确认刚刚尝试过打开 Bamboo；受单位管理的 Mac 可能需要管理员协助。若系统提示“会损坏电脑”或文件已损坏，请停止打开，重新从 Release 下载，仍有问题可到 GitHub Issues 反馈。",
    en: "If Open Anyway is missing, first make sure you just attempted to open Bamboo. Managed Macs may require an administrator. If macOS says the app will damage your computer or is damaged, stop and download it again from Releases. Report persistent problems on GitHub Issues.",
  },
  t66: {
    zh: "查看 Apple 官方说明 ↗",
    en: "Read Apple's instructions ↗",
  },
  t67: { zh: "你可能还想知道", en: "A few things you may wonder" },
  t68: {
    zh: "常见问题，有问有答",
    en: "Common questions. Clear answers.",
  },
  t69: {
    zh: "支持哪些系统和文件格式？",
    en: "Which platforms and file formats are supported?",
  },
  t70: {
    zh: "Bamboo 支持 macOS Apple Silicon、Windows x64 和 Linux x64。正式下载以页面底部下载区和 GitHub Releases 为准；预览构建不等于正式发布。不提供 Intel Mac 或 Windows/Linux ARM64 安装包。macOS 要求 12 及以上，可在  → 关于本机查看芯片与系统版本。本地支持 Parquet、CSV 和 TSV，S3/R2 支持 Parquet。可导出当前页、完整查询或透视快照，格式包括 CSV、TSV、JSON 和 JSONL。",
    en: "Bamboo supports macOS on Apple Silicon, Windows x64 and Linux x64. Published downloads are shown in the downloads section at the bottom of this page and GitHub Releases; preview builds are not stable releases. No Intel Mac or Windows/Linux ARM64 packages are provided. macOS requires version 12 or later; check your chip and OS under  → About This Mac. Open local Parquet, CSV and TSV; S3/R2 support Parquet. Export a page, complete query or pivot snapshot as CSV, TSV, JSON or JSONL.",
  },
  t71: {
    zh: "文件需要上传吗？云端凭据放在哪里？",
    en: "Do files need uploading? Where are cloud credentials stored?",
  },
  t72: {
    zh: "Bamboo 没有后端服务器，不会接收或存储你的文件、SQL、查询结果或云端凭据。所有查询和数据处理都在你的电脑本地完成，应用配置也保存在本机。连接 S3 或 R2 时，由你的电脑直接按需读取你自己的云端存储；访问凭据保存在本机的系统凭据库中：macOS 钥匙串、Windows 凭据管理器或 Linux Secret Service。",
    en: "Bamboo has no backend server and does not receive or store your files, SQL, query results, or cloud credentials. All queries and data processing run locally on your computer, and app settings stay on your device. For S3 or R2, your computer reads directly from your own cloud storage on demand. Access credentials stay in your system vault: macOS Keychain, Windows Credential Manager or Linux Secret Service.",
  },
  t73: {
    zh: "打开文件后，第一条 SQL 怎么写？",
    en: "What should my first SQL query look like?",
  },
  t74: { zh: "对当前文件，输入", en: "For the current file, enter " },
  t75: {
    zh: "，点击 Run query（运行查询）即可。文件夹工作区支持跨文件查询，例如",
    en: " and click Run query. Folder workspaces support queries across files, for example ",
  },
  t76: {
    zh: "。你也可以直接预览、筛选和排序，不必先写 SQL。",
    en: ". You can also preview, filter and sort without writing SQL.",
  },
  t79: {
    zh: "会修改打开的 Parquet 文件吗？",
    en: "Will Bamboo modify the Parquet files I open?",
  },
  t80: {
    zh: "不会。Bamboo 以只读方式打开和查询 Parquet 文件，预览、筛选、排序和 SQL 查询都不会修改原文件。导出结果会创建新文件。",
    en: "No. Bamboo opens and queries Parquet files in read-only mode. Previewing, filtering, sorting and SQL queries leave the original file unchanged. Exporting results creates a new file.",
  },
  faqCloudDiffQuestion: {
    zh: "用 Bamboo 查 S3 / R2，和网页版 Parquet 查看器或在 SQL 里写 DuckDB CREATE SECRET 有什么区别？",
    en: "How is querying S3 or R2 in Bamboo different from web Parquet viewers or DuckDB CREATE SECRET?",
  },
  faqCloudDiffAnswer: {
    zh: "主要区别在跨域要求与凭据隔离模型：相比网页版查看器，Bamboo 从本机直接发起签名 HTTPS 请求，无需为 S3 / R2 存储桶配置浏览器 CORS，也不依赖中转代理（网页端即使用预签名 URL 跨域直连仍需配置桶 CORS）。相比 DuckDB CLI / Python 中的 CREATE SECRET（可手写密钥或使用 credential_chain），两者底层都支持免 CORS 的按需 HTTP Range 读取，但 Bamboo 不读取本机环境变量或 AWS Profile，也不把密钥写入 SQL 或草稿；访问凭据保存在系统凭据库（macOS 钥匙串、Windows 凭据管理器或 Linux Secret Service），DuckDB 本身拿不到云端密钥，只通过本机只读回环网关按带 ETag 校验的 Range 读取当前读取范围内授权的对象。详见",
    en: "The differences are mainly cross-origin requirements and credential isolation. Compared with browser-based viewers, Bamboo sends signed HTTPS requests directly from your computer, so you do not need S3/R2 bucket CORS rules or a relay proxy (browser fetches to presigned URLs across origins still require bucket CORS). Compared with DuckDB CREATE SECRET (which can use inline keys or credential_chain), both Bamboo and native DuckDB httpfs perform on-demand HTTP Range reads without CORS; however, Bamboo never reads ambient AWS profiles or places keys in SQL or drafts—credentials stay in your OS vault (macOS Keychain, Windows Credential Manager, or Linux Secret Service), and DuckDB never receives cloud keys, reading only scoped objects through a loopback read-only gateway with ETag-checked Range requests. See ",
  },
  faqCloudDiffLink: {
    zh: "Amazon S3 与 Cloudflare R2 工作区专题指南",
    en: "the Amazon S3 and Cloudflare R2 workspaces guide",
  },
  faqCompatQuestion: {
    zh: "遇到旧版 Parquet 的 INT96 纳秒时间戳或 SAP 导出的省略 scale DECIMAL 报错能打开吗？",
    en: "Can Bamboo open legacy INT96 nanosecond timestamps or SAP Parquet files with omitted DECIMAL scale?",
  },
  faqCompatAnswer1: {
    zh: "可以。对于省略 scale 的旧版 DECIMAL 标注（如常见 SAP 导出文件），Bamboo 按 Parquet 规范默认将省略的 scale 视为 0，在本地文件、文件夹工作区、S3 和 R2 中均可直接精确读取，并拒绝超过 38 位的精度而不静默退化为浮点数。对于旧版 INT96 时间戳，默认以 TIMESTAMP 兼容读取（保留微秒精度）；如需保留全部 9 位纳秒小数与 0001–9999 年完整日期范围，可对已打开的本地文件使用显式查询 ",
    en: "Yes. For legacy DECIMAL annotations that omit scale (such as SAP exports), Bamboo defaults omitted scale to 0 per the Parquet specification across local files, folder workspaces, S3, and R2, keeps supported values exact, and rejects precision above 38 instead of falling back to floating point. Legacy INT96 timestamps open by default as TIMESTAMP with microsecond precision; for an already-opened local file, you can preserve all 9 nanosecond digits and dates 0001–9999 with an explicit ",
  },
  faqCompatAnswer2: {
    zh: "（仅限本地文件，不提供云端精度开关）。详见文档中的",
    en: " query (local files only; no cloud precision switch). See ",
  },
  faqCompatLink: {
    zh: "INT96 精度说明",
    en: "the INT96 precision guide",
  },
  faqCompatAnd: {
    zh: "与",
    en: " and ",
  },
  faqCompatDecimalLink: {
    zh: "旧版 DECIMAL 兼容说明",
    en: "legacy DECIMAL compatibility notes in Docs",
  },
  compareKicker: {
    zh: "选型参考",
    en: "HOW IT COMPARES",
  },
  compareHeading: {
    zh: "为什么选择 Bamboo",
    en: "How Bamboo compares",
  },
  compareLead: {
    zh: "专为本地与私有云端 Parquet 的只读桌面探索而建——免建库、凭据隔离、开箱即用。",
    en: "Built for read-only desktop exploration of local and private cloud Parquet—zero database setup, isolated credentials, ready out of the box.",
  },
  compareTableAria: {
    zh: "Bamboo 与其他 Parquet 查看及查询工具的能力对比",
    en: "Capability comparison of Bamboo and alternative Parquet tools",
  },
  compareColDim: {
    zh: "能力维度",
    en: "Capability",
  },
  compareColBamboo: {
    zh: "Bamboo（原生桌面）",
    en: "Bamboo (Native desktop)",
  },
  compareColWasm: {
    zh: "浏览器 WASM 查看器",
    en: "Browser WASM viewer",
  },
  compareColCli: {
    zh: "DuckDB CLI / Python",
    en: "DuckDB CLI / Python",
  },
  compareColIde: {
    zh: "通用数据库 IDE",
    en: "General database IDE",
  },
  compareYes: {
    zh: "支持",
    en: "Supported",
  },
  compareNo: {
    zh: "不支持",
    en: "Not supported",
  },
  compareRowPreview: {
    zh: "免建库免驱动，拖入即看图形表格与结构",
    en: "Drag-and-drop visual table & schema preview with zero DB or driver setup",
  },
  compareRowScale: {
    zh: "不受浏览器内存限制，原生按需读 GB 级文件",
    en: "Native on-demand GB-scale local reads without browser memory limits",
  },
  compareRowCloud: {
    zh: "原生私有 S3 / R2 Parquet 直连（免配存储桶 CORS）",
    en: "Direct private S3 / R2 Parquet reads without bucket CORS",
  },
  compareRowSecurity: {
    zh: "系统凭据库存密钥，且与 SQL / 查询引擎隔离",
    en: "OS-vault credentials isolated from SQL & query engine",
  },
  compareRowExplore: {
    zh: "内置全量列统计、透视快照与完整结果流式导出",
    en: "Built-in full-query column stats, pivot snapshots & streaming full-result export",
  },
  compareNote: {
    zh: "按典型配置比较，✓ 表示该配置下直接满足整项能力，✕ 表示不直接提供。其中通用数据库 IDE 按已配置本地 Parquet 读取驱动、未安装额外云存储插件的桌面环境计；DuckDB CLI / Python 包含按需自动加载的官方 httpfs。",
    en: "Compares typical setups: check marks mean the full capability is directly available in that setup, and cross marks mean it is not. General database IDEs reflect a desktop setup with a local Parquet driver configured and no extra cloud-storage plugin; DuckDB CLI / Python includes official httpfs auto-loaded on demand.",
  },
  faqUpdateQuestion: {
    zh: "如何更新 Bamboo？",
    en: "How do I update Bamboo?",
  },
  faqUpdateAnswer: {
    zh: "macOS 版 Bamboo 可以在后台检查更新，有新版本时会在左下角提示。点击更新提示，按提示确认安装并重新启动即可；你也可以在「设置 → 通用」中手动检查更新。安装和重启都需要你主动确认，不会在使用过程中自动升级。更新从本项目的 GitHub Releases 获取。Windows/Linux 的「检查更新」会打开版本页面，由你手动下载和安装。",
    en: "On macOS, Bamboo can check for updates in the background and notify you in the lower-left corner. Click the update notification and follow the prompts to confirm installation and relaunch. You can also check manually in Settings → General. Installation and relaunch always require your confirmation; Bamboo will not automatically upgrade while you work. Updates come from this project's GitHub Releases. On Windows/Linux, Check for updates opens the releases page for manual download and installation.",
  },
  t81: {
    zh: "Bamboo 收费吗？遇到问题在哪里反馈？",
    en: "Is Bamboo free? Where can I give feedback?",
  },
  t82: {
    zh: "Bamboo 免费开源，采用 MIT 许可证。发现 Bug 可以到",
    en: "Bamboo is free and open source under the MIT license. Report bugs on ",
  },
  t83: {
    zh: "；使用问题、想法和建议欢迎到",
    en: "; ask questions and share ideas on ",
  },
  t84: {
    zh: "讨论。反馈时请注明应用版本、操作系统版本和重现步骤，并隐去密钥、私人路径和业务数据。",
    en: ". Include your app version, operating system version and steps to reproduce, and remove secrets, private paths and business data.",
  },
  t85: { zh: "一起，让它更好用", en: "Make it better, together" },
  t86: {
    zh: "有问题，或有个好主意？",
    en: "A question or a good idea?",
  },
  t87: {
    zh: "到 GitHub 留下你的反馈。",
    en: "Leave your feedback on GitHub.",
  },
  t88: {
    zh: "一次讨论，也可能成为 Bamboo 的下一个小进步。",
    en: "A conversation could spark Bamboo's next improvement.",
  },
  t89: {
    zh: "报告 Bug · 提交具体问题",
    en: "Report a bug · Describe a problem",
  },
  t90: { zh: "提问交流 · 分享想法", en: "Ask questions · Share ideas" },
  t91: {
    zh: "下一份数据，已经准备好了",
    en: "Ready for your next dataset",
  },
  t92: {
    zh: "免费开源。为你的数据，也为你的好奇心。",
    en: "Free and open source. For your data, and your curiosity.",
  },
  t93: { zh: "版本记录 ↗", en: "Release history ↗" },
  t94: { zh: "使用条款", en: "Terms of Use" },
  t95: { zh: "关闭 ×", en: "Close ×" },
  t96: {
    zh: "生效日期：2026 年 10 月 29 日",
    en: "Effective: October 29, 2026",
  },
  t97: {
    zh: "本条款适用于 OldPanda 维护的 Bamboo 官网及其分发的 Bamboo 应用。使用前请阅读以下说明。Bamboo 是一个用于打开和查询 Parquet 数据的开源桌面工具。",
    en: "These terms cover the Bamboo website maintained by OldPanda and the Bamboo application it distributes. Please read them before use. Bamboo is an open-source desktop tool for opening and querying Parquet data.",
  },
  t98: { zh: "1. 开源许可", en: "1. Open-source license" },
  t99: {
    zh: "Bamboo 软件按",
    en: "Bamboo software is provided under the ",
  },
  t100: {
    zh: "提供。使用、修改和分发软件的权利以该许可证为准；本条款不限制 MIT 授予的权利。第三方组件、商标及图片保留各自的许可和权利，不因 Bamboo 的开源许可而一并授权。",
    en: ". Your rights to use, modify and distribute it are governed by that license; these terms do not restrict the rights granted by MIT. Third-party components, trademarks and images retain their respective licenses and rights and are not all covered by Bamboo's license.",
  },
  t101: {
    zh: "2. 数据与使用责任",
    en: "2. Your data and responsibilities",
  },
  t102: {
    zh: "请仅打开你有权访问的文件和云存储，并遵守适用法律以及存储服务商的条款。你负责管理访问凭据、授权范围、数据备份及导出文件。云服务商可能对请求、存储和数据传输收费，相关费用由你的服务协议决定。",
    en: "Only access files and cloud storage you are authorized to use, and follow applicable laws and your storage provider's terms. You are responsible for credentials, access scopes, backups and exported files. Cloud providers may charge for requests, storage and transfers under your service agreement.",
  },
  t103: {
    zh: "3. 功能、性能与更新",
    en: "3. Features, performance and updates",
  },
  t104: {
    zh: "功能和支持范围以当前发布版本为准。文件结构、设备、缓存和网络会影响性能；网站中的测试数据并非对所有文件或环境的速度承诺。Bamboo 可以自动检查新版本，安装更新和重启始终需要你主动确认。",
    en: "Features and support depend on the installed release. File structure, hardware, caches and network affect performance; website benchmarks are not speed guarantees for every file or environment. Bamboo may check for new versions automatically, but installation and restart always require your confirmation.",
  },
  t105: { zh: "4. 按现状提供", en: "4. Provided as is" },
  t106: {
    zh: "在适用法律允许的范围内，Bamboo 按现状提供，不承诺持续可用、完全无错误或适合特定用途；软件相关的保证及责任限制以 MIT License 为准。请独立核验重要查询结果。本条款不排除法律规定不可放弃的权利或责任。",
    en: "To the extent allowed by applicable law, Bamboo is provided as is, without a promise of continuous availability, freedom from errors or suitability for a particular purpose. Software warranties and liability limitations are governed by the MIT License. Independently verify important query results. These terms do not exclude rights or liabilities that cannot legally be waived.",
  },
  t107: { zh: "5. 外部服务", en: "5. External services" },
  t108: {
    zh: "GitHub、Amazon S3、Cloudflare R2、Apple 及其他外部服务由各自运营者提供，其条款与隐私政策另行适用。列出这些服务不代表双方存在合作或背书关系。",
    en: "GitHub, Amazon S3, Cloudflare R2, Apple and other external services are operated independently, under their own terms and privacy policies. Mentioning them does not imply partnership or endorsement.",
  },
  t109: { zh: "6. 变更与联系", en: "6. Changes and contact" },
  t110: {
    zh: "条款调整会在此更新日期，新的说明不追溯削减已取得的开源许可权利。关于网站或产品的问题，请通过",
    en: "Changes will be dated here and will not retroactively reduce your existing open-source license rights. For questions about the website or product, contact the maintainer through ",
  },
  t111: { zh: "或", en: " or " },
  t112: {
    zh: "联系维护者。公开反馈中请勿附带密码、密钥或个人数据。",
    en: ". Do not post passwords, keys or personal data in public feedback.",
  },
  t113: { zh: "隐私政策", en: "Privacy Policy" },
  t114: {
    zh: "本说明描述 OldPanda 维护的 Bamboo 官网和当前 Bamboo 桌面应用如何处理信息。Bamboo 不要求注册账号，当前应用没有使用情况统计、广告追踪或自动上传诊断报告的功能。",
    en: "This notice explains how the Bamboo website maintained by OldPanda and the current desktop application handle information. Bamboo requires no account. The current application has no usage analytics, advertising tracking or automatic diagnostic-report uploads.",
  },
  t115: { zh: "1. 浏览官网", en: "1. Visiting this website" },
  t116: {
    zh: "官网不包含统计脚本、广告、追踪像素或反馈表单，也不设置追踪 Cookie。浏览器的 localStorage 仅用于保存你选择的语言与浅色或深色主题，不会由页面发送给维护者；你可以通过浏览器清除本站数据来删除这些偏好。",
    en: "The website has no analytics scripts, ads, tracking pixels or feedback form, and sets no tracking cookies. Browser localStorage remembers only your theme and language preferences; the page does not send them to the maintainer. Clear this site's browser data to remove these preferences.",
  },
  t117: {
    zh: "在线访问仍需要网络请求。网站托管商、CDN 或网络服务商可能处理 IP 地址、访问时间、请求网址、浏览器信息等常规请求元数据，用于内容交付、安全和运维；具体处理与留存取决于实际托管服务的配置和政策。这与页面是否加载统计脚本是不同的。",
    en: "Online visits still involve network requests. Hosting, CDN and network providers may process IP addresses, request times, URLs and browser information for delivery, security and operations. Processing and retention depend on the actual hosting configuration and provider policy, independently of whether the page includes analytics scripts.",
  },
  t118: {
    zh: "2. 文件、查询与本地保存",
    en: "2. Files, queries and local storage",
  },
  t119: {
    zh: "本地 Parquet、CSV、TSV 数据和 SQL 在你的设备上处理，不会上传给 Bamboo 维护者。应用会在本地保存设置、工作区路径、连接配置和 SQL 草稿；这些内容可能包含敏感信息。查询可能使用本地缓存及临时磁盘，导出结果保存在你选择的位置。异常退出后可能遗留临时数据。",
    en: "Local Parquet, CSV, TSV data and SQL are processed on your device and are not uploaded to the Bamboo maintainer. The app saves settings, workspace paths, connection configurations and SQL drafts locally; these may contain sensitive information. Queries may use local caches and temporary disk space, and exports are saved to your chosen location. Temporary data can remain after an abnormal exit.",
  },
  t120: {
    zh: "关闭工作区或卸载应用不一定清除已保存的配置、凭据、临时文件和导出结果。你可以在设置中删除不需要的云连接，并按需清理本机应用数据、系统凭据库条目和自行导出的文件。删除云连接不会删除云端对象。",
    en: "Closing a workspace or uninstalling the app does not necessarily remove saved configurations, credentials, temporary files or exports. Remove unwanted cloud connections in Settings and, as needed, clean up local app data, system credential entries and your exported files. Deleting a cloud connection does not delete cloud objects.",
  },
  t121: { zh: "3. 云存储连接", en: "3. Cloud storage connections" },
  t122: {
    zh: "只有连接你配置的 Amazon S3 或 Cloudflare R2 时，应用才会向相应服务发送经过身份验证的列举、元数据和文件读取请求。服务商会收到这些请求及必要的网络元数据，处理方式受你的云服务协议约束。文件查询在本机执行。",
    en: "Only when you connect configured Amazon S3 or Cloudflare R2 storage does the app send authenticated listing, metadata and file-read requests to that service. The provider receives those requests and necessary network metadata under your cloud service agreement. File queries execute locally.",
  },
  t123: {
    zh: "云访问凭据保存在系统凭据库：macOS 钥匙串、Windows 凭据管理器或 Linux Secret Service；连接配置和 SQL 草稿保存在本机。凭据不发送给 Bamboo 维护者。请按最小权限配置只读凭据，并在不再需要时删除连接及撤销相应授权。",
    en: "Cloud credentials stay in the system vault: macOS Keychain, Windows Credential Manager or Linux Secret Service; connection configurations and SQL drafts stay on your device. Credentials are not sent to the Bamboo maintainer. Use least-privilege, read-only credentials, and delete connections and revoke access when no longer needed.",
  },
  t124: {
    zh: "4. 版本检查和下载",
    en: "4. Update checks and downloads",
  },
  t125: {
    zh: "macOS 版默认启用自动检查更新，可在 Settings → General 中关闭。Windows/Linux 不自动检查或下载安装更新；手动检查会在浏览器中打开版本页面。检查和下载通过 HTTPS 访问 GitHub Releases 及其下载基础设施；服务方会收到 IP 地址及版本检查所需的常规 HTTP 元数据。应用不会在检查中发送文件路径、查询内容、云凭据或 Sparkle 系统概况。安装和重启须由你主动确认。",
    en: "On macOS, automatic update checks are enabled by default and can be disabled in Settings → General. Windows/Linux do not automatically check, download or install updates; a manual check opens the releases page in your browser. Checks and downloads access GitHub Releases and its download infrastructure over HTTPS. These services receive IP addresses and normal HTTP metadata needed for update checks. The app does not include file paths, query contents, cloud credentials or Sparkle system profiles in these requests. Installation and restart require your confirmation.",
  },
  t126: {
    zh: "5. 主动反馈与外部链接",
    en: "5. Feedback and external links",
  },
  t127: {
    zh: "如果你在 GitHub Issues 或 Discussions 发布反馈，维护者及其他访客可能看到你的公开账号、文字和附件；内容可能被长期保留或被他人复制。请先移除密钥、私有路径和真实业务数据。不要公开提交安全漏洞的利用细节，请先阅读仓库的",
    en: "Feedback posted on GitHub Issues or Discussions may expose your public account, text and attachments to the maintainer and other visitors. It may be retained or copied by others. Remove keys, private paths and real business data first. Do not publicly post exploit details; read the repository's ",
  },
  t128: { zh: "安全说明", en: "security guidance" },
  t129: {
    zh: "点击 GitHub、X、Apple 等外部链接后，相应网站按自己的政策处理你的访问。GitHub 下载和反馈服务适用",
    en: "Visits to GitHub, X, Apple and other external links are governed by those sites' policies. GitHub downloads and feedback are subject to the ",
  },
  t130: { zh: "GitHub 隐私声明", en: "GitHub Privacy Statement" },
  t131: {
    zh: "6. 选择、联系与变更",
    en: "6. Your choices, contact and changes",
  },
  t132: {
    zh: "你可以不连接云服务、关闭自动检查更新、清除网站语言与主题偏好，并决定是否分享反馈。对于你主动提供给维护者的信息，如需请求访问、更正或删除，请通过项目的 GitHub 联系入口发起请求；请先仅描述请求，不要公开发布敏感信息。第三方平台的记录需同时通过其提供的渠道处理。",
    en: "You can avoid cloud connections, disable automatic update checks, clear website preferences and decide whether to share feedback. To request access, correction or deletion of information you voluntarily shared with the maintainer, contact the project through GitHub. Start by describing the request without publishing sensitive details. Records held by third-party platforms also require using their own request channels.",
  },
  t133: {
    zh: "本说明随产品实际行为更新，并在此标注日期。如果今后加入统计、账号或其他数据处理功能，会先更新本说明，并在适用时提供相应告知与选择。",
    en: "This notice will be updated and dated as the product changes. If analytics, accounts or other processing are added, this notice will be updated first, with appropriate information and choices where applicable.",
  },
  period: { zh: "。", en: "." },
  a135: { zh: "Bamboo 首页", en: "Bamboo home" },
  a136: { zh: "主导航", en: "Main navigation" },
  a137: { zh: "切换至深色主题", en: "Switch to dark theme" },
  a138: { zh: "切换明暗主题", en: "Switch light or dark theme" },
  a139: { zh: "展开导航", en: "Open navigation" },
  a140: { zh: "移动导航", en: "Mobile navigation" },
  a141: { zh: "Bamboo App 真实截图", en: "Real Bamboo app screenshot" },
  a142: {
    zh: "Bamboo App 浅色界面：打开 orders.parquet，用 SQL 筛选已完成订单，按金额降序查看结果。",
    en: "Bamboo light interface: orders.parquet, fulfilled orders filtered with SQL and sorted by amount.",
  },
  a143: {
    zh: "Bamboo App 深色界面：打开 orders.parquet，用 SQL 筛选已完成订单，按金额降序查看结果。",
    en: "Bamboo dark interface: orders.parquet, fulfilled orders filtered with SQL and sorted by amount.",
  },
  a146: {
    zh: "Query 通过 Bamboo 查询本地、Amazon S3 和 Cloudflare R2 文件",
    en: "Query local, Amazon S3 and Cloudflare R2 files through Bamboo",
  },
  a147: {
    zh: "Parquet 文件打开耗时对比",
    en: "Parquet file opening times",
  },
  a148: {
    zh: "macOS 隐私与安全性真实截图：安全性区域中，被阻止的应用右侧有“仍要打开”按钮",
    en: "Actual macOS Privacy & Security screenshot in English: Open Anyway appears beside the blocked app in the Security section",
  },
  a150: { zh: "页脚导航", en: "Footer navigation" },
  a151: { zh: "关闭Terms · 使用条款", en: "Close Terms of Use" },
  a152: { zh: "关闭Privacy · 隐私政策", en: "Close Privacy Policy" },
  platformLabel: { zh: "选择电脑系统", en: "Choose your computer" },
  platformChoose: { zh: "请选择平台", en: "Choose a platform" },
  otherPlatforms: { zh: "其他平台：", en: "Other platforms:" },
  allPlatforms: { zh: "选择电脑系统：", en: "Choose your computer:" },
  downloadsHeading: { zh: "下载 Bamboo", en: "Download Bamboo" },
  packagemacosDmg: { zh: "DMG 安装包", en: "DMG installer" },
  packagewindowsSetup: { zh: "EXE 安装包", en: "EXE installer" },
  packagewindowsZip: { zh: "ZIP 便携包", en: "Portable ZIP" },
  packagelinuxDeb: { zh: "DEB 安装包", en: "DEB package" },
  packagelinuxTar: { zh: "tar.gz 便携包", en: "Portable tar.gz" },
  packageUnavailable: { zh: "尚未正式发布", en: "Not published yet" },
  macosPackageRequirements: {
    zh: "仅支持 Apple Silicon",
    en: "Apple Silicon only",
  },
  windowsPackageRequirements: {
    zh: "Windows 10/11 · 需要 WebView2",
    en: "Windows 10/11 · Requires WebView2",
  },
  linuxPackageRequirements: {
    zh: "Ubuntu 22.04 · GTK 3 / WebKitGTK 4.1",
    en: "Ubuntu 22.04 · GTK 3 / WebKitGTK 4.1",
  },
  releaseNotes: {
    zh: "版本说明与发布状态",
    en: "Release notes and availability",
  },
  windowsRequirementsTitle: { zh: "检查系统要求", en: "Check requirements" },
  windowsRequirements: {
    zh: "Windows 10/11 x64，需要 Microsoft Edge WebView2 Evergreen x64 Runtime；不提供 ARM64 或 32 位安装包。",
    en: "Windows 10/11 x64 requires Microsoft Edge WebView2 Evergreen x64 Runtime. No ARM64 or 32-bit package is provided.",
  },
  webviewLink: {
    zh: "从 Microsoft 获取 WebView2 ↗",
    en: "Get WebView2 from Microsoft ↗",
  },
  windowsInstallTitle: { zh: "安装或解压", en: "Install or extract" },
  windowsInstall: {
    zh: "运行 setup.exe 安装包，为当前用户安装；或完整解压便携 ZIP，再打开 Bamboo/bamboo.exe。请保留同目录的 extensions 和 licenses 文件夹。",
    en: "Run the setup.exe installer for the current user, or fully extract the portable ZIP and open Bamboo/bamboo.exe. Keep the extensions and licenses folders beside the executable.",
  },
  windowsLaunchTitle: { zh: "首次打开", en: "First launch" },
  windowsLaunch: {
    zh: "Windows 安装包尚未签名，可能显示 SmartScreen 警告。请先核对下载来源和版本说明；不要关闭系统保护。受管理的电脑请联系管理员。",
    en: "Windows packages are unsigned and may trigger SmartScreen. Check the download source and release notes before proceeding; keep system protection enabled. On a managed computer, contact your administrator.",
  },
  desktopCloudTitle: {
    zh: "云连接与后续更新",
    en: "Cloud connections and updates",
  },
  windowsCloud: {
    zh: "云访问凭据保存在 Windows 凭据管理器中。检查更新会打开正式版本页面，下载和安装由你手动完成。卸载前可先在 Bamboo 中删除不再需要的云连接。",
    en: "Cloud credentials stay in Windows Credential Manager. Check for updates opens the official releases page; you download and install updates manually. Remove unwanted cloud connections in Bamboo before uninstalling.",
  },
  linuxRequirementsTitle: { zh: "检查桌面环境", en: "Check your desktop" },
  linuxRequirements: {
    zh: "已在 Ubuntu 22.04 x64 验证；兼容 Debian 的桌面系统需要 GTK 3、WebKitGTK 4.1 和 libsecret。其他发行版未验证，不提供 ARM64 安装包。",
    en: "Validated on Ubuntu 22.04 x64. Compatible Debian desktops need GTK 3, WebKitGTK 4.1 and libsecret. Other distributions have not been validated; no ARM64 package is provided.",
  },
  linuxInstallTitle: { zh: "安装 DEB 或解压", en: "Install DEB or extract" },
  linuxInstall: {
    zh: "在下载目录使用以下命令安装 DEB，将文件名替换为实际下载的版本：",
    en: "In your download folder, install the DEB with this command, replacing the filename with the downloaded version:",
  },
  linuxPortable: {
    zh: "也可完整解压 tar.gz 并运行 Bamboo/bamboo。便携包不会安装系统依赖，请保留 extensions 和 licenses 文件夹。",
    en: "Alternatively, fully extract the tar.gz and run Bamboo/bamboo. The portable archive does not install system libraries. Keep the extensions and licenses folders.",
  },
  linuxLaunchTitle: {
    zh: "打开文件或连接云端",
    en: "Open files or connect to cloud",
  },
  linuxCloud: {
    zh: "本地文件可直接打开。云连接需要正在运行的用户 D-Bus 会话和已解锁的 Secret Service（例如 GNOME Keyring）；凭据库不可用时会提示错误，不会改用明文保存。",
    en: "Local files work independently. Cloud connections need an active user D-Bus session and an unlocked Secret Service, such as GNOME Keyring. Unavailable credential storage produces an error; credentials never fall back to plaintext.",
  },
  desktopUpdatesTitle: {
    zh: "后续更新与卸载",
    en: "Updates and uninstalling",
  },
  linuxUpdates: {
    zh: "检查更新会打开正式版本页面，下载和安装由你手动完成。卸载会保留设置和凭据；如不再需要，请先在 Bamboo 中删除云连接。",
    en: "Check for updates opens the official releases page; you download and install updates manually. Uninstalling keeps settings and credentials. Remove unwanted cloud connections in Bamboo first.",
  },
};

/** Documentation keeps its own searchable, shareable locale URLs. */
export const docsMetadata = {
  zh: {
    ...pageMetadata.zh,
    title: "Bamboo 文档 — 安装、打开 Parquet 与 SQL 查询",
    description:
      "Bamboo 的 macOS、Windows 和 Linux 安装指南，涵盖 Amazon S3 与 Cloudflare R2 Parquet 直连、本地 Parquet 与 CSV/TSV 读取、同工作区 DuckDB 跨文件只读 SQL、全量列统计查看、查询与透视导出，以及 INT96 时间戳与旧版 DECIMAL 兼容说明。",
  },
  en: {
    ...pageMetadata.en,
    title: "Bamboo Docs — Install, open Parquet and query with SQL",
    description:
      "Install Bamboo on macOS, Windows, or Linux. Connect directly to Amazon S3 and Cloudflare R2 Parquet, open local Parquet and CSV/TSV, run same-workspace DuckDB SQL, inspect full column statistics, export query results and pivots, and handle INT96 timestamps and legacy DECIMAL types.",
  },
};

/** Topic subpages under /[en|zh]/docs/<slug>/ with dedicated SEO metadata and llms.txt summaries. */
export const docsTopics = [
  {
    slug: "install",
    navKey: "topicInstallNav",
    summaryKey: "topicInstallCardDesc",
    llmsSummary:
      "Installers, SHA-256 checksums, macOS Apple Silicon Gatekeeper steps, Windows SmartScreen/WebView2, and Linux DEB/tar.gz with libsecret/D-Bus.",
    metadata: {
      en: {
        ...pageMetadata.en,
        title: "Install Bamboo — macOS, Windows x64 & Linux x64 Guide",
        description:
          "Download and verify Bamboo packages for macOS Apple Silicon, Windows x64 (setup EXE and portable ZIP), and Linux x64 (DEB and tar.gz), including SHA-256 checksums, Gatekeeper, SmartScreen, WebView2, and libsecret/D-Bus credential requirements.",
      },
      zh: {
        ...pageMetadata.zh,
        title: "安装 Bamboo — macOS、Windows x64 与 Linux x64 安装指南",
        description:
          "下载并校验 macOS Apple Silicon、Windows x64（EXE 安装包与便携 ZIP）和 Linux x64（DEB 与 tar.gz）安装包，含 SHA-256 校验方法、macOS Gatekeeper 首次打开、Windows SmartScreen/WebView2 及 Linux libsecret/D-Bus 说明。",
      },
    },
  },
  {
    slug: "cloud-s3-r2",
    navKey: "topicCloudNav",
    summaryKey: "topicCloudCardDesc",
    llmsSummary:
      "Read-only Amazon S3 IAM policy template, Cloudflare R2 Object Read keys and jurisdiction endpoints, CORS-free desktop direct access, OS vault isolation, loopback gateway, and 64 MiB range cache.",
    metadata: {
      en: {
        ...pageMetadata.en,
        title: "Amazon S3 & Cloudflare R2 Parquet Workspaces — Bamboo Docs",
        description:
          "Connect read-only Amazon S3 and Cloudflare R2 Parquet workspaces in Bamboo with a least-privilege IAM policy template, R2 Object Read keys and jurisdiction endpoints, CORS-free desktop direct reads, OS credential vault isolation, loopback gateway, and 64 MiB range caching.",
      },
      zh: {
        ...pageMetadata.zh,
        title: "Amazon S3 与 Cloudflare R2 Parquet 工作区 — Bamboo 文档",
        description:
          "在 Bamboo 中配置只读 Amazon S3 与 Cloudflare R2 Parquet 工作区，含最小权限只读 IAM Policy JSON 模板、R2 Object Read 密钥与司法辖区 Endpoint、免 CORS 桌面直连架构、系统凭据库与本机只读网关隔离及 64 MiB 分块缓存机制。",
      },
    },
  },
  {
    slug: "sql-analysis",
    navKey: "topicSqlNav",
    summaryKey: "topicSqlCardDesc",
    llmsSummary:
      "Same-workspace DuckDB SQL (up to 32 distinct workspace files per query, with active file data counted separately; no implicit data in an independent workspace; local Parquet/CSV/TSV joins), exact full-query column statistics and pivots, streaming atomic CSV/TSV/JSON/JSONL exports, and local query history.",
    metadata: {
      en: {
        ...pageMetadata.en,
        title: "DuckDB SQL, Column Stats, Pivots & Export — Bamboo Docs",
        description:
          "Run read-only DuckDB SQL referencing up to 32 distinct workspace files per query (active file data counted separately; no implicit data in an independent workspace) across Parquet and local CSV/TSV, compute unsampled full-query column statistics and exportable pivots, stream atomic CSV/TSV/JSON/JSONL exports, and organize private local query history.",
      },
      zh: {
        ...pageMetadata.zh,
        title: "DuckDB SQL、列统计、透视与导出 — Bamboo 文档",
        description:
          "在单个工作区内用只读 DuckDB SQL 跨文件查询（每条 SQL 最多引用 32 个不同的 workspace 文件，活动文件 data 另计；独立工作区无隐式 data；支持 Parquet 与本地 CSV/TSV 联合），运行不采样的全量列统计与可导出透视快照，支持 CSV/TSV/JSON/JSONL 流式原子导出及本地私有查询记录。",
      },
    },
  },
  {
    slug: "parquet-compatibility",
    navKey: "topicCompatNav",
    summaryKey: "topicCompatCardDesc",
    llmsSummary:
      "Native compatibility fix for SAP Parquet files omitting DECIMAL scale, INT96 default microseconds vs local int96_as='struct' nanoseconds (0001–9999), exact 64-bit integers, and rejecting DECIMAL precision above 38.",
    metadata: {
      en: {
        ...pageMetadata.en,
        title:
          "Parquet Compatibility: SAP DECIMAL & INT96 Timestamps — Bamboo Docs",
        description:
          "How Bamboo handles SAP Parquet exports with omitted DECIMAL scale, legacy INT96 timestamps (default microseconds vs explicit local int96_as='struct' nanoseconds for 0001–9999), exact 64-bit integers, and rejecting DECIMAL precision above 38.",
      },
      zh: {
        ...pageMetadata.zh,
        title: "Parquet 兼容性：SAP DECIMAL 与 INT96 时间戳 — Bamboo 文档",
        description:
          "了解 Bamboo 对 SAP 导出 Parquet 省略 DECIMAL scale 的原生兼容修复、INT96 默认微秒与本地 int96_as='struct'（0001–9999 年全纳秒）方案、64 位整数与 38 位以内 DECIMAL 精确处理，以及超过 38 位精度时的拒绝边界。",
      },
    },
  },
];

Object.assign(translations, {
  docsLabel: {
    zh: "使用文档",
    en: "DOCUMENTATION",
  },
  docsTitle: {
    zh: "从安装到你的第一条 SQL",
    en: "From install to your first SQL query",
  },
  docsIntro: {
    zh: "安装 Bamboo，连接你的数据，再用只读 SQL 探索。查询在你的电脑上执行。",
    en: "Install Bamboo, connect your data, and explore with read-only SQL. Queries run on your computer.",
  },
  docsContents: {
    zh: "文档目录",
    en: "On this page",
  },
  docsNav01: {
    zh: "下载安装",
    en: "Download & install",
  },
  docsNav02: {
    zh: "打开数据",
    en: "Open your data",
  },
  docsNav03: {
    zh: "SQL 语法使用",
    en: "Use SQL",
  },
  docsJumpINT96: {
    zh: "INT96 时间精度",
    en: "INT96 precision",
  },
  docsJumpDecimal: {
    zh: "旧版 DECIMAL 兼容",
    en: "Legacy DECIMAL",
  },
  docsStep1: {
    zh: "01 / 开始使用",
    en: "01 / GET STARTED",
  },
  docsInstallTitle: {
    zh: "下载安装",
    en: "Download & install",
  },
  docsInstallLead: {
    zh: "选择目标电脑的系统与芯片。下面的链接来自官网同一份正式版本清单。",
    en: "Choose your computer’s OS and architecture. These links use the same stable-release catalog as the homepage.",
  },
  docsMacRequirements: {
    zh: "仅提供 Apple Silicon（M 系列）安装包。最低 macOS 版本因安装包而异，请参阅安装说明。",
    en: "Packages are for Apple Silicon (M series). Check the installation guide for the minimum macOS version of your package.",
  },
  docsMacStep1: {
    zh: "在「关于本机」确认芯片与 macOS 版本，再下载 DMG。",
    en: "Check your chip and macOS version in About This Mac, then download the DMG.",
  },
  docsMacStep2: {
    zh: "双击 DMG，将 Bamboo 拖入 Applications（应用程序），然后推出安装磁盘。",
    en: "Open the DMG, drag Bamboo into Applications, then eject the installer disk.",
  },
  docsMacStep3: {
    zh: "从「应用程序」打开 Bamboo。首次启动后选择「打开数据」。",
    en: "Open Bamboo from Applications. Choose Open data to begin.",
  },
  docsMacBlocked: {
    zh: "首次启动被 macOS 拦截？",
    en: "Blocked by macOS on first launch?",
  },
  docsMacWarning: {
    zh: "当前安装包尚未经过 Apple 公证。若提示无法验证开发者，先确认下载来自本页链接的官方 GitHub Release，尝试打开一次，再到「系统设置 → 隐私与安全性」选择「仍要打开」并确认。",
    en: "The current package is not Apple-notarized. If macOS cannot verify the developer, first confirm the download came from the official GitHub Release linked here. Attempt to open it, then choose Open Anyway in System Settings → Privacy & Security and confirm.",
  },
  docsMacDanger: {
    zh: "若提示会损坏电脑或文件已损坏，请停止并重新下载；持续出现问题时提交 Issue。无需关闭系统安全保护。",
    en: "If macOS says the app will damage your computer or is damaged, stop and download it again. Report persistent problems. Keep system security protections enabled.",
  },
  docsAppleHelp: {
    zh: "Apple 官方说明 ↗",
    en: "Apple’s opening guidance ↗",
  },
  docsWindowsRequirements: {
    zh: "Windows 10/11 · x64；需要 Microsoft Edge WebView2 Evergreen x64 Runtime。不提供 Windows ARM64 包。",
    en: "Windows 10/11 · x64; requires Microsoft Edge WebView2 Evergreen x64 Runtime. No Windows ARM64 package is available.",
  },
  docsWindowsStep1: {
    zh: "推荐下载 EXE 安装器，运行后按提示安装到当前用户。",
    en: "Download the EXE installer and follow the prompts to install for the current user.",
  },
  docsWindowsStep2: {
    zh: "若使用 ZIP 便携包，完整解压后运行 Bamboo/bamboo.exe；保留旁边的 extensions 和 licenses 文件夹。",
    en: "For the portable ZIP, extract the entire archive and run Bamboo/bamboo.exe. Keep the extensions and licenses folders beside it.",
  },
  docsWindowsStep3: {
    zh: "若缺少 WebView2，从下方 Microsoft 官方页面安装 x64 Runtime，再打开 Bamboo。",
    en: "If WebView2 is missing, install the x64 Runtime from Microsoft using the link below, then open Bamboo.",
  },
  docsWebView: {
    zh: "下载 Microsoft WebView2 ↗",
    en: "Download Microsoft WebView2 ↗",
  },
  docsWindowsSigning: {
    zh: "当前 Windows 包未签名，可能显示 SmartScreen 提示。核对下载来源和版本说明；企业管理的电脑请联系管理员，保持系统保护开启。",
    en: "Current Windows packages are unsigned and may trigger SmartScreen. Check the source and release notes. On a managed computer, contact your administrator; keep system protection enabled.",
  },
  docsLinuxRequirements: {
    zh: "x64 桌面环境；已验证 Ubuntu 22.04，需要 GTK 3、WebKitGTK 4.1 和 libsecret。其他发行版的兼容性未验证，不提供 ARM64 包。",
    en: "x64 desktop; validated on Ubuntu 22.04 with GTK 3, WebKitGTK 4.1 and libsecret. Other distributions are unverified. No ARM64 package is available.",
  },
  docsLinuxDeb: {
    zh: "在下载目录安装 DEB，包管理器会处理可用的依赖：",
    en: "Install the DEB from your download directory; the package manager resolves available dependencies:",
  },
  docsLinuxTar: {
    zh: "也可以解压 tar.gz 并运行 Bamboo/bamboo。便携包不会安装系统依赖，需要先准备相同的桌面库。",
    en: "Alternatively, extract the tar.gz and run Bamboo/bamboo. The portable archive does not install system dependencies; prepare the same desktop libraries first.",
  },
  docsLinuxVault: {
    zh: "连接云存储还需要活动的用户 D-Bus 会话和已解锁的 Secret Service（例如 GNOME Keyring）。凭据库不可用时，本地文件仍可使用。",
    en: "Cloud connections also need an active user D-Bus session and an unlocked Secret Service, such as GNOME Keyring. Local files remain usable when the credential vault is unavailable.",
  },
  docsUpdatesTitle: {
    zh: "后续更新",
    en: "Keeping Bamboo up to date",
  },
  docsUpdates: {
    zh: "macOS 可每小时自动检查更新，也可以在「设置 → 通用」手动检查；安装和重启始终由你确认。Windows/Linux 的「检查更新」会打开 Releases 页面，由你下载安装。",
    en: "macOS can check hourly, or you can check manually in Settings → General. Installation and relaunch always require your confirmation. On Windows/Linux, Check for updates opens Releases for manual download and installation.",
  },
  docsReleaseNotes: {
    zh: "版本说明与校验文件 ↗",
    en: "Release notes and checksum files ↗",
  },
  docsStep2: {
    zh: "02 / 连接数据",
    en: "02 / CONNECT YOUR DATA",
  },
  docsOpenTitle: {
    zh: "打开本地或云端文件",
    en: "Open local or cloud files",
  },
  docsPrivacy: {
    zh: "Bamboo 没有接收你数据的后端服务器。本地文件、SQL 和查询处理留在你的电脑上；云端数据由你的电脑直接从所配置的 S3 或 R2 按需读取。",
    en: "Bamboo has no backend that receives your data. Local files, SQL and query processing stay on your computer; your computer reads cloud data directly from the configured S3 or R2 storage as needed.",
  },
  docsLocalTitle: {
    zh: "本地文件与文件夹",
    en: "Local files and folders",
  },
  docsLocalStep1: {
    zh: "点击「打开数据 → 本机 → 打开文件」，选择 .parquet、.csv 或 .tsv 文件；也可将文件拖入欢迎页的放置区域。",
    en: "Choose Open data → This computer → Open file and select a .parquet, .csv or .tsv file, or drag a file into the welcome page’s drop area.",
  },
  docsLocalStep2: {
    zh: "打开文件后，在「探索数据」查看预览，在「结构」查看列名与类型。当前文件在 SQL 中叫 data。",
    en: "After opening a file, use Explore Data for the preview and Schema for column names and types. The active file is called data in SQL.",
  },
  docsLocalStep3: {
    zh: "要查询多个文件，选择「打开数据 → 本机 → 打开文件夹」。展开侧栏目录，或点击工作区名称进入独立 SQL 编辑器。",
    en: "For multiple files, choose Open data → This computer → Open folder. Expand directories in the sidebar, or click the workspace name to enter its own SQL editor.",
  },
  docsRestore: {
    zh: "重新启动或升级后，已打开的工作区、独立文件和活动选择会恢复。主动关闭的项目不会自动重开；暂时离线或无权限的记录会保留。恢复时只预览数据，不会自动运行历史 SQL。",
    en: "Open workspaces, independent files and the active selection persist across restarts and upgrades. Explicitly closed items stay closed; temporarily offline or inaccessible entries are retained. Restoration previews data without automatically running historical SQL.",
  },
  docsCloudTitle: {
    zh: "云端连接",
    en: "Cloud connections",
  },
  docsCloudIntro: {
    zh: "从「打开数据 → 云存储」选择提供商。「测试并连接」会打开工作区；在「设置 → 云连接」添加并保存的连接，可以稍后再打开。",
    en: "Choose a provider under Open data → Cloud storage. Test & connect opens a workspace. Connections added and saved in Settings → Cloud connections can be opened later.",
  },
  docsS3Step1: {
    zh: "选择 Amazon S3，填写存储桶所在 AWS Region、Bucket 和可选的 Prefix。Prefix 是桶内目录前缀，不是完整 s3:// 地址。",
    en: "Select Amazon S3 and enter the bucket’s AWS Region, Bucket and optional Prefix. Prefix is a folder prefix inside the bucket, not a full s3:// URL.",
  },
  docsS3Step2: {
    zh: "填写 Access Key ID 与 Secret Access Key；使用临时凭据时，同时填写对应的 Session Token。",
    en: "Enter Access Key ID and Secret Access Key. For temporary credentials, also enter the matching Session Token.",
  },
  docsS3Step3: {
    zh: "选择「测试并连接」。在工作区展开目录，点击 Parquet 文件即可预览；也可直接查询同工作区内的文件。",
    en: "Choose Test & connect. Expand folders in the workspace and click a Parquet file to preview it, or query files in that workspace directly.",
  },
  docsS3Permissions: {
    zh: "凭据至少需要目标范围的 s3:ListBucket 和 s3:GetObject；KMS 加密对象还可能需要相应密钥权限。临时凭据过期后需手动更新。Bamboo 不读取 AWS CLI profile 或自动刷新 SSO/STS 凭据。",
    en: "Credentials need s3:ListBucket and s3:GetObject for the intended scope; KMS-encrypted objects may need key permissions too. Update temporary credentials after expiry. Bamboo does not read AWS CLI profiles or automatically refresh SSO/STS credentials.",
  },
  docsR2Step1: {
    zh: "在 Cloudflare 为目标存储桶创建「Object Read only」凭据，取得 Access Key ID、Secret Access Key 和该桶的 HTTPS S3 endpoint。",
    en: "In Cloudflare, create Object Read only credentials for the intended bucket. Obtain the Access Key ID, Secret Access Key and that bucket’s HTTPS S3 endpoint.",
  },
  docsR2Step2: {
    zh: "选择 Cloudflare R2，填写 endpoint、Bucket、可选 Prefix 及两项密钥。使用控制台提供的 endpoint，包含需要的区域/司法辖区部分。",
    en: "Select Cloudflare R2 and enter the endpoint, Bucket, optional Prefix and both keys. Use the endpoint shown in the dashboard, including any required jurisdiction component.",
  },
  docsR2Step3: {
    zh: "选择「测试并连接」，再从工作区打开文件。这里需要 S3 访问密钥，不是 Cloudflare 通用 API Token。",
    en: "Choose Test & connect, then open a file from the workspace. Use S3 access keys here, not a general Cloudflare API token.",
  },
  docsR2Help: {
    zh: "Cloudflare R2 凭据说明 ↗",
    en: "Cloudflare R2 credential guide ↗",
  },
  docsCloudVault: {
    zh: "凭据保存到系统凭据库：macOS 钥匙串、Windows Credential Manager 或 Linux Secret Service。编辑连接时，所有凭据字段留空可保留现有凭据；更换时提供完整的新凭据。",
    en: "Credentials are stored in macOS Keychain, Windows Credential Manager or Linux Secret Service. When editing, leave all credential fields blank to keep them; supply the complete new credential set to replace them.",
  },
  docsCloudClose: {
    zh: "关闭工作区会保留连接配置。删除连接需要确认，只移除本机保存的配置和凭据，不会删除云端文件。修改桶、前缀或 endpoint 前先关闭工作区。",
    en: "Closing a workspace keeps its connection. Deleting a connection requires confirmation and removes saved local configuration and credentials, not cloud files. Close the workspace before changing the bucket, prefix or endpoint.",
  },
  docsCloudTroubleTitle: {
    zh: "连接失败时检查什么？",
    en: "If a connection fails",
  },
  docsCloudTrouble: {
    zh: "检查 Region/endpoint、桶名、Prefix、读取权限、Session Token 是否过期，以及系统凭据库是否已解锁。Bamboo 仅提供读取与本地导出，不上传、重命名或删除云端对象。排序、聚合和 JOIN 仍可能读取大量远程数据。",
    en: "Check the Region/endpoint, bucket, Prefix, read permissions, expired Session Tokens and whether the system vault is unlocked. Bamboo reads and exports locally; it does not upload, rename or delete cloud objects. Sorting, aggregation and joins can still read substantial remote data.",
  },
  docsStep3: {
    zh: "03 / 探索数据",
    en: "03 / EXPLORE YOUR DATA",
  },
  docsSQLTitle: {
    zh: "SQL 语法使用",
    en: "Use SQL",
  },
  docsSQLLead: {
    zh: "Bamboo 使用 DuckDB SQL 的只读查询能力。下面的订单字段和文件名为示例，请替换为你的实际数据。",
    en: "Bamboo uses DuckDB SQL for read-only queries. The order fields and filenames below are examples; replace them with your own data.",
  },
  docsRun: {
    zh: "输入 SQL 后点击「运行查询」，或按 ⌘ Enter（macOS）/ Ctrl Enter（Windows、Linux）。可以在运行过程中取消。",
    en: "Enter SQL and click Run query, or press ⌘ Enter on macOS / Ctrl Enter on Windows and Linux. You can cancel a running query.",
  },
  docsFileSQL: {
    zh: "查询当前文件",
    en: "Query the active file",
  },
  docsDataAlias: {
    zh: "打开一个文件后，data 指向该文件。仅选中工作区、没有打开文件时，请使用下一节的 workspace 引用。",
    en: "After opening a file, data refers to it. In the workspace editor without an active file, use the workspace references in the next section.",
  },
  docsNulls: {
    zh: "字符串用单引号，列名用双引号。NULL 使用 IS NULL / IS NOT NULL 判断，空字符串使用 = ''；二者不同。",
    en: "Use single quotes for strings and double quotes for identifiers. Test NULL with IS NULL / IS NOT NULL, and empty text with = ''; they are different values.",
  },
  docsAggregate: {
    zh: "分组与聚合",
    en: "Group and aggregate",
  },
  docsWorkspaceSQL: {
    zh: "同一工作区内跨文件查询",
    en: "Query files in one workspace",
  },
  docsWorkspaceRefs: {
    zh: '使用 workspace."相对路径.parquet"，保留扩展名和子目录。文件不必先在侧栏打开；「工作区表」可把已发现的文件名插入光标处。每条查询限同一工作区，最多引用 32 个不同的 workspace 文件，活动文件 data 另计；独立工作区无隐式 data。',
    en: 'Use workspace."relative/path.parquet", including the extension and subdirectories. Files do not need to be opened first. Workspace tables inserts discovered table names at your cursor. Each query stays within one workspace and can reference up to 32 distinct workspace files, with the active file data counted separately; independent workspaces have no implicit data alias.',
  },
  docsWorkspaceScope: {
    zh: "同样的引用语法适用于本地文件夹、S3 和 R2 工作区。不能在一条查询里跨越独立工作区，也不能用 ../、任意路径或 URL 读取未授权文件。",
    en: "The same references work in local folder, S3 and R2 workspaces. A query cannot cross independent workspaces or use ../, arbitrary paths or URLs to access unauthorized files.",
  },
  docsCTETitle: {
    zh: "用 CTE 组织查询",
    en: "Organize a query with a CTE",
  },
  docsResultsTitle: {
    zh: "结果、导出与边界",
    en: "Results, export and limits",
  },
  docsResults: {
    zh: "列很多时，预览页行数可能自动减少，所有列仍可横向滚动。「导出」可选当前页或完整结果，支持 CSV、TSV、JSON、JSONL。完整导出重新执行最后成功查询，保留筛选、排序和列投影，显示进度并可取消；不覆盖已有文件，失败时不发布不完整文件。",
    en: "Wide previews may reduce rows per page; all columns remain available by horizontal scrolling. Export offers the current page or complete result in CSV, TSV, JSON and JSONL. Complete export reruns the last successful query with its filter, sorting and projection, shows progress and supports cancellation. Existing files are never overwritten; failed exports are not published as complete files.",
  },
  docsExportFormats: {
    zh: "JSON 保留列名、类型及字符串/NULL 行值。JSONL 首行为列元数据，之后每行为一个 row 数组记录。精确数字以字符串传递，不经 JavaScript 浮点数。CSV/TSV 为公式样式的文本加单引号保护，但 NULL 和空文本均为空字段；需保留这种区别时选择 JSON/JSONL。",
    en: "JSON retains column names/types and string-or-null row values. JSONL begins with column metadata, followed by one row-array record per line. Exact numeric values travel as strings, without JavaScript floating-point conversion. CSV/TSV prefix formula-like text with an apostrophe; NULL and empty text both become empty fields. Choose JSON/JSONL to preserve that distinction.",
  },
  docsTextTitle: {
    zh: "CSV/TSV 读取选项",
    en: "CSV/TSV reading options",
  },
  docsTextOptions: {
    zh: "支持本地 UTF-8 CSV/TSV，包括 BOM、引号内分隔符和多行字段；云端本轮仍仅支持 Parquet。默认将首条记录作为表头并保留文本值，可在「读取选项」选择分隔符、关闭表头或启用保守类型推断。选项按文件保存，也适用于工作区查询。无表头文件请关闭表头，以免首行被解释为列名。",
    en: "Local UTF-8 CSV/TSV supports a BOM, quoted delimiters and multiline fields; cloud input remains Parquet-only. Defaults use the first record as headers and preserve values as text. Reading options let you choose a delimiter, disable headers or enable conservative type inference. Options persist per file and apply to workspace queries. Disable headers for headerless files so the first record is treated as data.",
  },
  docsTextTypes: {
    zh: "CSV 默认自动检测分隔符，TSV 默认制表符；空字段为 NULL，带引号的空文本保持为空字符串。推断仅尝试布尔、整数和日期，可能改变前导零；精确小数和时间文本可在 SQL 中显式 CAST。非法 UTF-8、格式错误或超出记录预算会报错，不静默跳行。不支持 Excel/JSON 输入、其他编码或通过任意路径调用 CSV reader。",
    en: "CSV detects its delimiter by default; TSV uses tabs. Empty fields are NULL, while quoted empty text stays an empty string. Inference tries booleans, integers and dates and may remove leading zeros; explicitly CAST precise decimals or time text in SQL. Invalid UTF-8, malformed input or records exceeding the budget fail visibly instead of skipping rows. Excel/JSON input, other encodings and arbitrary-path CSV reader calls are not supported.",
  },
  docsAnalysisTitle: {
    zh: "按需列统计与透视",
    en: "On-demand column statistics and pivots",
  },
  docsAnalysis: {
    zh: "成功查询后点击「分析」，选择列并主动计算总行数、NULL 数、不同非 NULL 值、最小/最大值和频次最高的 20 个值。使用完整查询及其筛选，保留 SQL LIMIT，不受预览页码限制，不进行采样。超过 10,000 个不同非 NULL 值会报错，可先筛选查询。",
    en: "After a successful query, choose Analyze, select a column and request total rows, NULL counts, distinct non-NULL values, min/max and the 20 most frequent values. Analysis uses the complete query and filter, retains SQL LIMIT, and ignores preview pagination. It never samples. More than 10,000 distinct non-NULL values produces an error; filter the query first.",
  },
  docsPivot: {
    zh: "透视可选一个分组维度和 COUNT/SUM/AVG/MIN/MAX 指标，完整结果最多 1,000 组、4 MiB 值文本；超限报错，不静默截断。COUNT 计入 NULL 行，其他聚合遵循 DuckDB 语义；AVG 可返回浮点值。文本数字先 CAST。点击「导出透视结果」保存独立快照，不替换原查询预览或导出目标。",
    en: "Choose one grouping dimension and COUNT/SUM/AVG/MIN/MAX metric for a pivot. Complete results allow up to 1,000 groups and 4 MiB of value text; exceeding either limit fails without silent truncation. COUNT includes NULL rows; other aggregates follow DuckDB semantics and AVG may return floating-point values. CAST text numbers first. Export pivot saves its independent snapshot without replacing the normal query preview or export target.",
  },
  docsAnalysisSources: {
    zh: "完整导出与分析会重新读取数据源，外部修改可能影响结果，不是预览时源字节的事务快照。内存、临时磁盘、超时和只读路径范围继续生效；可点击取消或按 Escape 中止分析。",
    en: "Complete export and analysis read sources again, so external changes may affect results; they are not transactional copies of the preview's source bytes. Memory, temporary disk, timeout and read-only path scopes still apply. Cancel or Escape interrupts analysis.",
  },
  docsDisplayTitle: {
    zh: "字号与缩放",
    en: "Text size and zoom",
  },
  docsDisplay: {
    zh: "在「设置 → 通用」调整应用缩放（75%–200%）与数据字号（12–20 px），点击应用或重置。SQL 字号比数据字号大 1 px。偏好会在重启后恢复；高缩放下可在设置和表格内部滚动，使用 Tab 导航。",
    en: "In Settings → General, set app zoom (75–200%) and data text size (12–20 px), then apply or reset. SQL text is one pixel larger than data text. Preferences restore after restart. At high zoom, scroll inside settings and tables and use Tab to navigate.",
  },
  docsSQLLimits: {
    zh: "支持 SELECT、WITH、JOIN、UNION、聚合与窗口函数。写入、建表、COPY、PRAGMA、安装扩展及多语句执行受限制。查询不会修改源文件。内存、临时磁盘和超时可在「设置 → 性能」调整；LIMIT 不保证排序或聚合只读取少量数据。",
    en: "SELECT, WITH, JOIN, UNION, aggregates and window functions are supported. Writes, table creation, COPY, PRAGMA, extension installation and multi-statement execution are restricted. Queries do not modify source files. Adjust memory, temporary disk and timeout in Settings → Performance; LIMIT does not guarantee a small scan for sorting or aggregation.",
  },
  docsINT96Title: {
    zh: "INT96：保留纳秒精度",
    en: "INT96: preserve nanosecond precision",
  },
  docsINT96Default: {
    zh: "某些旧 Parquet 文件使用 INT96 存储时间。默认读取仍返回 TIMESTAMP，保留现有日期函数、比较和运算，但只保留微秒：",
    en: "Some older Parquet files store timestamps as INT96. Default reads retain TIMESTAMP compatibility with date functions, comparisons and arithmetic, but keep only microseconds:",
  },
  docsINT96Loss: {
    zh: "默认结果的导出也遵循这个精度。读完再 CAST 为 TIMESTAMP_NS 无法恢复已经截断的三位。现代 INT64 时间列保持自身原有类型与精度。",
    en: "Exports of the default result have the same precision. Casting an already-read value to TIMESTAMP_NS cannot recover the three lost digits. Modern INT64 timestamp columns keep their existing types and precision.",
  },
  docsINT96Opt: {
    zh: "需要完整精度时，先打开本地文件，再通过以下显式查询读取。将示例路径替换成该文件的绝对规范路径；Windows 路径可使用 C:/Data/file.parquet。",
    en: "For full precision, first open the local file, then use the explicit query below. Replace the example path with that file’s absolute canonical path; on Windows, a path can use C:/Data/file.parquet.",
  },
  docsINT96Struct: {
    zh: '只有这条显式查询会把 INT96 列返回为 STRUCT(date DATE, "time" TIME_NS)，同时保留 0001–9999 年范围、九位小数和 NULL。默认 data / workspace 视图不会改变。',
    en: 'Only this explicit query returns INT96 as STRUCT(date DATE, "time" TIME_NS), preserving dates from 0001–9999, all nine fractional digits and NULL. Default data / workspace views remain unchanged.',
  },
  docsINT96Fields: {
    zh: "把 stamp 替换成实际 INT96 列名。日期与时间子字段可分别查询和排序；普通 timestamp 函数需要有意识地转换，转换时需自行确认精度与日期范围。",
    en: "Replace stamp with your INT96 column name. Query or sort its date and time fields separately. Ordinary timestamp functions require an intentional conversion; check the resulting precision and date range.",
  },
  docsINT96Scope: {
    zh: "这一方法仅适用于已打开、获准读取的本地文件，不提供云端高精度开关，也不允许访问任意 URL。精确查询的结果页可直接导出。单独使用 int96_as='timestamp_ns' 不是全日期范围的替代方案，超出范围的日期可能变为 infinity。",
    en: "This recipe is for an already-opened, authorized local file. It does not add a cloud precision switch or allow arbitrary URLs. Export the explicit query’s result page to keep its precision. int96_as='timestamp_ns' is not a full-range alternative: out-of-range dates can become infinity.",
  },
  docsDecimalTitle: {
    zh: "旧版 DECIMAL：省略 scale 兼容",
    en: "Legacy DECIMAL: omitted scale compatibility",
  },
  docsDecimalBody: {
    zh: "部分旧版 Parquet 文件（如常见 SAP 导出）的 DECIMAL 标注只指定了 precision 而省略了 scale。Bamboo 按 Parquet 规范将省略的 scale 视为 0，在本地文件、文件夹工作区、Amazon S3 和 Cloudflare R2 中均可直接精确读取；仍保留 precision/scale 与物理类型容量校验，拒绝超过 38 位的精度而不静默退化为浮点数。支持范围内的十进制数在引擎、IPC 与 JSON/JSONL 导出中保持精确字符串。",
    en: "Some legacy Parquet files (such as SAP exports) declare DECIMAL with a precision while omitting scale. Following the Parquet specification, Bamboo defaults an omitted scale to 0 across local files, folder workspaces, Amazon S3, and Cloudflare R2, retains precision/scale and physical-type capacity validation, and rejects precision above 38 instead of silently falling back to floating point. Supported decimals remain exact strings through the engine, IPC, and JSON/JSONL export.",
  },
  docsDuckDB: {
    zh: "DuckDB SQL 参考 ↗",
    en: "DuckDB SQL reference ↗",
  },
  docsCompatibility: {
    zh: "Bamboo 类型兼容说明 ↗",
    en: "Bamboo type compatibility ↗",
  },
  docsNav: {
    zh: "文档",
    en: "Docs",
  },
  docsTopicsEyebrow: {
    zh: "专题文档",
    en: "TOPIC GUIDES",
  },
  docsTopicsHeading: {
    zh: "按专题深入查看",
    en: "Explore by topic",
  },
  docsTopicsLead: {
    zh: "下方保留快速开始全文；需要完整策略模板、架构边界或排障细节时，可直接进入对应专题页。",
    en: "The quick-start reference stays below; open a dedicated guide for full policy templates, architecture details, and compatibility boundaries.",
  },
  docsReadTopic: {
    zh: "阅读专题指南 →",
    en: "Read guide →",
  },
  docsBreadcrumbAria: {
    zh: "面包屑导航",
    en: "Breadcrumb",
  },
  docsAllGuides: {
    zh: "所有专题",
    en: "All guides",
  },
  docsOverviewLink: {
    zh: "文档总览（快速开始）",
    en: "Docs overview (Quick start)",
  },
  docsRelatedTitle: {
    zh: "相关专题文档",
    en: "Related topic guides",
  },
  topicInstallNav: {
    zh: "三平台安装与校验",
    en: "Installation & Verification",
  },
  topicInstallCardDesc: {
    zh: "macOS Apple Silicon、Windows x64 与 Linux x64 安装包、SHA-256 校验、Gatekeeper、SmartScreen、WebView2 与 libsecret 说明。",
    en: "Packages for macOS Apple Silicon, Windows x64, and Linux x64, SHA-256 verification, Gatekeeper, SmartScreen, WebView2, and libsecret/D-Bus.",
  },
  topicCloudNav: {
    zh: "Amazon S3 与 Cloudflare R2",
    en: "Amazon S3 & Cloudflare R2",
  },
  topicCloudCardDesc: {
    zh: "最小权限只读 IAM Policy JSON 模板、R2 Object Read 密钥与司法辖区 Endpoint、免 CORS 架构、本机只读网关与 64 MiB 分块缓存。",
    en: "Least-privilege read-only IAM policy JSON, R2 Object Read keys and jurisdiction endpoints, CORS-free desktop reads, loopback gateway, and 64 MiB range cache.",
  },
  topicSqlNav: {
    zh: "工作区 SQL、分析与导出",
    en: "Workspace SQL, Analysis & Export",
  },
  topicSqlCardDesc: {
    zh: "data 与 workspace 跨文件查询（最多 32 个 workspace 文件，data 另计）、不采样列统计与透视快照、四格式流式原子导出及本地私有查询记录。",
    en: "data vs workspace queries (up to 32 workspace files plus active data), unsampled column stats and pivots, streaming atomic CSV/TSV/JSON/JSONL exports, and local query history.",
  },
  topicCompatNav: {
    zh: "Parquet 兼容性与精确数值",
    en: "Parquet Compatibility & Exact Values",
  },
  topicCompatCardDesc: {
    zh: "SAP 导出省略 scale DECIMAL 原生兼容修复、INT96 微秒与 int96_as='struct' 全纳秒方案、64 位整数与超过 38 位精度拒绝边界。",
    en: "Native fix for SAP Parquet omitted DECIMAL scale, INT96 microseconds vs int96_as='struct' nanoseconds (0001–9999), exact 64-bit integers, and >38 precision rejection.",
  },

  // --- Topic 1: Install ---
  instEyebrow: {
    zh: "文档 / 安装与校验",
    en: "DOCS / INSTALLATION",
  },
  instTitle: {
    zh: "在 macOS、Windows x64 与 Linux x64 上安装 Bamboo",
    en: "Install Bamboo on macOS, Windows x64, and Linux x64",
  },
  instLede: {
    zh: "三平台共 5 种正式安装包，全部来自 GitHub Releases 同一份已验证清单。支持 SHA-256 校验，无 Intel Mac 或 Windows/Linux ARM64 包。",
    en: "Five official packages across three desktop platforms, built from the same verified GitHub Releases catalog. Verify every download with SHA-256; Intel Macs and Windows/Linux ARM64 builds are not provided.",
  },
  instTocPackages: {
    zh: "安装包与系统要求",
    en: "Packages & requirements",
  },
  instTocChecksums: {
    zh: "SHA-256 校验和验证",
    en: "Verify SHA-256 checksums",
  },
  instTocMacos: {
    zh: "macOS 与 Gatekeeper",
    en: "macOS & Gatekeeper",
  },
  instTocWindows: {
    zh: "Windows、SmartScreen 与 WebView2",
    en: "Windows, SmartScreen & WebView2",
  },
  instTocLinux: {
    zh: "Linux 与 libsecret 凭据库",
    en: "Linux & libsecret vault",
  },
  instPkgHeading: {
    zh: "支持平台与安装包清单",
    en: "Supported platforms and packages",
  },
  instPkgLead: {
    zh: "请按目标设备的操作系统与 CPU 架构选择对应安装包。所有下载链接与体积均在构建期从当前稳定版本清单自动同步；预览构建不视为正式发布。",
    en: "Choose the package that matches your computer’s operating system and CPU architecture. Links and sizes stay synchronized with the current verified stable release catalog; CI preview builds are not stable releases.",
  },
  instPkgBoundary: {
    zh: "架构边界：macOS 仅支持 Apple Silicon（M 系列）；Windows 仅支持 Windows 10/11 x64；Linux 面向 Ubuntu 22.04+ 及兼容 Debian 的 x64 桌面系统（已在 Ubuntu 22.04 x64 实测验证），其他 Linux x64 发行版尚未验证。不提供 Intel Mac、Windows ARM64/32 位或 Linux ARM64 安装包。",
    en: "Architecture boundaries: macOS supports Apple Silicon (M series); Windows supports Windows 10/11 x64 only; Linux targets Ubuntu 22.04+ and Debian-compatible x64 desktops (validated on Ubuntu 22.04 x64), while other Linux x64 distributions have not been validated. No Intel Mac, Windows ARM64/32-bit, or Linux ARM64 packages are provided.",
  },
  instChecksumHeading: {
    zh: "验证 SHA-256 校验和",
    en: "Verify SHA-256 checksums",
  },
  instChecksumLead: {
    zh: "官方 GitHub Release 中的每个安装包都附带同名的 .sha256 校验文件。安装或放行未公证/未签名提示前，建议先核对文件来自官方 Release 并校验 SHA-256 摘要。",
    en: "Every release package on GitHub Releases ships with a matching .sha256 checksum file. Before installing or approving a Gatekeeper or SmartScreen prompt, confirm the download came from the official Release and verify its SHA-256 digest.",
  },
  instChecksumCmdLabel: {
    zh: "在下载目录分别使用各平台自带命令核对摘要（把文件名替换为实际下载的版本）：",
    en: "Run your platform’s built-in checksum tool in the download folder (compare against the matching .sha256 file from the release):",
  },
  instChecksumMacLabel: {
    zh: "macOS（终端）：",
    en: "macOS (Terminal):",
  },
  instChecksumWinLabel: {
    zh: "Windows（PowerShell）：",
    en: "Windows (PowerShell):",
  },
  instChecksumLinuxLabel: {
    zh: "Linux（终端）：",
    en: "Linux (Terminal):",
  },
  instMacHeading: {
    zh: "macOS（Apple Silicon）安装与 Gatekeeper 首次打开",
    en: "macOS (Apple Silicon) installation and Gatekeeper",
  },
  instMacStep1: {
    zh: "在  →「关于本机」确认芯片为 Apple Silicon，并核对 macOS 版本。Bamboo 0.2.10 的 DMG 构建目标为 macOS 13 Ventura 或更新版本；其他版本请查看各自的发布说明。确认后下载 .dmg。",
    en: "Use  → About This Mac to confirm Apple Silicon and check the macOS version. The Bamboo 0.2.10 DMG targets macOS 13 Ventura or later. For other versions, check the release notes before downloading the DMG.",
  },
  instMacStep2: {
    zh: "双击 DMG，将 Bamboo 图标拖入 Applications（应用程序）文件夹，等待复制完成后在 Finder 侧栏推出安装磁盘。",
    en: "Double-click the DMG, drag Bamboo into Applications, wait for copying to finish, and eject the installer disk from Finder.",
  },
  instMacStep3: {
    zh: "从「应用程序」打开 Bamboo。若系统提示“无法验证开发者”或“Apple 无法检查其是否包含恶意软件”，先关闭提示，再按下方 Gatekeeper 放行步骤操作。",
    en: "Open Bamboo from Applications. If macOS says the developer cannot be verified or Apple cannot check it for malicious software, dismiss the alert and follow the Gatekeeper steps below.",
  },
  instMacGateTitle: {
    zh: "当前版本尚未经过 Apple 公证：首次打开步骤",
    en: "Current releases are not Apple-notarized: first-launch steps",
  },
  instMacGateStep1: {
    zh: "确认先从「应用程序」尝试打开过一次 Bamboo，并关闭弹出的验证提示。",
    en: "Make sure you just attempted to open Bamboo from Applications once and dismissed the alert.",
  },
  instMacGateStep2: {
    zh: "打开「系统设置 → 隐私与安全性」，向下滚动到“安全性”（较旧的 macOS 为「系统偏好设置 → 安全性与隐私 → 通用」）。",
    en: "Open System Settings → Privacy & Security and scroll to Security (on older macOS versions, open System Preferences → Security & Privacy → General).",
  },
  instMacGateStep3: {
    zh: "找到关于 Bamboo 的提示，点击「仍要打开（Open Anyway）」，按提示使用 Touch ID 或登录密码验证身份，再在确认窗口点击「打开（Open）」。",
    en: "Find the message about Bamboo, click Open Anyway, authenticate with Touch ID or your login password, and click Open in the confirmation dialog.",
  },
  instMacGateNote: {
    zh: "以上操作仅为你选定的 Bamboo 应用添加例外，无需关闭 Gatekeeper，也不需要在终端执行命令；请勿将登录密码发到 GitHub 或聊天中。如果提示“文件已损坏”或“会损坏你的电脑”，请不要套用上述步骤，应重新从官方 Release 下载并在持续复现时提交 Issue。",
    en: "This adds an exception only for Bamboo—you do not need to disable Gatekeeper or run Terminal commands, and you should never share your password online. If macOS reports that the app is damaged or will damage your computer, stop, redownload from official Releases, and report persistent issues on GitHub.",
  },
  instMacUpdate: {
    zh: "更新：macOS 版可在后台检查新版本，并在左下角提示。你也可以在「设置 → 通用」手动检查。内置的 Sparkle 会验证更新源和 DMG 的 Ed25519 签名，再解包安装。安装和重启始终需要你明确确认。",
    en: "Updates on macOS can appear in the lower-left corner after a background check. You can also check manually in Settings → General. The bundled Sparkle framework verifies the Ed25519 signatures of the update feed and DMG before extraction. Installation and relaunch require your explicit confirmation.",
  },
  instWinHeading: {
    zh: "Windows x64 安装、SmartScreen 与 WebView2",
    en: "Windows x64 setup, SmartScreen, and WebView2",
  },
  instWinStep1: {
    zh: "确认系统为 Windows 10/11 x64，并已安装 Microsoft Edge WebView2 Evergreen x64 Runtime（多数 Windows 11 设备已预装；如缺少请先从下方 Microsoft 官方页面安装）。",
    en: "Confirm Windows 10/11 x64 and install Microsoft Edge WebView2 Evergreen x64 Runtime if it is not already present (official Microsoft link below).",
  },
  instWinStep2: {
    zh: "运行 windows-x64-setup.exe 安装包为当前用户安装；若使用 windows-x64.zip 便携包，请先完整解压再运行 Bamboo/bamboo.exe，并保留同目录的 extensions 与 licenses 文件夹。",
    en: "Run windows-x64-setup.exe to install for the current user, or fully extract windows-x64.zip and launch Bamboo/bamboo.exe while keeping the adjacent extensions and licenses folders.",
  },
  instWinStep3: {
    zh: "本地凭据保存在 Windows 凭据管理器（Credential Manager）中，临时溢出与私有配置文件使用受保护的 Windows ACL。检查更新会打开官方 Releases 页面，由你手动下载安装。",
    en: "Cloud credentials stay in Windows Credential Manager, and private settings and spill directories use protected native Windows ACLs. Check for updates opens GitHub Releases for manual download and installation.",
  },
  instWinSmartScreen: {
    zh: "SmartScreen 说明：当前 Windows 安装包和便携包尚未进行代码签名，首次运行可能出现 Windows SmartScreen 提示。请核对官方 GitHub Release 来源与 SHA-256 校验和后再决定继续，不要关闭系统保护；企业或学校管理的设备请联系管理员。",
    en: "SmartScreen notice: Windows installers and portable archives are currently unsigned and may trigger Windows SmartScreen. Verify the official GitHub Release source and SHA-256 digest before continuing; keep system protection enabled, and contact your administrator on managed machines.",
  },
  instLinuxHeading: {
    zh: "Linux x64（.deb / .tar.gz）与 libsecret / D-Bus 凭据库",
    en: "Linux x64 (.deb / .tar.gz) and libsecret / D-Bus vault",
  },
  instLinuxCompat: {
    zh: "已在 Ubuntu 22.04 x64 桌面环境实测验证；适用于 Ubuntu 22.04+ 及兼容 Debian 的 x64 桌面系统，需要 GTK 3、WebKitGTK 4.1、libsecret、libstdc++、glibc 2.35+ 和 xdg-utils。其他 Linux x64 发行版尚未验证（并非宣称不可运行，但未纳入正式验证矩阵）。",
    en: "Validated on Ubuntu 22.04 x64 desktops, and intended for Ubuntu 22.04+ and Debian-compatible x64 desktops with GTK 3, WebKitGTK 4.1, libsecret, libstdc++, glibc 2.35+, and xdg-utils. Other Linux x64 distributions have not been validated yet.",
  },
  instLinuxDebStep: {
    zh: "推荐在 Ubuntu / 兼容 Debian 的系统下载 .deb 后，在下载目录使用 apt 安装，以自动解析可用的系统依赖：",
    en: "On Ubuntu and Debian-compatible desktops, install the downloaded .deb with apt so the package manager resolves available system dependencies:",
  },
  instLinuxTarStep: {
    zh: "便携 .tar.gz 需完整解压后运行 Bamboo/bamboo，保留同目录的 extensions 与 licenses 文件夹，并手动确保系统已安装上述桌面库。检查更新会打开官方 Releases 页面由你手动升级。",
    en: "For the portable .tar.gz archive, fully extract it and run Bamboo/bamboo, keeping the extensions and licenses folders beside the binary and ensuring the required desktop libraries are installed. Check for updates opens GitHub Releases for manual updates.",
  },
  instLinuxVaultTitle: {
    zh: "云存储凭据与 Secret Service 要求",
    en: "Cloud credentials and Secret Service requirements",
  },
  instLinuxVaultBody: {
    zh: "在 Linux 上保存 Amazon S3 或 Cloudflare R2 密钥时，需要活动的用户 D-Bus 会话以及已解锁的 Secret Service（例如 GNOME Keyring，通过 libsecret 访问）。若当前会话缺少或未解锁 Secret Service，云连接凭据读写会明确报错，绝不降级为明文文件；此时本地 Parquet/CSV/TSV 文件和文件夹工作区仍可正常使用。",
    en: "Saving Amazon S3 or Cloudflare R2 credentials on Linux requires an active user D-Bus session and an unlocked Secret Service (such as GNOME Keyring via libsecret). If Secret Service is unavailable or locked, cloud credential operations fail visibly and never fall back to plaintext; local Parquet, CSV, and TSV files remain usable.",
  },

  // --- Topic 2: Cloud S3 & R2 ---
  cloudEyebrow: {
    zh: "文档 / 云端工作区",
    en: "DOCS / CLOUD WORKSPACES",
  },
  cloudTitle: {
    zh: "连接 Amazon S3 与 Cloudflare R2 只读 Parquet 工作区",
    en: "Connect Amazon S3 and Cloudflare R2 Parquet Workspaces",
  },
  cloudLede: {
    zh: "在桌面端直接按需读取私有 Amazon S3 与 Cloudflare R2 存储桶中的 Parquet 文件，无需为存储桶配置浏览器 CORS，也不把云端密钥交给 DuckDB。",
    en: "Read private Parquet objects directly from Amazon S3 and Cloudflare R2 on your desktop—without configuring browser CORS on your bucket or exposing cloud keys to DuckDB.",
  },
  cloudTocScope: {
    zh: "只读与格式边界",
    en: "Read-only & format scope",
  },
  cloudTocS3: {
    zh: "Amazon S3 与 IAM 策略",
    en: "Amazon S3 & IAM policy",
  },
  cloudTocR2: {
    zh: "Cloudflare R2 与司法辖区",
    en: "Cloudflare R2 & jurisdictions",
  },
  cloudTocCors: {
    zh: "为什么无需配置 CORS",
    en: "Why no bucket CORS is needed",
  },
  cloudTocSecurity: {
    zh: "凭据隔离、网关与缓存",
    en: "Vault, gateway & 64 MiB cache",
  },
  cloudScopeHeading: {
    zh: "只读能力与格式边界",
    en: "Read-only capabilities and format scope",
  },
  cloudScopeBody1: {
    zh: "云端工作区目前仅支持 Parquet 文件（本地 CSV / TSV 仅限本机文件与本地文件夹工作区），并且严格为只读：Bamboo 只发起列举、HEAD 与按字节范围的 GET 请求，不实现任何远程上传、覆盖、重命名、删除或修改存储桶策略的操作。",
    en: "Cloud workspaces currently support Parquet files only (CSV and TSV are local-only) and are strictly read-only. Bamboo sends only listing, HEAD, and ranged GET requests—it implements no remote upload, overwrite, rename, delete, or bucket policy change.",
  },
  cloudScopeBody2: {
    zh: "最多可保存 32 个云连接（通过「设置 → 云连接」统一管理，与「打开数据 → 云存储」打开工作区相分离）。侧栏目录按需延迟列举（每次最多 200 条原始 S3 条目）；每条 SQL 限定在当前单个工作区内，最多引用 32 个不同的 workspace Parquet 文件，活动文件 data 另计（独立工作区无隐式 data）。请注意：排序、JOIN 或全表聚合仍可能扫描大量远程数据，并产生云服务商的请求或流量费用。",
    en: "You can save up to 32 cloud connections (managed under Settings → Cloud connections separately from opening workspaces under Open data → Cloud storage). Directories list lazily in pages of up to 200 raw S3 entries, and each SQL query stays within one workspace referencing up to 32 distinct workspace Parquet files, with the active file data counted separately (independent workspaces have no implicit data alias). Sorting, joins, and full aggregations can still scan substantial remote data and incur provider request or transfer charges.",
  },
  cloudS3Heading: {
    zh: "Amazon S3 配置与最小权限只读 IAM Policy",
    en: "Amazon S3 setup and least-privilege read-only IAM policy",
  },
  cloudS3Intro: {
    zh: "在「打开数据 → 云存储 → Amazon S3」或「设置 → 云连接 → 添加连接」中，填写存储桶所在 AWS Region、Bucket、可选的桶内目录 Prefix（不是完整的 s3:// 地址）、Access Key ID 和 Secret Access Key；使用临时 STS 凭据时，同时填写对应的 Session Token（过期后需手动更新，不会自动刷新）。",
    en: "In Open data → Cloud storage → Amazon S3 (or Settings → Cloud connections → Add connection), enter the bucket’s AWS Region, Bucket name, optional folder Prefix (inside the bucket, not a full s3:// URL), Access Key ID, and Secret Access Key. For temporary STS credentials, also enter the matching Session Token (update manually when it expires; automatic renewal is not performed).",
  },
  cloudS3PolicyLead: {
    zh: "建议为 Bamboo 单独创建限定到目标存储桶或前缀的最小权限只读凭据，仅授予 s3:ListBucket 与 s3:GetObject（KMS 加密对象还可能需要对应的 KMS 解密权限）。以下模板将只读范围限定在示例桶的 data/ 前缀下，请替换为你的存储桶名与前缀：",
    en: "Use least-privilege read-only credentials scoped to the intended bucket or prefix, granting only s3:ListBucket and s3:GetObject (KMS-encrypted objects may also need key permissions). This template restricts ordinary read access to the data/ prefix of an example bucket—replace the bucket name and prefix for your deployment:",
  },
  cloudS3PolicyPartition: {
    zh: "ARN 分区提示：上述示例使用 AWS 商业分区（arn:aws:s3:::...）。如使用 AWS 中国区（arn:aws-cn:s3:::...）或 GovCloud（arn:aws-us-gov:s3:::...）等其他分区，请按实际分区替换 Resource 中的 ARN 分区前缀。",
    en: "ARN partition note: the example above uses the AWS commercial partition (arn:aws:s3:::...). For other AWS partitions—such as China (arn:aws-cn:s3:::...) or GovCloud (arn:aws-us-gov:s3:::...)—replace the ARN partition prefix in Resource accordingly.",
  },
  cloudS3Protocol: {
    zh: "协议与范围说明：Bamboo 根据所填 Region 自动构造 HTTPS 区域 S3 Endpoint 并使用 SigV4 签名，支持普通通用存储桶（General Purpose Buckets）及含点号桶名的路径样式 TLS 验证，覆盖商业区、中国区与 GovCloud 的区域端点规则；拒绝任意自定义 Endpoint 与 HTTP 重定向，也不会自动读取本机环境变量、AWS CLI Profile、SSO 缓存或实例元数据。S3 Express 目录桶、Access Points、Requester Pays、SSE-C 与对象版本选择不在当前版本支持范围内。",
    en: "Protocol and limits: Bamboo derives the regional HTTPS S3 endpoint from the selected AWS Region and signs every request with SigV4. General purpose buckets are supported—including regional path-style TLS for bucket names containing dots across commercial, China, and GovCloud endpoint rules. Arbitrary custom endpoints and HTTP redirects are rejected, and Bamboo never discovers ambient environment variables, AWS CLI profiles, SSO caches, or instance metadata. S3 Express directory buckets, access points, requester-pays, SSE-C, and object version selection are outside this version.",
  },
  cloudS3DocsLink: {
    zh: "AWS S3 SigV4 与权限参考 ↗",
    en: "AWS S3 SigV4 & permissions reference ↗",
  },
  cloudR2Heading: {
    zh: "Cloudflare R2 Object Read 密钥与司法辖区 Endpoint",
    en: "Cloudflare R2 Object Read keys and jurisdiction endpoints",
  },
  cloudR2Step1: {
    zh: "在 Cloudflare 控制台为目标 R2 存储桶创建「Object Read only」权限的 S3 API 凭据，复制 Access Key ID、Secret Access Key 以及该存储桶对应的 HTTPS S3 Endpoint。这里需要的是 R2 的 S3 访问密钥，而不是 Cloudflare 通用 API Token。",
    en: "In the Cloudflare dashboard, create R2 Object Read only S3 credentials scoped to the target bucket and copy its Access Key ID, Secret Access Key, and HTTPS S3 endpoint. Use R2 S3 access keys here, not a general Cloudflare API token.",
  },
  cloudR2Step2: {
    zh: "如果存储桶启用了特定司法辖区（Jurisdiction，例如欧盟或 FedRAMP 专属辖区），请直接复制控制台显示的带司法辖区后缀的 HTTPS S3 Endpoint——所填 Endpoint 必须与存储桶实际所在辖区匹配。Bamboo 仅接受合规的 HTTPS Cloudflare R2 S3 Endpoint，并拒绝重定向。",
    en: "If your bucket uses a jurisdiction (such as EU or FedRAMP), copy the jurisdiction-specific HTTPS S3 endpoint shown in the Cloudflare dashboard—it must match the bucket’s jurisdiction. Bamboo accepts only valid HTTPS Cloudflare R2 S3 endpoints and rejects HTTP redirects.",
  },
  cloudR2Step3: {
    zh: "Cloudflare 的 Object Read 凭据按存储桶作用域生效；如果只需要访问某个子目录，可在 Bamboo 连接配置中填写可选的 Prefix，由 Bamboo 强制限制列举与查询都在该前缀范围内。",
    en: "Cloudflare Object Read credentials are scoped to buckets; to narrow browsing and SQL queries to a subfolder, configure the optional Prefix in Bamboo, which enforces prefix containment on every listing and query.",
  },
  cloudCorsHeading: {
    zh: "为何桌面直连私有 S3 / R2 无需配置浏览器 CORS",
    en: "Why desktop direct access to S3 and R2 needs no bucket CORS",
  },
  cloudCorsBody1: {
    zh: "网页版或浏览器 WASM Parquet 查看器运行在浏览器的同源安全模型下，即使使用预签名 URL 发起跨域直连，也必须先在目标 S3 / R2 存储桶上配置允许对应来源的浏览器 CORS 规则，或通过服务端中转代理转发数据。",
    en: "Browser-based and WASM Parquet viewers run inside a web page’s origin sandbox: even when fetching presigned URLs directly, the browser enforces Cross-Origin Resource Sharing, so you must configure CORS rules on the S3/R2 bucket or route traffic through a relay proxy.",
  },
  cloudCorsBody2: {
    zh: "Bamboo 是运行在你本机的原生桌面应用，直接由本机向 Amazon S3 或 Cloudflare R2 发起 SigV4 签名 HTTPS 请求，不受浏览器跨域策略约束，也没有中转数据服务器。与本机运行 DuckDB CLI / Python httpfs 一样，桌面直连本身无需改动存储桶 CORS；同时，Bamboo 进一步将云端密钥隔离在系统凭据库中，不需要在 SQL 中写 CREATE SECRET 或依赖本机全局 AWS Profile。",
    en: "Bamboo runs natively on your computer and sends SigV4-signed HTTPS requests directly to Amazon S3 or Cloudflare R2 outside browser CORS enforcement, with no relay server. Like native DuckDB CLI or Python httpfs, direct desktop reads do not require bucket CORS changes—while Bamboo additionally keeps keys inside your OS credential vault instead of SQL CREATE SECRET statements or ambient AWS profiles.",
  },
  cloudSecHeading: {
    zh: "系统凭据库、本机只读网关与 64 MiB 分块缓存",
    en: "OS credential vault, loopback read-only gateway, and 64 MiB range cache",
  },
  cloudSecVaultTitle: {
    zh: "系统凭据库存储与生命周期管理",
    en: "System credential vault and connection lifecycle",
  },
  cloudSecVaultBody: {
    zh: "S3 和 R2 密钥保存在平台原生凭据库中：macOS 钥匙串、Windows 凭据管理器或 Linux Secret Service（libsecret / D-Bus），绝不写入工作区 JSON、SQL 草稿、localStorage 或日志。编辑连接时不会将已保存密钥回填到界面：全部留空即保留现有密钥，填写完整新密钥（含所需 Session Token）则整体替换。关闭工作区会保留连接与 SQL；修改 Region、Endpoint、Bucket 或 Prefix 前须先关闭工作区（更改位置会清空已保存 SQL）；删除连接需要确认，仅清除本机元数据与凭据，不影响云端对象。",
    en: "S3 and R2 keys live in your platform vault—macOS Keychain, Windows Credential Manager, or Linux Secret Service (libsecret / D-Bus)—never in workspace JSON, SQL drafts, localStorage, or logs. Saved secrets are never returned to the UI during editing: leave all credential fields blank to retain them, or enter a complete replacement set. Closing a workspace keeps the connection and SQL; close the workspace before changing Region, Endpoint, Bucket, or Prefix (changing location clears saved SQL); deleting requires confirmation and removes only local metadata and credentials without touching cloud objects.",
  },
  cloudSecGatewayTitle: {
    zh: "引擎侧零云端密钥：本机只读回环网关",
    en: "Zero cloud keys in DuckDB: scoped loopback read-only gateway",
  },
  cloudSecGatewayBody: {
    zh: '查询在你的电脑本地执行。DuckDB 仅通过带随机令牌的本机回环（loopback）只读能力网关访问当前读取范围内的授权对象，拿不到任何 AWS 或 R2 凭据，且外部访问、配置修改与持久化 Secret 加载均被锁定关闭。打开云端活动文件后，连续查询该活动文件（data）会复用已有的读取范围与本机回环网关，直到切换文件或关闭；底层 DuckDB 连接的生命周期与之解耦，即使在读取范围与网关复用期间，查询出错或调整资源设置也可能独立重建 DuckDB 连接。仅在新建读取范围时（例如打开文件，或执行包含 workspace."…" 引用的查询），Bamboo 才会重新执行签名 HEAD 并生成新的本机回环 URL 与新的 DuckDB 连接（若此时已打开活动文件，新的读取范围仍会同时包含该活动文件与本次引用的 workspace 文件）。网关仅允许 HEAD 和按字节范围的 GET，上游传输分块上限为 8 MiB，每次读取校验 ETag / If-Match 及精确字节范围，不静默回退为整文件下载。',
    en: 'Queries execute locally. DuckDB accesses only the objects authorized in the current read scope through a random-token loopback read-only capability gateway—never receiving AWS or R2 credentials—with external access, configuration edits, and persistent secret loading locked off. After you open an active cloud file, consecutive queries against that active file (data) reuse its existing read scope and loopback gateway until you open another file or close it; the DuckDB connection lifecycle is separate, so query errors or resource setting changes can independently rebuild the DuckDB connection even while the read scope and gateway remain reused. Only when a new read scope is created (such as opening a file or running a query with workspace."…" references) does Bamboo issue fresh signed HEAD requests and generate new loopback URLs along with a new DuckDB connection; if an active cloud file is open, that read scope still includes both the active file and the referenced workspace objects. The gateway permits only HEAD and ranged GET (upstream chunks up to 8 MiB), verifies ETag/If-Match and exact byte ranges, and never silently falls back to downloading an entire object.',
  },
  cloudSecCacheTitle: {
    zh: "64 MiB 全应用分块缓存与刷新校验",
    en: "64 MiB shared range cache and per-scope validation",
  },
  cloudSecCacheBody: {
    zh: "工作区读取范围释放后，符合条件的已验证对象分块自最后一次租约释放（release）起算最多在空闲 30 秒内保留复用：所有读取器共享 64 MiB 保留分块缓存预算（每个缓存最多 256 个条目）以及独立的 32 MiB 在途拉取预算。仅在新建读取范围时才会重新发送签名 HEAD 请求（验证当前访问权限以及对象 Key、大小和 ETag）并生成新的随机本机回环 URL；连续查询已打开的活动文件则复用现有读取范围与网关（底层 DuckDB 连接仍可能因查询错误或资源设置变更独立重建）。权限检查失败会阻止后续继续保留或复用缓存，但已有的活动读取仍可能读到已缓存的数据块；凭据或位置变更、关闭或删除连接时会清理保留的分块。上述预算不代表应用总 RSS 内存上限，也不提供跨对象的事务快照。",
    en: "Eligible validated object byte ranges for workspace reads are retained and reused for up to 30 idle seconds measured after the last active lease is released, sharing an application-wide 64 MiB retained-payload cache budget (up to 256 entries per cache) plus a separate 32 MiB in-flight-fetch budget. Fresh signed HEAD checks (validating current access, object key, size, and ETag) and new random loopback gateway URLs occur only when a new read scope is created; consecutive queries on an already-open active file reuse its existing read scope and gateway (though the DuckDB connection can still be rebuilt independently after query errors or resource setting changes). A failed permission check prevents further cache retention or reuse, while an already-active reader can still serve previously cached blocks; credential or location edits, workspace closure, or connection deletion clear retained blocks. These budgets do not cap total process RSS and do not provide cross-object transactional snapshots.",
  },

  // --- Topic 3: SQL, Analysis & Export ---
  sqlEyebrow: {
    zh: "文档 / SQL、分析与导出",
    en: "DOCS / SQL, ANALYSIS & EXPORT",
  },
  sqlTitle: {
    zh: "工作区 SQL、全量分析、流式导出与查询记录",
    en: "Workspace SQL, Column Analysis, Exports, and Query History",
  },
  sqlLede: {
    zh: "在单个工作区内用只读 DuckDB SQL 跨文件查询，对完整查询结果运行不采样列统计与透视快照，支持四格式流式原子导出及本地私有查询记录。",
    en: "Run read-only DuckDB SQL across files in one workspace, compute unsampled full-query column statistics and pivots, stream atomic four-format exports, and keep private local query history.",
  },
  sqlTocWorkspace: {
    zh: "data 与 workspace 跨文件 SQL",
    en: "data vs workspace SQL",
  },
  sqlTocAnalysis: {
    zh: "全量列统计与透视快照",
    en: "Column stats & pivots",
  },
  sqlTocExport: {
    zh: "四格式流式原子导出",
    en: "Four-format atomic export",
  },
  sqlTocHistory: {
    zh: "本地私有查询记录",
    en: "Local query history",
  },
  sqlWsHeading: {
    zh: 'data 与 workspace."…" 跨文件查询',
    en: 'data vs workspace."…" cross-file SQL',
  },
  sqlWsAlias: {
    zh: '打开单个文件后，data 指向当前活动文件；打开文件夹或云端工作区时，点击工作区名称即可进入独立 SQL 编辑器（独立工作区编辑器没有隐式 data 别名），直接用 workspace."相对路径" 引用同工作区内的文件，无需先在侧栏逐个打开。文件名中含有双引号时写两个双引号，例如 workspace."a""b.parquet"。',
    en: 'When a file is open, data refers to that active file. In an independent workspace editor (local folder, S3, or R2), there is no implicit data alias—reference files by exact relative path using workspace."relative/path.parquet" without opening them in the sidebar first. Double any quotation marks inside filenames, such as workspace."a""b.parquet".',
  },
  sqlWsLimits: {
    zh: "跨文件与格式规则：每条 SQL 限定在同一工作区内，最多引用 32 个不同的 workspace 文件，活动文件 data 另计（当绑定了活动文件时合计最多 33 个对象；未绑定活动文件的独立工作区无隐式 data）。本地文件夹工作区支持 Parquet、UTF-8 CSV 与 TSV 混合 JOIN 或 UNION ALL BY NAME（云端工作区仅支持 Parquet）。使用编辑器上方的「工作区表」可将已发现的表名安全插入光标处，不会自动运行查询。",
    en: "Cross-file and format rules: each query stays within one workspace and can reference up to 32 distinct workspace files, with the active file data counted separately (up to 33 objects total when an active file is open; independent workspaces without an active file have no implicit data alias). Local folder workspaces can JOIN or UNION ALL BY NAME across Parquet, UTF-8 CSV, and TSV (cloud workspaces are Parquet-only). Use Workspace tables above the editor to insert quoted references at the cursor without executing SQL.",
  },
  sqlWsBoundary: {
    zh: "作用域与只读边界：单条查询不能跨越两个独立工作区，也不允许 ../ 路径穿越、逃逸符号链接、通配符文件名、目录或任意 URL。所有用户 SQL 在进入驱动准备或 DESCRIBE 前都会经过词法闸门与 DuckDB 独立解析器双重校验，仅允许单条 SELECT / WITH 只读查询，禁止写入、DDL、COPY、PRAGMA、安装扩展与多语句执行。请注意，SQL 校验属于应用层边界，不是操作系统级沙盒。",
    en: "Scope and read-only boundaries: a query cannot cross independent workspaces, and ../ traversal, escaping symlinks, wildcards, directories, arbitrary paths, and remote URLs are rejected. Before driver preparation or DESCRIBE, user SQL passes both a lexical gate and DuckDB’s independent parser to permit only one read-only SELECT or WITH statement—blocking writes, DDL, COPY, PRAGMA, extension installs, and multi-statement SQL. SQL validation is an application boundary, not an OS sandbox.",
  },
  sqlWsCsvNote: {
    zh: "本地 CSV / TSV 读取说明：仅支持 UTF-8（含 BOM），支持双引号多行字段与转义引号；默认首条记录为表头、所有列保持文本（保护前导零、精确小数与时间戳），可在「读取选项」调整分隔符、关闭表头或对最多 20,480 条记录开启布尔/整数/日期推断（小数与时间戳仍保持文本，需运算时请用 SQL CAST 如 amount::DECIMAL(38,9)）。读取选项按规范路径私有保存（最多 256 个文件），同样作用于工作区跨文件查询。",
    en: "Local CSV/TSV reading options: UTF-8 only (including BOM), with quoted multiline fields and escaped quotes. By default the first record is treated as headers and all values remain text (preserving leading zeros, decimals, and timestamps). Use Reading options to pick a delimiter, disable headers, or infer booleans, integers, and dates from up to 20,480 records (decimals and timestamps stay text; cast explicitly in SQL, such as amount::DECIMAL(38,9)). Options persist privately per canonical path (up to 256 files) and apply to workspace queries.",
  },
  sqlAnaHeading: {
    zh: "不采样全量列统计与透视快照",
    en: "Unsampled full-query column statistics and pivots",
  },
  sqlAnaIntro: {
    zh: "在查询成功后点击「分析」，列统计与透视都基于最后一次成功查询的完整结果计算——保留列投影、SQL LIMIT 与当前包含筛选，不受预览页码、每页行数或展示排序限制，且绝不进行采样。编辑 SQL 草稿或执行失败的查询不会覆盖已捕获的成功查询；分析会重新读取数据源（外部修改可能影响结果），资源预算与取消（Cancel / Escape）继续生效。",
    en: "Choose Analyze after a successful query. Both Column statistics and Pivot run on the complete last successful query—retaining its column projection, SQL LIMIT, and current contains filter—without sampling and independently of preview pagination or presentation sorting. Editing SQL or a failed run never replaces the captured query. Sources are read again (external edits may affect results), and resource budgets and Cancel/Escape remain active.",
  },
  sqlAnaProfileTitle: {
    zh: "列统计（Column statistics）",
    en: "Column statistics",
  },
  sqlAnaProfileBody: {
    zh: "针对所选列精确计算总行数、NULL 行数、不同非 NULL 值数量、最小值、最大值以及频次最高的 20 个值（包含 NULL）。计数与值均以精确字符串或 null 跨 IPC 传递。当不同非 NULL 值超过 10,000 个时，Bamboo 会明确报错而非返回不完整统计；可先在查询中筛选后再分析。列统计用于在分析弹窗中交互查看，不单独提供导出操作。",
    en: "Reports exact total rows, NULL rows, distinct non-NULL values, minimum, maximum, and the 20 most frequent values (including NULL) for the selected column. Counts and values cross IPC as exact strings or null. Exceeding 10,000 distinct non-NULL values returns an error rather than a partial profile—filter the query or select a lower-cardinality column. Column statistics are viewed inside the Analysis dialog and do not have a separate export button.",
  },
  sqlAnaPivotTitle: {
    zh: "透视（Pivot）与独立透视快照导出",
    en: "Pivot and independent pivot snapshot export",
  },
  sqlAnaPivotBody: {
    zh: "按一个分组列计算 COUNT、SUM、AVG、MIN 或 MAX，完整结果上限为 1,000 个分组与 4 MiB 值文本；超出任一上限会直接拒绝，绝不静默截断。COUNT 统计包含 NULL 指标在内的所有行，其他聚合遵循 DuckDB 的类型与 NULL 规则（注意 AVG 可能返回浮点 DOUBLE；文本数字请先在源查询中显式 CAST）。生成透视后，点击「导出透视结果」即可把该完整透视快照直接导出为 JSON、JSONL、CSV 或 TSV，不重新执行查询，也不影响主查询预览与主导出目标；新的成功查询或切换数据源会使旧透视导出失效。",
    en: "Group by one column and compute COUNT, SUM, AVG, MIN, or MAX up to 1,000 groups and 4 MiB of value text; exceeding either limit rejects the result without silent truncation. COUNT counts every row including NULL metric values, while other aggregates follow DuckDB NULL and numeric rules (AVG can return floating-point DOUBLE; explicitly CAST text numbers in the source query first). Click Export pivot to save that captured complete pivot snapshot directly as JSON, JSONL, CSV, or TSV without re-running the query and without affecting the main preview or its export target. A new successful query or source switch invalidates the previous pivot export.",
  },
  sqlExpHeading: {
    zh: "四格式流式原子导出与精度保护",
    en: "Four-format streaming atomic export and precision contracts",
  },
  sqlExpStream: {
    zh: "主查询的「导出」弹窗提供「当前页」（内存中的当前预览快照）或「完整结果」（在原本地或云端工作区重新执行最后成功 SQL 及其投影、筛选与排序，去掉预览翻页限制，保留显式 SQL LIMIT）。完整导出通过独立的单线程连接与原生标量接收器把结果流式写入目标文件旁的私有临时文件，保持行顺序，不把整份结果累积到引擎结果集、WebView 或 Go 切片中，支持实时已写行数进度与取消。现有文件绝不被覆盖；完整导出仅在流式写入、落盘 sync 并关闭全部成功后，通过独占硬链接原子发布到目标文件名（不支持硬链接的文件系统会报错，不会产生半成品目标文件）。",
    en: "The main Export dialog offers Current page (the in-memory visible snapshot) or Complete result (re-executing the last successful SQL with its projection, filter, and sort in the original local or cloud workspace without preview paging, while keeping any explicit SQL LIMIT). Complete exports stream rows on a private single-threaded connection through a native scalar sink into a private temporary file beside the destination—preserving row order without accumulating the full dataset in native result storage, the WebView, or a Go slice—with written-row progress and cancellation. Existing files are never overwritten; complete exports publish atomically via an exclusive hard link only after streaming, sync, and close succeed (filesystems without hard-link support are rejected rather than publishing a partial file).",
  },
  sqlExpFormatsLead: {
    zh: "四种导出格式同时适用于当前页、完整结果与透视快照，但精度与电子表格保护契约不同：",
    en: "All four formats are available for current-page, complete-result, and pivot exports, with distinct precision and spreadsheet-safety contracts:",
  },
  sqlExpJson: {
    zh: "JSON：输出包含 columns（列名与类型元数据）、rows（字符串或 null 数组）、more 与 offset 的对象。所有 64 位整数、精确小数、时间戳与嵌套值均按精确字符串输出，不经 JavaScript 浮点数转换，完整区分 NULL 与空字符串。",
    en: "JSON: writes an object with columns (name/type metadata), rows (arrays of exact strings or null), more, and offset. Preserves 64-bit integers, exact decimals, timestamps, nested values, and the distinction between NULL and empty text without JavaScript floating-point conversion.",
  },
  sqlExpJsonl: {
    zh: 'JSONL：首行为 {"columns":[...]} 元数据行，其后每行为一条 {"row":[...]} 记录（空结果也保留首行元数据）。与 JSON 一样以精确字符串/null 保护大整数与高精度小数，并按位置数组保留重复列名，适合逐行流式消费大结果。',
    en: 'JSONL: writes {"columns":[...]} on the first line followed by one {"row":[...]} record per line (retaining the metadata line even for empty results). Uses the same exact string/null representation to protect 64-bit integers and exact decimals while preserving duplicate column positions for line-by-line streaming.',
  },
  sqlExpCsvTsv: {
    zh: "CSV / TSV：包含表头及标准双引号转义的逗号/制表符记录（含多行字段）。为降低电子表格公式注入风险，表头与公式样式文本（含前导空白/控制字符及全角公式符号）会自动加前导单引号，严格校验的合法数值（含负整数与小数）保持原拼写。请注意：CSV / TSV 中 NULL 与空文本均输出为空字段，且公式样式文本会被改写——需要原始无损值、大整数无损语义或区分 NULL 与空字符串时，请使用 JSON 或 JSONL。",
    en: "CSV / TSV: writes a header and standard double-quoted comma- or tab-delimited records (including multiline fields). To reduce spreadsheet formula injection, headers and formula-like text (including leading whitespace/control characters and full-width formula markers) receive a leading apostrophe, while strictly validated numeric values (including negative integers and decimals) keep their spelling. Because NULL and empty text both become empty fields and formula-like text is prefixed, use JSON or JSONL whenever exact unmodified values or NULL-vs-empty preservation are required.",
  },
  sqlHistHeading: {
    zh: "本地私有查询记录与已保存查询",
    en: "Private local query history and saved queries",
  },
  sqlHistBody1: {
    zh: "点击编辑器右侧边缘的「查询记录」按钮可按需打开支持搜索的弹窗，不占用编辑区空间。弹窗分为「历史」与「已保存」两个页签：只有主动点击「运行查询」且成功执行后才会记入历史（自动预览、会话恢复、翻页、排序、筛选、分析与导出均不会新增记录）；点击「保存查询」可直接保存当前编辑器草稿（单行名称最多 200 个 UTF-8 字节）而无需先执行，已保存查询支持重命名。",
    en: "The right-edge Query history button opens a searchable dialog without reserving editor space, split into History and Saved tabs. Only an explicit, successful Run query adds to History (automatic previews, session restore, paging, sorting, filtering, analysis, and exports never add entries). Save query captures the current draft without executing it (single-line name up to 200 UTF-8 bytes), and saved entries can be renamed.",
  },
  sqlHistBody2: {
    zh: "默认仅显示当前数据源的记录，取消勾选后可浏览其他文件或工作区的历史；但「打开到编辑器」仅对原文件或原工作区启用，会聚焦 SQL 而不自动执行，也不会主动打开文件或重连云存储（若编辑器有未运行修改，会先提示替换或保留草稿）。「清空历史」需二次点击确认，作用于所有数据源但会保留已保存查询。",
    en: "By default the dialog filters to the current source; uncheck Current source only to browse other sources. Open in editor is enabled only for the original file or workspace, focuses the SQL without executing it, prompts before replacing unsaved editor changes, and never opens files or reconnects cloud storage. Clear history requires a second confirmation click and retains saved queries.",
  },
  sqlHistStorage: {
    zh: "存储与容量：记录以原子替换方式保存在本机应用配置目录的私有文件 query-library.json 中（不使用浏览器 localStorage），仅存精确 SQL、名称、数据源标识与时间，不含结果行或云连接凭据；该文件为本机私有但未加密，请勿在 SQL 中写入密钥。最多保留 100 条历史与 100 条已保存查询（单条 SQL 上限 32 KiB，总文件上限 8 MiB）；历史轮换不会静默删除已保存查询，无法读取的配置文件会报错并原样保留、不被覆盖。",
    en: "Storage and limits: entries live in a private, atomically replaced query-library.json file in the app configuration directory—never in browser localStorage—storing exact SQL, names, source identities, and timestamps with no result rows or cloud credentials. Because this private local file is unencrypted, never place secrets in SQL. Up to 100 recent history entries and 100 saved queries are retained (32 KiB per SQL, 8 MiB total file limit); history eviction never deletes saved queries, and unreadable state is reported and preserved rather than overwritten.",
  },

  // --- Topic 4: Parquet Compatibility ---
  compatEyebrow: {
    zh: "文档 / Parquet 兼容性",
    en: "DOCS / PARQUET COMPATIBILITY",
  },
  compatTitle: {
    zh: "Parquet 兼容性：SAP 省略 scale DECIMAL、INT96 纳秒与精确数值",
    en: "Parquet Compatibility: Legacy SAP DECIMAL, INT96 Timestamps, and Exact Numbers",
  },
  compatLede: {
    zh: "原生兼容 SAP 等系统导出的省略 scale 旧版 DECIMAL，清晰区分 INT96 默认微秒与本地全纳秒方案，并诚实说明超过 38 位十进制精度时的拒绝边界。",
    en: "Native compatibility for legacy SAP Parquet exports that omit DECIMAL scale, clear separation between default INT96 microseconds and local nanosecond reads, and an honest rejection boundary above 38 decimal digits.",
  },
  compatTocDecimal: {
    zh: "SAP 省略 scale DECIMAL",
    en: "SAP omitted DECIMAL scale",
  },
  compatTocInt96: {
    zh: "INT96 纳秒精度方案",
    en: "INT96 nanosecond precision",
  },
  compatTocExact: {
    zh: "精确 64 位整数与 >38 位边界",
    en: "Exact numbers & >38-digit limit",
  },
  compatDecHeading: {
    zh: "旧版 DECIMAL：原生兼容 SAP 导出省略 scale（如 TCURR）",
    en: "Legacy DECIMAL: native compatibility for SAP exports omitting scale (e.g. TCURR)",
  },
  compatDecProblem: {
    zh: "许多来自 SAP 等企业系统的历史 Parquet 导出文件（例如公开的 TCURR 复现样例）在列元数据中为 DECIMAL 逻辑类型指定了 precision，却省略了 scale 字段。根据 Apache Parquet LogicalTypes 规范，省略的 scale 应当默认视为 0；但上游 DuckDB 2.0.1 的 Parquet 读取器要求同时提供 precision 和 scale，因此打开这类文件时会直接报错。",
    en: "Legacy Parquet files produced by enterprise systems such as SAP (including the public TCURR reproduction) declare a DECIMAL annotation with precision while omitting scale. The Apache Parquet LogicalTypes specification defines an omitted scale as 0, but upstream DuckDB 2.0.1’s Parquet reader requires both fields and fails to open these files.",
  },
  compatDecFix: {
    zh: "Bamboo 在可复现构建流程中基于固定校验和的 DuckDB 2.0.1 源码，为 parquet_extension 应用了一处定向原生读取器补丁（scripts/duckdb/decimal.patch）：仅在 scale 缺失时将其默认为 0，同时完整保留 precision/scale 合法性检查以及 INT32、INT64、定长与变长字节数组的物理类型容量校验。",
    en: "In its reproducible native build from hash-pinned DuckDB 2.0.1 source, Bamboo applies one targeted patch to parquet_extension (scripts/duckdb/decimal.patch): it defaults only an omitted scale to 0 while keeping full precision/scale validation and physical-type capacity checks across INT32, INT64, fixed-length, and variable-length byte arrays.",
  },
  compatDecScope: {
    zh: "同一套原生读取器覆盖独立本地文件、本地文件夹工作区、Amazon S3 和 Cloudflare R2，不修改源文件、不复制完整云端对象、不增加运行时下载，原有的按需 Range 读取、取消、内存/临时磁盘预算与路径边界均保持不变。",
    en: "This same native reader covers standalone local files, local folder workspaces, Amazon S3, and Cloudflare R2 without modifying source files, copying complete cloud objects, or introducing runtime downloads—retaining existing ranged reads, cancellation, resource budgets, and path boundaries.",
  },
  compatDecSpecLink: {
    zh: "Apache Parquet DECIMAL 规范 ↗",
    en: "Apache Parquet DECIMAL specification ↗",
  },
  compatInt96Heading: {
    zh: "旧版 INT96 时间戳：默认微秒与本地 int96_as='struct' 全纳秒方案",
    en: "Legacy INT96 timestamps: default microseconds vs local int96_as='struct' nanoseconds",
  },
  compatInt96Intro: {
    zh: "INT96 已在 Parquet 规范中弃用，但历史数据湖（如旧版 Spark / Hive 产物）中仍常见。INT96 内部以儒略日（Julian day）加午夜起纳秒数存储。在本地文件、文件夹工作区、Amazon S3 和 Cloudflare R2 中，Bamboo 默认保留 DuckDB 的 TIMESTAMP 映射，确保普通日期函数、比较与时间间隔运算开箱即用；但该默认读取只保留 6 位微秒精度：",
    en: "INT96 is deprecated in the Parquet specification but remains common in legacy Spark and Hive datasets. Internally, INT96 stores a Julian day plus nanoseconds since midnight. Across local files, folder workspaces, Amazon S3, and Cloudflare R2, Bamboo preserves DuckDB’s default TIMESTAMP mapping so ordinary date functions, comparisons, and interval arithmetic keep working—at microsecond precision only:",
  },
  compatInt96Tradeoff: {
    zh: "重要提醒：默认结果（及对该结果的导出）会截断最后三位纳秒数字，读入后再 CAST 为 TIMESTAMP_NS 也无法找回丢失的精度。现代 INT64 时间戳列不受影响，继续保留其原始类型与精度。",
    en: "Important: default results and exports of those results truncate the final three nanosecond digits, and casting an already-read value to TIMESTAMP_NS cannot recover them. Modern INT64 timestamp columns are unaffected and keep their native types and precision.",
  },
  compatInt96StructIntro: {
    zh: "如果必须保留全部 9 位纳秒小数以及 0001–9999 年完整日期范围，可先在 Bamboo 中打开目标本地文件，再在 SQL 编辑器中使用下方显式查询（将示例路径替换为该已打开文件的绝对规范路径；Windows 可使用正斜杠如 C:/Data/file.parquet）：",
    en: "When you need all 9 nanosecond digits and dates from 0001 through 9999, open the local file in Bamboo first and run the explicit query below, replacing the example path with that opened file’s absolute canonical path (on Windows, forward slashes like C:/Data/file.parquet work):",
  },
  compatInt96StructExplain: {
    zh: '只有这条显式查询会将 INT96 列返回为 STRUCT(date DATE, "time" TIME_NS)，完整保留 0001–9999 年日期、9 位纳秒小数与 NULL，并可对结果直接导出而不丢失纳秒位。你也可以按子字段分别筛选和排序（将 stamp 替换为实际列名）：',
    en: 'Only this explicit query returns INT96 columns as STRUCT(date DATE, "time" TIME_NS), preserving dates from 0001 through 9999, all 9 fractional digits, and NULL, and allowing export without losing those digits. You can also select, filter, and sort the child fields directly (replace stamp with your column name):',
  },
  compatInt96Boundaries: {
    zh: "边界与为何不用 int96_as='timestamp_ns'：该显式方案仅适用于已打开且获准读取的本地文件，不会暴露云端网关 URL，不提供云端高精度开关，也不允许借此访问未打开文件或任意网络地址；默认 data / workspace 视图的 TIMESTAMP 结构不会改变。单独使用 int96_as='timestamp_ns' 不是全日期范围的替代方案——超出其较窄年份范围的日期可能会变成 infinity。",
    en: "Boundaries and why not int96_as='timestamp_ns': this explicit recipe works only for an already-opened, authorized local file—it does not expose cloud gateway URLs, add a cloud precision switch, or grant access to unopened files or arbitrary URLs, and default data / workspace views stay TIMESTAMP. Using int96_as='timestamp_ns' alone is not a full-range alternative because dates outside its narrower range can turn into infinity.",
  },
  compatExactHeading: {
    zh: "64 位整数、DECIMAL(≤38) 精确传递与超过 38 位的拒绝边界",
    en: "Exact 64-bit integers, DECIMAL(≤38), and rejecting precision above 38",
  },
  compatExactSafe: {
    zh: "端到端精确数值传递：所有受支持的 64 位整数（BIGINT / UBIGINT）、精度在 38 位以内的 DECIMAL、时间戳、嵌套结构及 NULL 值，都会作为精确字符串（或 null）穿过 Go 后端、桌面 IPC 桥接、前端表格渲染以及 JSON / JSONL 导出，绝不经过有损的 JavaScript Number（53 位双精度浮点）转换。",
    en: "End-to-end exact values: supported 64-bit integers (BIGINT / UBIGINT), DECIMAL values up to 38 digits of precision, timestamps, nested values, and NULL travel as exact strings (or null) through Go, desktop IPC, table rendering, and JSON/JSONL export—never routed through lossy JavaScript IEEE 754 numbers.",
  },
  compatExactLimitTitle: {
    zh: "诚实边界：拒绝超过 38 位的 DECIMAL，不做静默浮点近似",
    en: "Honest boundary: precision above 38 is rejected, never approximated",
  },
  compatExactLimitBody: {
    zh: "当 Parquet 文件声明了超过 38 位精度的 DECIMAL 列时，上游 DuckDB 可能会回退到有损的浮点近似表示。Bamboo 的原生读取器补丁主动保留了严格的 38 位上限，遇到精度大于 38 的 DECIMAL 列会直接拒绝并返回明确错误，绝不把财务或高精度数值静默近似为浮点数。如需查看构建与回归验证细节，可阅读仓库中的完整兼容文档。",
    en: "When a Parquet file declares DECIMAL precision above 38 digits, upstream DuckDB can fall back to lossy floating-point approximation. Bamboo’s native reader patch explicitly rejects DECIMAL precision above 38 with a clear error instead of silently approximating financial or high-precision numbers as floats. Such wider decimals remain unsupported rather than silently rounded.",
  },
});
