# GitHub 页面操作与分支管理学习手册

> 学习目标：理解 GitHub 仓库、分支、Pull Request、合并、删除分支和自动部署之间的关系。

# 一、GitHub 仓库页面中的分支管理

进入 GitHub 仓库，点击 **Branches**，可以看到分支管理页面。

## 1. Default（默认分支）

例如：

```
master
```

它表示仓库的默认分支。

主要作用：

- 作为项目默认展示的代码版本。
- 新用户访问仓库时，默认看到这个分支。
- 通常作为项目正式、稳定的代码分支。
- 开发完成后，其他分支通常通过 PR 合并到这里。

注意：

默认分支不一定叫 master，也可能叫 main，具体取决于仓库设置。

## 2. Your branches（你的分支）

显示自己创建或参与管理的分支。

例如：

```
feature/premium-2.0
```

这是本次开发使用的功能分支。

主要作用：

- 独立开发新功能。
- 不直接影响正式主分支。
- 可以单独提交代码和推送 GitHub。
- 可以通过 PR 申请合并到主分支。

## 3. Active branches（活跃分支）

显示近期有活动的分支。

主要作用：

- 快速查看近期更新过的分支。
- 了解项目近期的开发动态。
- 方便管理开发分支。

注意：

Active branches 不代表正在运行程序，也不代表正在自动部署。

同一个分支可以同时出现在 Your branches 和 Active branches 中，这只是不同的分类展示，并不是两个分支。

# 二、Branches 页面中的重要字段

GitHub 分支列表中有几个重要字段。

| 字段         | 中文含义   | 说明                       |
| ------------ | ---------- | -------------------------- |
| Branch       | 分支       | 分支名称                   |
| Updated      | 最近更新   | 最近一次活动时间           |
| Check status | 检查状态   | CI 自动检查结果            |
| Behind       | 落后提交数 | 比目标分支少多少提交       |
| Ahead        | 超前提交数 | 有多少提交目标分支尚未包含 |
| Pull request | 拉取请求   | 与该分支关联的 PR          |

## 1. Behind（落后）

例如：

```
Behind 1
```

表示当前分支比比较对象少一个提交。

也就是说，比较对象已经有一个提交，而当前分支还没有。

## 2. Ahead（超前）

例如：

```
Ahead 0
```

表示当前分支没有比较对象尚未包含的独有提交。

如果显示：

```
Ahead 2
```

表示当前分支有两个提交还没有进入比较对象。

## 3. Behind 1、Ahead 0 是什么意思？

本次项目中：

- 主分支：master
- 开发分支：feature/premium-2.0
- Behind：1
- Ahead：0

说明开发分支比 master 落后一个提交，但没有自己独有的提交。

这通常意味着开发分支的代码已经合并到 master，master 又向前更新了一次。

注意：Behind 和 Ahead 的具体比较对象受 GitHub 页面和分支比较设置影响，不能单凭数字判断 PR 是否已经合并。

# 三、Pull Request（PR）是什么？

PR 全称 Pull Request，中文叫拉取请求。

它的作用是：

开发人员完成代码后，向项目负责人申请把开发分支的代码合并到正式分支。

例如：

```
feature/premium-2.0
          |
          | 申请合并
          ↓
        master
```

PR 不是直接上传代码的操作。

它是一个代码审核和合并申请流程。

## PR 页面通常包含什么？

### 1. Conversation

讨论区域。

开发人员和审核人员可以在这里交流、提出问题和说明修改情况。

### 2. Commits

查看本次 PR 包含哪些 Git 提交记录。

### 3. Files changed

查看具体修改了哪些文件。

这是代码审核中非常重要的区域。

审核人员可以检查：

- 修改了哪些文件。
- 新增了什么代码。
- 删除了什么代码。
- 是否存在不合理的修改。

### 4. Checks

查看自动化检查结果。

例如：

- 项目是否成功构建。
- 自动化测试是否通过。
- GitHub Actions 是否执行成功。

### 5. Reviewers

指定代码审核人员。

公司项目通常由负责人或其他开发人员审核。

# 四、Closed 和 Merged 有什么区别？

这是本次学习中非常重要的一个知识点。

PR 页面顶部有状态筛选：

- Open
- Closed

其中 Closed 并不等于没有合并。

## 1. Open

表示 PR 仍然处于开放状态。

还没有完成最终关闭。

可能正在等待审核，也可能正在等待修改。

## 2. Closed

表示 PR 已经关闭。

但关闭有两种情况：

- 已经成功合并。
- 没有合并，直接关闭。

所以只看到 Closed，不能判断代码是否进入正式分支。

## 3. Merged

表示 PR 已经成功合并。

例如本次 GitHub 页面显示：

```
was merged 24 minutes ago
```

意思是：

这个 PR 已经在 24 分钟前成功合并。

本次项目的实际状态：

- PR #1：已关闭。
- PR #1：已成功合并。
- 代码：已经进入 master。

**记住：Merged 是合并成功的明确标志，而 Closed 只是关闭状态。**

# 五、PR 合并之后，为什么还要删除开发分支？

假设本次开发分支是：

```
feature/premium-2.0
```

代码已经成功合并到 master。

这时候开发任务已经完成。

可以删除这个开发分支。

## 1. 为什么删除？

主要有三个原因：

