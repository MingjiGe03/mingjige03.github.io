# 葛铭吉 · 学术主页

这是面向 GitHub Pages 的中英文静态主页。直接在浏览器打开 `index.html` 即可预览。网页使用系统字体和本地资源，发布时将整个目录内容放在仓库根目录。

## 更新内容

- 在 `index.html` 中编辑自我介绍、研究项目和教育经历。可切换的文案使用正文作为英文、`data-zh` 属性作为中文。为新增图片提供 `alt` 和 `data-zh-alt`。
- `styles.css` 包含配色、排版和各屏幕尺寸的布局。首屏头像使用上传的原照，经 WebP 压缩后由网页裁切取景。
- `assets/densestep2m-figure-1.png` 由 DenseStep2M 定稿的 Figure 1 图源 `fig01.pdf` 渲染。论文卡片可打开全尺寸图。
- 主页默认英文。语言选择会尝试保存在浏览器本地。
- 学校邮箱链接位于 `index.html` 的个人信息区。GitHub、Google Scholar 或公开版 CV 链接也可加到这里。

## 发布到 GitHub Pages

1. 创建名为 `<GitHub用户名>.github.io` 的仓库。已有同名仓库时，在保留现有内容的前提下合并主页文件。
2. 将 `index.html`、`styles.css`、`site.js`、`assets/` 和 `.nojekyll` 放在发布分支的根目录。
3. 打开仓库的 **Settings → Pages**。在 **Source** 中选 **Deploy from a branch**，再选择存放主页的分支及 **/ (root)**。
4. 部署完成后，访问 `https://<GitHub用户名>.github.io/`。

[GitHub Pages 官方快速入门](https://docs.github.com/en/pages/quickstart)
