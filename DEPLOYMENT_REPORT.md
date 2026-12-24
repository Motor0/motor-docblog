# DEPLOYMENT_REPORT.md — 构建与部署审计（Phase 0）

> 只读审计。未触发任何部署、推送或 Actions 运行；未执行 npm install/audit/build。
> 「原始构建成功」为用户已确认事实，本审计未重复执行。

---

## 1. 现有部署工作流

唯一工作流：`.github/workflows/deploy.yml`（已通读全文）。

```
触发：push → master（:6-7）；workflow_dispatch 手动（:10）
权限：contents:read / pages:write / id-token:write（:13-16）✓ 最小权限，正确
并发：group=pages，cancel-in-progress:false（:19-21）

build（ubuntu-latest）：
  checkout@v4（fetch-depth:0，:28-31）
  setup-node@v4（node-version:20，cache:npm，:33-37）
  npm ci（:39-40）
  npm run docs:build（:42-43）
  upload-pages-artifact@v3，path: docs/.vitepress/dist（:45-49）

deploy：
  needs:build，environment:github-pages
  deploy-pages@v4（:59-61）
```

配套事实核实：
- 远端 `https://github.com/Motor0/motor-docblog.git`（git remote -v）与 `config.mjs:10` `base:'/motor-docblog/'` **匹配** ✓。
- `docs/.vitepress/dist/` 已被 .gitignore:5 忽略，`git ls-files docs/.vitepress/` 确认**构建产物未被跟踪** ✓（本地存在的 dist 为陈旧产物，不影响 CI）。
- npm scripts 与工作流命令一致（package.json:8 `docs:build` = `vitepress build docs`）✓。
- lockfileVersion 3，`npm ci` 可复现安装 ✓。
- 当前分支 feature/premium-2.0：**推送本分支不会触发部署**；合入 master 即自动部署。

总体评价：工作流结构是 VitePress 官方推荐范式，权限、并发、artifact 路径均正确，**基础健康**。

## 2. 风险与潜在失败点

### R1（高）— CI 构建同样执行 index.md 覆写
`npm run docs:build` 加载 config.mjs → auto-gen.mjs 顶层 `ensureIndexFile()` → 在 CI 工作区覆写 9 个 index.md（auto-gen.mjs:98、106-120）。
- 当前后果有限：覆写内容与仓库已提交版本一致（HEAD 即同一模板，已核实一例；用户确认哈希与基线一致），产物不变。
- 潜在后果：未来任何手工演进的 index.md 会在 CI 中被静默替换，**线上与仓库内容不一致**，且本地 dev 同样覆写。修复属 Phase 1（拆除写入逻辑），修复后此风险消除。
- CI 中的覆写不会推回仓库（工作流无 commit/push 步骤，已核实）✓。

### R2（中）— Node 版本与 Vite 7 engines 的边界
- vite 7.2.6 要求 `^20.19.0 || >=22.12.0`（node_modules/vite/package.json 实测）。
- 工作流 `node-version: 20` 由 setup-node 解析为最新 20.x（当前 ≥20.19，满足）；**CI 实际解析版本未验证**。若未来 runner 缓存/镜像固定到旧 20.x（<20.19），构建将因 engines 失败。
- 本机 Node v22.17.0 满足要求 ✓。
- 建议：固定 `node-version: 22`（或 `20.19`），与本机大版本对齐，消除歧义。

### R3（中）— 无 PR/feature 分支构建门禁
- 仅 master push 触发，且该工作流直接部署。坏构建只能在合入 master 后才发现，**失败即线上中断**（Pages 保留旧版本，但无前置拦截）。
- 建议：新增 `ci.yml`，对 pull_request / feature 分支只跑 `npm ci + docs:build`，不部署。属新增文件，需批准（Phase 5）。

### R4（低）— alpha 版框架
- vitepress 2.0.0-alpha.15 为预发布版，API/行为可能随版本变动；lockfile 已锁定，`npm ci` 保证 CI 与本地一致 ✓。按规则不升级，仅记录：未来升级须单独审批并全量回归。

### R5（低）— 配置细节
- `fetch-depth: 0`（:31）为 lastUpdated 准备，但 config.mjs **未启用 lastUpdated** → 全量克隆历史属浪费；若 Phase 2 启用 lastUpdated 则恰好需要，建议保留并在启用后受益。
- :18 注释「跳过正在进行的旧任务」与 `cancel-in-progress: false` 实际语义不符（false=排队等待，不跳过也不取消）。行为本身安全（避免部署互踩），仅注释误导。
- `themeConfig.base`（config.mjs:14）为无效键，不影响部署（顶层 base 正确）。

### R6（未验证）— 仓库侧 Pages 设置
- GitHub 仓库 Settings → Pages → Source 必须为「GitHub Actions」，deploy-pages@v4 才能成功。本地无法核实，**未验证**。若仍为「Deploy from a branch」，deploy 任务会失败。
- 仓库是否为 public / Pages 是否对私有库可用（计划限制）：未验证。

### R7（低）— 依赖安全状态未知
- 按规则未运行 npm audit / audit fix。漏洞状态**未验证**；不自动修复，如需评估可单独批准后运行只读 `npm audit --omit=dev` 类查询（devDependencies 为主的本站攻击面小）。

## 3. 建议的 CI/CD 改进（全部待批准）

| 优先 | 改进 | 改动面 | 阶段 |
|---|---|---|---|
| 1 | 拆除 auto-gen.mjs 写入逻辑（消除 R1，同时保护本地 dev） | auto-gen.mjs、config.mjs | Phase 1 |
| 2 | 新增 ci.yml：PR/feature 分支 `npm ci + docs:build` 门禁，不部署 | 新文件 .github/workflows/ci.yml | Phase 5 |
| 3 | deploy.yml `node-version: 22`（或 20.19），修正 :18 注释 | deploy.yml 2 行 | Phase 5 |
| 4 | 部署后 smoke check（可选）：curl 首页与任一文章页断言 200 | deploy.yml 追加 step | Phase 5（可选） |
| 5 | 启用 lastUpdated 使 fetch-depth:0 物尽其用（配合中文文案） | config.mjs | Phase 2 |
| 6 | 人工核对仓库 Pages Source = GitHub Actions（R6） | 仓库设置（人工操作，非代码） | 立即建议 |

不建议：更换部署方式（gh-pages 分支推送等）、引入第三方 action、升级 VitePress 大版本、在 CI 中运行任何写 md 的脚本。

## 4. 构建行为记录

- 本审计**未执行** build/dev/preview（避免触发 auto-gen 覆写，保护现场）。
- 用户已确认：原始构建成功；47 个 md 与 markdown-baseline.csv SHA256 全部一致。
- 未来每次实施后的验收命令（提案）：`npm run docs:build` → `pwsh ps3.ps1`（基线校验，纯只读）→ `git diff --stat`（确认仅预期文件变更）。

## 5. 未验证事项汇总

- CI 实际 Node 20.x 小版本解析结果。
- GitHub 仓库 Pages Source 设置与仓库可见性。
- 依赖漏洞状态（未运行 audit）。
- 线上站点当前实际状态（未访问线上 URL，未触发部署）。