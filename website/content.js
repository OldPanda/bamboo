/** Shared copy for static HTML generation and browser language switching. */
export const siteOrigin = "https://getbamboo.app";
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
    zh: "主要区别在跨域要求与凭据隔离模型：相比网页版查看器，Bamboo 从本机直接发起签名 HTTPS 请求，无需为 S3 / R2 存储桶配置浏览器 CORS，也不依赖中转代理（网页端即使用预签名 URL 跨域直连仍需配置桶 CORS）。相比 DuckDB CLI / Python 中的 CREATE SECRET（可手写密钥或使用 credential_chain），两者底层都支持免 CORS 的按需 HTTP Range 读取，但 Bamboo 不读取本机环境变量或 AWS Profile，也不把密钥写入 SQL 或草稿；访问凭据保存在系统凭据库（macOS 钥匙串、Windows 凭据管理器或 Linux Secret Service），DuckDB 本身拿不到云端密钥，只通过本机短生命周期只读网关按带 ETag 校验的 Range 读取本次查询引用的对象。",
    en: "The differences are mainly cross-origin requirements and credential isolation. Compared with browser-based viewers, Bamboo sends signed HTTPS requests directly from your computer, so you do not need S3/R2 bucket CORS rules or a relay proxy (browser fetches to presigned URLs across origins still require bucket CORS). Compared with DuckDB CREATE SECRET (which can use inline keys or credential_chain), both Bamboo and native DuckDB httpfs perform on-demand HTTP Range reads without CORS; however, Bamboo never reads ambient AWS profiles or places keys in SQL or drafts—credentials stay in your OS vault (macOS Keychain, Windows Credential Manager, or Linux Secret Service), and DuckDB never receives cloud keys, reading only scoped objects through a short-lived loopback read-only gateway with ETag-checked Range requests.",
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
    zh: "适用场景与方案对比",
    en: "When to use Bamboo",
  },
  compareLead: {
    zh: "不同工具各有侧重：如果你需要脚本批处理或写入数据，CLI 和 Python 更合适；如果只想临时看一个小文件，网页版免安装更快捷。Bamboo 专注于本地与私有云端 Parquet 的只读探索。",
    en: "Different tools fit different workflows: CLI and Python excel at batch scripts and writes, while browser tools need no install for quick peeks. Bamboo focuses on read-only desktop exploration of local and private cloud Parquet.",
  },
  compareTableAria: {
    zh: "Bamboo 与其他 Parquet 查看及查询工具的适用场景对比",
    en: "Comparison of Bamboo and alternative Parquet viewing and querying tools",
  },
  compareColDim: {
    zh: "对比维度",
    en: "Dimension",
  },
  compareColBamboo: {
    zh: "Bamboo（原生桌面工作台）",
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
  compareRowScale: {
    zh: "本地 GB 级文件与内存预算",
    en: "Local GB-scale files & memory budget",
  },
  compareRowScaleBamboo: {
    zh: "原生引擎按需读取 Parquet，支持在界面设置内存、临时磁盘溢出与超时预算，可随时取消查询。",
    en: "Native engine reads Parquet on demand with configurable memory, temp-disk spill, and timeout budgets plus query cancellation.",
  },
  compareRowScaleWasm: {
    zh: "免安装即开即用，适合中小文件；大文件受浏览器标签页内存与 WASM 沙箱上限约束。",
    en: "Zero install for small-to-medium files; larger files are constrained by browser tab memory and WASM limits.",
  },
  compareRowScaleCli: {
    zh: "原生引擎直接运行，可通过配置与脚本灵活控制内存、磁盘溢出、扩展和批处理流水线。",
    en: "Runs the native engine directly with flexible script and configuration control over memory, spilling, extensions, and batch pipelines.",
  },
  compareRowScaleIde: {
    zh: "通常需先建连接或配置驱动，部分工具需先导入表或依赖 JVM 内存配置。",
    en: "Often requires driver setup or creating a database connection first, and may rely on JVM memory tuning.",
  },
  compareRowCloud: {
    zh: "直连私有 S3 / R2（免配桶 CORS）",
    en: "Direct private S3 / R2 (no bucket CORS)",
  },
  compareRowCloudBamboo: {
    zh: "内置 S3 与 R2 只读工作区，从本机直连签名 HTTPS，无需为存储桶配置浏览器 CORS，按需 Range 读取。",
    en: "Built-in read-only S3 and R2 workspaces with direct signed HTTPS and HTTP Range reads; no bucket CORS needed.",
  },
  compareRowCloudWasm: {
    zh: "浏览器直连私有 S3 / R2（含预签名 URL）仍需为存储桶配置 CORS；若不配 CORS，通常需要经由代理服务转发请求。",
    en: "Direct browser access to private S3 or R2 (even with presigned URLs) still requires bucket CORS; avoiding CORS typically requires a backend proxy.",
  },
  compareRowCloudCli: {
    zh: "同样无需 CORS，通过原生 httpfs 支持 S3 / R2 与按需 Range 读取，但需自行配置密钥、Region、Endpoint 或脚本环境。",
    en: "Also needs no CORS and supports S3/R2 HTTP Range reads via native httpfs, though credentials, endpoints, and setup are managed in CLI or code.",
  },
  compareRowCloudIde: {
    zh: "多数面向传统关系库，对 S3 / R2 对象存储浏览和 Parquet 工作区支持依赖插件或额外配置。",
    en: "Primarily built for relational databases; S3/R2 browsing and Parquet workflows often need plugins or extra setup.",
  },
  compareRowSecurity: {
    zh: "云端凭据安全模型",
    en: "Cloud credential security model",
  },
  compareRowSecurityBamboo: {
    zh: "凭据保存在系统凭据库（钥匙串 / 凭据管理器 / Secret Service），不入 SQL 或草稿；DuckDB 仅经本机短生命周期只读网关读取。",
    en: "Credentials stay in the OS vault (Keychain / Credential Manager / Secret Service), never in SQL; DuckDB only accesses a short-lived loopback read-only gateway.",
  },
  compareRowSecurityWasm: {
    zh: "直连模式下密钥或预签名 URL 需进入浏览器会话；若改由代理保管凭据，则引入额外服务端信任与数据中转边界。",
    en: "Direct access puts keys or presigned URLs in the browser session; holding credentials in a proxy avoids that but adds a server trust and data-relay boundary.",
  },
  compareRowSecurityCli: {
    zh: "支持环境变量、AWS Profile 或 DuckDB CREATE SECRET（含 credential_chain），灵活且可复用现有凭据链，但凭据直接提供给 DuckDB 进程，需自行控制权限范围与脚本/历史泄露风险。",
    en: "Supports env vars, AWS profiles, and DuckDB CREATE SECRET (including credential_chain); flexible for existing credential chains, though credentials live in the DuckDB session and scoping/leak hygiene is up to you.",
  },
  compareRowSecurityIde: {
    zh: "通常通过 IDE 凭据库保存连接配置，凭据一般由对应数据库驱动或插件使用，只读限制取决于账号权限与工具配置。",
    en: "Typically stores connection profiles in the IDE keychain; credentials are used by the underlying driver or plugin, and read-only enforcement depends on account permissions and tool settings.",
  },
  compareRowExplore: {
    zh: "开箱即用预览、列统计与透视导出",
    en: "Built-in preview, column stats & pivot export",
  },
  compareRowExploreBamboo: {
    zh: "打开即看分页表格与 Schema，按需查看完整查询列统计并构建透视，支持导出 CSV/TSV/JSON/JSONL（JSON/JSONL 精确保留值与 NULL）。",
    en: "Immediate table preview and schema, on-demand full-query column stats and pivots, and CSV/TSV/JSON/JSONL export (JSON/JSONL preserve exact values and NULL).",
  },
  compareRowExploreWasm: {
    zh: "开箱即用的网页表格预览体验轻便，但全量统计与大结果导出受浏览器限制。",
    en: "Lightweight browser preview out of the box, though full-dataset profiling and large exports are browser-limited.",
  },
  compareRowExploreCli: {
    zh: "以 SQL 与脚本为主，也可配合 duckdb -ui、Notebook 或生态库进行交互浏览与统计，但不自带面向只读工作区的桌面侧栏与透视导出流。",
    en: "Centered on SQL and scripts—optionally paired with duckdb -ui, notebooks, or libraries—rather than a dedicated read-only desktop sidebar, profiling, and pivot export workflow.",
  },
  compareRowExploreIde: {
    zh: "具备成熟的 SQL 编辑器与结果网格，但针对 Parquet Schema、精确只读与轻量统计通常较重。",
    en: "Mature SQL editors and result grids, though heavier for quick Parquet inspection and dedicated read-only analysis.",
  },
  compareRowFit: {
    zh: "适用场景",
    en: "Best fit",
  },
  compareRowFitBamboo: {
    zh: "日常交互式排查本地与 S3/R2 上的 Parquet（及本地 CSV/TSV），强调只读安全、精确值与零建库。",
    en: "Day-to-day interactive read-only inspection of local and S3/R2 Parquet (plus local CSV/TSV) with exact values and no setup.",
  },
  compareRowFitWasm: {
    zh: "无法安装软件的受限环境，或快速查看公开/小型 Parquet 文件。",
    en: "Zero-install environments or quick peeks at small or public Parquet files.",
  },
  compareRowFitCli: {
    zh: "自动化 ETL、定时批处理、数据转换写入 Parquet，以及大规模编程分析。",
    en: "Automated ETL, batch pipelines, writing or transforming Parquet files, and programmatic analysis.",
  },
  compareRowFitIde: {
    zh: "同时管理多类在线关系型数据库（PostgreSQL、MySQL 等）、表结构变更与日常运维。",
    en: "Managing live relational databases (PostgreSQL, MySQL, etc.), schema migrations, and read-write operations.",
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
    zh: "macOS 12+ · 不支持 Intel Mac",
    en: "macOS 12+ · Intel Macs not supported",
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
    zh: "Apple Silicon（M 系列）· macOS 12 或更新版本；不提供 Intel Mac 安装包。",
    en: "Apple Silicon (M series) · macOS 12 or later. No Intel Mac package is available.",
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
    zh: '使用 workspace."相对路径.parquet"，保留扩展名和子目录。文件不必先在侧栏打开；「工作区表」可把已发现的文件名插入光标处。每条查询限同一工作区，最多引用 32 个不同文件。',
    en: 'Use workspace."relative/path.parquet", including the extension and subdirectories. Files do not need to be opened first. Workspace tables inserts discovered table names at your cursor. Each query stays within one workspace and can reference up to 32 distinct files.',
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
});
