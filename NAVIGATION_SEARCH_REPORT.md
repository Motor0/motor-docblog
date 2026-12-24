# NAVIGATION_SEARCH_REPORT.md — 导航与搜索审计（Phase 0）

> 只读审计结论 + 改进提案；未修改任何配置。证据均给出文件与行号。

---

## 1. 现有导航结构

### 1.1 顶部导航（config.mjs:17-57）

实际生效仅 2 项：
- 「首页」→ `/`
- 「MODULE FIVE」下拉 → Linux / Git / 关于部署的问题（经 `getNavLink()` 跳各分区**首篇文章**）

**被注释掉的导航**（config.mjs:19-47）：Python（advance/base）、前端（框架/三件套）、后端（databases/language）。
后果：6 个分区中 3 个（Python、前端、后端）从顶栏完全不可达。

### 1.2 首页入口（docs/index.md:10-24）

- hero 按钮：`Markdown Examples → /markdown-examples`、`关于 → /api-examples` —— 均指向**脚手架示例页**，非真实内容。
- features 3 张卡片（技术/功能/建议）**均无 `link` 字段**，不可点击。
- 结论：首页没有任何通往真实文章分区的入口。新访客只能靠顶栏 MODULE FIVE 或直接 URL。

### 1.3 侧边栏（auto-gen.mjs）

- 生成方式：SCAN_MAP 9 个目录（auto-gen.mjs:9-22）递归扫描，`index.md` 与点文件跳过（:41），按文件名自然排序（:34-36，numeric:true）。
- 标题：`formatTitle()` = 去数字前缀 + **toUpperCase()**（:25-28）。英文文件名被强制大写（「Git Flow」→「GIT FLOW」、「tty-usage-guide」→「TTY-USAGE-GUIDE」），与文章 H1 脱节；中文不受影响。
- 分组 `collapsed: false` 全部展开（:53）：module/linux 含 15+ 条目与 docker 子组，侧边栏很长。
- 覆盖缺口：`/python/` 根路径不在 SCAN_MAP（只有 advance/base 两个子路径）→ 访问 `/python/`（python/index.md）时无侧边栏；根级 README/api-examples/markdown-examples 也不在任何侧边栏中。
- 多路径 sidebar 对象按前缀匹配，跨分区跳转时侧边栏正确切换（机制本身健康）。

### 1.4 分区入口页（9 个 index.md）

- 内容为客户端跳转模板：`layout: false` + `onMounted(() => router.go(首篇文章))`。
- 问题：SSR 输出空壳（无内容、无 meta 重定向），直接访问/搜索引擎抓取时是空白页；跳转目标硬编码为扫描时首篇文章，文章增减后需重新生成才更新——而再生成正是 P0 覆写风险源（见 PROJECT_AUDIT.md §4）。
- 两难现状：**保留文件、停止再生成**是当前规则下的最优解（文件已在 Git 中，内容稳定）；代价是新增文章不会自动改变跳转目标，可接受。

### 1.5 其他

- 大纲：`outline: { level: [2,4] }`（config.mjs:63-65），合理。
- 未配置：`lastUpdated`、`editLink`、`docFooter` 文案、`returnToTopLabel`、`sidebarMenuLabel`、`darkModeSwitchLabel` 等 —— 中文站点将显示默认英文界面文案（框架默认行为）。
- socialLinks 指向 vuejs/vitepress（config.mjs:67-69），非作者仓库。

## 2. 搜索实现

**现状：完全没有搜索。**
- config.mjs 全文无 `themeConfig.search` 配置项（已通读核实）。
- style.css:132-134 的 `.DocSearch` 变量覆盖是模板残留（Algolia 样式钩子），无实际 Algolia 配置。
- VitePress 内置 local search 依赖 minisearch **7.2.0 已在 lockfile 中**（传递依赖），启用零新增依赖。
- 对 47 篇中文技术笔记而言，无搜索是最影响日常可用性的缺口之一。

## 3. 问题清单（按影响排序）

