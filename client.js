/**
 * DeepSeek HARNESS 启动屏 — Client half.
 *
 * Registers one occupant in `shell.overlay` and plays a monochrome HUD boot
 * sequence on page start: the official whale mark inside rotating rings, a
 * progress arc, telemetry, a boot log and synthesized sci-fi sound cues.
 * The sequence ends in a "ready" state and waits for a click (or Enter) before
 * the app is revealed — that click is also the gesture that unlocks audio.
 *
 * The palette follows the slot's standard `useTheme` prop (resolved `light` /
 * `dark`); both palettes are pure black-and-white.
 */
window.__ModuleLoader__.load({
  id: 'dsh-tech-splash',
  factory(require) {
    'use strict';

    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useRef, useCallback } = React;

    const NS = 'techSplash';
    const BOOT_MS = 2400;
    const STAGE_AT = [0, 16, 33, 50, 68, 86];
    const ARC_R = 126;
    const ARC_LEN = 2 * Math.PI * ARC_R;
    const MUTE_KEY = 'dsh.techSplash.muted';

    // Official DeepSeek HARNESS whale mark, taken from the brand artwork that
    // ships with the app (renderer/assets/welcome-brand.svg). Its natural box is
    // x 145.467..168.627, y 11.5215..28.565.
    const WHALE = 'M168.384 12.9517C168.138 12.8317 168.033 13.0607 167.889 13.1767C167.84 13.2142 167.799 13.2632 167.757 13.3082C167.399 13.6912 166.98 13.9427 166.433 13.9127C165.632 13.8677 164.949 14.1192 164.345 14.7312C164.217 13.9767 163.79 13.5262 163.141 13.2372C162.802 13.0872 162.458 12.9367 162.22 12.6102C162.054 12.3776 162.009 12.1186 161.926 11.8631C161.873 11.7091 161.82 11.5516 161.643 11.5251C161.45 11.4951 161.375 11.6566 161.299 11.7916C160.997 12.3436 160.88 12.9517 160.892 13.5677C160.918 14.9532 161.503 16.0568 162.666 16.8418C162.798 16.9318 162.832 17.0218 162.79 17.1533C162.711 17.4238 162.617 17.6863 162.534 17.9568C162.481 18.1293 162.402 18.1673 162.217 18.0918C161.579 17.8253 161.028 17.4308 160.541 16.9543C159.714 16.1548 158.967 15.2722 158.035 14.5812C157.816 14.4197 157.597 14.2697 157.37 14.1267C156.419 13.2032 157.495 12.4446 157.744 12.3546C158.004 12.2606 157.834 11.9376 156.993 11.9416C156.151 11.9451 155.381 12.2271 154.4 12.6027C154.256 12.6592 154.105 12.7002 153.951 12.7342C153.06 12.5652 152.135 12.5277 151.169 12.6367C149.35 12.8392 147.897 13.6992 146.829 15.1672C145.546 16.9318 145.244 18.9368 145.613 21.0279C146.002 23.232 147.127 25.0565 148.855 26.4831C150.648 27.9621 152.713 28.6871 155.068 28.5481C156.499 28.4656 158.091 28.2741 159.888 26.7536C160.341 26.9791 160.816 27.0691 161.605 27.1366C162.212 27.1931 162.797 27.1066 163.25 27.0126C163.96 26.8626 163.911 26.2056 163.654 26.0851C161.575 25.1165 162.031 25.5105 161.616 25.1915C162.673 23.9415 164.287 21.7194 164.785 18.6938C164.834 18.3598 164.896 17.8893 164.889 17.6188C164.885 17.4538 164.923 17.3898 165.111 17.3708C165.632 17.3108 166.138 17.1683 166.603 16.9128C167.95 16.1768 168.494 14.9677 168.622 13.5187C168.641 13.2972 168.618 13.0682 168.384 12.9517ZM156.642 25.9951C154.626 24.4105 153.649 23.889 153.245 23.9115C152.868 23.934 152.936 24.366 153.019 24.6475C153.106 24.9255 153.219 25.117 153.377 25.361C153.487 25.5225 153.562 25.7625 153.268 25.9431C152.619 26.3446 151.49 25.808 151.437 25.7815C150.124 25.008 149.025 23.987 148.251 22.5905C147.504 21.2464 147.07 19.8044 146.998 18.2653C146.979 17.8938 147.089 17.7623 147.459 17.6948C147.946 17.6048 148.448 17.5858 148.934 17.6573C150.992 17.9578 152.743 18.8773 154.211 20.3344C155.049 21.1639 155.683 22.1554 156.336 23.124C157.03 24.1525 157.777 25.1325 158.729 25.9361C159.065 26.2176 159.333 26.4316 159.589 26.5896C158.816 26.6761 157.525 26.6946 156.642 25.9961V25.9951ZM157.608 19.7814C157.608 19.6164 157.74 19.4849 157.906 19.4849C157.943 19.4849 157.977 19.4924 158.008 19.5034C158.049 19.5184 158.087 19.5409 158.117 19.5749C158.17 19.6274 158.2 19.7024 158.2 19.7814C158.2 19.9464 158.068 20.0779 157.902 20.0779C157.736 20.0779 157.608 19.9464 157.608 19.7814ZM160.608 21.3204C160.416 21.3994 160.223 21.4669 160.038 21.4744C159.751 21.4894 159.438 21.3729 159.268 21.2304C159.004 21.0089 158.815 20.8849 158.736 20.4984C158.702 20.3334 158.721 20.0779 158.751 19.9314C158.819 19.6159 158.744 19.4134 158.521 19.2294C158.34 19.0793 158.11 19.0378 157.857 19.0378C157.762 19.0378 157.676 18.9963 157.611 18.9628C157.506 18.9103 157.419 18.7788 157.502 18.6173C157.528 18.5648 157.657 18.4373 157.687 18.4148C158.03 18.2193 158.426 18.2833 158.793 18.4298C159.132 18.5688 159.389 18.8238 159.759 19.1844C160.136 19.6199 160.204 19.7399 160.419 20.0669C160.589 20.3224 160.744 20.5849 160.85 20.8854C160.914 21.0729 160.831 21.2264 160.608 21.3204Z';
    const WHALE_W = 23.16;
    const WHALE_H = 17.0435;
    const WHALE_CX = 145.467 + WHALE_W / 2;
    const WHALE_CY = 11.5215 + WHALE_H / 2;
    const WHALE_SCALE = 8;
    const WHALE_TRANSFORM =
      'translate(160 160) scale(' +
      WHALE_SCALE +
      ') translate(' +
      -WHALE_CX +
      ' ' +
      -WHALE_CY +
      ')';

    const STREAM_LINES = (function () {
      const out = [];
      let seed = 0x2545f491;
      for (let i = 0; i < 16; i += 1) {
        let line = '';
        for (let j = 0; j < 3; j += 1) {
          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          line += '0x' + (seed % 0xffff).toString(16).toUpperCase().padStart(4, '0') + ' ';
        }
        out.push(line.trim());
      }
      return out;
    })();

    const HEX = '0x7F2A 0xC41D 0x09BE 0x6D77 0xA3F0 0x2C58 0xE901';

    const ZH = {
      kicker: 'DEEPSEEK HARNESS // BOOT SEQUENCE',
      ver: 'BUILD',
      word: 'deepseek',
      badge: 'HARNESS',
      subtitle: '大肥鱼 · 深潜启动序列',
      seqLabel: '启动序列',
      online: '引擎就绪 · 等待启动',
      launching: '正在进入程序 …',
      start: '点击启动',
      startHint: '点击任意处或按 Enter',
      sfxOn: '音效 开',
      sfxOff: '音效 关',
      a11y: 'DeepSeek HARNESS 启动完成，点击任意处或按 Enter 进入程序',
      log0: '深潜舱加压',
      log1: '校准鱼鳍推进阵列',
      log2: '注入记忆气泡 12,842 枚',
      log3: '同步脑机链路',
      log4: '加载好奇心模块',
      log5: '大肥鱼，准备起航',
      teleDepth: '深度',
      teleFin: '鳍压',
      teleBubble: '气泡',
      teleLink: '链路',
      teleTheme: '主题',
      teleDepthValue: '-128 m',
      teleFinValue: '82%',
      teleBubbleValue: '9.4k',
      teleLinkValue: '12 ms',
      tagOk: 'OK',
      tagWait: '--',
    };

    const EN = {
      kicker: 'DEEPSEEK HARNESS // BOOT SEQUENCE',
      ver: 'BUILD',
      word: 'deepseek',
      badge: 'HARNESS',
      subtitle: 'BIG FAT FISH · DIVE ENGINE',
      seqLabel: 'BOOT SEQUENCE',
      online: 'ENGINE READY · AWAITING LAUNCH',
      launching: 'ENTERING …',
      start: 'CLICK TO START',
      startHint: 'CLICK ANYWHERE OR PRESS ENTER',
      sfxOn: 'SFX ON',
      sfxOff: 'SFX OFF',
      a11y: 'DeepSeek HARNESS is ready. Click anywhere or press Enter to enter the app.',
      log0: 'pressurize the dive pod',
      log1: 'calibrate fin thrusters',
      log2: 'inject 12,842 memory bubbles',
      log3: 'sync the neural link',
      log4: 'load curiosity module',
      log5: 'ready to dive',
      teleDepth: 'DEPTH',
      teleFin: 'FINS',
      teleBubble: 'BUBBLE',
      teleLink: 'LINK',
      teleTheme: 'THEME',
      teleDepthValue: '-128 m',
      teleFinValue: '82%',
      teleBubbleValue: '9.4k',
      teleLinkValue: '12 ms',
      tagOk: 'OK',
      tagWait: '--',
    };

    const TELEMETRY = [
      { key: 'teleDepth', value: 'teleDepthValue', width: '64%' },
      { key: 'teleFin', value: 'teleFinValue', width: '82%' },
      { key: 'teleBubble', value: 'teleBubbleValue', width: '56%' },
      { key: 'teleLink', value: 'teleLinkValue', width: '36%' },
    ];

    const CSS = `
.tfs-root{
  --tfs-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
  --tfs-sans:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,-apple-system,"Segoe UI",sans-serif;

  --tfs-bg-1:#000000; --tfs-bg-2:#070707; --tfs-bg-3:#000000;
  --tfs-glow-1:rgba(255,255,255,.055); --tfs-glow-2:rgba(255,255,255,.035);
  --tfs-grid:rgba(255,255,255,.10);
  --tfs-scan:rgba(0,0,0,.55); --tfs-sweep:rgba(255,255,255,.06);
  --tfs-vignette:rgba(0,0,0,.72); --tfs-flash:rgba(255,255,255,.38);
  --tfs-text:#ffffff; --tfs-dim:rgba(255,255,255,.64); --tfs-dim-2:rgba(255,255,255,.44);
  --tfs-line:rgba(255,255,255,.18); --tfs-line-strong:rgba(255,255,255,.58);
  --tfs-accent:#ffffff;
  --tfs-title-1:#ffffff; --tfs-title-2:#dedede; --tfs-title-3:#8f8f8f;
  --tfs-mark-a:#ffffff; --tfs-mark-b:#e2e2e2; --tfs-mark-c:#8a8a8a;
  --tfs-mark-stroke:rgba(255,255,255,.35); --tfs-mark-glow:rgba(255,255,255,.32);
  --tfs-halo:rgba(255,255,255,.09);
  --tfs-track:rgba(255,255,255,.10); --tfs-stripe:rgba(0,0,0,.72);
  --tfs-bar-1:#6f6f6f; --tfs-bar-2:#ffffff; --tfs-bar-3:#ffffff;
  --tfs-ok:#ffffff;
  --tfs-badge-bg:#ffffff; --tfs-badge-fg:#000000;
  --tfs-chip:rgba(0,0,0,.55); --tfs-chip-line:rgba(255,255,255,.28);
  --tfs-cta-shine:rgba(255,255,255,.16); --tfs-cta-glow:rgba(255,255,255,.22);
  --tfs-invert-bg:#ffffff; --tfs-invert-fg:#000000;

  position:fixed; inset:0; z-index:9999;
  display:flex; align-items:center; justify-content:center;
  color:var(--tfs-text); font-family:var(--tfs-sans);
  overflow:hidden; pointer-events:auto; cursor:pointer; user-select:none; -webkit-user-select:none; touch-action:none;
  transition:opacity .55s ease, filter .55s ease, transform .55s ease;
  -webkit-font-smoothing:antialiased;
  background:
    radial-gradient(1100px 620px at 50% 62%, var(--tfs-glow-1), rgba(0,0,0,0) 68%),
    radial-gradient(760px 420px at 50% 4%, var(--tfs-glow-2), rgba(0,0,0,0) 70%),
    linear-gradient(165deg, var(--tfs-bg-1) 0%, var(--tfs-bg-2) 52%, var(--tfs-bg-3) 100%);
}
.tfs-root.is-light{
  --tfs-bg-1:#ffffff; --tfs-bg-2:#f3f3f3; --tfs-bg-3:#ffffff;
  --tfs-glow-1:rgba(0,0,0,.045); --tfs-glow-2:rgba(0,0,0,.03);
  --tfs-grid:rgba(0,0,0,.10);
  --tfs-scan:rgba(0,0,0,.05); --tfs-sweep:rgba(0,0,0,.05);
  --tfs-vignette:rgba(0,0,0,.12); --tfs-flash:rgba(0,0,0,.20);
  --tfs-text:#000000; --tfs-dim:rgba(0,0,0,.64); --tfs-dim-2:rgba(0,0,0,.46);
  --tfs-line:rgba(0,0,0,.16); --tfs-line-strong:rgba(0,0,0,.60);
  --tfs-accent:#000000;
  --tfs-title-1:#000000; --tfs-title-2:#2a2a2a; --tfs-title-3:#767676;
  --tfs-mark-a:#000000; --tfs-mark-b:#242424; --tfs-mark-c:#707070;
  --tfs-mark-stroke:rgba(0,0,0,.20); --tfs-mark-glow:rgba(0,0,0,.18);
  --tfs-halo:rgba(0,0,0,.055);
  --tfs-track:rgba(0,0,0,.10); --tfs-stripe:rgba(255,255,255,.72);
  --tfs-bar-1:#8a8a8a; --tfs-bar-2:#000000; --tfs-bar-3:#000000;
  --tfs-ok:#000000;
  --tfs-badge-bg:#000000; --tfs-badge-fg:#ffffff;
  --tfs-chip:rgba(255,255,255,.82); --tfs-chip-line:rgba(0,0,0,.22);
  --tfs-cta-shine:rgba(0,0,0,.10); --tfs-cta-glow:rgba(0,0,0,.16);
  --tfs-invert-bg:#000000; --tfs-invert-fg:#ffffff;
}
.tfs-root.is-fading{opacity:0;filter:blur(6px);transform:scale(1.02);pointer-events:none}
.tfs-root.is-launch{filter:brightness(1.25)}
.tfs-grid{
  position:absolute; left:-40%; right:-40%; top:38%; bottom:-30%;
  background-image:
    linear-gradient(var(--tfs-grid) 1px, rgba(0,0,0,0) 1px),
    linear-gradient(90deg, var(--tfs-grid) 1px, rgba(0,0,0,0) 1px);
  background-size:64px 64px;
  transform:perspective(560px) rotateX(63deg); transform-origin:50% 100%;
  -webkit-mask-image:radial-gradient(58% 72% at 50% 64%,#000 8%,rgba(0,0,0,0) 100%);
  mask-image:radial-gradient(58% 72% at 50% 64%,#000 8%,rgba(0,0,0,0) 100%);
  animation:tfs-grid 5.5s linear infinite; opacity:.85; pointer-events:none;
}
@keyframes tfs-grid{from{background-position:0 0,0 0}to{background-position:0 64px,0 64px}}
.tfs-sweep{
  position:absolute; left:-5%; right:-5%; top:-40%; height:38vh; pointer-events:none;
  background:linear-gradient(180deg,rgba(0,0,0,0),var(--tfs-sweep) 55%,rgba(0,0,0,0) 78%);
  animation:tfs-sweep 4.8s cubic-bezier(.45,0,.55,1) infinite;
}
@keyframes tfs-sweep{0%{transform:translateY(0)}100%{transform:translateY(160vh)}}
.tfs-scan{
  position:absolute; inset:0; pointer-events:none; opacity:.55; mix-blend-mode:multiply;
  background:repeating-linear-gradient(0deg,var(--tfs-scan) 0 1px,rgba(0,0,0,0) 1px 3px);
}
.tfs-vignette{
  position:absolute; inset:0; pointer-events:none;
  background:radial-gradient(120% 90% at 50% 50%,rgba(0,0,0,0) 45%,var(--tfs-vignette) 100%);
}
.tfs-flash{
  position:absolute; inset:0; pointer-events:none; opacity:0;
  background:radial-gradient(60% 50% at 50% 52%,var(--tfs-flash),rgba(0,0,0,0) 75%);
}
.tfs-root.is-ready .tfs-flash{animation:tfs-flash .7s ease-out}
@keyframes tfs-flash{0%{opacity:0}16%{opacity:1}100%{opacity:0}}
.tfs-root.is-launch .tfs-flash{animation:tfs-burst .55s ease-out}
@keyframes tfs-burst{0%{opacity:0}10%{opacity:.9}100%{opacity:0}}
.tfs-stream{
  position:absolute; top:82px; bottom:200px; width:86px; overflow:hidden; pointer-events:none;
  font:9px/19px var(--tfs-mono); letter-spacing:.16em; color:var(--tfs-dim); opacity:.24;
  -webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,0),#000 22%,#000 74%,rgba(0,0,0,0));
  mask-image:linear-gradient(180deg,rgba(0,0,0,0),#000 22%,#000 74%,rgba(0,0,0,0));
}
.tfs-stream.left{left:26px}
.tfs-stream.right{right:26px; text-align:right}
.tfs-stream-track{animation:tfs-stream 26s linear infinite; will-change:transform}
@keyframes tfs-stream{from{transform:translateY(0)}to{transform:translateY(-50%)}}
.tfs-top{
  position:absolute; top:0; left:0; right:0; z-index:2;
  display:flex; justify-content:space-between; align-items:center;
  padding:20px 32px; pointer-events:none;
  font:10.5px/1 var(--tfs-mono); letter-spacing:.3em; text-transform:uppercase;
  color:var(--tfs-dim-2);
}
.tfs-top b{color:var(--tfs-text); font-weight:600; letter-spacing:.16em}
.tfs-dot{
  display:inline-block; width:6px; height:6px; border-radius:50%; margin-right:9px;
  background:var(--tfs-text); box-shadow:0 0 10px var(--tfs-text); vertical-align:middle;
  animation:tfs-pulse 1.8s ease-in-out infinite;
}
@keyframes tfs-pulse{0%,100%{opacity:.3}50%{opacity:1}}
.tfs-corner{position:absolute; width:24px; height:24px; border:1px solid var(--tfs-chip-line); pointer-events:none}
.tfs-corner.tl{top:14px; left:14px; border-right:0; border-bottom:0}
.tfs-corner.tr{top:14px; right:14px; border-left:0; border-bottom:0}
.tfs-corner.bl{bottom:14px; left:14px; border-right:0; border-top:0}
.tfs-corner.br{bottom:14px; right:14px; border-left:0; border-top:0}
.tfs-sfx{
  position:absolute; top:48px; right:30px; z-index:3;
  display:inline-flex; align-items:center; gap:7px;
  padding:5px 9px; border:1px solid var(--tfs-chip-line); border-radius:2px;
  background:var(--tfs-chip); color:var(--tfs-dim);
  font:9px/1 var(--tfs-mono); letter-spacing:.2em; text-transform:uppercase;
  cursor:pointer; -webkit-backdrop-filter:blur(6px); backdrop-filter:blur(6px);
  transition:color .2s ease, border-color .2s ease;
}
.tfs-sfx:hover{color:var(--tfs-text); border-color:var(--tfs-line-strong)}
.tfs-sfx:focus-visible{outline:2px solid var(--tfs-line-strong); outline-offset:2px}
.tfs-sfx-dot{
  width:5px; height:5px; border-radius:50%; background:var(--tfs-text);
  box-shadow:0 0 8px var(--tfs-text);
}
.tfs-sfx-dot.off{background:transparent; box-shadow:none; border:1px solid var(--tfs-dim-2)}
.tfs-stage{
  position:relative; z-index:2;
  display:flex; flex-direction:column; align-items:center;
  width:min(92vw,760px); padding-top:10px;
  transition:transform .5s ease, opacity .5s ease;
}
.tfs-root.is-launch .tfs-stage{transform:scale(1.035)}
.tfs-core{
  position:relative; width:min(72vw,44vh,310px); height:min(72vw,44vh,310px);
  filter:drop-shadow(0 0 26px var(--tfs-halo));
}
.tfs-core svg{
  display:block; width:100%; height:100%; overflow:visible;
  animation:tfs-boot .85s cubic-bezier(.2,.7,.2,1) both, tfs-breathe 6s ease-in-out .95s infinite;
}
@keyframes tfs-boot{from{opacity:0; transform:scale(.93)}to{opacity:1; transform:scale(1)}}
@keyframes tfs-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}
.tfs-ring-out,.tfs-ring-arcs,.tfs-hexframe,.tfs-ping{transform-box:view-box; transform-origin:160px 160px}
.tfs-ring-out{animation:tfs-spin 30s linear infinite}
.tfs-ring-arcs{animation:tfs-spin 12s linear infinite reverse}
.tfs-hexframe{animation:tfs-spin 54s linear infinite}
@keyframes tfs-spin{to{transform:rotate(360deg)}}
.tfs-ping{animation:tfs-ping 3.6s ease-out infinite; transform-box:view-box; transform-origin:160px 160px}
.tfs-ping.d2{animation-delay:1.8s}
@keyframes tfs-ping{
  0%{transform:scale(.72); opacity:0}
  12%{opacity:.55}
  100%{transform:scale(1.22); opacity:0}
}
.tfs-core-scan{
  position:absolute; left:5%; right:5%; height:1px; top:10%; pointer-events:none;
  background:linear-gradient(90deg,rgba(0,0,0,0),var(--tfs-accent),rgba(0,0,0,0));
  box-shadow:0 0 12px var(--tfs-accent); opacity:.75;
  animation:tfs-corescan 3.2s ease-in-out infinite;
}
@keyframes tfs-corescan{0%{top:8%;opacity:0}15%{opacity:.9}85%{opacity:.9}100%{top:88%;opacity:0}}
.tfs-brackets{animation:tfs-lock 2.4s ease-in-out infinite}
@keyframes tfs-lock{0%,100%{opacity:.4}50%{opacity:1}}
.tfs-lockup{
  margin:10px 0 0; display:flex; align-items:center; gap:10px; line-height:1;
  animation:tfs-enter .7s cubic-bezier(.2,.7,.2,1) .3s both;
}
@keyframes tfs-enter{from{opacity:0; transform:translateY(9px)}to{opacity:1; transform:none}}
.tfs-word{
  font-family:"Montserrat","Avenir Next","Segoe UI",var(--tfs-sans);
  font-size:clamp(24px,3.6vw,34px); font-weight:600; letter-spacing:.02em;
  background:linear-gradient(180deg,var(--tfs-title-1),var(--tfs-title-2) 55%,var(--tfs-title-3));
  -webkit-background-clip:text; background-clip:text; color:transparent;
  filter:drop-shadow(0 0 14px var(--tfs-mark-glow));
}
.tfs-badge{
  display:inline-flex; align-items:center; height:clamp(18px,2.2vw,22px);
  padding:0 7px; border-radius:2px;
  background:var(--tfs-badge-bg); color:var(--tfs-badge-fg);
  font:600 clamp(9px,1.05vw,11px)/1 var(--tfs-mono); letter-spacing:.2em; text-indent:.2em;
  transition:background .3s ease, color .3s ease, box-shadow .3s ease;
}
.tfs-root.is-ready .tfs-badge{
  background:transparent; color:var(--tfs-text);
  box-shadow:inset 0 0 0 1px var(--tfs-line-strong);
}
.tfs-sub{
  margin-top:10px; text-align:center;
  font:500 10.5px/1.5 var(--tfs-mono); letter-spacing:.42em; text-indent:.42em;
  text-transform:uppercase; color:var(--tfs-dim);
  animation:tfs-enter .7s ease-out .42s both;
}
.tfs-status{
  margin-top:12px; min-height:18px;
  display:flex; align-items:center; gap:8px;
  font:12px/1 var(--tfs-mono); letter-spacing:.14em; color:var(--tfs-text);
}
.tfs-root.is-ready .tfs-status{text-shadow:0 0 14px var(--tfs-mark-glow)}
.tfs-caret{
  display:inline-block; width:7px; height:13px; background:var(--tfs-accent);
  box-shadow:0 0 8px var(--tfs-accent);
  animation:tfs-blink 1s steps(1,end) infinite;
}
@keyframes tfs-blink{0%,49%{opacity:1}50%,100%{opacity:0}}
.tfs-meter{width:min(76vw,400px); margin-top:16px; animation:tfs-enter .7s ease-out .5s both}
.tfs-meter-head{
  display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:8px;
  font:10.5px/1 var(--tfs-mono); letter-spacing:.26em; text-transform:uppercase;
  color:var(--tfs-dim-2);
}
.tfs-meter-pct{font-size:13px; letter-spacing:.1em; color:var(--tfs-text); text-shadow:0 0 10px var(--tfs-mark-glow)}
.tfs-meter-track{
  position:relative; height:4px; border-radius:1px; overflow:hidden;
  background:var(--tfs-track); box-shadow:inset 0 0 0 1px var(--tfs-line);
}
.tfs-meter-fill{
  position:absolute; left:0; top:0; bottom:0; width:0; border-radius:1px;
  background:linear-gradient(90deg,var(--tfs-bar-1),var(--tfs-bar-2) 70%,var(--tfs-bar-3));
  box-shadow:0 0 14px var(--tfs-mark-glow);
}
.tfs-root.is-ready .tfs-meter-fill{box-shadow:0 0 20px var(--tfs-accent)}
.tfs-meter-track:after{
  content:""; position:absolute; inset:0; pointer-events:none;
  background:repeating-linear-gradient(90deg,var(--tfs-stripe) 0 2px,rgba(0,0,0,0) 2px 8px);
}
.tfs-cta-wrap{
  min-height:92px; margin-top:6px;
  display:flex; flex-direction:column; align-items:center; justify-content:flex-end;
}
.tfs-cta{
  position:relative; display:inline-flex; align-items:center; gap:10px;
  padding:11px 26px; background:transparent; overflow:hidden;
  color:var(--tfs-text); border:1px solid var(--tfs-line-strong); border-radius:2px;
  font:600 11px/1 var(--tfs-mono); letter-spacing:.3em; text-indent:.3em; text-transform:uppercase;
  cursor:pointer; opacity:0; transform:translateY(8px); pointer-events:none;
  transition:background .2s ease, color .2s ease, border-color .2s ease;
}
.tfs-cta.is-on{
  opacity:1; transform:none; pointer-events:auto;
  animation:tfs-cta-in .5s ease-out both, tfs-cta-pulse 2.6s ease-in-out infinite;
}
@keyframes tfs-cta-in{from{opacity:0; transform:translateY(9px)}to{opacity:1; transform:none}}
@keyframes tfs-cta-pulse{
  0%,100%{box-shadow:0 0 0 0 rgba(0,0,0,0)}
  50%{box-shadow:0 0 22px 0 var(--tfs-cta-glow)}
}
.tfs-cta:after{
  content:""; position:absolute; top:0; bottom:0; left:-40%; width:40%;
  background:linear-gradient(90deg,rgba(0,0,0,0),var(--tfs-cta-shine),rgba(0,0,0,0));
  animation:tfs-cta-shine 2.8s ease-in-out infinite;
}
@keyframes tfs-cta-shine{0%{left:-40%}55%,100%{left:110%}}
.tfs-cta:hover{background:var(--tfs-invert-bg); color:var(--tfs-invert-fg); border-color:var(--tfs-invert-bg)}
.tfs-cta:hover:after{opacity:0}
.tfs-cta:focus-visible{outline:2px solid var(--tfs-line-strong); outline-offset:3px}
.tfs-cta-dot{
  width:6px; height:6px; border-radius:50%; background:currentColor;
  box-shadow:0 0 8px currentColor;
  animation:tfs-blink 1.2s steps(1,end) infinite;
}
.tfs-hint{
  margin-top:10px; text-align:center;
  font:9px/1.5 var(--tfs-mono); letter-spacing:.26em; text-transform:uppercase;
  color:var(--tfs-dim-2); opacity:0; transition:opacity .45s ease;
}
.tfs-hint.is-on{opacity:1}
.tfs-root.is-launch .tfs-cta{opacity:0; pointer-events:none; transition:opacity .25s ease}
.tfs-log{
  position:absolute; left:30px; bottom:34px; z-index:2; width:min(30vw,330px);
  font:11px/1.95 var(--tfs-mono); color:var(--tfs-dim); pointer-events:none;
}
.tfs-log-row{
  display:flex; align-items:baseline; gap:8px; white-space:nowrap;
  opacity:.16; transform:translateY(3px);
  transition:opacity .3s ease, transform .3s ease;
}
.tfs-log-row.on{opacity:1; transform:none}
.tfs-log-idx{color:var(--tfs-dim-2)}
.tfs-log-name{flex:0 1 auto; overflow:hidden; text-overflow:ellipsis}
.tfs-log-lead{flex:1 1 auto; min-width:18px; border-bottom:1px dotted var(--tfs-line); transform:translateY(-3px)}
.tfs-log-tag{color:var(--tfs-ok); text-shadow:0 0 8px var(--tfs-ok)}
.tfs-log-tag.wait{color:var(--tfs-dim-2); text-shadow:none; opacity:.6}
.tfs-tele{
  position:absolute; right:30px; bottom:34px; z-index:2; width:210px;
  display:flex; flex-direction:column; gap:7px; pointer-events:none;
  font:10.5px/1 var(--tfs-mono); color:var(--tfs-dim);
}
.tfs-tele-row{display:grid; grid-template-columns:50px 1fr 52px; align-items:center; gap:8px}
.tfs-tele-k{letter-spacing:.18em; text-transform:uppercase; color:var(--tfs-dim-2); white-space:nowrap; overflow:hidden}
.tfs-tele-bar{position:relative; height:3px; border-radius:1px; background:var(--tfs-track); overflow:hidden}
.tfs-tele-bar i{
  position:absolute; left:0; top:0; bottom:0;
  background:linear-gradient(90deg,var(--tfs-bar-1),var(--tfs-bar-2));
  box-shadow:0 0 8px var(--tfs-mark-glow);
}
.tfs-tele-v{text-align:right; color:var(--tfs-text); white-space:nowrap; letter-spacing:.06em}
.tfs-hex{
  position:absolute; z-index:2; left:30px; bottom:10px; pointer-events:none;
  font:9px/1 var(--tfs-mono); letter-spacing:.22em; color:var(--tfs-dim-2); opacity:.5;
}
@media (max-width:1180px),(max-height:640px){
  .tfs-log,.tfs-tele,.tfs-hex,.tfs-stream{display:none}
}
@media (max-width:880px){
  .tfs-top{padding:16px 18px; font-size:9px; letter-spacing:.2em}
  .tfs-kicker{display:none}
  .tfs-top{justify-content:flex-end}
  .tfs-corner{width:16px; height:16px}
  .tfs-sfx{top:44px; right:18px}
  .tfs-stage{padding-top:0}
  .tfs-cta-wrap{min-height:84px}
}
@media (prefers-reduced-motion:reduce){
  .tfs-grid,.tfs-sweep,.tfs-ring-out,.tfs-ring-arcs,.tfs-hexframe,.tfs-ping,
  .tfs-core svg,.tfs-core-scan,.tfs-brackets,.tfs-dot,.tfs-caret,.tfs-stream-track,
  .tfs-lockup,.tfs-sub,.tfs-meter{animation:none !important}
  .tfs-cta.is-on{animation:none !important}
  .tfs-cta:after{animation:none !important; opacity:0}
  .tfs-root.is-ready .tfs-flash,.tfs-root.is-launch .tfs-flash{animation:none !important}
  .tfs-root{transition:opacity .3s linear}
  .tfs-root.is-launch .tfs-stage{transform:none}
}
`;

    const MARK_GRADIENT = h(
      'linearGradient',
      { key: 'mark', id: 'tfsMarkGrad', x1: '0.15', y1: '0', x2: '0.7', y2: '1' },
      [
        h('stop', { key: 'a', offset: '0', style: { stopColor: 'var(--tfs-mark-a)' } }),
        h('stop', { key: 'b', offset: '0.52', style: { stopColor: 'var(--tfs-mark-b)' } }),
        h('stop', { key: 'c', offset: '1', style: { stopColor: 'var(--tfs-mark-c)' } }),
      ],
    );

    const HALO_GRADIENT = h('radialGradient', { key: 'halo', id: 'tfsHalo' }, [
      h('stop', { key: 'a', offset: '0', style: { stopColor: 'var(--tfs-accent)' }, stopOpacity: 0.5 }),
      h('stop', { key: 'b', offset: '1', style: { stopColor: 'var(--tfs-accent)' }, stopOpacity: 0 }),
    ]);

    const ARC_GRADIENT = h(
      'linearGradient',
      { key: 'arc', id: 'tfsArcGrad', x1: '0', y1: '0', x2: '1', y2: '1' },
      [
        h('stop', { key: 'a', offset: '0', style: { stopColor: 'var(--tfs-accent)' } }),
        h('stop', { key: 'b', offset: '1', style: { stopColor: 'var(--tfs-bar-1)' } }),
      ],
    );

    function hexPoints(cx, cy, radius) {
      const points = [];
      for (let i = 0; i < 6; i += 1) {
        const angle = (-90 + i * 60) * (Math.PI / 180);
        points.push((cx + radius * Math.cos(angle)).toFixed(1) + ',' + (cy + radius * Math.sin(angle)).toFixed(1));
      }
      return points.join(' ');
    }

    /**
     * Tiny synthesized sound kit — no audio assets. All cues are short sine /
     * triangle blips plus filtered noise; the AudioContext starts suspended and
     * is woken by the first gesture (the click that launches the app always is one).
     */
    function createSound() {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;

      let context = null;
      let master = null;
      let muted = false;
      try {
        muted = window.localStorage.getItem(MUTE_KEY) === '1';
      } catch (error) {
        muted = false;
      }

      function ensure() {
        if (context) return context;
        try {
          context = new AudioCtor();
          master = context.createGain();
          master.gain.value = 0.8;
          master.connect(context.destination);
        } catch (error) {
          context = null;
          master = null;
        }
        return context;
      }

      function wake() {
        const ctx = ensure();
        if (!ctx) return;
        if (ctx.state === 'suspended') {
          try {
            const task = ctx.resume();
            if (task && typeof task.catch === 'function') task.catch(function () {});
          } catch (error) {
            /* autoplay policy: stay silent until the next gesture */
          }
        }
      }

      function ctxFor(force) {
        if (muted) return null;
        const ctx = ensure();
        if (!ctx) return null;
        if (force && ctx.state === 'suspended') wake();
        if (ctx.state === 'closed') return null;
        return ctx.state === 'running' || force ? ctx : null;
      }

      function tone(freq, duration, options) {
        const opt = options || {};
        const ctx = ctxFor(opt.force);
        if (!ctx) return;
        const start = ctx.currentTime + (opt.delay || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = opt.type || 'sine';
        osc.frequency.setValueAtTime(freq, start);
        if (opt.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), start + duration);
        const peak = opt.gain === undefined ? 0.05 : opt.gain;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(gain);
        gain.connect(master);
        osc.start(start);
        osc.stop(start + duration + 0.03);
      }

      function noise(duration, options) {
        const opt = options || {};
        const ctx = ctxFor(opt.force);
        if (!ctx) return;
        const start = ctx.currentTime + (opt.delay || 0);
        const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 1.7);
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(opt.from || 2400, start);
        filter.frequency.exponentialRampToValueAtTime(Math.max(80, opt.to || 220), start + duration);
        const gain = ctx.createGain();
        gain.gain.value = opt.gain === undefined ? 0.035 : opt.gain;
        source.connect(filter);
        filter.connect(gain);
        gain.connect(master);
        source.start(start);
        source.stop(start + duration + 0.02);
      }

      return {
        wake: wake,
        isMuted: function () {
          return muted;
        },
        setMuted: function (next) {
          muted = !!next;
          try {
            window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
          } catch (error) {
            /* storage unavailable */
          }
          if (!muted) wake();
        },
        boot: function () {
          tone(110, 0.55, { gain: 0.05, to: 55 });
          tone(880, 0.14, { gain: 0.028, delay: 0.05 });
          noise(0.4, { gain: 0.018, from: 1600, to: 260 });
        },
        stage: function (index) {
          tone(620 + index * 60, 0.06, { type: 'triangle', gain: 0.032 });
        },
        ready: function () {
          tone(1046.5, 0.12, { gain: 0.05 });
          tone(1568, 0.22, { delay: 0.1, gain: 0.042 });
        },
        enter: function () {
          noise(0.44, { gain: 0.05, from: 3200, to: 120, force: true });
          tone(220, 0.3, { gain: 0.05, to: 440, force: true });
          tone(660, 0.16, { delay: 0.06, gain: 0.05, force: true });
          tone(990, 0.2, { delay: 0.14, gain: 0.045, force: true });
          tone(110, 0.5, { delay: 0.12, gain: 0.06, force: true });
        },
        click: function () {
          tone(1200, 0.04, { type: 'square', gain: 0.012, force: true });
        },
        dispose: function () {
          try {
            if (context) context.close();
          } catch (error) {
            /* ignore */
          }
          context = null;
          master = null;
        },
      };
    }

    function Stream() {
      const track = STREAM_LINES.map(function (line, index) {
        return h('div', { key: 'l' + index }, line);
      });
      return [
        h('div', { key: 'left', className: 'tfs-stream left', 'aria-hidden': 'true' }, [
          h('div', { key: 't', className: 'tfs-stream-track' }, [
            h('div', { key: 'a' }, track),
            h('div', { key: 'b' }, track),
          ]),
        ]),
        h('div', { key: 'right', className: 'tfs-stream right', 'aria-hidden': 'true' }, [
          h('div', { key: 't', className: 'tfs-stream-track' }, [
            h('div', { key: 'a' }, track),
            h('div', { key: 'b' }, track),
          ]),
        ]),
      ];
    }

    function Core(props) {
      return h('div', { className: 'tfs-core' }, [
        h(
          'svg',
          { key: 'svg', viewBox: '0 0 320 320', 'aria-hidden': 'true', focusable: 'false' },
          [
            h('defs', { key: 'defs' }, [MARK_GRADIENT, HALO_GRADIENT, ARC_GRADIENT]),
            h('circle', { key: 'halo', cx: 160, cy: 160, r: 132, fill: 'url(#tfsHalo)' }),
            h('circle', {
              key: 'ping1',
              className: 'tfs-ping',
              cx: 160,
              cy: 160,
              r: 104,
              fill: 'none',
              style: { stroke: 'var(--tfs-line-strong)', strokeWidth: 1 },
            }),
            h('circle', {
              key: 'ping2',
              className: 'tfs-ping d2',
              cx: 160,
              cy: 160,
              r: 104,
              fill: 'none',
              style: { stroke: 'var(--tfs-line-strong)', strokeWidth: 1 },
            }),
            h('polygon', {
              key: 'hex',
              className: 'tfs-hexframe',
              points: hexPoints(160, 160, 120),
              fill: 'none',
              style: { stroke: 'var(--tfs-line)', strokeWidth: 1, strokeDasharray: '3 8' },
            }),
            h('g', { key: 'ticks', className: 'tfs-ring-out' }, [
              h('circle', {
                cx: 160,
                cy: 160,
                r: 150,
                fill: 'none',
                style: { stroke: 'var(--tfs-line-strong)', strokeWidth: 2, strokeDasharray: '1 30' },
              }),
            ]),
            h('circle', {
              key: 'outer',
              cx: 160,
              cy: 160,
              r: 150,
              fill: 'none',
              style: { stroke: 'var(--tfs-line)', strokeWidth: 1, strokeDasharray: '2 9' },
            }),
            h('circle', {
              key: 'mid',
              cx: 160,
              cy: 160,
              r: 136,
              fill: 'none',
              style: { stroke: 'var(--tfs-line)', strokeWidth: 1 },
            }),
            h('circle', {
              key: 'inner',
              cx: 160,
              cy: 160,
              r: 104,
              fill: 'none',
              style: { stroke: 'var(--tfs-line)', strokeWidth: 1, strokeDasharray: '14 22' },
            }),
            h('g', { key: 'arcs', className: 'tfs-ring-arcs' }, [
              h('path', {
                key: 'a1',
                d: 'M160 10 A150 150 0 0 1 265 55',
                fill: 'none',
                style: { stroke: 'var(--tfs-line-strong)', strokeWidth: 1.5, strokeLinecap: 'round' },
              }),
              h('path', {
                key: 'a2',
                d: 'M160 310 A150 150 0 0 1 55 265',
                fill: 'none',
                style: { stroke: 'var(--tfs-line-strong)', strokeWidth: 1.5, strokeLinecap: 'round' },
              }),
              h('circle', { key: 'd1', cx: 160, cy: 10, r: 2.4, style: { fill: 'var(--tfs-accent)' } }),
              h('circle', { key: 'd2', cx: 160, cy: 310, r: 2.4, style: { fill: 'var(--tfs-accent)' } }),
            ]),
            h(
              'g',
              { key: 'cross', style: { stroke: 'var(--tfs-line-strong)', strokeWidth: 1.5, strokeLinecap: 'round' } },
              [
                h('line', { key: 't', x1: 160, y1: 4, x2: 160, y2: 15 }),
                h('line', { key: 'b', x1: 160, y1: 305, x2: 160, y2: 316 }),
                h('line', { key: 'l', x1: 4, y1: 160, x2: 15, y2: 160 }),
                h('line', { key: 'r', x1: 305, y1: 160, x2: 316, y2: 160 }),
              ],
            ),
            h(
              'g',
              {
                key: 'brackets',
                className: 'tfs-brackets',
                style: {
                  fill: 'none',
                  stroke: 'var(--tfs-accent)',
                  strokeWidth: 1.6,
                  strokeLinecap: 'square',
                },
              },
              [
                h('path', { key: 'tl', d: 'M62 100 L62 82 L80 82' }),
                h('path', { key: 'tr', d: 'M258 100 L258 82 L240 82' }),
                h('path', { key: 'bl', d: 'M62 220 L62 238 L80 238' }),
                h('path', { key: 'br', d: 'M258 220 L258 238 L240 238' }),
              ],
            ),
            h('circle', {
              key: 'progress',
              cx: 160,
              cy: 160,
              r: ARC_R,
              fill: 'none',
              stroke: 'url(#tfsArcGrad)',
              strokeWidth: 2.5,
              strokeLinecap: 'round',
              strokeDasharray: ARC_LEN,
              strokeDashoffset: ARC_LEN,
              transform: 'rotate(-90 160 160)',
              style: { filter: 'drop-shadow(0 0 6px var(--tfs-mark-glow))' },
              ref: props.arcRef,
            }),
            h(
              'g',
              {
                key: 'mark',
                transform: WHALE_TRANSFORM,
                style: { filter: 'drop-shadow(0 0 18px var(--tfs-mark-glow))' },
              },
              [
                h('path', {
                  key: 'whale',
                  d: WHALE,
                  fill: 'url(#tfsMarkGrad)',
                  style: { stroke: 'var(--tfs-mark-stroke)', strokeWidth: 0.12 },
                }),
              ],
            ),
          ],
        ),
        h('div', { key: 'scan', className: 'tfs-core-scan' }),
      ]);
    }

    function Clock() {
      const [now, setNow] = useState(function () {
        return new Date();
      });
      useEffect(function () {
        const id = setInterval(function () {
          setNow(new Date());
        }, 1000);
        return function () {
          clearInterval(id);
        };
      }, []);
      const pad = function (n) {
        return String(n).padStart(2, '0');
      };
      return h('b', { className: 'tfs-clock' }, pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds()));
    }

    function BootScreen(props) {
      const t = props.t;
      const sound = props.sound;
      const scheme = props.scheme;
      const version = typeof props.version === 'string' ? props.version : '';
      const [phase, setPhase] = useState('boot');
      const [stage, setStage] = useState(0);
      const [muted, setMuted] = useState(function () {
        return sound ? sound.isMuted() : true;
      });
      const stageRef = useRef(0);
      const doneRef = useRef(false);
      const startedRef = useRef(false);
      const fillRef = useRef(null);
      const pctRef = useRef(null);
      const arcNode = useRef(null);
      const setArc = useCallback(function (node) {
        arcNode.current = node;
      }, []);

      const paint = useCallback(function (p) {
        if (fillRef.current) fillRef.current.style.width = p.toFixed(2) + '%';
        if (pctRef.current) pctRef.current.textContent = String(Math.round(p)).padStart(2, '0') + '%';
        if (arcNode.current) {
          arcNode.current.setAttribute('stroke-dashoffset', String(ARC_LEN * (1 - p / 100)));
        }
      }, []);

      const finish = useCallback(
        function () {
          if (doneRef.current) return;
          doneRef.current = true;
          paint(100);
          stageRef.current = STAGE_AT.length - 1;
          setStage(STAGE_AT.length - 1);
          setPhase('ready');
          if (sound) sound.ready();
        },
        [paint, sound],
      );

      // Boot progress, or fast-forward when the user clicks during boot.
      const start = useCallback(
        function () {
          if (startedRef.current) return;
          if (phase === 'boot') {
            finish();
            return;
          }
          if (phase !== 'ready') return;
          startedRef.current = true;
          if (sound) sound.enter();
          setPhase('launch');
        },
        [phase, finish, sound],
      );

      // Audio needs a gesture on most browsers; try once on mount and once on
      // the first interaction, then let the launch click do the rest.
      useEffect(
        function () {
          if (!sound) return undefined;
          sound.wake();
          sound.boot();
          const unlock = function () {
            sound.wake();
          };
          document.addEventListener('pointerdown', unlock, { capture: true, once: true });
          document.addEventListener('keydown', unlock, { capture: true, once: true });
          return function () {
            document.removeEventListener('pointerdown', unlock, { capture: true });
            document.removeEventListener('keydown', unlock, { capture: true });
          };
        },
        [sound],
      );

      // Progress driver.
      useEffect(
        function () {
          if (phase !== 'boot') return undefined;
          let reduced = false;
          try {
            reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          } catch (error) {
            reduced = false;
          }
          const duration = reduced ? 900 : BOOT_MS;
          const begin = performance.now();
          let stopped = false;
          let raf = 0;
          const frame = function (now) {
            if (stopped) return;
            const p = Math.min(100, ((now - begin) / duration) * 100);
            paint(p);
            let next = stageRef.current;
            for (let i = 0; i < STAGE_AT.length; i += 1) {
              if (p >= STAGE_AT[i]) next = i;
            }
            if (next !== stageRef.current) {
              stageRef.current = next;
              setStage(next);
              if (sound) sound.stage(next);
            }
            if (p >= 100) {
              finish();
              return;
            }
            raf = requestAnimationFrame(frame);
          };
          raf = requestAnimationFrame(frame);
          return function () {
            stopped = true;
            cancelAnimationFrame(raf);
          };
        },
        [phase, finish, paint, sound],
      );

      // Enter / Space starts; Escape only fast-forwards the boot.
      useEffect(
        function () {
          if (phase !== 'boot' && phase !== 'ready') return undefined;
          const onKey = function (event) {
            const target = event.target;
            const onControl =
              target && typeof target.closest === 'function'
                ? target.closest('button, input, textarea, select, a[href], [contenteditable="true"]')
                : null;
            if (!onControl && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault();
              start();
            } else if (event.key === 'Escape' && phase === 'boot') {
              finish();
            }
          };
          document.addEventListener('keydown', onKey);
          return function () {
            document.removeEventListener('keydown', onKey);
          };
        },
        [phase, start, finish],
      );

      // ready stays until the user launches; launch -> fading -> gone.
      useEffect(
        function () {
          if (phase === 'launch') {
            const id = setTimeout(function () {
              setPhase('fading');
            }, 560);
            return function () {
              clearTimeout(id);
            };
          }
          if (phase === 'fading') {
            const id = setTimeout(function () {
              setPhase('gone');
            }, 580);
            return function () {
              clearTimeout(id);
            };
          }
          if (phase === 'gone') {
            if (sound) sound.dispose();
            return undefined;
          }
          return undefined;
        },
        [phase, sound],
      );

      if (phase === 'gone') return null;

      const ready = phase === 'ready' || phase === 'launch' || phase === 'fading';
      const launching = phase === 'launch' || phase === 'fading';
      const current = ready ? STAGE_AT.length - 1 : stage;
      const rootClass =
        'tfs-root ' +
        (scheme === 'light' ? 'is-light' : 'is-dark') +
        (ready ? ' is-ready' : '') +
        (phase === 'launch' ? ' is-launch' : '') +
        (phase === 'fading' ? ' is-fading' : '');

      const toggleMute = function (event) {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        if (!sound) return;
        const next = !sound.isMuted();
        sound.setMuted(next);
        setMuted(next);
        if (!next) sound.click();
      };

      const pad = function (n) {
        return String(n).padStart(2, '0');
      };
      const rows = [];
      for (let i = 0; i < STAGE_AT.length; i += 1) {
        const passed = ready || i <= stage;
        rows.push(
          h('div', { key: 'log' + i, className: 'tfs-log-row' + (passed ? ' on' : '') }, [
            h('span', { key: 'i', className: 'tfs-log-idx' }, '[' + pad(i) + ']'),
            h('span', { key: 'n', className: 'tfs-log-name' }, t('log' + i)),
            h('span', { key: 'l', className: 'tfs-log-lead' }),
            h(
              'span',
              { key: 'g', className: 'tfs-log-tag' + (passed ? '' : ' wait') },
              passed ? t('tagOk') : t('tagWait'),
            ),
          ]),
        );
      }

      const telemetry = TELEMETRY.map(function (row) {
        return h('div', { key: row.key, className: 'tfs-tele-row' }, [
          h('span', { key: 'k', className: 'tfs-tele-k' }, t(row.key)),
          h('span', { key: 'b', className: 'tfs-tele-bar' }, [
            h('i', { key: 'i', style: { width: row.width } }),
          ]),
          h('span', { key: 'v', className: 'tfs-tele-v' }, t(row.value)),
        ]);
      });
      telemetry.push(
        h('div', { key: 'theme', className: 'tfs-tele-row' }, [
          h('span', { key: 'k', className: 'tfs-tele-k' }, t('teleTheme')),
          h('span', { key: 'b', className: 'tfs-tele-bar' }, [
            h('i', { key: 'i', style: { width: scheme === 'light' ? '72%' : '92%' } }),
          ]),
          h('span', { key: 'v', className: 'tfs-tele-v' }, scheme === 'light' ? 'LIGHT' : 'DARK'),
        ]),
      );

      return h(
        'div',
        {
          className: rootClass,
          onClick: start,
          'data-window-drag-exclude': '',
          role: 'status',
          'aria-live': 'polite',
          'aria-label': t('a11y'),
        },
        [
          h('div', { key: 'grid', className: 'tfs-grid', 'aria-hidden': 'true' }),
          h('div', { key: 'sweep', className: 'tfs-sweep', 'aria-hidden': 'true' }),
          h('div', { key: 'scan', className: 'tfs-scan', 'aria-hidden': 'true' }),
          h('div', { key: 'vignette', className: 'tfs-vignette', 'aria-hidden': 'true' }),
          h('div', { key: 'flash', className: 'tfs-flash', 'aria-hidden': 'true' }),
          h(Stream, { key: 'stream' }),
          h('div', { key: 'corner-tl', className: 'tfs-corner tl', 'aria-hidden': 'true' }),
          h('div', { key: 'corner-tr', className: 'tfs-corner tr', 'aria-hidden': 'true' }),
          h('div', { key: 'corner-bl', className: 'tfs-corner bl', 'aria-hidden': 'true' }),
          h('div', { key: 'corner-br', className: 'tfs-corner br', 'aria-hidden': 'true' }),
          h('div', { key: 'top', className: 'tfs-top' }, [
            h('span', { key: 'l', className: 'tfs-kicker' }, [
              h('i', { key: 'dot', className: 'tfs-dot' }),
              t('kicker'),
            ]),
            h(
              'span',
              { key: 'r' },
              version
                ? [h(Clock, { key: 'clock' }), ' · ' + t('ver') + ' ' + version]
                : [h(Clock, { key: 'clock' })],
            ),
          ]),
          sound
            ? h(
                'button',
                {
                  key: 'sfx',
                  type: 'button',
                  className: 'tfs-sfx',
                  'aria-pressed': muted,
                  onClick: toggleMute,
                },
                [
                  h('span', { key: 'd', className: 'tfs-sfx-dot' + (muted ? ' off' : '') }),
                  muted ? t('sfxOff') : t('sfxOn'),
                ],
              )
            : null,
          h('div', { key: 'stage', className: 'tfs-stage' }, [
            h(Core, { key: 'core', arcRef: setArc }),
            h('div', { key: 'lockup', className: 'tfs-lockup' }, [
              h('span', { key: 'w', className: 'tfs-word' }, t('word')),
              h('span', { key: 'b', className: 'tfs-badge' }, t('badge')),
            ]),
            h('div', { key: 'sub', className: 'tfs-sub' }, t('subtitle')),
            h('div', { key: 'status', className: 'tfs-status' }, [
              h('span', { key: 's' }, launching ? t('launching') : ready ? t('online') : t('log' + current) + ' …'),
              h('i', { key: 'caret', className: 'tfs-caret', 'aria-hidden': 'true' }),
            ]),
            h('div', { key: 'meter', className: 'tfs-meter' }, [
              h('div', { key: 'head', className: 'tfs-meter-head' }, [
                h('span', { key: 'l' }, t('seqLabel')),
                h('span', { key: 'p', className: 'tfs-meter-pct', ref: pctRef }, '00%'),
              ]),
              h('div', { key: 'track', className: 'tfs-meter-track' }, [
                h('i', { key: 'fill', className: 'tfs-meter-fill', ref: fillRef }),
              ]),
            ]),
            h('div', { key: 'cta', className: 'tfs-cta-wrap' }, [
              h(
                'button',
                {
                  key: 'button',
                  type: 'button',
                  className: 'tfs-cta' + (ready ? ' is-on' : ''),
                  tabIndex: ready ? 0 : -1,
                  onClick: function (event) {
                    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
                    start();
                  },
                },
                [h('span', { key: 'd', className: 'tfs-cta-dot' }), t('start')],
              ),
              h('div', { key: 'hint', className: 'tfs-hint' + (ready ? ' is-on' : '') }, t('startHint')),
            ]),
          ]),
          h('div', { key: 'log', className: 'tfs-log', 'aria-hidden': 'true' }, rows),
          h('div', { key: 'tele', className: 'tfs-tele', 'aria-hidden': 'true' }, telemetry),
          h('div', { key: 'hex', className: 'tfs-hex', 'aria-hidden': 'true' }, HEX),
        ],
      );
    }

    // Resolve the version of the running DSH host so the HUD build label follows
    // upgrades on its own. Prefer the live client-modules manifest, then fall
    // back to the boot manifest global; an unknown version hides the label.
    const cleanVersion = function (value) {
      return typeof value === 'string' && value.trim().length > 0 ? value.trim() : '';
    };

    const detectDshVersion = function (ctx) {
      try {
        const manifest = ctx && ctx.modules && ctx.modules.manifest;
        const version = cleanVersion(manifest && manifest.release && manifest.release.version);
        if (version) return version;
      } catch (error) {
        /* fall through to the boot manifest global */
      }
      try {
        const boot = typeof window !== 'undefined' ? window.__DSH_BOOT__ : null;
        return cleanVersion(boot && boot.release && boot.release.version);
      } catch (error) {
        return '';
      }
    };

    function apply(ctx) {
      ctx.effect(function () {
        return ctx.locale.register(NS, { zh: ZH, en: EN });
      }, 'tech-splash: dictionaries');

      const t = ctx.locale.bind(NS);
      const translate = function (key) {
        try {
          const value = t(key);
          return typeof value === 'string' && value.length > 0 ? value : key;
        } catch (error) {
          return key;
        }
      };

      // ----- sound ----------------------------------------------------------
      const sound = createSound();
      if (sound) {
        ctx.effect(function () {
          return function () {
            sound.dispose();
          };
        }, 'tech-splash: audio');
      }

      // ----- injected CSS ---------------------------------------------------
      // Keep plugin styles in a head element owned by this effect instead of
      // rendering a <style> node inside the overlay tree.
      ctx.effect(function () {
        if (typeof document === 'undefined' || !document.head) return undefined;
        const style = document.createElement('style');
        style.setAttribute('data-tech-splash', '');
        style.textContent = CSS;
        document.head.appendChild(style);
        return function () {
          if (style.parentNode) style.parentNode.removeChild(style);
        };
      }, 'tech-splash: styles');

      // ----- theme sync -----------------------------------------------------
      // The renderer passes every slot component the standard `useTheme` hook;
      // derive the palette from it so the overlay follows live theme changes
      // without touching plugin-private theme services.
      function SplashHost(props) {
        const useTheme =
          typeof props.useTheme === 'function'
            ? props.useTheme
            : function (selector) {
                return selector({ active: { colorScheme: 'dark' } });
              };
        const scheme = useTheme(function (snapshot) {
          return snapshot && snapshot.active && snapshot.active.colorScheme === 'light' ? 'light' : 'dark';
        });
        return h(BootScreen, { t: translate, sound: sound, scheme: scheme, version: detectDshVersion(ctx) });
      }

      ctx.slots.inject('shell.overlay', function* () {
        yield ctx.slots.register(
          { name: 'shell.overlay', id: 'tech-splash', order: 1100, label: 'Tech Splash' },
          SplashHost,
        );
      });
    }

    return {
      inject: ['slots', 'locale', 'modules'],
      apply: apply,
    };
  },
});
