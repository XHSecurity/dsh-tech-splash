#!/usr/bin/env node
/**
 * Verify that the splash's HUD version readout follows the running DSH release:
 * the live modules manifest wins, the boot manifest is the fallback, each
 * render re-reads the current values, and an unknown version stays empty.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');

let definition;
const window = {
  __ModuleLoader__: {
    load(value) {
      definition = value;
    },
  },
};

const style = { setAttribute() {}, style: {}, textContent: '', parentNode: null };
const head = {
  appendChild(node) {
    node.parentNode = head;
  },
  removeChild(node) {
    node.parentNode = null;
  },
};
const document = {
  head,
  createElement() {
    return style;
  },
};

const sandbox = { window, document, console, setTimeout, clearTimeout };
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: 'client.js' });
assert.ok(definition, 'client.js must register a module');
assert.equal(definition.id, 'dsh-tech-splash');

const React = {
  createElement(type, props) {
    return { type, props };
  },
};
const plugin = definition.factory(function require(name) {
  if (name === 'react') return React;
  throw new Error(`unexpected module request: ${name}`);
});

let registered;
const cleanups = [];
const ctx = {
  modules: { manifest: { release: { version: '0.4.0-rc.1' } } },
  effect(fn) {
    const cleanup = fn();
    if (typeof cleanup === 'function') cleanups.push(cleanup);
  },
  locale: {
    register() {
      return undefined;
    },
    bind() {
      return (key) => key;
    },
  },
  slots: {
    inject(name, generator) {
      assert.equal(name, 'shell.overlay');
      for (const value of generator()) registered = value;
    },
    register(options, component) {
      assert.equal(options.name, 'shell.overlay');
      return component;
    },
  },
};

const renderVersion = () => {
  const element = registered({
    useTheme(selector) {
      return selector({ active: { colorScheme: 'dark' } });
    },
  });
  return element.props.version;
};

plugin.apply(ctx);
assert.ok(plugin.inject.includes('modules'), 'plugin injects the client modules service');
assert.equal(renderVersion(), '0.4.0-rc.1', 'live manifest release is read');

window.__DSH_BOOT__ = { release: { version: '0.4.0-rc.1' } };
ctx.modules.manifest = { release: { version: '0.4.0-rc.2' } };
assert.equal(renderVersion(), '0.4.0-rc.2', 'version is re-read on each render');

ctx.modules.manifest = {};
window.__DSH_BOOT__ = { release: { version: '0.5.0' } };
assert.equal(renderVersion(), '0.5.0', 'boot manifest is the fallback');

ctx.modules.manifest = { release: { version: '   ' } };
window.__DSH_BOOT__ = { release: { version: ' 0.5.0 ' } };
assert.equal(renderVersion(), '0.5.0', 'blank live values fall through and values are trimmed');

window.__DSH_BOOT__ = {};
assert.equal(renderVersion(), '', 'unknown version leaves the label hidden');

ctx.modules = {};
assert.equal(renderVersion(), '', 'missing modules service leaves the label hidden');

for (const cleanup of cleanups.reverse()) cleanup();
console.log('version readout ok: live manifest, boot fallback, per-render refresh, hidden when unknown');
