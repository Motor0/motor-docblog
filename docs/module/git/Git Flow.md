## Git Flow

​	Git Flow 是一种基于 Git 分支模型的**工作流规范**，它定义了一套清晰的分支管理策略，适合团队协作和版本控制，尤其在需要频繁发布版本的项目中非常流行。它的核心思想是通过使用多个分支来隔离不同的开发任务（如新功能、修复 bug、发布版本等），并通过合并和标签管理版本发布。

​	在使用Git的过程中如果没有清晰流程和规划，否则,每个人都提交一堆杂乱无章的commit,项目很快就会变得难以协调和维护。GitFlow工作流通过为功能开发、发布准备和维护分配独立的分支，让发布迭代过程更流畅。严格的分支模型也为大型项目提供了一些非常必要的结构。

---

### **什么是 Git Flow？**
Git Flow 是一种**分支管理策略**，由 Vincent Driessen 在 2010 年提出。它通过定义不同用途的分支（比如主分支、开发分支、功能分支等），让团队开发过程更有序，避免代码混乱。  
- **比喻**：想象一个工厂流水线，主分支是最终产品（稳定版），开发分支是半成品加工区，其他分支是专门为某个功能或修复开辟的工作台，完成后并回半成品区，最后再上架到产品区。

---

### **Git Flow 的核心分支**
Git Flow 使用以下几种主要分支，每种有特定用途：

1. **main（或 master）**  
   - **作用**：存储稳定的、可随时发布的代码，通常对应生产环境的版本。
   - **特点**：只接受合并操作，不直接提交代码，常用标签（如 `v1.0.0`）标记发布版本。
   - **例子**：你的博客项目在 Gitee 上，`main` 分支包含已上线的代码，比如 `v1.0.0`（初始版本）。

2. **develop**  
   - **作用**：作为开发的主线，整合所有新功能和 bug 修复，代表最新的开发进度。
   - **特点**：不直接上线，但比 `main` 更活跃，包含即将发布的代码。
   - **例子**：`develop` 分支包含了“文章分类”功能，正在等待测试通过后合并到 `main`。

