
# Motor DocBlog

一个基于 VitePress 构建的个人技术博客与知识文档站，用于整理、记录和分享前端、后端、Python、Linux、Git 等技术知识。

项目采用 Markdown 管理文章，通过 VitePress 将文档构建为静态网站，支持分类导航、自动侧边栏、中文本地搜索、深色模式和移动端浏览。

---

# 一、项目介绍

Motor DocBlog 是一个以技术学习和知识沉淀为目的的个人文档站。

主要目标是将日常学习中积累的技术笔记进行分类整理，形成结构清晰、方便检索、易于维护的个人技术知识库。

## 项目特点

- 使用 Markdown 编写和管理文章。
- 使用 VitePress 构建静态文档网站。
- 支持多级分类导航。
- 支持已有分类目录内的文章和子目录自动扫描。
- 内置中文本地搜索。
- 支持浅色和深色主题。
- 适配桌面端、平板和移动端。
- 支持通过 GitHub Actions 进行自动化部署。

# 二、技术栈

| 技术             | 用途         |
| -------------- | ---------- |
| VitePress      | 静态文档网站生成   |
| Vue            | 主题及相关技术基础  |
| Markdown       | 技术文章编写     |
| CSS            | 网站样式和响应式布局 |
| Node.js        | 项目运行环境     |
| npm            | 项目依赖管理     |
| Git / GitHub   | 版本控制和代码协作  |
| GitHub Actions | 自动化工作流     |

# 三、环境安装与项目运行

## 1. 克隆项目

```
git clone https://github.com/Motor0/motor-docblog.git
```

## 2. 进入项目

```
cd motor-docblog
```

## 3. 安装依赖

```
npm ci
```

## 4. 启动本地开发环境

```
npm run docs:dev
```

根据终端显示的地址，在浏览器中打开网站。

## 5. 生产构建检查

```
npm run docs:build
```

构建成功后，再进行页面、导航、搜索和移动端检查。

---

# 四、项目目录结构

```
motor-docblog/
│
├── .github/
│   └── workflows/             # GitHub Actions 工作流
│
├── docs/
│   ├── .vitepress/
│   │   ├── auto-gen.mjs       # 自动侧边栏生成逻辑
│   │   ├── config.mjs         # VitePress 配置
│   │   └── theme/
│   │       └── style.css      # 网站样式
│   │
│   ├── backend/
│   │   ├── databases/         # 数据库知识
│   │   └── language/          # 后端语言
│   │
│   ├── frontent/
│   │   ├── frame/             # 前端框架
│   │   └── three/             # HTML、CSS、JavaScript
│   │
│   ├── python/
│   │   ├── advance/           # Python 进阶
│   │   └── base/              # Python 基础
│   │
│   └── module/
│       ├── git/               # Git 知识
│       ├── linux/             # Linux 知识
│       └── xc/                # 部署相关知识
│
├── CLAUDE.md
├── README.md
├── package.json
└── package-lock.json
```

以上是主要目录示意，实际文件以仓库为准。

---

# 五、如何新增文章和文件夹（重点）

这是本项目日常维护中最常用的操作。

项目通过 `docs/.vitepress/auto-gen.mjs` 扫描已经登记的分类目录，自动生成侧边栏。

**最重要的规则：**

- 在已有分类中新增文章：不需要修改配置文件。
- 在已有分类中新增子文件夹：不需要修改配置文件。
- 新增一个全新的一级分类：需要修改两个配置文件。

下面分别说明。

## 5.1 新增一篇 Markdown 文章

假设现在要新增一篇 MySQL 索引文章。

### 第一步：找到对应分类目录

进入：

```
docs/backend/databases/
```

这个目录已经在项目的 `SCAN_MAP` 中登记。

### 第二步：新建 Markdown 文件

在目录中创建：

```
mysql-index.md
```

最终路径：

```
docs/backend/databases/mysql-index.md
```

### 第三步：编写文章

例如：

```
# MySQL 索引

## 一、索引是什么？

索引是帮助数据库快速查找数据的数据结构。

## 二、索引的作用

- 提高查询效率
- 减少数据扫描
- 优化数据库查询性能

## 三、常见索引类型

- 普通索引
- 唯一索引
- 主键索引
```

### 第四步：启动本地预览

```
npm run docs:dev
```

打开浏览器，进入数据库分类，检查：

