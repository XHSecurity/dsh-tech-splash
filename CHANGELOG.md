# Changelog

本项目的所有重要变更都记录在这里。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [SemVer](https://semver.org/lang/zh-CN/)。

## [1.3.1] - 2026-12-27

### Added
- README（中 / 英）新增实际运行截图：DSH `0.4.0-rc.1` 下的暗色 / 亮色启动屏，右上角 `BUILD 0.4.0-RC.1` 由运行时自动识别；根目录 `1.png` 同步更新为最新亮色运行截图。
- `scripts/test-version.mjs` 回归测试：校验实时 manifest 优先、启动 manifest 回退、每次渲染重新读取版本，以及未知版本时隐藏标签；`npm run check` 现在会运行该测试。

### Changed
- README 特性说明明确「每次启动 / 刷新都会重新读取运行版本」，升级 DSH 后版本标签自动跟随。
- 发布包 `files` 加入 `screenshots/*.png`，并在目录结构中标注截图位置。

## [1.3.0] - 2026-12-27

适配 DSH 0.4.0-rc.1，并做一轮稳定性与交互优化。

### Changed
- 主题改为通过 slot 组件标准 `useTheme` prop 读取当前解析后的 `colorScheme`，移除对 `theme/change` 事件与私有主题服务的依赖；`inject` 收敛为 `slots`、`locale`、`modules`。
- 顶部时钟拆为独立的 `Clock` 组件，只有它每秒重渲染，启动屏主体不再每秒整体重算。
- 插件 CSS 改由 `ctx.effect` 注入 `document.head`（`<style data-tech-splash>`），卸载时清理。

### Added
- 启动屏 `BUILD` 标签自动识别当前运行中的 DSH 版本（优先 `ctx.modules.manifest.release.version`，回退 `window.__DSH_BOOT__.release.version`），不再硬编码版本号；检测不到时隐藏版本标签。
- 遮罩根节点声明 `data-window-drag-exclude`，适配 Electron 桌面端窗口可拖拽区域的点击。

### Fixed
- 键盘快捷键忽略焦点位于按钮等交互控件上的 Enter / Space，避免与控件自身激活冲突。
- 启动屏完全退场后释放 Web Audio 资源。

## [1.2.0] - 2026-10-28

### Added

- 纯黑白双主题：暗色纯黑底 + 白鲸，亮色纯白底 + 墨黑鲸，全部配色由 `--tfs-*` 变量驱动。
- 合成科技音效（Web Audio，无音频文件）：起航低频、逐行“滴”声、就绪双音、点击进入的上行音阶与气流声。
- 右上角「音效 开/关」，选择持久化到 `localStorage`。
- 「就绪 → 点击启动 → 进入程序」流程：进度满格后停留等待点击，支持点击任意处、按钮与 <kbd>Enter</kbd>；启动中点击可快进到就绪。
- 插件市场 format 1 索引（`market/index.json`）与生成脚本，可直接作为 DSH Discover 索引源。
- GitHub Actions：PR/push 检查 + tag 自动发布 npm 与 GitHub Release。
- README（中/英）、LICENSE、CHANGELOG、发布指南。

### Changed

- 启动屏文案、状态与徽章在就绪态切换为描边样式；进度条、状态文字随阶段更新。
- 插件图标改为黑白版本。

### Removed

- 移除旧的「点击任意处跳过、自动淡出」逻辑，改为显式点击启动。

## [1.1.0] - 2026-10-26

### Added

- 使用 DeepSeek HARNESS 官方鲸鱼徽标替换原有胖鱼图形，标题改为官方字标锁版（`deepseek` + `HARNESS` 徽章）。
- 六边形虚线框、声呐扩散环、四角锁定括号、左右加密数据流、入场动画。
- 跟随系统 / 亮色 / 暗色主题：读取 `theme/change`，遥测新增 THEME 读数。

## [1.0.0] - 2026-10-25

### Added

- 首个版本：HUD 启动屏（环形仪表、进度环、启动日志、遥测、拾取/跳过交互、深浅色适配）。
