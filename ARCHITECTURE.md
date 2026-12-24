# ARCHITECTURE.md — 当前架构与推荐架构（Phase 0 提案，未实施）

> 本文档为审计提案。所有「推荐」内容均需人工批准后才进入实施阶段。
> 硬约束：保留 VitePress + npm + package-lock.json；docs/ 下现有 Markdown 不可变。

---

## 1. 当前架构

```
配置加载链（现状）：
npm run docs:dev / docs:build
  └─ vitepress 加载 docs/.vitepress/config.mjs
       └─ import './auto-gen.mjs'            ← config.mjs:3
            ├─ 顶层立即执行 scanDir() × 9     ← auto-gen.mjs:106-120（纯读，可接受）
            └─ ensureIndexFile() × 9          ← auto-gen.mjs:78-99
                 └─ fs.writeFileSync(index.md) ← 第 98 行【副作用：覆写文章，P0 风险】
       └─ themeConfig.sidebar = sidebarObj（内存对象，这部分设计合理）
       └─ themeConfig.nav 用 getNavLink() 取各分区首篇文章链接

主题链：
docs/.vitepress/theme/index.js（官方脚手架原样，extends DefaultTheme）
  └─ import './style.css'（模板变量 + 注释实验代码，无实质定制）
```

特征与问题：
1. **配置不是纯函数**：import 即写盘（auto-gen.mjs 顶层副作用），dev/build/CI 全触发。
2. 侧边栏数据源是**文件名**（formatTitle 去前缀+大写，auto-gen.mjs:25-28），不是文章标题；文章无 frontmatter，无元数据可用。
3. 分区入口依赖 9 个**客户端跳转 index.md**（layout:false + router.go），SSR 输出为空壳，无 SEO 内容、无 SSR 重定向。
4. 死代码/死依赖：config.mjs:4-5 无用 import；vitepress-sidebar 未引用；`config copy.mjs` 备份被跟踪。
5. docs/README.md（697 行开发笔记）被当作站点页面发布。
6. 导航覆盖不全：Python/前端/后端顶栏入口被注释（config.mjs:19-47）；首页 features 无链接。

## 2. 推荐架构（保留 VitePress，最小侵入）

核心原则：**文章只读，元数据旁路，配置纯函数，生成物只进内存**。

```
推荐配置加载链：
config.mjs
  └─ import { buildSidebar, getNavLink } from './sidebar.mjs'（由 auto-gen.mjs 改造）
       ├─ 递归扫描 docs/ 目录（只读）
       ├─ 读取旁路元数据 docs/.vitepress/metadata.json（新建，见下）
       └─ 返回 { sidebar, navLinks } —— 零文件写入
```

### 2.1 旁路元数据（解决「文章无 frontmatter 且不可改」的矛盾）

新建 `docs/.vitepress/metadata.json`（**新文件，不触碰任何 md**），按路径键控：

```jsonc
{
  "module/git/常规操作.md": {
    "title": "Git 常规操作",        // 取自文章 H1（只读提取）或人工命名
    "date": "2025-06-20",          // 可取 git log 首次提交时间（只读）
    "tags": ["git"],
    "description": "…",            // 人工/只读提取首段
    "section": "module/git"
  }
}
```

- 侧边栏与未来的首页文章列表、标签页全部读这份 JSON，不再依赖文件名大写。
- 生成方式：一次性只读脚本提取 H1/首段 + git log 日期，产出**新** JSON 文件供人工校对；绝不写回 md。
- 该脚本与 JSON 均属新增文件，实施前按 CLAUDE.md §4 走审批。

### 2.2 分区入口页

- 9 个跳转 index.md **保持仓库现状不动**（它们已是生成模板且被 Git 跟踪）。
- 仅移除再生成逻辑（删除 ensureIndexFile 调用），使这些文件从此稳定、可手工演进。
- 未来若要做「编辑精选分区首页」，属于对 index.md 的**内容变更**，需单独明确批准（CLAUDE.md 禁止覆写 index.md，届时需用户逐文件授权）。
- `docs/python/index.md` 内容错误（仅一行「# 前端前置知识」）：记录在案，修改需单独批准。

### 2.3 主题分层

