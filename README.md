# 沿途手记 · tour987.github.io

这是 `tour987` 的个人博客源码。网站由 [Jekyll](https://jekyllrb.com/) 生成，通过 GitHub Pages 自动发布。

- **博客地址**：<https://tour987.github.io>
- **文章目录**：`_posts/`
- **主题与首页文案**：`_config.yml`、`index.html`、`about.md`

> 这是一个公开仓库：提交到 `main` 分支的内容、Git 提交记录和文章都会公开。请不要写入密码、密钥、未公开的个人信息或不宜公开的图片。

## 写一篇新文章

### 方法一：直接在 GitHub 网页上写（最省事）

1. 打开仓库的 [`_posts`](https://github.com/tour987/tour987.github.io/tree/main/_posts) 文件夹。
2. 点击右上角 **Add file → Create new file**。
3. 文件名写成 `2026-12-28-my-new-post.md`，即 `年-月-日-英文短标题.md`。日期和标题尽量用数字、小写英文字母和连字符，不要有空格。
4. 把下面这段模板粘贴进去，再在第二条 `---` 下面用 Markdown 写正文：

   ```markdown
   ---
   title: "文章标题"
   date: 2026-12-28 20:00:00 +0800
   categories: [随笔]
   tags: [生活, 记录]
   description: "用一两句话介绍这篇文章，它会显示在首页卡片上。"
   ---

   这里开始写正文。段落之间空一行。

   ## 这是一个小标题

   正文可以**加粗**、写[链接](https://github.com/tour987)，也可以放进列表中。
   ```

5. 点击右上角 **Commit changes…**，在弹窗里再次确认，选择直接提交到 `main` 分支。
6. 等待约 1–3 分钟让 GitHub Pages 重新构建，刷新 <https://tour987.github.io> 即可看到新文章。

也可以打开已有的示例文章，点右上角铅笔图标修改后直接提交。想删除示例文章，在对应的文章文件页面点击 **Delete file** 并提交即可。

### 方法二：在电脑上写，再推送到 GitHub

```bash
git clone https://github.com/tour987/tour987.github.io.git
cd tour987.github.io
# 新建或编辑 _posts/ 里的文章
git add _posts
git commit -m "post: 新文章标题"
git push
```

## 文章模板与格式

- 文章文件必须放在 `_posts/` 目录，文件名格式为 `YYYY-MM-DD-slug.md`。
- 开头两个 `---` 之间是 **Front Matter**（文章信息），其中 `title`、`date`、`categories`、`tags`、`description` 都可按需填写。
- `date` 请使用已经发生的时间；写成未来时间的文章默认不会出现在站点上。
- `categories` 和 `tags` 用 `[a, b]` 的格式；单个分类也可以直接写 `categories: 随笔`。
- 正文使用 Markdown。仓库里的示例文章《把想法写成文章：我的 Markdown 小抄》就是一页可直接参考的速查表。
- 图片可放到 `assets/images/`，在文章里通过 `![图片说明](/assets/images/文件名.png)` 引用。建议上传前压缩图片。

## 修改博客外观与个人信息

| 想修改什么 | 修改哪里 |
| :--- | :--- |
| 博客名称、副标题、简介、作者名 | `_config.yml` 顶部的 `title`、`tagline`、`description`、`author` |
| 首页大标题旁的文案、首页导语 | `index.html` |
| “关于”页面的自我介绍 | `about.md` |
| 颜色、字体、间距、卡片样式 | `assets/css/style.css` 顶部的 `Design tokens` 变量 |
| 站点图标 | `assets/images/logo.svg` |

站点的正式地址来自仓库名 `tour987.github.io`，请不要修改仓库名；如果修改了 `_config.yml` 里的 `url`，也要保持为 `https://tour987.github.io`。

## 本地预览（可选）

需要安装 Git、Ruby 和 Bundler。在仓库目录中运行：

```bash
bundle install
bundle exec jekyll serve --livereload
```

然后打开终端提示的本地地址（通常是 `http://127.0.0.1:4000`）。`_site/` 是本地生成的预览文件，已被 `.gitignore` 忽略，不需要、也不要提交。

如果只需要写文章，直接使用上面的 GitHub 网页方法即可，不必安装 Ruby。

## 目录一览

```text
.
├── _config.yml          # 站点名称、地址、语言等全局设置
├── _layouts/            # 页面骨架：default / post / page
├── _includes/           # 可复用组件：首页文章卡片
├── _posts/              # 所有博客文章（Markdown）
├── assets/
│   ├── css/style.css    # 全站样式，含深色模式
│   ├── js/main.js       # 主题切换、阅读进度条
│   └── images/          # 图标与后续上传的文章图片
├── index.html           # 首页
├── archive.html         # 按年份归档
├── about.md             # 关于页面
├── 404.html              # 找回正确页面的小提示
├── Gemfile              # 本地预览用的 Ruby 依赖
└── README.md            # 本说明
```

## 发布原理

推送到 `main` 分支后，GitHub Pages 会运行 Jekyll：读取 `_config.yml`、套用 `_layouts/`、渲染 `_posts/` 里的 Markdown，并把生成的静态网页发布到 <https://tour987.github.io>。无需购买服务器，也无需手动构建或上传 `_site/`。
