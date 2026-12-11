/** Retro Shelf's saved games, one record per archive.org item, in this browser's IndexedDB: a snapshot to resume from and the game's own save file. */
(() => {
  let opening = null;
  const db = () => {
    if (!opening) {
      opening = new Promise((resolve, reject) => {
        const req = indexedDB.open('retro-shelf', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('saves', { keyPath: 'id' });
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => { opening = null; reject(req.error); };
      });
    }
    return opening;
  };
  const run = async (mode, work) => {
    const store = (await db()).transaction('saves', mode).objectStore('saves');
    return new Promise((resolve, reject) => {
      const req = work(store);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  };
  window.RetroSaves = {
    get: (id) => run('readonly', (s) => s.get(id)),
    put: (record) => run('readwrite', (s) => s.put(record)),
    remove: (id) => run('readwrite', (s) => s.delete(id)),
  };
})();
