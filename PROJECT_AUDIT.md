# PROJECT_AUDIT.md — Motor DocBlog 2.0 Phase 0 项目审计

> 审计日期：2026-12-24 ｜ 分支：feature/premium-2.0 ｜ 性质：只读审计
> 本审计未修改任何现有源码、配置或 Markdown 文章；未安装/升级依赖；未触发部署。
> 依据：根目录 CLAUDE.md 与 PHASE-0-AUDIT-PROMPT.md。

---

## 1. 项目清单（Inventory）

### 1.1 框架与依赖（只读核实，未运行 npm install/audit）

| 项 | 值 | 证据 |
|---|---|---|
| 框架 | VitePress **2.0.0-alpha.15**（预发布版本） | package.json:3；package-lock.json（lockfileVersion 3）；node_modules/vitepress/package.json 实测一致 |
| 侧边栏库 | vitepress-sidebar **1.33.1** —— **已安装但全项目无任何 import，属死依赖** | package.json:4；对 config.mjs / auto-gen.mjs / config copy.mjs / theme/index.js 全文检索无引用 |
| 传递依赖 | vite 7.2.6、vue 3.5.25、@vueuse/core 14.1.0、minisearch 7.2.0 | package-lock.json |
| Node 要求 | vite 7.2.6 engines: `^20.19.0 \|\| >=22.12.0`；本机 Node v22.17.0 满足 | node_modules/vite/package.json；`node --version` |
| npm scripts | `docs:dev` / `docs:build` / `docs:preview`，无 lint、无 test | package.json:6-10 |

### 1.2 目录与内容

- `docs/` 下共 **47 个 Markdown 文件**（与 markdown-baseline.csv 的 47 条记录一一对应；用户已确认 SHA256 全部一致）。
- 内容分区：`backend/{databases,language}`、`frontent/{frame,three}`（目录名拼写为 frontent）、`module/{git,linux,xc}`、`python/{advance,base}`，另有根级 `index.md`（首页）、`python/index.md`、`api-examples.md`、`markdown-examples.md`、`README.md`。
- `docs/public/`：avatar.jpg、bg.png、fcsplus.png、logo.svg（首页 hero 图与站点 logo 均存在）。
- 图片资源目录 2 个：
  - `docs/module/linux/docker/狂神说Docker学习笔记(新增内容版).assets/`（12 个文件，有对应 md）
  - `docs/module/linux/docker/狂神说Docker学习笔记.assets/`（2 个 png，**无对应 md，疑似孤儿资源**；按规则不删除，仅记录）
- Frontmatter 扫描（只读，逐文件首行检查）：仅 11 个文件有 frontmatter —— 首页 `docs/index.md`、`docs/api-examples.md`、以及 9 个自动生成的 `index.md`。**其余 36 篇文章全部没有 frontmatter**（无 title/date/tags/description）。

### 1.3 配置与脚本

| 文件 | 状态 | 说明 |
|---|---|---|
| docs/.vitepress/config.mjs | Git 已跟踪，生效配置 | 导入 auto-gen.mjs；含无效死代码（见 §3） |
| docs/.vitepress/auto-gen.mjs | Git 已跟踪 | 侧边栏扫描 + **index.md 覆写脚本（最高风险，见 §4）** |
| docs/.vitepress/config copy.mjs | Git 已跟踪 | 旧版手写配置备份，未生效，属技术债 |
| docs/.vitepress/theme/index.js | Git 已跟踪 | 官方脚手架原样，无自定义组件/插槽 |
| docs/.vitepress/theme/style.css | Git 已跟踪 | 官方模板变量 + 大段注释掉的背景图实验代码 |
| docs/.vitepress/dist/ | **未被 Git 跟踪**（.gitignore:5 生效，`git ls-files docs/.vitepress/` 仅返回上述 5 个文件） | 本地陈旧构建产物，含 README.html 等 |
| .github/workflows/deploy.yml | Git 已跟踪 | 唯一工作流，详见 DEPLOYMENT_REPORT.md |
| ps2.ps1（根目录，未跟踪） | 只读审查 | 用于创建 PHASE-0-AUDIT-PROMPT.md；有防覆盖守卫（已存在即 throw）；只写该提示文件，不触碰 docs/ |
| ps3.ps1（根目录，未跟踪） | 只读审查 | 基线校验脚本：git status / git diff --name-status / Get-FileHash 对比；**纯只读，无写入** |
| markdown-baseline.csv（根目录，未跟踪） | 47 条 Path+SHA256 | 内容保护基线，建议长期保留 |
| CLAUDE.md / PHASE-0-AUDIT-PROMPT.md | 未跟踪 | 项目规则与审计提示 |