```
docs/.vitepress/theme/
  index.js          // 注册自定义组件与 Layout 插槽（渐进增强）
  styles/
    tokens.css      // 设计令牌：色彩/字体/间距（见 DESIGN_SYSTEM.md）
    typography.css  // 编辑级排版：CJK 字体栈、行高、段距
    components.css  // 首页/文章页/侧边栏覆盖
  components/       // 如 ArticleMeta.vue（读 metadata.json 展示日期/标签）
```

现有 style.css 的模板变量可并入 tokens.css；注释实验代码清理属配置文件修改，需批准。

## 3. 建议目录结构（目标态）

```
motor-docblog/
├─ docs/
│  ├─ (现有 47 个 md 与 assets —— 全部原位不动)
│  ├─ public/                      # 现有，不动
│  └─ .vitepress/
│     ├─ config.mjs                # 清理死导入/无效键/模板残留（需批准）
│     ├─ sidebar.mjs               # auto-gen.mjs 改造：纯读、零写入（需批准）
│     ├─ metadata.json             # 新增：旁路元数据
│     ├─ theme/ …                  # 见 2.3
│     └─ dist/                     # 构建产物，已 gitignore，维持
├─ .github/workflows/
│  ├─ deploy.yml                   # 现有，微调见 DEPLOYMENT_REPORT.md
│  └─ ci.yml                       # 建议新增：PR/feature 分支只构建不部署
├─ scripts/                        # 建议新增：只读元数据提取脚本（产出新 JSON）
├─ markdown-baseline.csv           # 保留，内容保护基线
├─ ps3.ps1                         # 保留，只读校验器
└─ package.json / package-lock.json # 不动（vitepress-sidebar 移除属依赖变更，单独审批）
```

说明：`config copy.mjs` 建议未来删除或移出 docs/（删除文件需明确批准，本阶段不动）；`frontent` 拼写错误**不改名**（移动 md 违反保护规则），接受为既成 URL。

## 4. 迁移计划（保留 VitePress，小步可审）

| 阶段 | 内容 | 涉及文件 | 风险 |
|---|---|---|---|
| **Phase 1（最高优先）** | 拆除 index.md 覆写：删除 auto-gen.mjs 中 ensureIndexFile 函数及第 117 行调用；顺带清理 config.mjs:4-5 死导入与 :14 无效 themeConfig.base | auto-gen.mjs、config.mjs（2 个配置文件，需批准） | 低。9 个 index.md 已存在，侧边栏逻辑不变。验证：build 成功 + ps3.ps1 哈希全 UNCHANGED + git diff 仅 2 配置文件 |
| **Phase 2** | 启用本地搜索 + 补齐导航（恢复 Python/前端/后端顶栏、首页 features 加链接）+ 中文界面文案（docFooter/outline/search 翻译） | config.mjs、docs/index.md 的 features 链接**属 md 修改，需单独逐项批准**；可先只改 config 侧 | 低-中。首页 md 受保护，features 链接一项必须单独授权 |
| **Phase 3** | 旁路元数据：新增只读提取脚本 + metadata.json；侧边栏标题改读元数据 | 新增 scripts/、metadata.json；sidebar.mjs | 低。全部新文件；md 零接触 |
| **Phase 4** | 设计系统落地：tokens/typography/components CSS + 主题组件 | theme/ 下文件 | 中。纯样式，需明暗双主题与移动端回归 |
| **Phase 5** | CI 加固：新增 ci.yml（PR 只构建）、deploy.yml 微调（Node 版本固定等） | .github/workflows/ | 低。不动部署触发条件除非批准 |
| 暂缓 | 移除 vitepress-sidebar 死依赖、删除 config copy.mjs、处理孤儿 assets、README.md 是否移出站点 | 依赖/文件删除 | 均需单独明确批准，默认不做 |

每阶段执行前后：跑 `npm run docs:build` + `ps3.ps1` 基线校验 + `git diff --stat`，确认 47 个 md 哈希不变。

## 5. 明确不做

- 不迁移框架、不换包管理器、不升级 VitePress alpha 版本（当前可构建）。
- 不改名/移动/重写任何现有 md，不给文章补 frontmatter。
- 不删除任何文件（含孤儿资源与备份配置），除非逐项获批。