# 请作者喝杯咖啡 · Huijui

一个纯静态的赞助 / 赞赏页面：请作者喝一杯咖啡，支持作者继续开发更多东西。

- 线上地址：<https://huijui123neo.github.io/>
- 备用地址：<https://huijui123neo.github.io/donate-site/>
- 微信支付：保存页面上的二维码 → 打开微信「扫一扫」→ 右上角「相册」→ 选择二维码
- 支付宝：点击页面上的「打开支付宝」直达链接
- 无后端、无数据库、无构建，改完推到 `main` 分支即可

## 文件结构

```
sponsor-site/
├─ index.html               页面结构
├─ assets/
│  ├─ style.css             全部样式（配色、圆角、动效都在 :root 变量区）
│  ├─ app.js                深浅色切换、金额选择、复制、二维码弹窗
│  ├─ wechat-qr.png         微信收款二维码（已裁切、加白边）
│  ├─ og-cover.png          分享卡片图（1200×630）
│  └─ favicon.svg           站点图标
├─ robots.txt
├─ sitemap.xml
├─ .nojekyll
└─ README.md
```

## 想改点什么

- **改文案**：直接改 `index.html` 里的中文文字。
- **改金额档位**：改 `index.html` 中 `.menu-item` 的 `data-amount` / `data-name`。
- **换微信收款码**：用新的二维码图片替换 `assets/wechat-qr.png`（正方形、留白边效果最好）。
- **换支付宝链接**：改 `index.html` 里 `id="alipayLink"` 的 `href`（注意 `&` 要写成 `&amp;`）。
- **改主题色**：改 `assets/style.css` 顶部 `:root` 和 `[data-theme="dark"]` 里的变量。

## 部署

仓库已开启 GitHub Pages（Source: `main` / root）。把本目录的文件推到 `main`，约 1 分钟生效。
