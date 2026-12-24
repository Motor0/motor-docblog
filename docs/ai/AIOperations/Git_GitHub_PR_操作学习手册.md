# Git 与 GitHub Pull Request 操作学习手册

> 用途：记录本次将本地 VitePress 项目推送到 GitHub、创建 Pull
> Request（PR）、理解审核与合并，以及查看和保留旧版本的完整学习过程。
>
> 项目环境：Windows 10 Enterprise、PowerShell、VS Code、Git、Node.js /
> npm。
>
> 项目目录：`D:\A_TEST_DEMO\CC\testdemo\motor-docblog`
>
> GitHub 仓库：<https://github.com/Motor0/motor-docblog>
>
> 本次开发分支：`feature/premium-2.0`
>
> 正式分支：`master`

------------------------------------------------------------------------

## 一、先理解 Git 和 GitHub 分别做什么

### 1. Git 是什么？

Git 是版本管理工具，主要负责在本地记录项目的变化。

可以把它理解成项目的"历史记录系统"：

-   修改文件后，可以查看改了什么。
-   可以把一组修改保存成一次提交（commit）。
-   可以查看以前的提交。
-   可以从旧提交创建分支，查看或继续开发旧版本。
-   出现问题时，可以通过新的提交撤销某些修改。

### 2. GitHub 是什么？

GitHub 是托管 Git 仓库的网站。它可以保存远程代码，并支持多人协作。

常见协作方式：

1.  开发人员在自己的本地项目中修改代码。
2.  使用 Git 把修改保存为 commit。
3.  将本地分支推送到 GitHub。
4.  在 GitHub 上创建 Pull Request（PR）。
5.  负责人查看修改并审核。
6.  审核通过后，将修改合并到正式分支。

### 3. 几个容易混淆的概念

  名称                含义
------------------- ------------------------------------------------
  Repository / 仓库   整个项目及其版本历史
  Local / 本地        自己电脑上的项目和 Git 仓库
  Remote / 远程       GitHub 上的仓库
  Branch / 分支       一条独立的开发线
  Commit / 提交       一次被 Git 记录下来的修改
  Push / 推送         把本地提交上传到远程仓库
  Pull / 拉取         获取并整合远程分支的更新
  Fetch / 获取        下载远程更新和提交记录，但不自动整合到当前分支
  Pull Request / PR   请求把一个分支的修改合并到另一个分支
  Merge / 合并        把一个分支的修改整合进另一个分支

------------------------------------------------------------------------

## 二、本次项目的分支结构

本次使用了两个重要分支：

``` text
master
  └── 正式分支：本轮改造前的正式版本

feature/premium-2.0
  └── 功能开发分支：本轮 VitePress 改造
```

它们的作用：

-   `master`：正式版本所在的分支。
-   `feature/premium-2.0`：本轮功能开发分支。
-   开发时先在功能分支上工作，避免直接修改正式分支。
-   开发完成后，通过 PR 请求把功能分支合并到 `master`。

本次 PR 的信息：

  项目             内容
---------------- ----------------------------------------------
  PR 编号          #1
  标题             `feat: improve VitePress documentation site`
  来源分支         `feature/premium-2.0`
  目标分支         `master`
  创建时状态       Open
  创建时提交数     1
  创建时文件数     13
  创建时变更统计   +1,607 / -206

> 以上是本次操作过程中看到的 PR 页面状态。PR
> 创建成功不代表它已经合并；是否完成合并，要看 GitHub PR
> 页面当前显示的状态。

------------------------------------------------------------------------

## 三、确认本地项目和 Git 状态

在 PowerShell 中进入项目目录：

``` powershell
cd D:\A_TEST_DEMO\CC\testdemo\motor-docblog
```

查看当前所在分支：

``` powershell
git branch
```

查看工作区状态：

``` powershell
git status
```

也可以使用简短形式：

``` powershell
git status --short
```

常见状态符号：

  标记   含义
------ -----------------------------------
  `M`    已跟踪文件被修改（Modified）
  `??`   Git 尚未跟踪的新文件（Untracked）
  `A`    已添加到暂存区的新文件
  `D`    文件已删除

