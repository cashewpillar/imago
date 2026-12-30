const scriptSrc = document.currentScript ? document.currentScript.src : window.location.href;
const swUrl = new URL('sw.js', scriptSrc).pathname;

// ── Install prompt ────────────────────────────────────────────────────────────
// Saving the event (without preventDefault()) lets the settings dropdown's
// "Install app" item also trigger this same prompt later -- a discoverable,
// explained path for people unfamiliar with PWAs -- while leaving Chrome's
// own install icon/mini-infobar showing as usual, since we're not
// suppressing its default behavior.
let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  deferredInstallPrompt = e;
});
window.addEventListener('appinstalled', () => { deferredInstallPrompt = null; });

function isStandaloneDisplay() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

// Pages that want an install entry point define #installModalBody and
// #installModalActionBtn (see savings.html/expenses.html) and call this from
// their settings dropdown; no-ops on a page without that modal.
function openInstallModal() {
  const body = document.getElementById('installModalBody');
  const btn = document.getElementById('installModalActionBtn');
  if (!body || !btn) return;

  const dropdown = document.getElementById('settingsDropdown');
  if (dropdown) dropdown.classList.remove('open');

  if (isStandaloneDisplay()) {
    body.innerHTML = `<p style="font-size:13px">imago is already installed on this device.</p>`;
    btn.style.display = 'none';
  } else if (deferredInstallPrompt) {
    body.innerHTML = `<p style="font-size:13px">Install imago for a full-screen, offline-capable app icon on your home screen or dock.</p>`;
    btn.style.display = 'inline-block';
  } else if (isIOSDevice()) {
    body.innerHTML = `<p style="font-size:13px">On iPhone/iPad: tap the <strong>Share</strong> button in Safari, then choose <strong>"Add to Home Screen"</strong>.</p>`;
    btn.style.display = 'none';
  } else {
    body.innerHTML = `<p style="font-size:13px">Look for an install icon in your browser's address bar, or check your browser's menu for "Install app" / "Add to Home Screen".</p>`;
    btn.style.display = 'none';
  }
  if (typeof openModal === 'function') openModal('installModal');
}

async function triggerInstallPrompt() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  if (typeof closeModal === 'function') closeModal('installModal');
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Was this page opened under a worker already? Then a takeover means newer files exist.
    // On the very first visit the page is already current, so there is nothing to offer.
    const hadWorker = !!navigator.serviceWorker.controller;

    // A new worker took over. Never reload on our own: a forced reload shows a blank page
    // when the app is resumed. Offer the update and let the person take it.
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadWorker) showUpdateBar();
    });

    // The worker fetched newer files behind the page: offer them, never force them.
    navigator.serviceWorker.addEventListener('message', event => {
      if (event.data && event.data.type === 'UPDATE_READY') showUpdateBar();
    });

    navigator.serviceWorker.register(swUrl).then(registration => {
      registration.update();

      if (registration.waiting) {
        registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      }

      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        if (!worker) return;

        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            worker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    }).catch(error => {
      console.error('Service worker registration failed:', error);
    });
  });
}

// Page-agnostic: CSS vars with fallbacks, inline button styles (no dependence on .btn).
function showUpdateBar() {
  if (document.getElementById('update-bar')) return;
  const bar = document.createElement('div');
  bar.id = 'update-bar';
  bar.setAttribute('role', 'status');
  bar.style.cssText = 'position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 14px;background:var(--bg2,#fff);color:var(--text,#000);border:1px solid var(--border2,#ccc);border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.25);font-size:13px;font-family:inherit;';
  bar.innerHTML = '<span>Update ready</span><button type="button">Reload</button><button type="button" aria-label="Dismiss">\u2715</button>';
  const [reload, dismiss] = bar.querySelectorAll('button');
  const base = 'font:inherit;font-size:13px;cursor:pointer;border-radius:8px;padding:6px 12px;border:1px solid var(--border2,#ccc);';
  reload.style.cssText = base + 'background:var(--accent,#2563eb);color:var(--accent-text,#fff);border-color:transparent;';
  dismiss.style.cssText = base + 'background:transparent;color:inherit;border-color:transparent;padding:6px 8px;';
  reload.onclick = () => window.location.reload();
  dismiss.onclick = () => bar.remove();
  document.body.appendChild(bar);
}
