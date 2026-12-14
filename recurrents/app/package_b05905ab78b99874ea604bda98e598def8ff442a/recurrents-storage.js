// Uno keeps the app's files in memory (Emscripten's IDBFS) and copies them to IndexedDB every 10 seconds and on
// "beforeunload", which a browser doesn't wait for: a subscription saved just before the tab closed was gone on the next
// visit. BrowserStorage.cs calls this after each save and waits until the copy is done. upstream-issues.md #27
(() => {
  "use strict";

  function storageFolder() {
    return globalThis.Windows && globalThis.Windows.Storage && globalThis.Windows.Storage.StorageFolder;
  }

  // Resolves once everything in memory is in IndexedDB. A copy Uno already started may predate the save, so this waits
  // for it to end and then makes its own.
  globalThis.recurrentsFlushStorage = () => new Promise((resolve, reject) => {
    const folder = storageFolder();
    if (!folder || typeof FS === "undefined" || !folder._isInitialized) {
      resolve("no-persistence");
      return;
    }
    const started = Date.now();
    const run = () => {
      if (folder._isSynchronizing) {
        if (Date.now() - started > 10000) {
          reject(new Error("The browser's storage stayed busy for 10 seconds."));
          return;
        }
        setTimeout(run, 25);
        return;
      }
      folder._isSynchronizing = true;
      FS.syncfs(false, (error) => {
        folder._isSynchronizing = false;
        if (error) reject(new Error("The browser's storage refused the save: " + error));
        else resolve("saved");
      });
    };
    run();
  });

  // Also when the tab is hidden (switched away, closed on a phone): unlike beforeunload, the page still runs then.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") globalThis.recurrentsFlushStorage().catch(() => {});
  });
})();
