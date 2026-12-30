# Moonlit Journal · 交互式数字日记

这是一个可直接部署到 GitHub Pages 的静态网站模板，包含：
- 梦幻星空背景与漂浮月亮
- 滚动进入动画
- 相册分类筛选
- 照片灯箱（上一张/下一张、键盘方向键、手机左右滑动）
- 手机端响应式布局

## 上传到 GitHub

1. 解压 `digital-diary-site.zip`。
2. 打开你的公开仓库 `myjournal`。
3. 点击 **Add file → Upload files**。
4. 上传解压后文件夹里的**所有内容**，不要把最外层 `digital-diary-site` 文件夹整体套进去。
5. 如果 GitHub 提示 `index.html` 与已有文件冲突，确认替换根目录的 `index.html`（这会让新首页优先显示）。
6. 点击 **Commit changes**。
7. 等待 GitHub Pages 部署完成，再打开 `https://你的用户名.github.io/myjournal/`。

## 换成自己的照片

把照片上传到 `assets/images/`，例如 `sunset.jpg`。然后在 `index.html` 找到某个 photo-card，修改：
- `data-title`：照片标题
- `data-date`：日期
- `data-desc`：照片说明
- `data-image`：图片路径
- `<img src="...">`：同样改成图片路径
- `alt`：图片替代文字

例如：
`data-image="assets/images/sunset.jpg"`
`<img src="assets/images/sunset.jpg" alt="日落">`

复制一个完整的 `<button class="photo-card ...">...</button>` 区块，就能增加一张照片。`data-category` 可填 `life`、`travel` 或 `moments`，对应上方筛选分类。

## 修改文字

直接编辑 `index.html` 中的标题、介绍、引言和页脚文字。样式在 `assets/css/style.css`，交互逻辑在 `assets/js/main.js`。

## 重要隐私提醒

这是公开网站。放在 `myjournal` 仓库中的内容和图片都可能被任何人访问。私人日记和私人照片请继续放在独立的 Private Repository，不要上传到这个公开仓库。

## 说明

字体从 Google Fonts 加载；如果访问环境无法连接 Google Fonts，网页会自动使用系统字体。星空和交互效果由本地 JavaScript 实现，不需要额外安装依赖。
