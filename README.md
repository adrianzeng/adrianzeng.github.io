# 糕头 Gaotou — 个人 AI 独立作品集与业务主站

- **线上预览（GitHub Pages）**：<https://adrianzeng.github.io/>
- **Cloudflare Pages 自定义域名**：<https://gaotou.cc.cd>（后续更换 `.com` 顶级域名只需修改 `src/data/profile.json` 与 `wrangler.jsonc`）
- **社交入口**：X [@gaotoubit](https://x.com/gaotoubit) · Telegram [@gaotou_ai](https://t.me/gaotou_ai)

## 日常怎么改内容？

1. **新增独立作品 / 修改简介 / 开启私域二维码**：直接编辑 [`src/data/profile.json`](./src/data/profile.json)。
   - 想贴微信或群二维码时：把二维码图片存为 `public/qr.png`，将 `privateCommunity.enabled` 改为 `true` 推送即可自动展示。
2. **接入 Cloudflare Pages**：
   - 登录 Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择 `adrianzeng/adrianzeng.github.io`；
   - 构建命令填 `npm run build`，输出目录填 `dist`，然后在 **Custom domains** 绑定你的域名即可。