本次检查时，核心代码文件包括：

``` text
docs/.vitepress/auto-gen.mjs
docs/.vitepress/config.mjs
docs/.vitepress/theme/style.css
```

此外还有项目审计、设计说明、部署报告和 Markdown 基线等文档。

### 一个重要教训：不要误把已有修改当成无用文件

本次有九个 `index.md` 在本轮开发前就已经处于 modified
状态。它们不是这次改造明确要提交的文件，因此没有随本次 PR 一起提交。

以后遇到类似情况：

-   不要看到 `M` 就直接恢复文件。
-   不要随意运行 `git checkout -- .` 或 `git reset --hard`。
-   先确认修改是谁做的、是否需要保留。
-   不确定时，先备份或询问项目负责人。

------------------------------------------------------------------------

## 四、把修改保存为一次 Commit

Git 提交一般分为三个阶段：

``` text
工作区（Working Tree）
       ↓ git add
暂存区（Staging Area）
       ↓ git commit
本地提交历史（Commit History）
       ↓ git push
GitHub 远程仓库
```

### 1. 添加准备提交的文件

本次采用了明确指定文件的方式，而不是无差别添加所有文件。

示例：

``` powershell
git add docs/.vitepress/auto-gen.mjs
git add docs/.vitepress/config.mjs
git add docs/.vitepress/theme/style.css
```

再添加本次需要提交的说明文档和报告：

``` powershell
git add ARCHITECTURE.md CLAUDE.md DEPLOYMENT_REPORT.md DESIGN_SYSTEM.md
git add NAVIGATION_SEARCH_REPORT.md PHASE-0-AUDIT-PROMPT.md PROJECT_AUDIT.md
git add RESPONSIVE_REPORT.md markdown-baseline.csv docs/READMETWO.md
```

> 实际提交前，应以 `git status` 和 `git diff --cached`
> 的检查结果为准。不要只照抄文件清单。

### 2. 检查暂存区

``` powershell
git status
```

查看已暂存的具体内容：

``` powershell
git diff --cached
```

只查看文件名：

``` powershell
git diff --cached --name-only
```

这一步很重要：它能帮助确认哪些文件将进入下一次 commit。

### 3. 创建 Commit

本次提交说明：

``` powershell
git commit -m "feat: improve VitePress documentation site"
```

Commit message 建议简洁说明本次改动目的。

常见前缀：

  前缀          用途
------------- ----------------------
  `feat:`       新功能或功能增强
  `fix:`        修复问题
  `docs:`       文档修改
  `style:`      不影响功能的样式调整
  `refactor:`   重构代码
  `test:`       测试相关修改
  `chore:`      工具、配置或维护工作

### 4. 查看提交结果

``` powershell
git log --oneline -5
```

查看最近五条提交记录。

------------------------------------------------------------------------

## 五、把本地分支推送到 GitHub

### 1. 确认当前分支

``` powershell
git branch
```

确认当前分支是：

``` text
feature/premium-2.0
```

### 2. 推送分支

本次使用：

``` powershell
git push -u origin feature/premium-2.0
```

解释：

-   `git push`：推送本地提交到远程。
-   `origin`：默认远程仓库名称。
-   `feature/premium-2.0`：要推送的分支。
-   `-u`：建立本地分支与远程分支的跟踪关系。

第一次推送成功后，Git 会提示本地分支开始跟踪远程分支。

之后在该分支继续提交时，通常可以直接：

``` powershell
git push
```

### 3. 为什么 Push 可能要求登录？

公开 GitHub
仓库通常允许匿名查看和克隆，但推送代码需要身份验证，并且账号必须拥有相应写入权限。

因此：

-   能访问仓库，不代表有推送权限。
-   能 Clone，不代表能 Push。
-   如果 Push 认证失败，需要检查 GitHub 登录身份、凭据和仓库权限。

------------------------------------------------------------------------

## 六、在 GitHub 创建 Pull Request

推送成功后，打开仓库：

<https://github.com/Motor0/motor-docblog>

在 GitHub 页面创建 PR。

