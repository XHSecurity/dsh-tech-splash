# Changelog

本项目的所有重要变更都记录在这里。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [SemVer](https://semver.org/lang/zh-CN/)。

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