- 新文章是否出现在侧边栏。
- 点击文章是否能正常打开。
- 文章内容是否正常显示。
- 搜索框是否可以搜索到文章。

### 第五步：完成

如果文章放在已经登记的分类目录中，程序会自动扫描 `.md` 文件并生成侧边栏条目。

不需要修改：

- `auto-gen.mjs`
- `config.mjs`

搜索索引也会在 VitePress 构建时自动生成。

**结论：新增已有分类中的文章，只需要创建 Markdown 文件。**

## 5.2 在已有分类中新增文件夹

假设现在要在数据库分类中建立一个 MySQL 专题文件夹。

### 第一步：找到已有分类

```
docs/backend/databases/
```

### 第二步：创建新的子文件夹

例如：

```
docs/backend/databases/mysql/
```

### 第三步：在子文件夹中创建文章

```
docs/backend/databases/mysql/
├── index.md
├── mysql-install.md
├── mysql-index.md
└── mysql-transaction.md
```

其中：

- `mysql-install.md`：MySQL 安装。
- `mysql-index.md`：MySQL 索引。
- `mysql-transaction.md`：MySQL 事务。
- `index.md`：专题首页，可用于介绍这个专题。

### 第四步：启动项目检查

```
npm run docs:dev
```

由于当前侧边栏扫描逻辑支持递归扫描子目录，因此在已经登记的分类下面创建新文件夹，通常可以自动发现其中的 Markdown 文章。

不需要修改 `SCAN_MAP`，也不需要修改顶部导航。

**结论：已有分类里面，无论新增文章还是新增子文件夹，都可以由现有扫描逻辑自动识别。**

## 5.3 如何新增一个全新的一级分类？

这是与前两种情况最不一样的地方。

例如，现在想增加一个全新的 AI 人工智能分类。

当前项目并没有在 `SCAN_MAP` 中登记 `/ai/`，所以只创建文件夹是不够的。

需要修改两个配置文件。

### 第一步：创建一级分类目录

在 `docs` 下面创建：

```
docs/ai/
```

注意：它和 `backend`、`frontent`、`python`、`module` 属于同一级目录。

### 第二步：创建文章

例如：

```
docs/ai/
├── index.md
├── ai-introduction.md
└── prompt-engineering.md
```

文章内容可以是：

- AI 基础知识。
- 大语言模型。
- Prompt 提示词工程。

### 第三步：修改 auto-gen.mjs

打开：

```
docs/.vitepress/auto-gen.mjs
```

找到：

```
const SCAN_MAP = [
  // 已有分类配置
]
```

在数组中增加：

```
{
  routePrefix: '/ai/',
  dir: 'ai',
  title: '人工智能'
}
```

每个字段的含义：

| 字段          | 含义              |
| ----------- | --------------- |
| routePrefix | 网站访问路径前缀        |
| dir         | docs 下面的实际文件夹名称 |
| title       | 分类显示名称          |

这一步是告诉程序：

扫描 `docs/ai/`，并把里面的 Markdown 文章加入人工智能分类的侧边栏。

### 第四步：修改 config.mjs

打开：

```
docs/.vitepress/config.mjs
```

找到顶部导航配置：

```
themeConfig: {
  nav: [
    // 已有导航
  ]
}
```

在 `nav` 数组中增加：

```
{
  text: '人工智能',
  link: getNavLink('/ai/')
}
```

这一步是告诉 VitePress：

在网站顶部导航栏增加一个人工智能入口。

### 第五步：本地检查

```
npm run docs:dev
```

检查：

1. 顶部是否出现人工智能菜单。
2. 点击菜单是否能进入对应分类。
3. 左侧侧边栏是否显示 AI 文章。
4. 文章是否可以正常打开。
5. 搜索是否可以找到新文章。

最后运行：

```
npm run docs:build
```

构建通过后再提交代码。

**结论：新增一级分类，需要创建目录、修改 auto-gen.mjs、修改 config.mjs。**

## 5.4 三种新增方式的区别

| 操作          | 新建文件夹 | 修改 auto-gen.mjs | 修改 config.mjs |
| ----------- | ----- | --------------- | ------------- |
| 新增一篇文章      | 不需要   | 不需要             | 不需要           |
| 已有分类下新增子文件夹 | 需要    | 不需要             | 不需要           |
| 新增一级分类      | 需要    | 需要              | 需要            |

记住：