本次 PR 的方向是：

``` text
feature/premium-2.0  ───────►  master
       来源分支                  目标分支
```

创建 PR 时需要确认：

1.  标题能够说明本次修改。
2.  来源分支是 `feature/premium-2.0`。
3.  目标分支是 `master`。
4.  文件变更范围正确。
5.  描述中说明本次主要改动和需要审核的事项。

本次标题：

``` text
feat: improve VitePress documentation site
```

### PR 是什么？

PR 的全称是 Pull Request，可以理解为：

> 我已经在自己的开发分支完成修改，请负责人检查这些改动，并决定是否合并到正式分支。

PR 本身不会自动把代码合并到 `master`。

------------------------------------------------------------------------

## 七、在 PR 中检查 Files changed

PR 页面中有几个重要区域：

### 1. Conversation / Overview

查看 PR 的基本信息、描述、讨论和整体状态。

### 2. Commits

查看这次 PR 包含哪些提交。

本次创建时显示 1 commit。

### 3. Files changed

查看本次 PR 修改了哪些文件，以及每个文件具体改动了什么。

本次页面显示 13 files changed。

当时显示的文件包括：

``` text
docs/.vitepress/theme/style.css
docs/.vitepress/auto-gen.mjs
docs/.vitepress/config.mjs
docs/READMETWO.md
ARCHITECTURE.md
CLAUDE.md
DEPLOYMENT_REPORT.md
DESIGN_SYSTEM.md
markdown-baseline.csv
NAVIGATION_SEARCH_REPORT.md
PHASE-0-AUDIT-PROMPT.md
PROJECT_AUDIT.md
RESPONSIVE_REPORT.md
```

### 4. 如何理解 `+` 和 `-`？

-   `+`：新增的代码行或文本行。
-   `-`：删除的代码行或文本行。

本次页面显示：

``` text
+1,607 / -206
```

表示 GitHub 统计的新增和删除行数，不等于项目文件总行数。

### 5. `Viewed 0/13` 是什么意思？

它表示当前还没有把任何一个文件标记为已阅读。

它不是错误，也不代表检查失败。

### 6. Files Changed 页面中的 Submit review

`Submit review` 是提交审核意见的入口，不是合并按钮。

通常有三种审核结果：

  选项              含义
----------------- --------------------
  Comment           只提交评论
  Approve           表示审核通过
  Request changes   要求提交者修改问题

如果自己是 PR 的提交者，通常不需要为了完成 PR 而给自己提交审核意见。

更常见的流程是由负责人或其他审核人员检查代码并提交 Review。

------------------------------------------------------------------------

## 八、Submit review 和 Merge pull request 的区别

这是本次学习中非常重要的一点。

  操作                 作用                       是否真正合并代码
-------------------- -------------------------- ------------------
  Submit review        提交审核意见               否
  Approve              表示审核通过               否
  Request changes      要求修改                   否
  Merge pull request   将来源分支合并到目标分支   是

因此：

``` text
提交 PR
   ↓
负责人检查 Files changed
   ↓
负责人提交 Review
   ↓
符合要求后 Merge pull request
   ↓
代码进入 master
```

如果仓库只有自己维护，是否能自行合并取决于仓库权限和分支保护规则。

**不要把 Submit review 当作 Merge。**

------------------------------------------------------------------------

## 九、合并后，旧版本会不会消失？

不会因为正常 Merge 就自动丢失 Git 的旧提交历史。

Git 的核心特点之一就是保存提交历史。

例如本次查看到的提交记录中：

``` text
aa5cef5  feat: improve VitePress documentation site
b617d19  完成Git的上传
fac2ea4  修改了Git中的闭合标签
bbeb569  ok
e892545  ok
9786c25  test1-6/20
3888efa  增添了一下个人页面
516bd6a  删除：配合认知的一些回答方式.md
c2db67d  新增一份内容，祝自己好运
f620578  Merge branch 'master' ...
5531bb4  添加deploy.yml文件
de278d8  第一个测试版本先提交
```

本次关键提交：