### 1.4 Git 与远端

- 远端：`https://github.com/Motor0/motor-docblog.git`，与 `config.mjs:10` 的 `base: '/motor-docblog/'` **匹配正确**。
- 会话开始时既有状态：9 个 index.md 处于 modified（backend/databases、backend/language、frontent/frame、frontent/three、module/git、module/linux、module/xc、python/advance、python/base 各一）。按用户指示：**不追查、不恢复、不覆盖**。已确认 HEAD 中这 9 个文件本身就是自动生成的跳转模板（`git show HEAD:docs/backend/databases/index.md`），并非手写文章。

## 2. 现有功能

- 首页：VitePress `layout: home`，hero（name「开源对话过程」/ text「Be Water,My friends！！！」/ tagline「踩不完的坑」/ image fcsplus.png）+ 3 个 features（**均无 link，不可点击跳转**）。证据：docs/index.md:1-25。
- 导航：顶部仅「首页」+「MODULE FIVE」下拉（Linux / Git / 关于部署的问题）；Python、前端、后端三组导航**被注释掉**（config.mjs:19-47）。
- 侧边栏：auto-gen.mjs 按 SCAN_MAP 的 9 个目录递归扫描文件名生成，标题取文件名经 `formatTitle()`（去数字前缀 + 全部大写，auto-gen.mjs:25-28）。
- 目录大纲：`outline: { level: [2,4] }`（config.mjs:63-65）。
- 9 个分区 index.md 为客户端跳转模板（`layout: false` + `onMounted(() => router.go(首篇文章))`）。
- 主题：默认主题 + 模板级 CSS 变量覆盖；默认明暗切换可用；**无搜索**（config 中无 `search` 配置项）。
- 部署：push master → GitHub Actions 构建 → GitHub Pages（详见 DEPLOYMENT_REPORT.md）。

## 3. 问题与风险（按严重度排序）

### P0 — 内容保护违规风险（详见 §4）
`auto-gen.mjs` 在每次配置加载时无条件覆写 9 个 index.md。

### P1 — 结构性问题
1. **配置加载即产生文件写入副作用**：auto-gen.mjs:106-120 在模块顶层执行扫描与写入，dev/build/CI 均触发。配置应当是纯函数。
2. **大部分内容不可达**：Python / 前端 / 后端导航被注释（config.mjs:19-47），首页 features 无链接（docs/index.md:18-24），用户无法从首页或顶栏到达这些分区，只能靠直接 URL。
3. **无搜索**：47 篇技术文章、大量中文文件名，无搜索严重影响可用性。minisearch 7.2.0 已随 VitePress 内置，启用 local search 零新增依赖。
4. **文章无元数据**：36 篇文章无 frontmatter，无法支撑「Premium Editorial Blog」所需的日期/标签/摘要/阅读时长。受 Markdown 保护规则约束，不能给文章加 frontmatter —— 需要旁路元数据方案（见 ARCHITECTURE.md）。

### P2 — 代码质量 / 技术债
5. config.mjs:4-5 死导入：`import { text } from 'stream/consumers'`、`import { link } from 'fs'`（疑似编辑器自动补全误入，未使用）。
6. config.mjs:14 `themeConfig.base` 不是合法的 themeConfig 选项（base 只属于顶层，顶层已正确设置）；该行无效但无害。
7. vitepress-sidebar 1.33.1 死依赖（未引用）。
8. `config copy.mjs` 备份文件被 Git 跟踪，与生效配置并存易混淆。
9. `docs/README.md`（697 行）是开发笔记，内含 3 份 auto-gen 脚本副本（第 230/440/614 行附近），且**会被构建为公开页面**（dist/README.html 存在）——内部笔记暴露到公网站点。
10. 模板残留：首页两个按钮指向脚手架示例页 api-examples / markdown-examples（docs/index.md:11-16）；socialLinks 指向 vuejs/vitepress 而非作者仓库（config.mjs:67-69）；footer 版权「Copyright © 2019-present Evan You」（config.mjs:71-74）；hero 渐变为 VitePress 官方紫（style.css:94-102）。
11. `docs/python/index.md` 全文仅一行 `# 前端前置知识` —— 标题与 Python 分区不符（疑似复制粘贴错误）。受保护规则约束仅记录，不修改。
12. 目录拼写 `frontent`（应为 frontend）：改名会移动 Markdown 文件并破坏既有 URL，**违反保护规则，建议接受为既成事实**，仅在文案层面使用「前端」。
13. 孤儿资源目录 `狂神说Docker学习笔记.assets`（2 张 png 无对应文章）。不删除，仅记录。
14. 侧边栏标题来自文件名而非文章 H1：英文文件名被强制大写（「Git Flow」→「GIT FLOW」），与文章真实标题脱节。
15. style.css 约 60% 为注释掉的实验代码（第 137-200 行），无实际自定义设计。

