# DESIGN_SYSTEM.md — Premium Editorial Technology Blog 设计系统（Phase 0 提案）

> 目标（CLAUDE.md §6）：Premium Editorial Technology Blog —— 可读性优先、优雅排版与留白、
> 桌面/移动响应式、可访问交互、明暗主题一致、最少视觉噪音。
> 本文为设计提案，未写入任何 CSS/主题文件；实施需批准（建议 Phase 4）。

---

## 1. 现状评估（证据）

| 维度 | 现状 | 证据 |
|---|---|---|
| 色彩 | VitePress 模板默认：brand=indigo，hero 渐变=官方紫 `#bd34fe→#41d1ff` | theme/style.css:52-55、94-102 |
| 字体 | 未做任何字体定制；默认 Inter（不含 CJK），中文回退到系统字体，栈不可控 | style.css 全文无 font-family；theme/index.js 为脚手架原样 |
| 排版/间距 | 默认主题值，无编辑级调整；无自定义行高/段距/正文宽度 | style.css 无相关覆盖 |
| 首页 | 脚手架 hero + 3 个无链接 features；按钮指向示例页 | docs/index.md:1-25 |
| 暗色模式 | 仅默认主题变量，无自定义暗色校准；背景图实验全部注释掉 | style.css:137-200 |
| 组件 | 无自定义组件；theme/index.js 的 Layout 插槽与 enhanceApp 为空 | theme/index.js:9-16 |
| 残留 | footer 版权 Evan You、socialLinks 指向 vuejs/vitepress | config.mjs:67-74 |

结论：当前视觉 = VitePress 官方脚手架 + 中文内容，与「Premium Editorial」目标差距主要在**字体栈、正文节奏、色彩克制、首页信息架构**四处。

## 2. 设计方向

关键词：**纸感、克制、长文友好**。
- 单一强调色，大面积中性色；去掉官方紫渐变。
- 标题可用衬线（编辑感），正文用高质量无衬线 CJK 栈（屏幕可读性）。
- 宽留白、窄正文栏（长文最佳行宽）、清晰的层级节奏。
- 装饰仅保留一处品牌记忆点（如 hero 的单色细线/印章式 logo），其余去噪音。

## 3. 色彩系统（令牌提案）

沿用 VitePress 变量体系（`--vp-c-*`），只换值，保证明暗一致与组件兼容。

### 3.1 品牌色（建议：墨青 / Ink Teal，替代 indigo）

| 令牌 | Light | Dark | 用途 |
|---|---|---|---|
| --vp-c-brand-1 | `#0F766E` | `#5EEAD4` | 链接文字、强调文本 |
| --vp-c-brand-2 | `#115E59` | `#2DD4BF` | hover |
| --vp-c-brand-3 | `#0D9488` | `#14B8A6` | 实心按钮背景 |
| --vp-c-brand-soft | `rgba(13,148,136,.14)` | `rgba(45,212,191,.16)` | 容器/徽章底 |

对比度要求：brand-1 on bg ≥ 4.5:1；白字 on brand-3 ≥ 4.5:1（上表为初值，实施时用对比度工具逐一验证，**当前未实测**）。

### 3.2 中性色（纸感）

| 令牌 | Light | Dark |
|---|---|---|
| --vp-c-bg | `#FCFCFA`（微暖白纸色） | `#16181D`（非纯黑，减眩光） |
| --vp-c-bg-alt | `#F4F4F0` | `#1E2128` |
| --vp-c-bg-soft | `#EDEDE8` | `#262A33` |
| --vp-c-text-1 | `#1F2328` | `#E6E8EB` |
| --vp-c-text-2 | `#57606A` | `#9BA3AD` |
| --vp-c-border | `#E3E3DC` | `#333842` |

语义色 tip/warning/danger 保留默认体系，仅随品牌微调 tip=brand。

## 4. 字体系统

```css
/* 正文：CJK 优先的无衬线栈（全部系统/开源字体，零新增依赖） */
--font-body: "Inter", "Noto Sans SC", "PingFang SC", "Microsoft YaHei",
             "Source Han Sans SC", system-ui, sans-serif;
/* 标题：衬线编辑感（可选，二选一由人工定夺） */
--font-display: "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
/* 代码：默认 --vp-font-family-mono 即可 */
```

- 不引入 webfont 文件（避免依赖/体积变更）；Noto 系列若用户本机没有则自然回退，**渲染效果因设备而异，未实测**。
- 若未来要自托管 woff2，属新增静态资源，单独审批。