-   `aa5cef5`：本轮 VitePress 改造提交。
-   `b617d19`：本轮改造前，`master` 指向的正式版本。
-   `de278d8`：目前贴出的历史中较早的项目提交之一。

因此，`b617d19` 可以作为本轮改造前版本的定位点。

注意：仅凭这份 Git 历史，不能证明 `b617d19` 一定是当初第一次 Clone
时的版本。它能确定的是本轮改造前 `master` 的位置。

### 1. 查看完整提交历史

``` powershell
git log --oneline --graph --all
```

参数解释：

-   `--oneline`：每条提交压缩为一行。
-   `--graph`：用线条显示分支和合并关系。
-   `--all`：显示所有本地已知分支的历史。

如果出现 `(END)`，说明进入了 Git 分页器。按：

``` text
q
```

即可退出。

### 2. 查看某个提交的详细信息

``` powershell
git show b617d19
```

查看某个提交修改了哪些文件：

``` powershell
git show --stat b617d19
```

### 3. 创建一个旧版本查看分支

如果想保留一个方便切换的旧版本分支，可以执行：

``` powershell
git switch -c original-version b617d19
```

这条命令的意思：

-   创建一个名为 `original-version` 的新分支。
-   让它指向提交 `b617d19`。
-   自动切换到这个新分支。

这不会删除其他分支，也不会自动上传到 GitHub。

**执行前先检查工作区：**

``` powershell
git status
```

如果有尚未提交的重要修改，先确认并妥善保存，不要直接切换或覆盖。

### 4. 切回 V2.0 开发分支

``` powershell
git switch feature/premium-2.0
```

### 5. 切回正式分支

``` powershell
git switch master
```

如果要把远程 `master` 的最新内容同步到本地：

``` powershell
git pull origin master
```

注意：如果当前有未提交修改，先检查并保存，避免拉取时发生冲突。

### 6. 想把旧版本分支也保存到 GitHub

创建本地分支后，如果希望 GitHub 上也能看到它，可以执行：

``` powershell
git push -u origin original-version
```

这一步是可选的。只想在本地查看旧版本，不需要 Push。

------------------------------------------------------------------------

## 十、Fetch、Pull、Switch 的区别

  命令                               作用
---------------------------------- ----------------------------------------------
  `git fetch origin`                 获取远程分支和提交信息，不自动合并到当前分支
  `git pull origin master`           获取远程 master 并整合到当前分支
  `git switch master`                切换到本地 master 分支
  `git switch feature/premium-2.0`   切换到功能开发分支
  `git branch`                       查看本地分支
  `git branch -a`                    查看本地和远程跟踪分支

查看远程仓库地址：

``` powershell
git remote -v
```

查看远程分支：

``` powershell
git branch -r
```

------------------------------------------------------------------------

## 十一、如果合并后发现代码有问题，怎么办？

不要因为发现问题就立刻删除历史或强制重置正式分支。

### 推荐方式：使用 Revert 撤销已合并的修改

`git revert` 会创建一个新的提交，用反向修改抵消之前的提交。

它不会抹掉原来的提交历史。

如果是 GitHub PR，通常也可以在 PR 页面使用 Revert（如果 GitHub
提供该选项且当前权限允许）。

### 小心使用 Reset

`git reset --hard`
会直接移动当前分支指针，并丢弃工作区和暂存区中的未保存修改。

它有可能造成数据丢失。

特别是正式分支或多人协作仓库，不要为了"回到旧版本"就随意执行：

``` powershell
git reset --hard
```

如果只是想查看旧版本，使用前面介绍的 `git switch -c` 更安全。

------------------------------------------------------------------------

## 十二、以后每次开发都可以参考的标准流程

假设以后要开发一个新功能，可以按下面的流程操作。

### 第一步：进入项目并更新正式分支

``` powershell
cd D:\A_TEST_DEMO\CC\testdemo\motor-docblog
git switch master
git pull origin master
```

如果本地有未提交修改，先检查并保存，再执行更新。

### 第二步：创建新的功能分支

``` powershell
git switch -c feature/new-feature
```

分支名称可以按实际功能修改。

### 第三步：开发并检查