**已有分类内部可以自动扫描，新的一级分类需要手动登记。**

---

# 六、Markdown 文章和图片如何管理？

## 6.1 Markdown 文件

文章统一使用 `.md` 格式。

建议：

- 文件名使用有意义的英文名称。
- 尽量使用小写字母和连字符。
- 不要随意使用空格和特殊符号。
- 一个文件尽量只记录一个相对独立的知识主题。

例如：

```
mysql-index.md
git-branch.md
python-function.md
javascript-promise.md
```

## 6.2 图片管理

建议在文章所属目录下建立图片文件夹。

例如：

```
docs/backend/databases/
├── mysql-index.md
└── images/
    ├── mysql-index-01.png
    └── mysql-index-02.png
```

在 Markdown 中使用相对路径：

```
![MySQL 索引示意图](./images/mysql-index-01.png)
```

这样移动文章时，要同时检查图片引用路径。

## 6.3 index.md 的特殊用途

当前自动扫描逻辑会跳过普通侧边栏文章列表中的 `index.md`。

它通常用于分类或专题首页。

例如：

```
docs/backend/databases/
├── index.md
├── mysql-index.md
└── redis.md
```

`index.md` 可以用来介绍数据库分类，其他 Markdown 文件则作为具体知识文章。

新增或修改 `index.md` 时，需要特别检查 VitePress 实际路由和页面显示情况，不要把它当作普通文章处理。

---

# 七、Git 分支与项目协作

项目使用基于分支和 Pull Request 的协作方式。

正式分支：

```
master
```

开发分支示例：

```
feature/new-article
feature/new-category
fix/mobile-layout
docs/update-readme
```

推荐流程：

1. 切换到 master。
2. 拉取最新代码。
3. 创建独立开发分支。
4. 新增文章或文件夹。
5. 本地预览和检查。
6. 使用 git add 添加本次需要提交的文件。
7. 使用 git commit 创建提交记录。
8. 使用 git push 推送到 GitHub。
9. 创建 Pull Request。
10. 等待审核和合并。
11. 合并后删除已经完成任务的开发分支。

例如：

```
git switch master
git pull origin master

git switch -c feature/new-article

git add docs/backend/databases/mysql-index.md

git commit -m "docs: add MySQL index article"

git push -u origin feature/new-article
```

注意：如果新增了一级分类，还需要把相关配置文件一起提交。

---

# 八、自动部署

项目保留原有 GitHub Actions 自动部署配置。

工作流文件通常位于：

```
.github/workflows/
```

具体部署触发条件、构建命令和发布目标，以仓库实际配置为准。

新增文章或修改配置后，应先在本地预览并构建检查，再通过 PR 合并。

不要仅凭 GitHub 分支列表判断网站部署使用哪个分支。

---

# 九、项目维护规则

1. 保留已有 Markdown 文章，不随意删除、重命名、移动或重写。
2. 新增文章优先放在已有分类目录。
3. 新增一级分类必须同步修改两个配置文件。
4. 新增图片时同步检查 Markdown 图片引用。
5. 修改配置前先检查现有结构。
6. 不随意升级依赖或执行自动修复依赖漏洞的命令。
7. 修改完成后进行本地预览和生产构建检查。
8. 重要变更通过 Git 分支和 Pull Request 管理。
9. 自动侧边栏逻辑只负责扫描和生成导航，不得自动覆盖原始 Markdown 文件。

---

# 十、项目愿景

持续记录技术学习过程，逐步完善知识分类和文章内容，让零散的学习笔记形成一套结构清晰、易于查找、方便维护的个人技术知识库。

**Keep Learning · Keep Building · Keep Sharing**

## **最重要的地方，再帮你归纳一次**

以后你只要记住这张表，就不会搞混：

情况一

**在已有分类新增文章**

例如 `docs/backend/databases/mysql.md`

只创建 Markdown 文件，不改配置。

情况二

**在已有分类新增文件夹**

例如 `docs/backend/databases/mysql/`

创建文件夹和文章，不改配置。

情况三

**新增一级分类**

例如 `docs/ai/`

创建目录，并修改 auto-gen.mjs 和 config.mjs。

**还有一个重要提醒：** 目前你的程序只自动扫描 `SCAN_MAP` 已登记的目录，不会自动发现新的一级分类。这是当前项目的实际设计，不要误以为新建任何文件夹，顶部导航都会自动出现。
