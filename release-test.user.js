// ==UserScript==
// @name         Release Test
// @namespace    https://github.com/timdmackey
// @version      1.0.1
// @description  Throwaway script for testing automatic updates from GitHub releases. Shows a small label on its GitHub page.
// @match        https://github.com/timdmackey/tampermonkey-release-test*
// @grant        none
// @updateURL    https://github.com/timdmackey/tampermonkey-release-test/releases/latest/download/release-test.meta.js
// @downloadURL  https://github.com/timdmackey/tampermonkey-release-test/releases/latest/download/release-test.user.js
// ==/UserScript==

(function () {
  const label = document.createElement('div');
  label.textContent = 'Release Test ' + GM_info.script.version;
  label.style.cssText = 'position:fixed;top:12px;right:12px;padding:8px 12px;background:#1f6feb;color:#fff;font:600 14px system-ui;border-radius:8px;z-index:9999';
  document.body.append(label);
})();