完成代码修改后：

``` powershell
git status
```

检查文件差异：

``` powershell
git diff
```

### 第四步：添加需要提交的文件

``` powershell
git add <文件路径>
```

可以逐个添加，也可以在确认所有变更都应该提交时使用：

``` powershell
git add .
```

使用 `git add .` 前一定要先检查状态，避免把不应该提交的文件一起添加。

### 第五步：检查暂存区并提交

``` powershell
git status
git diff --cached
git commit -m "feat: describe your change"
```

### 第六步：推送功能分支

第一次推送：

``` powershell
git push -u origin feature/new-feature
```

以后继续在同一分支提交：

``` powershell
git push
```

### 第七步：创建 PR

在 GitHub 上选择：

``` text
来源分支：feature/new-feature
目标分支：master
```

填写标题和描述，然后创建 PR。

### 第八步：检查 PR

重点查看：

-   来源分支和目标分支是否正确。
-   Commits 是否正确。
-   Files changed 是否只包含预期文件。
-   是否有不应该提交的文件。
-   是否有自动化检查失败。
-   是否有审核人的意见。

### 第九步：审核通过后合并

由有权限的人员点击：

``` text
Merge pull request
```

合并完成后，再根据需要更新本地正式分支：

``` powershell
git switch master
git pull origin master
```

------------------------------------------------------------------------

## 十三、本次操作最值得记住的注意事项

1.  **先看 `git status`，再决定操作。** 不要盲目添加、恢复或删除文件。
2.  **不要把所有修改都默认提交。** 使用 `git add`
    明确选择需要提交的文件。
3.  **提交前检查 `git diff --cached`。** 这是确认提交内容的重要步骤。
4.  **功能开发尽量使用独立分支。** 不要直接在正式分支上开发。
5.  **Push 和 PR 是两件事。** Push 是上传分支，PR 是请求审核和合并。
6.  **Submit review 和 Merge 不一样。** 审核意见不等于代码已经合并。
7.  **Merge 通常不会抹掉旧提交历史。** 可以通过 commit hash 查看旧版本。
8.  **查看旧版本优先创建新分支。**
    不要为了查看旧代码而执行危险的强制重置。
9.  **不要随意运行 `git reset --hard`。** 它可能丢弃未保存的工作。
10. **合并后记得同步本地。** 使用 `git pull origin master`
    更新本地正式分支。

------------------------------------------------------------------------

## 十四、常用命令速查表

  需求               命令
------------------ -----------------------------------------------
  进入项目           `cd D:\A_TEST_DEMO\CC\testdemo\motor-docblog`
  查看当前分支       `git branch`
  查看工作区状态     `git status`
  查看简短状态       `git status --short`
  查看未暂存差异     `git diff`
  添加指定文件       `git add <文件路径>`
  查看暂存区差异     `git diff --cached`
  提交               `git commit -m "说明"`
  查看最近提交       `git log --oneline -5`
  查看分支图         `git log --oneline --graph --all`
  推送当前跟踪分支   `git push`
  首次推送分支       `git push -u origin <分支名>`
  获取远程更新       `git fetch origin`
  拉取 master        `git pull origin master`
  切换分支           `git switch <分支名>`
  创建并切换分支     `git switch -c <新分支名>`
  查看远程地址       `git remote -v`
  查看远程分支       `git branch -r`
  查看提交详情       `git show <commit-hash>`
  查看提交文件统计   `git show --stat <commit-hash>`

------------------------------------------------------------------------

## 十五、最后用一句话记住整个流程

``` text
本地修改
  ↓
git status 检查
  ↓
git add 添加文件
  ↓
git commit 保存版本
  ↓
git push 上传 GitHub
  ↓
创建 Pull Request
  ↓
负责人检查 Files changed
  ↓
Submit review 提交审核意见
  ↓
Merge pull request 合并
  ↓
本地 git pull 同步正式版本
```

**核心思想：本地开发、分支隔离、提交留痕、远程备份、PR
审核、合并发布。**

这就是 Git 和 GitHub 在团队开发中最常见的一套协作流程。