### 字号与行高（长文节奏）

| 元素 | 字号 | 行高 | 备注 |
|---|---|---|---|
| 正文 | 17px（桌面）/ 16px（移动） | **1.85**（CJK 需要比西文更大的行高） | 默认 16/1.5 对中文长文偏挤 |
| H1 | 32/28px | 1.3 | 文章页仅一个 H1 |
| H2 | 24px | 1.4 | 上边距 2.5em，形成章节呼吸感 |
| H3 | 19px | 1.4 | |
| 图注/元信息 | 13px | 1.6 | text-2 色 |
| 代码块 | 14px | 1.7 | 保持默认 shiki 配色，暗色同步 |

正文最大宽度：**720–760px**（默认主题约 688px 可微调），两侧留白 ≥ 24px（移动 ≥ 20px）。
段落间距 1.25em；列表项间距 0.5em；中西文混排不强制空格（文章不可改）。

## 5. 间距系统

8pt 基准刻度：`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`。
- 章节（H2 前）：48–64px；hero 上下：96px（桌面）/ 64px（移动）。
- 卡片/容器内边距：24px；侧边栏项垂直节奏：8px。
- 禁止任意魔法数，全部走刻度。

## 6. 组件清单（提案）

| 组件 | 说明 | 实现途径 |
|---|---|---|
| Home Hero | 去紫渐变；单色品牌字 + 细线分隔；主按钮「开始阅读」指向真实分区（依赖导航修复与首页 md 授权） | CSS 覆盖 + docs/index.md（**md 修改需单独批准**） |
| Feature 卡片 | 3 张改为分区入口（前端/后端/模块），可点击 | 同上，受 md 保护约束 |
| ArticleMeta | 标题下展示日期·标签·预计阅读时长，数据来自旁路 metadata.json（见 ARCHITECTURE.md §2.1），**不改文章** | 新 Vue 组件 + Layout 插槽 `doc-before` |
| 侧边栏 | 标题改读元数据（不再文件名大写）；当前项品牌色竖线；分组默认 collapsed 可折叠 | sidebar.mjs + CSS |
| 代码块 | 保留默认；统一圆角 8px、边框 1px border 色 | CSS |
| 自定义容器 | tip/warning/danger 用 soft 底 + 左侧 3px 语义色条 | CSS 变量 |
| 页脚 | 替换模板版权为作者信息；socialLinks 指向 Motor0/motor-docblog | config.mjs（需批准） |
| 搜索框 | 启用 local search 后统一品牌色焦点环 | 见 NAVIGATION_SEARCH_REPORT.md |

## 7. 明暗主题

- 全部颜色只经 `--vp-c-*` 令牌，`.dark` 下重映射（§3 已给双值），**禁止组件内写死色值**。
- 暗色下品牌色提亮（teal-300/400 系），soft 底用半透明叠加，保证层次。
- 图片：文章内截图多为白底（如 docker 笔记 .assets），暗色下**不加滤镜反转**（会破坏截图可读性），给图片容器加 1px 边框 + 微圆角即可。
- hero 背景光晕：暗色下降低不透明度或移除（现有 blur 光晕为模板产物）。
- 切换过渡：颜色 transition 150ms；尊重 `prefers-reduced-motion`。

## 8. 可访问性（WCAG 2.1 AA 目标）

1. 正文/背景对比 ≥ 4.5:1，大字号 ≥ 3:1；令牌初值需实施时逐对验证（**未实测**）。
2. 所有交互元素保留 `:focus-visible` 品牌色 2px 焦点环；不删除默认 outline。
3. 链接在正文中除颜色外保留下划线（色盲可辨）。
4. 侧边栏/导航触控目标 ≥ 44×44px（移动端）。
5. `prefers-reduced-motion: reduce` 时关闭光晕动画与过渡。
6. 语义 heading 层级：文章 H1 唯一（现状文章符合，只读扫描所见均以单个 # 开头——抽查结论，未逐篇全验）。
7. 图片 alt：文章不可改，缺失 alt 的截图只能在元数据/组件层补救或接受现状（记录为受限项）。
8. 暗色模式不做纯黑纯白对冲，降低光敏不适。

## 9. 实施边界

- 本文件全部为提案；Phase 4 实施时仅改 theme/ 下 CSS/JS 与 config.mjs（均需批准）。
- 涉及 docs/index.md（首页 hero/features）的任何改动受 Markdown 保护规则约束，**必须逐文件单独授权**。
- 不新增 npm 依赖、不引入 webfont 包。