| # | 问题 | 证据 | 影响 |
|---|---|---|---|
| 1 | 无搜索 | config.mjs 无 search 键 | 高：内容不可检索 |
| 2 | Python/前端/后端顶栏入口被注释 | config.mjs:19-47 | 高：半数分区不可达 |
| 3 | 首页按钮指向示例页、features 无链接 | docs/index.md:11-24 | 高：首页无内容入口（修改受 md 保护约束） |
| 4 | 侧边栏标题=文件名大写，非文章标题 | auto-gen.mjs:25-28 | 中：可读性/专业感差 |
| 5 | 分区入口为客户端跳转空壳页 | 9 个 index.md | 中：SEO/直链体验差 |
| 6 | /python/ 根无侧边栏 | SCAN_MAP 缺项 | 低-中 |
| 7 | 界面文案英文默认 | 未配置 docFooter 等 | 低：中文站一致性 |
| 8 | 侧边栏全展开过长 | auto-gen.mjs:53 | 低：linux 分区滚动负担 |
| 9 | socialLinks/版权模板残留 | config.mjs:67-74 | 低：品牌错误 |

## 4. 建议改进（全部待批准，按实施顺序）

### 4.1 启用本地搜索（仅改 config.mjs，零新依赖）

```js
themeConfig: {
  search: {
    provider: 'local',
    options: {
      translations: {
        button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
        modal: { noResultsText: '无法找到相关结果', resetButtonTitle: '清除查询',
                 footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
      },
      miniSearch: { options: { tokenize: (text) => text.split(/[\s\-_/.,;:!?，。、；：！？（）()]+/).filter(Boolean) } }
    }
  }
}
```
- 中文分词：minisearch 默认按空格/标点切词，对中文长句召回有限；上面的自定义 tokenize 为保守起点，**实际中文召回效果未实测**，实施后需用真实查询验证，必要时引入按字 bigram 策略（仍零依赖）。
- 可加 `_render`/detailedView 保持默认，先最小启用。

### 4.2 恢复完整导航（仅改 config.mjs）

- 取消注释并整理为：首页 / 前端（框架·三件套）/ 后端（数据库·语言）/ Python（基础·进阶）/ 模块（Linux·Git·部署）。
- `getNavLink` 机制保留；「MODULE FIVE」更名为「模块」。
- SCAN_MAP 增加 `/python/` 根条目需评估：python/index.md 内容错误（一行「前端前置知识」），加侧边栏前建议先由人工决定该页去留（改 md 需单独批准）。

### 4.3 中文界面文案（仅改 config.mjs）

`docFooter: { prev: '上一篇', next: '下一篇' }`、`outline: { label: '本页目录' }`、`darkModeSwitchLabel: '外观'`、`sidebarMenuLabel: '菜单'`、`returnToTopLabel: '回到顶部'`、`lastUpdated: { text: '最后更新于' }`（若启用 lastUpdated，CI 已 fetch-depth:0，无需改工作流）。

### 4.4 侧边栏标题治理（Phase 3，配合 metadata.json）

sidebar.mjs 优先读旁路元数据 title，回退文件名；去掉 toUpperCase；linux 等长分区设 `collapsed: true`。全部在配置/新文件层完成，**不改文章**。

### 4.5 首页入口（受限项）

hero 按钮与 features 链接的修复必须修改 docs/index.md —— 受 CLAUDE.md §2 保护，**需用户对该文件单独明确授权**后才可实施；未授权前仅做 config 侧改进。

### 4.6 品牌修正（仅改 config.mjs）

socialLinks → `https://github.com/Motor0/motor-docblog`；footer 版权 → 作者名义（文案由用户定）。

## 5. 未验证事项

- 搜索启用后的中文召回质量：未实测（本阶段未改配置、未运行站点）。
- 默认英文界面文案的具体字符串：基于 VitePress 默认主题已知默认值，未在本站运行核对。
- 移动端导航折叠行为：默认主题机制，未做设备实测（见 RESPONSIVE_REPORT.md）。