### P3 — 依赖与版本
16. VitePress 2.0.0-alpha.15 为 **alpha 预发布版**，API 可能变动；lockfile 已锁定，当前可构建（用户确认原始构建成功）。按规则**不建议现在升级**，仅提示风险。
17. 未运行 npm audit（规则禁止 audit fix；本次也未执行 audit 查询），漏洞状态**未验证**。

## 4. 内容保护专项（G 区）——最高风险

**唯一写入点**：`docs/.vitepress/auto-gen.mjs:78-99` `ensureIndexFile()`：

```js
const indexPath = path.join(fullDir, 'index.md')
const content = `---\nsidebar: false\nlayout: false\n---\n<script setup>…router.go('${targetLink}')…`
fs.writeFileSync(indexPath, content, 'utf8')   // 第 98 行：无条件覆写
```

- 触发链：`config.mjs:3` import → auto-gen.mjs 顶层循环（106-120 行）→ 对 SCAN_MAP 全部 9 个目录调用 `ensureIndexFile` → **每次 `npm run docs:dev` / `docs:build`（含 CI 构建）都重写这 9 个 index.md**。
- 无存在性检查、无内容比对、无备份。直接违反 CLAUDE.md §2「Overwrite any existing index.md / Generate or replace Markdown files automatically」。
- 当前实际损害有限：HEAD 中这 9 个文件本就是同一模板（已用 `git show` 核实一例），用户确认 47 文件哈希与基线一致。**但任何未来对 index.md 的手工编辑（例如把分区首页做成编辑精选页）都会在下一次 dev/build 被静默摧毁**，CI build 同样会覆写（CI 工作区内的覆写不会推回仓库，但会改变构建产物）。
- 其余写入面排查结论：全项目（排除 node_modules 与 dist）检索 `writeFileSync|writeFile|appendFile|createWriteStream|renameSync|unlink|rmSync|Set-Content|Out-File`，命中仅 auto-gen.mjs:98 一处可执行写入；docs/README.md 中 3 处为文档内粘贴的代码文本；ps2.ps1 只写根目录提示文件且有防覆盖守卫；ps3.ps1 纯只读。**无其他脚本会创建/改名/移动/删除 Markdown。**

**建议（待批准，Phase 1 实施）**：删除 `ensureIndexFile` 的调用与函数（9 个 index.md 已存在于仓库，无需再生成），让 auto-gen.mjs 退化为纯内存侧边栏生成器。这是满足内容保护规则的最小改动。

## 5. 未验证事项（明确标注）

- 未执行浏览器/设备实测：响应式与视觉结论仅来自代码审查（见 RESPONSIVE_REPORT.md）。
- 未运行 npm audit：依赖漏洞状态未知。
- GitHub 仓库 Settings → Pages 的 Source 是否已设为「GitHub Actions」：本地无法核实。
- CI 中 `node-version: 20` 实际解析到的小版本（是否 ≥20.19）：未验证，仅知本机 v22.17.0 满足。
- 9 个 index.md 的 Git modified 具体成因：按用户指示未追查。
- `docs/.vitepress/cache/` 状态：ls 无输出，目录可能存在但为空，未深究。
- 「原始构建成功」「47 文件哈希与基线一致」为用户告知的已确认事实，本审计未重复执行。

## 6. 审计期间创建的文件

仅根目录 6 份新报告：PROJECT_AUDIT.md、ARCHITECTURE.md、DESIGN_SYSTEM.md、NAVIGATION_SEARCH_REPORT.md、RESPONSIVE_REPORT.md、DEPLOYMENT_REPORT.md。创建前已逐一确认同名文件不存在。无任何现有文件被修改。