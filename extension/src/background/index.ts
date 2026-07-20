/**
 * Background service worker. In M1, the service worker has no
 * runtime responsibilities — the content script does all the work,
 * and there is no extension popup, options page, or message passing
 * yet.
 *
 * The service worker exists because Manifest V3 requires it for
 * any extension that wants to be installable, and because the M2
 * collector will need a place to host shared state (e.g., a small
 * cache of recently-seen platforms) and the M3 research DB
 * versioning will need lifecycle hooks.
 *
 * For now: log the install event and stay quiet.
 */

const INSTALL_LOG_KEY = 'forest:installed-at';

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    const ts = new Date().toISOString();
    chrome.storage.local.set({ [INSTALL_LOG_KEY]: ts });
    // eslint-disable-next-line no-console
    console.info(`[forest] installed at ${ts}`);
  } else if (details.reason === 'update') {
    // eslint-disable-next-line no-console
    console.info(`[forest] updated from ${details.previousVersion}`);
  }
});
