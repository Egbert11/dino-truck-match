# 恐龙与工程车 · 宝宝叠层三消 (Dino & Truck Match)

专为 3 岁男宝宝设计的「恐龙与工程车」主题叠层三消（羊了个羊式）网页小游戏，支持手机、平板与电脑触控流畅游玩。

## 游戏特色

- **10 种可爱卡通矢量图案**：霸王龙、三角龙、剑龙、腕龙、翼龙、挖掘机、推土机、消防车、自卸卡车、吊车，高饱和明快色彩 + 圆润大卡片。
- **叠层三消玩法**：多层堆叠与遮挡高亮判定，底部 7 格暂存槽自动分组凑 3 个消除。
- **零挫败友好关卡**：第 1 关为 12 张牌 2 层教学热身关，后续关卡循序渐进，所有卡牌严格保证为 3 的倍数。
- **贴心道具与语音**：支持「移出 3 张」、「洗牌」、「撤回」、「魔法复活」，并内置 Web Audio API 可爱合成音效与可选中文读词（Web Speech API）。

## 本地开发与校验

```bash
npm install
npm run dev -- --host
```

质量门禁：

```bash
npm test
npm run lint
npm run build
```

## 子路径部署与 Nginx 配置（默认 `/dino/`）

本项目默认按已有域名下的 `/dino/` 子路径构建（`vite.config.ts` 中 `base` 默认为 `/dino/`，并同步配置了 PWA `scope`、`start_url`、图标与 `index.html` 资源路径）。如需调整子路径，可通过环境变量或 GitHub Repository Variable `VITE_BASE_PATH` 覆盖（例如 `/dino-truck-match/`）：

```bash
VITE_BASE_PATH=/dino-truck-match/ npm run build
```

### GitHub Actions 自动部署（参考 `flip-boo`）

推送至 `main` 分支后，`.github/workflows/deploy.yml` 会自动执行 `npm test`、`npm run lint`、`npm run build`，并通过 SSH 将 `dist/` 上传到腾讯云服务器。

请在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 中配置：

- **Secrets**（必填）：
  - `SERVER_HOST`：服务器域名或公网 IP
  - `SERVER_USER`：SSH 登录用户名
  - `SERVER_SSH_KEY`：SSH 私钥内容
  - `SERVER_DEPLOY_PATH`：静态文件部署目录，例如 `/var/www/dino`（对应下方 Nginx `alias` 路径）
  - `SERVER_PORT`（可选）：SSH 端口，默认 `22`
- **Variables**（可选）：
  - `VITE_BASE_PATH`：访问子路径，默认 `/dino/`

### Nginx 子路径配置示例（`/dino/`）

假设 `SERVER_DEPLOY_PATH` 为 `/var/www/dino`，在现有域名的 `server {}` 配置块中添加：

```nginx
location = /dino {
    return 301 /dino/;
}

location ^~ /dino/ {
    alias /var/www/dino/;
    index index.html;
    try_files $uri $uri/ /dino/index.html;
}

# PWA Service Worker 不建议强缓存，确保版本及时更新
location = /dino/sw.js {
    alias /var/www/dino/sw.js;
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```
