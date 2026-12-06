# 虫虫的游戏盒

虫虫的纯前端游戏门户。门户和每个小游戏都是独立页面，共享 Vite、React、Tailwind CSS 与 shadcn/ui 风格组件。

## 开发

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

部署到服务器：

```bash
npm run deploy
```

部署脚本会使用 `/opt/cc-game/releases/` 保存版本，通过 `/opt/cc-game/current` 原子切换当前版本，并平滑重新加载 Nginx。线上地址为 `https://chatq.nanbende.com/cc-game/`。如需覆盖默认值，可设置 `SSH_KEY`、`REMOTE_HOST`、`REMOTE_ROOT`、`PUBLIC_URL`、`PUBLIC_DOMAIN`、`PUBLIC_IP` 或 `BASE_PATH` 环境变量。

构建产物位于 `dist/`，可以部署到任意静态网站托管服务，不需要后端。

## 页面入口

- `/`：游戏门户
- `/games/snake/`：霓虹贪吃蛇
- `/games/ink-arena/`：墨色擂台
- `/games/paper-cutting/`：一纸生花

## 项目结构

```text
games/                 各游戏独立 HTML 入口
src/components/ui/     shadcn/ui 风格基础组件
src/components/game/   游戏运行外壳与兼容层
src/entries/           各页面 React 挂载入口
src/games/             游戏源码与门户游戏清单
src/pages/             门户页面
src/styles/            Tailwind 与全局视觉样式
```

新增游戏的具体步骤见 [`src/games/README.md`](src/games/README.md)。
