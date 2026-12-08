import { RELEASE } from './release.js';
const DB_NAME = 'take-my-meds-foundation-test';
const STORE = 'markers';
const $ = (id) => document.getElementById(id);
$('release').textContent = RELEASE;

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function markerAction(mode) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode === 'read' ? 'readonly' : 'readwrite');
    const store = tx.objectStore(STORE);
    const saved = { id: 'owner-synthetic-check', label: 'Synthetic foundation marker', savedAt: new Date().toISOString() };
    const req = mode === 'save' ? store.put(saved) : mode === 'clear' ? store.delete('owner-synthetic-check') : store.get('owner-synthetic-check');
    let result;
    req.onsuccess = () => { result = mode === 'read' ? req.result : mode === 'save' ? saved : null; };
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => { db.close(); resolve(result); };
    tx.onabort = () => { db.close(); reject(tx.error); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}
function showMarker(value) {
  $('marker').textContent = value ? `${value.label} · saved ${new Date(value.savedAt).toLocaleString()}` : 'No synthetic marker is saved.';
}
for (const [id, mode, message] of [['save', 'save', 'Synthetic marker saved locally.'], ['refresh', 'read', ''], ['clear', 'clear', 'Synthetic marker cleared.']]) {
  $(id).addEventListener('click', async () => {
    try {
      const result = await markerAction(mode);
      if (mode === 'read') showMarker(result); else { showMarker(mode === 'save' ? result : null); $('marker').textContent = message; }
    } catch { $('marker').textContent = 'Local storage is unavailable in this browser.'; }
  });
}
async function readiness() {
  const reg = await navigator.serviceWorker?.getRegistration();
  const cached = await caches.open(`take-my-meds-shell:${new URL('./', location.href).href}:${RELEASE}`).then((cache) => cache.match(new URL('./index.html', location.href))).catch(() => null);
  const ok = Boolean(reg?.active && cached);
  $('offline-status').textContent = ok ? 'App shell cached for offline use' : 'Preparing offline app shell…';
  $('offline-dot').classList.toggle('ready', ok);
  if (!ok) setTimeout(readiness, 1200);
}
let waitingWorker;
async function checkUpdate() {
  $('update-status').textContent = 'Checking for updates…';
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg) throw new Error('Service worker is not registered.');
    await reg.update();
    if (reg.waiting) { waitingWorker = reg.waiting; $('apply-update').hidden = false; $('update-status').textContent = 'A complete update is ready to install.'; }
    else { $('update-status').textContent = 'No newer release is available.'; }
  } catch { $('update-status').textContent = 'Could not check for updates. Try again while online.'; }
}
$('check-update').addEventListener('click', checkUpdate);
$('apply-update').addEventListener('click', () => { if (waitingWorker) waitingWorker.postMessage({ type: 'ACTIVATE_UPDATE' }); });
navigator.serviceWorker?.addEventListener('controllerchange', () => location.reload());
navigator.serviceWorker?.register('./sw.js', { scope: './' }).then((reg) => {
  if (reg.waiting) { waitingWorker = reg.waiting; $('apply-update').hidden = false; $('update-status').textContent = 'A complete update is ready to install.'; }
  reg.addEventListener('updatefound', () => {
    const worker = reg.installing;
    worker?.addEventListener('statechange', () => { if (worker.state === 'installed' && navigator.serviceWorker.controller) { waitingWorker = worker; $('apply-update').hidden = false; $('update-status').textContent = 'A complete update is ready to install.'; } });
  });
  readiness();
}).catch(() => { $('offline-status').textContent = 'Offline caching could not start.'; });
let installPrompt;
window.addEventListener('beforeinstallprompt', (event) => { event.preventDefault(); installPrompt = event; $('install').hidden = false; });
$('install').addEventListener('click', async () => { if (!installPrompt) return; await installPrompt.prompt(); installPrompt = null; $('install').hidden = true; });
window.addEventListener('online', readiness);
