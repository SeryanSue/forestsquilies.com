FOREST MUSIC — A LITTLE FOREST

这是一个纯静态音乐分享网站模板，适合放在 GitHub Pages、Netlify 或 Cloudflare Pages。
目前页面已使用主色 #183B2D，并支持音频播放和下载；曲目列表初始为空。

添加音乐：
1. 把 MP3 / WAV / M4A 等音频放进 tracks 文件夹。
2. 打开 tracks.js，按示例添加曲目：
   { title: "作品名称", type: "MIX", date: "2026.12", file: "tracks/文件名.mp3" }
3. 保存并重新部署网站。

替换 Logo：
- 将正式 Logo 导出为透明背景 PNG 或 SVG，命名为 logo.svg 或 logo.png，放进 assets 文件夹。
- 当前页眉暂用简洁的字母 F 占位。拿到 PNG/SVG 后可替换成正式品牌 Logo。

公开发布：
- 将整个文件夹上传到 Netlify Drop（https://app.netlify.com/drop）或 GitHub Pages。
- 发布后会得到一个公开网址，任何人都可以访问。
- 注意：音频文件会随网站公开，只有你拥有分享/公开授权的音乐才能上传。
- 大文件或大量曲目建议使用对象存储/CDN；静态托管平台通常有单文件和流量限制。

文件结构：
index.html  页面
style.css   样式
tracks.js   曲目清单
app.js      播放器逻辑
tracks/     放音频文件
assets/     放 Logo
