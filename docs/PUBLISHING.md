# 发布与上架指南

本文写给仓库维护者：如何把 `dsh-tech-splash` 发布到 npm、创建 GitHub Release、上架插件市场，并在 DSH 的「发现」里被搜到。

## 0. 一次性准备

1. **GitHub 仓库**：创建公开仓库 `XHSecurity/dsh-tech-splash`，推送本仓库内容（`main` 分支）。
   建议在仓库 Settings 里加上 topics：`dsh-plugin`、`deepseek-harness`、`dsh`、`cordis`、`boot-splash`。
2. **npm 账号**：确认包名 `dsh-tech-splash` 可用（当前 npm 上未被占用）。
   `npm login` 后执行 `npm whoami` 确认。
3. **npm token（可选但推荐）**：在 npm 账号里创建 Automation Token（需要 publish 权限），加到 GitHub 仓库的
   **Settings → Secrets and variables → Actions → New repository secret**，名字为 `NPM_TOKEN`。
   没有 token 时 release 工作流仍会打包并创建 GitHub Release（可作为 GitHub-only 安装源），只是跳过 npm 发布。
4. **Actions 权限**：仓库 Settings → Actions → General → Workflow permissions 选择
   **Read and write permissions**（`release.yml` 里也显式声明了 `contents: write`）。

> npm 的 provenance（来源证明）要求公开仓库与 `id-token: write` 权限；本仓库两者都满足。

## 1. 每次发版

```sh
# 1) 改版本号（二选一）
npm version patch --no-git-tag-version   # 或 minor / major，或手动改 package.json
# 2) 更新 CHANGELOG.md
# 3) 重新生成插件市场索引（时间戳自动取当前时间）
npm run market:index
# 4) 自检
npm run check && npm run market:check
# 5) 提交并打 tag
git add -A
git commit -m "release: v1.2.0"
git tag v1.2.0
git push origin main --tags
```

推 tag 后 `.github/workflows/release.yml` 会：

- 校验 tag 与 `package.json` 版本一致；
- 跑语法与索引一致性检查；
- 配置了 `NPM_TOKEN` 时执行 `npm publish --access public --provenance`；
- `npm pack` 并把 `.tgz` 附到自动创建的 GitHub Release。

发完确认：

```sh
npm view dsh-tech-splash version
```

如果版本号没变，检查 GitHub Actions 的运行日志与 `NPM_TOKEN`；没配 token 时这一步会跳过，只生成 GitHub Release。

### 手动发布（不走 CI）

```sh
npm publish --access public
npm pack
gh release create v1.2.0 ./*.tgz --generate-notes
```

## 2. 上架插件市场

### 2.1 dshmarket（社区市场）

dshmarket 的插件列表来自精选列表 **[awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)**：

1. Fork 该仓库；
2. 在列表里按现有条目格式加一行（标题链接到本仓库 + 一句话说明），例如：

   ```md
   - [dsh-tech-splash](https://github.com/XHSecurity/dsh-tech-splash) - 黑白科幻启动屏：官方鲸鱼徽标、HUD 启动序列、合成音效，点击启动进入 DSH。
   ```

3. 提 PR。合并后站点与 dshmarket 通常一天内自动收录。

> 不要向 [dsh-market/dsh-market](https://github.com/dsh-market/dsh-market) 仓库提插件条目——那是市场应用本身的仓库。

### 2.2 DSH 内置「发现」（Discover）

DSH 0.2.1 起，插件页的「发现」支持自定义索引源（需要启用实验性 bundle **自定义插件市场**）。
添加本仓库的索引：

```
https://cdn.jsdelivr.net/gh/XHSecurity/dsh-tech-splash@main/market/index.json
```

备用：

```
https://raw.githubusercontent.com/XHSecurity/dsh-tech-splash/main/market/index.json
```

索引是 `format: 1` 的 JSON，由 `scripts/make-market-index.mjs` 从 `package.json` 与 `locale/*.json` 生成；
每次发版必须重新生成并提交，否则 CI 的 `market:check` 会失败。

## 3. 兼容性维护

`package.json` 里两处与 DSH 版本有关，改动时保持一致：

- `engines.dsh`：安装/启动时的硬性范围，示例 `">=0.2.1-rc.3 <0.3.0"`；
- `dsh.compatibility.dshReleases`：按 DSH 发行版逐项声明 `compatible` / `incompatible` / `unknown`。

DSH 新版本发布后：在对应版本上验证启动屏（刷新、点击启动、亮/暗主题、音效），
更新这两处 → `npm run market:index` → 按上面的发版流程发布。

## 4. 常见问题

| 现象 | 处理 |
| --- | --- |
| `npm publish` 报 403 | Token 无 publish 权限或未配置 `NPM_TOKEN`；也检查 npm 包名是否已被占用。 |
| 索引能读到但装不上 | 索引里的版本必须已经发布到 npm；先发 npm，再推索引。 |
| jsDelivr 还是旧内容 | `@main` 有缓存，等几分钟或改用 `@v1.2.0` 形式的 tag 地址；也可以在 jsDelivr 面板手动 purge。 |
| Discover 里搜不到 | 确认索引源已添加且能打开；索引 JSON 校验失败时 Discover 会报错。 |
| 想换包名/加 scope | 改 `package.json` 的 `name`，运行 `npm run market:index`，同步更新 README 中的安装名。 |
