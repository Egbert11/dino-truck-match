# dino-truck-match (恐龙与工程车 · 宝宝叠层三消)

## 项目定位
- 专为 3 岁男宝宝设计的「恐龙与工程车」主题叠层三消网页离线 PWA 小游戏（`https://dino.kvlab.cn/`），适配手机、平板与桌面触控。
- 核心设计：10 种恐龙与工程车矢量卡片、多层遮挡高亮判定、底部 7 格暂存槽自动三消、零挫败循序渐进关卡与移出/洗牌/撤回/复活道具。
- 技术栈：React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + `canvas-confetti` + `vite-plugin-pwa` + `lucide-react` + Vitest + `oxlint`。

## 目录结构
- `src/data/tileCatalog.ts`：10 种恐龙与工程车卡片元数据与配色
- `src/game/`：纯逻辑关卡与三消引擎
  - `levels.ts`：零挫败热身关与逐级关卡生成配置（卡牌总数严格为 3 的倍数）
  - `engine.ts` & `engine.test.ts`：叠层遮挡判定、暂存槽三消、道具处理与单元测试
- `src/components/`：卡通图案渲染（`TileIllustration.tsx`）、玩法说明与结算弹窗（`HelpModal.tsx`、`StatusModal.tsx`）
- `src/lib/audio.ts`：Web Audio API 合成音效与可选中文读词（Web Speech API）
- `public/`：PWA 图标（`icon.svg`、`apple-touch-icon.png`、`pwa-192x192.png`、`pwa-512x512.png`）
- `.github/workflows/deploy.yml`：推送 `main` 后自动执行 `test -> lint -> build -> SSH/tar 部署 dist/`

## 常用命令
- 安装依赖：`npm install`
- 本地开发：`npm run dev -- --host`
- 单元测试：`npm test`（Vitest）
- 代码检查：`npm run lint`（`oxlint`）
- 生产构建：`npm run build`（`tsc -b && vite build`）

## 本项目约定与已知坑点
- **关卡卡牌数约束**：每关各类图案数量必须严格保证为 3 的倍数，避免死局。
- **构建门禁**：每次提交前必须确保 `npm test`、`npm run lint`、`npm run build` 全部通过。
- **PWA 路径与缓存**：默认 `base` 为 `'/'`（支持 `VITE_BASE_PATH` 覆盖）；部署建议在 Nginx 对 `/sw.js` 禁用缓存。
- **部署安全**：服务器密钥全走 GitHub Secrets（`SERVER_HOST` / `SERVER_PORT` / `SERVER_USER` / `SERVER_SSH_KEY` / `SERVER_DEPLOY_PATH`），严禁写入仓库。
