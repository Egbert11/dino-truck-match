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

## 独立域名部署（1Panel 静态站点 + GitHub Actions）

本项目默认按独立域名根路径 `/` 构建（`vite.config.ts` 中 `base` 默认为 `'/'`，与 `flip-boo` 一致；同时保留 `VITE_BASE_PATH` 环境变量覆盖能力）。推荐在 1Panel 中为独立子域名（例如 `dino.kvlab.cn`）新建静态站点并配置 HTTPS。

### GitHub Actions 自动部署（参考 `flip-boo`）

推送至 `main` 分支后，`.github/workflows/deploy.yml` 会自动执行 `npm test`、`npm run lint`、`npm run build`，并通过 SSH 将 `dist/` 上传到腾讯云服务器。

请在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 中配置：

- **Secrets**（必填）：
  - `SERVER_HOST`：服务器域名或公网 IP
  - `SERVER_USER`：SSH 登录用户名
  - `SERVER_SSH_KEY`：无密码部署私钥内容（工作流会自动清理 CRLF 与 UTF-8 BOM）
  - `SERVER_DEPLOY_PATH`：1Panel 静态站点根目录，例如 `/opt/1panel/www/sites/<域名>/index`（如 `/opt/1panel/www/sites/dino.kvlab.cn/index`）
  - `SERVER_PORT`（可选）：SSH 端口，默认 `22`
- **Variables**（可选）：
  - `VITE_BASE_PATH`：默认 `'/'`；仅在需要改用非根路径时覆盖。

### 1Panel Nginx 配置建议

在 1Panel 独立静态站点（如 `dino.kvlab.cn`）配置中：
- 站点根目录指向 `SERVER_DEPLOY_PATH`（`/opt/1panel/www/sites/<域名>/index`）。
- 如需单页应用兜底，可配置 `try_files $uri $uri/ /index.html;`。
- 建议为 PWA Service Worker 添加不缓存响应头：

```nginx
location = /sw.js {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```