3. **feature/* 分支**  
   - **作用**：用于开发新功能，每个功能一个分支，从 `develop` 分出，最终合并回 `develop`。
   - **命名**：通常以 `feature/功能名` 命名，如 `feature/categories`。
   - **例子**：你在 `feature/categories` 分支开发博客的“文章分类”功能。

4. **release/* 分支**  
   - **作用**：为版本发布做准备，从 `develop` 分出，用于修复小 bug、调整文档或版本号，完成后合并到 `main` 和 `develop`。
   - **命名**：如 `release/1.1.0`。
   - **例子**：准备发布 `v1.1.0`（含文章分类），在 `release/1.1.0` 分支调整 CSS 和文档。

5. **hotfix/* 分支**  
   - **作用**：用于紧急修复线上 bug，从 `main` 分出，修复后合并回 `main` 和 `develop`。
   - **命名**：如 `hotfix/login-bug`。
   - **例子**：发现 `main` 分支上的登录页面有 bug，创建 `hotfix/login-bug` 修复。

6. **support/* 分支（可选）**  
   - **作用**：为老版本提供长期支持，从 `main` 的某个标签分出。
   - **例子**：如果 `v1.0.0` 需要维护，创建 `support/1.0.x` 分支。

---

### **Git Flow 的工作流程**
以下是 Git Flow 的典型流程，结合你的博客项目（Gitee 上的 `https://gitee.com/your-username/blog.git`）说明：

#### 前置知识

> 在 Gitflow 工作流程中，远程仓库通常只保留**长期活跃的核心分支**和**必要的临时协作分支**，具体如下：
>
> #### **一、长期保留的核心分支（必须有）**
>
> 这两类分支是远程仓库的 “主干”，贯穿项目全生命周期：
>
> 1. **`main`（或`master`）**
>    - 作用：存储生产环境的稳定代码，每一次提交都代表一个可部署的版本（通常打有版本标签，如`v1.0.0`）。
>    - 特性：不允许直接推送代码，只能通过**发布分支（`release/\*`）** 或**热修复分支（`hotfix/\*`）** 合并更新。
> 2. **`develop`**
>    - 作用：集成所有已完成的新功能，是开发团队的 “集成分支”，包含下一个版本的待发布内容。
>    - 特性：通过**功能分支（`feature/\*`）** 合并更新，不直接接收开发者的提交。
>
> #### **二、临时存在的协作分支（按需创建）**
>
> 这些分支是短期的，完成使命后会被删除，远程仓库中是否存在取决于团队协作需求：
>
> 1. **功能分支（`feature/\*`）**
>    - 何时存在：当多人协作开发同一个功能时，需要推送到远程供团队成员共享和同步。
>    - 示例：`feature/user-auth`（多人开发用户认证功能时）。
>    - 生命周期：功能合并到`develop`后，远程分支会被删除。
> 2. **发布分支（`release/\*`）**
>    - 何时存在：如果需要多人参与版本测试或发布准备（如测试人员验证版本），会推送到远程。
>    - 示例：`release/v1.2.0`（多人协作验证 1.2.0 版本时）。
>    - 生命周期：合并到`main`和`develop`后，远程分支会被删除。
> 3. **热修复分支（`hotfix/\*`）**
>    - 何时存在：紧急修复生产问题时，若需要多人协作排查，会推送到远程。
>    - 示例：`hotfix/login-error`（多人协作修复登录 bug 时）。
>    - 生命周期：合并到`main`和`develop`后，远程分支会被删除。
>
> #### **三、远程仓库分支的 “极简原则”**
>
> 远程仓库的分支应遵循 “少而精”，避免冗余：
>
> - **禁止保留已完成的临时分支**：功能 / 发布 / 热修复分支完成后必须删除远程分支，避免分支泛滥。
> - **核心分支受保护**：通过仓库设置（如 GitHub/GitLab 的 “分支保护规则”）禁止直接推送，只能通过合并请求（MR/PR）更新，确保代码质量。
>
> ### 首次推送时需要建立关联
>
> 如果你是第一次将本地分支推送到远程，需要使用 `-u` 参数建立关联：
>
> ```bash
> git push -u origin develop  # -u 表示 --set-upstream，建立关联
> 
> #或者自建在本地创建了分支，但是没关联可以先切换到分支，在关联
> git checkout -b <本地分支名>
> git branch --set-upstream-to=origin/<远程分支名> <本地分支名>
> ```
>
> **效果**：
>
> - 将本地 `develop` 分支推送到远程仓库。
> - 设置本地 `develop` 分支追踪远程的 `origin/develop`。
> - **后续**可以直接使用 `git push` 或 `git pull`，无需再指定远程分支
>
> #### **已存在关联的情况**
>
> ​	如果之前已经通过 `-u` 建立了关联，或者通过其他方式（如 `git checkout -b develop origin/develop`）创建了追踪关系，那么直接执行：
>
> ```bash
> git push origin develop  # 推送本地 develop 到远程
> #或者更简洁的方式
> git push  # 自动推送到关联的远程分支
> 
> #查看分支关联关系
> git branch -vv
> ```

**场景**  

​	你的博客项目当前在 `main` 分支有 `v1.0.0`（初始版本），`develop` 分支包含一些未发布的功能。你想开发“文章分类”功能，发布为 `v1.1.0`，并修复一个紧急登录 bug。

---

#### **（1）初始化 Git Flow**
如果你是第一次用 Git Flow，可以用工具（如 `git-flow` 插件）初始化，或者手动创建 `main` 和 `develop` 分支：
```bash
git checkout -b develop
git push origin develop #当首次使用的时候，远程仓库也没有分支时，可以自行创建push即可，远程仓库会直接创建develop分支
```
**例子**：你的 Gitee 仓库有了 `main` 和 `develop` 分支，`main` 是 `v1.0.0`，`develop` 用于开发。

---

#### **（2）开发新功能（feature 分支）**
1. 从 `develop` 创建功能分支：
   ```bash
   git checkout develop
   git checkout -b feature/categories #创建并切换到分支
   ```
2. 开发代码并提交：
   ```bash
   # 编辑 category.html, category.js
   git add .
   git commit -m "Add article categories feature"
   ```
3. 推送分支到 Gitee：
   ```bash
   #多人协作时才需要这一步
   git push origin feature/categories
   ```
4. 开发完成后，合并回 `develop`：
   ```bash
   git checkout develop
   git merge feature/categories
   git push origin develop  #这一步需要先关联远程仓库分支
   ```
5. 删除功能分支：
   ```bash
   git branch -d feature/categories
   git push origin --delete feature/categories
   ```

> 现实过程中可能**“先推 feature 分支→评审→合并到 develop”** 是更规范、更普适的做法，尤其适合团队协作和长期维护的项目。
>
> 个人模拟过程，就不需要那么麻烦，直接在本地创建feature，然后合并到develop之后推送到远程仓库上即可

**例子**：你在 `feature/categories` 开发了“文章分类”功能，合并到 `develop`，Gitee 的 `develop` 分支现在包含新功能。

---

#### **（3）准备发布（release 分支）**
当 `develop` 的功能准备发布时，创建 `release` 分支：
1. 从 `develop` 创建：
   ```bash
   git checkout develop
   git checkout -b release/1.1.0
   ```
2. 调整代码（比如修复小 bug、更新版本号）：
   ```bash
   # 修改 category.css, README.md
   git add .
   git commit -m "Prepare release v1.1.0"
   ```
3. 合并到 `main` 和 `develop`：
   ```bash
   git checkout main
   git merge release/1.1.0
   git tag -a v1.1.0 -m "Release v1.1.0: Article categories"
   git checkout develop
   git merge release/1.1.0
   ```
4. 推送 `main`、标签和 `develop` 到 Gitee：
   ```bash
   git push origin main
   git push origin develop
   git push origin v1.1.0
   ```
5. 删除 `release` 分支：
   ```bash
   git branch -d release/1.1.0
   git push origin --delete release/1.1.0
   ```
   
   > 什么情况下需要推送 release 分支？
   > 虽然不强制推送，但以下场景可能需要将 release 分支推送到远程：
   >
   > - 多人协作发布
   >   如果团队成员需要共同参与发布测试，可将 release 分支推送到远程，让他人拉取和验证：
   >   `git push -u origin release/1.1.0  # 推送到远程`
   >
   > - 与持续集成系统集成
   >   某些 CI/CD 工具需要远程分支触发自动化测试或部署流程。
   >
   > **即使没有显式推送 release 分支到远程，删除命令也不会报错，因为 Git 允许尝试删除不存在的远程分支**。
   >
   > 1. **如果远程存在该分支**：直接删除。
   > 2. **如果远程不存在该分支**：命令会执行成功，但实际上没有删除任何东西。Git 不会报错
   >
   > **为什么要保留这个删除命令？**
   >
   > 虽然远程可能没有该分支，但保留删除命令有两个好处：
   >
   > 1. **团队协作的一致性**：如果其他开发者曾将该 release 分支推送到远程（例如用于测试），你的删除命令可以确保清理这些残留分支。
   > 2. **流程标准化**：无论是否推送过，统一执行删除命令可以简化记忆，避免遗漏。

**例子**：`release/1.1.0` 分支用于调整“文章分类”功能的 CSS 和文档，合并后 Gitee 的 `main` 分支更新为 `v1.1.0`，带标签。

---

#### **（4）修复紧急 bug（hotfix 分支）**
如果 `main` 分支的 `v1.1.0` 有登录 bug：
1. 从 `main` 创建 `hotfix` 分支：
   ```bash
   git checkout main
   git checkout -b hotfix/login-bug
   ```
2. 修复并提交：
   ```bash
   # 修改 login.js
   git add .
   git commit -m "Fix login bug"
   ```
3. 合并到 `main` 和 `develop`：
   ```bash
   git checkout main
   git merge hotfix/login-bug
   git tag -a v1.1.1 -m "Hotfix: Fix login bug"
   git checkout develop
   git merge hotfix/login-bug
   ```
4. 推送更新和标签到 Gitee：
   ```bash
   git push origin main
   git push origin develop
   git push origin v1.1.1
   ```
5. 删除 `hotfix` 分支：
   ```bash
   git branch -d hotfix/login-bug
   git push origin --delete hotfix/login-bug
   ```

**例子**：你修复了登录 bug，Gitee 的 `main` 分支更新为 `v1.1.1`，`develop` 也同步了修复。

---

### **完整例子（博客项目）**
假设你的博客项目在 Gitee 上，初始版本是 `v1.0.0`，现在用 Git Flow 开发“文章分类”并发布 `v1.1.0`：

1. **初始化**：
   ```bash
   git checkout -b develop
   git push origin develop
   ```

2. **开发功能**：
   ```bash
   git checkout develop
   git checkout -b feature/categories
   # 编辑 category.html, category.js
   git add .
   git commit -m "Add article categories feature"
   git push origin feature/categories
   git checkout develop
   git merge feature/categories
   git push origin develop
   git branch -d feature/categories
   git push origin --delete feature/categories
   ```

3. **发布版本**：
   ```bash
   git checkout develop
   git checkout -b release/1.1.0
   # 修改 category.css, README.md
   git add .
   git commit -m "Prepare release v1.1.0"
   git checkout main
   git merge release/1.1.0
   git tag -a v1.1.0 -m "Release v1.1.0: Article categories"
   git checkout develop
   git merge release/1.1.0
   git push origin main
   git push origin develop
   git push origin v1.1.0
   git branch -d release/1.1.0
   git push origin --delete release/1.1.0
   ```

4. **修复 bug**：
   ```bash
   git checkout main
   git checkout -b hotfix/login-bug
   # 修改 login.js
   git add .
   git commit -m "Fix login bug"
   git checkout main
   git merge hotfix/login-bug
   git tag -a v1.1.1 -m "Hotfix: Fix login bug"
   git checkout develop
   git merge hotfix/login-bug
   git push origin main
   git push origin develop
   git push origin v1.1.1
   git branch -d hotfix/login-bug
   git push origin --delete hotfix/login-bug
   ```

**Gitee 上结果**：
- `main` 分支：包含 `v1.1.0`（文章分类）和 `v1.1.1`（修复登录 bug）。
- `develop` 分支：包含文章分类和登录 bug 修复，准备下一次开发。
- 标签：`v1.1.0` 和 `v1.1.1` 可见于 Gitee 的“标签”选项卡。
- 分支 `feature/categories`、`release/1.1.0`、`hotfix/login-bug` 已删除，仓库整洁。

---

### **回退与标签**
“合并删除分支后还能回退吗？” 在 Git Flow 中，答案是**可以**：
- **用标签回退**：每个发布版本（如 `v1.1.0`）都有标签，随时可以回退：
  ```bash
  git checkout main
  git reset --hard v1.1.0
  git push origin main --force
  ```
  这会将 `main` 分支恢复到 `v1.1.0` 的状态。
- **用提交记录回退**：即使分支删除，`git log` 或 `git reflog` 能找到 `feature/categories` 或 `release/1.1.0` 的提交 ID（如 `abc1234`），用 `git reset --hard abc1234` 回退。
- **Gitee 协作**：回退后用 `--force` 推送，注意通知团队。

---

### **Git Flow 的优点与注意事项**
**优点**：
- **结构清晰**：不同分支有明确职责，适合多人协作。
- **版本管理**：通过标签（如 `v1.1.0`）和 `main` 分支，确保稳定版本可追溯。
- **隔离开发**：功能、发布、修复互不干扰。

**注意事项**：
- **复杂性**：Git Flow 适合中大型项目，小项目可能用简单分支（如 `main` + 功能分支）就够。
- **冲突管理**：`develop` 和 `main` 频繁合并可能引发冲突，需定期同步。
- **Gitee 集成**：建议用 Gitee 的 Pull Request 管理 `feature` 和 `release` 分支的合并，增加代码审查。
- **工具支持**：可以用 `git-flow` 插件简化操作（比如 `git flow feature start categories`），但手动操作也完全可行。

---

**总结**

​	Git Flow 是一种规范的分支管理策略，通过 `main`、`develop`、`feature`、`release` 和 `hotfix` 分支，组织开发、发布和修复流程。结合你的博客项目，Git Flow 让“文章分类”功能的开发、发布 `v1.1.0` 和修复登录 bug（`v1.1.1`）井然有序。即使分支删除，标签和提交记录确保你随时可以回退到 `v1.1.0` 或其他状态。

**快速总结**： 
	Git Flow 就像一个分门别类的文件夹系统：`main` 放成品，`develop` 放半成品，`feature` 搞新功能，`release` 准备上线，`hotfix` 修紧急 bug。你的 Gitee 项目用 Git Flow 后，版本管理更清晰，协作更顺畅。

## 多人协作时的git flow流程

**以gitee平台为例子，合适的话，可以使用gitflow这个工具进行操作，他整合了下面很多命令----`git flow start(finish) ....`就可以解决问题**

### 步骤1：初始化远程仓库（管理员）

- 创建远程仓库（如 my-project）在 Gitee 上
- 设置默认分支为 develop
- 配置分支保护规则（禁止直接推送到 main / develop）

### 步骤2：开发者克隆仓库并切换到 `develop`

```bash
git clone https://gitee.com/yourname/my-project.git 
cd my-project
git checkout develop
```

### 步骤3：基于 `develop` 创建功能分支

```bash
git checkout -b feature/login
```

### 步骤4：开发完成后添加、提交、推送到远程

```bash
git add .
git commit -m "完成登录功能"
git push origin feature/login
```

### 步骤5：在 Gitee 上发起 Pull Request（PR）

在 Gitee 页面上：

1. 进入你的项目页面
2. 点击 “Pull Request” → “新建 Pull Request”
3. 源分支：`feature/login`
4. 目标分支：`develop`
5. 填写标题和描述
6. 指定 Reviewer（评审人）

### 步骤6：代码审查（Code Review）

- 团队成员可以评论、提出修改建议
- 可查看 diff、讨论逻辑
- CI 构建成功后才允许合并（可配置）

### 步骤7：有权限的人点击 Merge 完成合并

- 合并方式可以选择：
  - `Merge commit`（保留历史）
  - `Squash and merge`（压缩为一个提交）
  - `Rebase and merge`（变基后合并）

### 步骤8：删除已合并的功能分支

```bash
git push origin --delete feature/login
```

### 步骤9：定期从远程拉取更新

其他开发者可以同步最新代码：

```bash
git checkout develop
git pull origin develop
```

#### 推荐设置（Gitee）

| 设置项   | 推荐配置                                  |
| -------- | ----------------------------------------- |
| 默认分支 | `develop`                                 |
| 分支保护 | 对`develop`和`main`启用保护，禁止强制推送 |
| PR 要求  | 需要至少 1 人审核通过、CI 成功            |
| 权限控制 | 普通开发者只能推送到自己的 feature 分支   |

####  四、Hotfix 紧急修复流程（简要）

-  基于 `main` 创建 hotfix 分支:

```bash
git checkout -b hotfix/urgent-bug main
```

- 修复 bug 并提交:

```bash
git add . && git commit -m "修复紧急 bug"
git push origin hotfix/urgent-bug
```

- 提交 PR 合并到 `main` 和 `develop`
- 审核通过后合并，并打 tag（如 `v1.1`）

