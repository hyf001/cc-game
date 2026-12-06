# 游戏接入说明

这个项目使用 Vite 多页面构建。门户与每个游戏都有独立入口，避免某个游戏的资源和样式影响其他游戏。

## 新增游戏

1. 在 `games/<game-id>/index.html` 创建独立 HTML 入口。
2. 在 `src/entries/<game-id>.jsx` 创建对应的 React 挂载文件。
3. 将游戏页面组件放入 `src/games/<game-id>/`。
4. 在 `src/games/catalog.js` 注册游戏卡片信息。
5. 在 `vite.config.js` 的 `build.rollupOptions.input` 中注册入口。

## 当前游戏兼容方式

霓虹贪吃蛇和墨色擂台原本都是单文件 Canvas 游戏。旧控制器源码已经分别归档在 `snake/legacy.html` 和 `ink-arena/legacy.html`，由 `LegacyGameFrame` 在 React 页面生命周期中挂载，不使用 iframe，因此仍能共享统一入口和门户返回按钮。

新增游戏应优先直接编写 React 组件；旧游戏可以继续使用兼容层，再逐步把控制器拆分成组件和 hooks。
