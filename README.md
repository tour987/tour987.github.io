# tour987's blog

这是 `tour987` 的个人博客 `tour987's blog` 的源码。网站使用 [Jekyll](https://jekyllrb.com/) 生成，通过 GitHub Pages 自动发布。

- **博客地址**：<https://tour987.github.io>
- **文章目录**：`_posts/`
- **站点名称与简介**：`_config.yml`

> 这是一个公开仓库：推送到 `main` 的内容、文章和提交记录都会公开。不要写入密码、密钥或不宜公开的个人信息。

## 写一篇新文章

### 方法一：直接在 GitHub 网页上写

1. 打开仓库的 [`_posts`](https://github.com/tour987/tour987.github.io/tree/main/_posts) 文件夹。
2. 点击右上角 **Add file → Create new file**。
3. 文件名写成 `2026-12-28-my-new-post.md`（`年-月-日-英文短标题.md`），使用数字、小写字母、连字符，不要有空格。
4. 粘贴下面的模板，在第二条 `---` 下面用 Markdown 写正文：

   ```markdown
   ---
   title: "文章标题"
   date: 2026-12-28 20:00:00 +0800
   categories: [随笔]
   tags: [生活, 记录]
   description: "用一两句话介绍这篇文章，它会显示在首页。"
   ---

   这里开始写正文。段落之间空一行。

   ## 这是一个小标题

   正文可以**加粗**，也可以写[链接](https://github.com/tour987)。
   ```

5. 点击右上角 **Commit changes…**，再次确认提交到 `main` 分支。
6. 等待约 1–3 分钟让 GitHub Pages 重新构建，然后刷新 <https://tour987.github.io>。

也可以打开已有文章，点右上角的铅笔图标修改后直接提交。想删除示例文章，在对应文件页面点击 **Delete file** 并提交即可。

### 方法二：在电脑上写，再推送到 GitHub

```bash
git clone https://github.com/tour987/tour987.github.io.git
cd tour987.github.io
# 新建或编辑 _posts/ 中的文章
git add _posts
git commit -m "新文章标题"
git push
```

## 文章格式

- 文章放在 `_posts/`，文件名格式为 `YYYY-MM-DD-slug.md`。
- 开头两个 `---` 之间是 Front Matter（文章信息）：`title`、`date`、`categories`、`tags`、`description` 按需填写。
- `date` 请写已经发生的时间；未来时间的文章默认不会出现在站点上。
- `categories` 和 `tags` 使用 `[a, b]` 格式。
- 正文使用 Markdown。示例文章《把想法写成文章：我的 Markdown 小抄》展示了标题、列表、引用、代码块、链接、图片和表格的写法。
- 图片放在 `assets/images/`，在文章中通过 `![图片说明](/assets/images/文件名.png)` 引用。

## 修改博客

| 想修改什么 | 修改哪里 |
| :--- | :--- |
| 博客名称、简介、作者名 | `_config.yml` 顶部的 `title`、`description`、`tagline`、`author` |
| 首页标题下的一句话 | `index.html` |
| “关于”页面的自我介绍 | `about.md` |
| 配色、字号、间距 | `assets/css/style.css` 顶部的颜色变量 |
| 首页文章卡片的写法 | `_includes/post-card.html` |
| 文章页的底部导航与声明 | `_layouts/post.html` |

站点地址由仓库名 `tour987.github.io` 决定，请不要改仓库名；`_config.yml` 中的 `url` 也应保持为 `https://tour987.github.io`。

## 目录一览

```text
.
├── _config.yml          # 站点名称、简介、地址等设置
├── _layouts/            # 页面骨架：default / post / page
├── _includes/           # 首页的文章条目组件
├── _posts/              # 所有文章（Markdown）
├── assets/
│   ├── css/style.css    # 全站样式，含深色模式
│   ├── js/main.js       # 主题切换、阅读进度条
│   └── images/          # 存放文章图片
├── index.html           # 首页
├── archive.html         # 按年份归档
├── about.md             # 关于页面
├── 404.html             # 自定义 404 提示
├── Gemfile              # 本地预览的 Ruby 依赖
└── README.md            # 本说明
```

## 本地预览（可选）

需要安装 Git、Ruby 和 Bundler。在仓库目录运行：

```bash
bundle install
bundle exec jekyll serve --livereload
```

然后打开终端提示的本地地址（通常是 `http://127.0.0.1:4000`）。`_site/` 是本地生成的预览文件，已被 `.gitignore` 忽略，不需要提交。

只写文章时，直接用 GitHub 网页即可，不必安装 Ruby。