- 避免 GitHub 上积累大量已经完成的开发分支。
- 让分支列表更加清晰。
- 方便区分当前开发任务和已经结束的任务。

## 2. 删除分支会不会丢失代码？

不会。

假设：

```
feature/premium-2.0
          |
          | PR 合并
          ↓
        master
```

合并完成后，代码已经进入 master。

删除 feature/premium-2.0，不会删除 master 中已经合并的代码。

同时：

- PR 记录仍然保留。
- PR 审核意见仍然保留。
- PR 的代码变更记录仍然保留。
- 合并历史仍然可以查看。

## 3. 如何删除 GitHub 远程分支？

进入：

GitHub → Pull requests → 找到已合并的 PR。

通常会出现：

```
Delete branch
```

点击即可删除远程开发分支。

也可以在：

GitHub → Branches → 找到开发分支 → 点击垃圾桶图标。

## 4. 如何删除本地分支？

先切换到主分支：

```
git switch master
```

同步远程主分支：

```
git pull origin master
```

删除本地开发分支：

```
git branch -d feature/premium-2.0
```

这里使用 `-d` 是安全删除方式。

如果还有未合并的提交，Git 通常会阻止删除。

# 六、GitHub 自动部署和 Git 分支有什么关系？

这是另一个容易混淆的知识点。

Git 分支和自动部署是两个不同的概念。

## 1. Git 分支

分支用于管理不同版本的代码。

例如：

- master：正式代码。
- feature/search：搜索功能开发。
- fix/mobile：移动端问题修复。

## 2. 自动部署

自动部署通常由 GitHub Actions 工作流控制。

项目中一般可以在这里找到配置：

```
.github/
  workflows/
    deploy.yml
```

例如：

```
on:
  push:
    branches:
      - master
```

这表示：

推送到 master 分支时，触发对应工作流。

如果配置监听的是：

```
on:
  push:
    branches:
      - feature/premium-2.0
```

那么推送这个开发分支时，也可能触发对应工作流。

注意：实际部署到哪里，还要继续检查 YAML 中的构建和发布步骤。

**不能通过 GitHub 的 Active branches 判断自动部署使用哪个分支。必须查看 Actions 配置。**

# 七、公司常见的 Git 分支开发模式

本次学习采用的是 GitHub Flow。

它适合中小型项目，也比较适合个人开源项目的日常维护。

## 标准流程

```
       master
         |
         | 创建新分支
         ↓
   feature/new-task
         |
         | 修改代码
         ↓
      git add
         |
         ↓
     git commit
         |
         ↓
      git push
         |
         ↓
   创建 Pull Request
         |
         ↓
     Code Review
         |
         ↓
       Merge
         |
         ↓
       master
         |
         ↓
    删除旧分支
         |
         ↓
    开始下一项任务
```

## 分支命名建议

| 分支前缀  | 用途       | 示例              |
| --------- | ---------- | ----------------- |
| feature/  | 新功能开发 | feature/search    |
| fix/      | 问题修复   | fix/mobile-layout |
| docs/     | 文档修改   | docs/update-guide |
| refactor/ | 代码重构   | refactor/sidebar  |

建议一个独立任务使用一个开发分支，一个开发分支对应一个 PR。

# 八、下一次开发的完整操作命令

假设本次 PR 已经成功合并到 master，并且旧分支已经处理完毕。

下一次开发时：

## 第一步：切换到 master

```
git switch master
```

## 第二步：拉取最新代码

```
git pull origin master
```

## 第三步：创建新分支

```
git switch -c feature/new-task
```

## 第四步：修改代码并检查

```
git status
git diff
```

## 第五步：添加本次需要提交的文件

```
git add 文件路径
```

## 第六步：创建提交记录

```
git commit -m "feat: describe new task"
```

## 第七步：推送到 GitHub

```
git push -u origin feature/new-task
```

## 第八步：创建 PR

在 GitHub 页面选择：

- base：master
- compare：feature/new-task

填写标题和说明，提交审核申请。

## 第九步：等待审核和合并

负责人审核通过后合并到 master。

## 第十步：删除已完成的开发分支

删除 GitHub 远程分支，并在本地删除对应分支。

# 九、本次学习的核心知识总结

| 你看到的内容    | 应该理解为                      |
| --------------- | ------------------------------- |
| Default         | 仓库默认分支                    |
| Your branches   | 你拥有或参与的分支              |
| Active branches | 近期有活动的分支                |
| Behind          | 当前分支落后比较对象的提交数    |
| Ahead           | 当前分支领先比较对象的提交数    |
| Pull request    | 申请合并代码                    |
| Open            | PR 仍然开放                     |
| Closed          | PR 已关闭，可能合并也可能未合并 |
| Merged          | PR 已成功合并                   |
| Delete branch   | 删除开发分支                    |
| Actions         | 自动化工作流                    |
| Deploy          | 部署发布                        |

## 最后记住五句话

1. master 是正式主分支，通常不直接在上面开发。
2. 每个独立开发任务可以创建一个新的 feature 分支。
3. Push 是上传代码，PR 是申请审核和合并，两者不是一回事。
4. Merged 表示合并成功，Closed 不一定代表合并成功。
5. PR 合并后可以删除开发分支，但不删除 PR 历史记录。

**Git 的核心不是记住多少命令，而是理解代码从本地开发到团队审核，再进入正式版本的整个过程。**