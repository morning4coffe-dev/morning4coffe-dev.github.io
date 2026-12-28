// A smaller first visit on GitHub Pages, which sends .wasm and .dat files uncompressed: about 21 MB instead of 47 MB.
// prepare-pages.py puts a .gz copy next to each of those files. This script fetches the copy and unpacks it in the
// browser. If anything goes wrong, Uno downloads the original file as usual.
// The same idea as recurrents/app/recurrents-loader.js on morning4coffe-dev.github.io.
(() => {
  "use strict";

  const compressed = /\.(wasm|dat)(\?|$)/;
  const canUnpack = typeof DecompressionStream === "function";

  function patch(uno) {
    const loader = uno?.WebAssembly?.Bootstrap?.ResourceLoader;
    if (!loader || !canUnpack) return;

    const original = loader.download.bind(loader);
    loader.download = async (url, cache, integrity) => {
      // Without crypto.subtle the browser checks the hash of the original file itself, so leave the download to Uno.
      if (!compressed.test(url) || (integrity && !loader.canVerify(integrity))) return original(url, cache, integrity);
      try {
        const [path, query] = url.split("?");
        const response = await fetch(path + ".gz" + (query ? "?" + query : ""), { cache, credentials: "same-origin" });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const unpacked = new Response(response.body.pipeThrough(new DecompressionStream("gzip")));
        const contentType = /\.wasm(\?|$)/.test(url) ? "application/wasm" : "application/octet-stream";
        // Uno checks the hash of the unpacked bytes, as it does after a plain download.
        return { body: new Uint8Array(await unpacked.arrayBuffer()), contentType, cacheable: false };
      } catch (error) {
        console.warn(`Couldn't use the compressed copy of ${url} (${error}); loading the original.`);
        return original(url, cache, integrity);
      }
    };
  }

  // uno-bootstrap.js runs after this script and sets globalThis.Uno before it downloads anything.
  Object.defineProperty(globalThis, "Uno", {
    configurable: true,
    enumerable: true,
    get: () => undefined,
    set(value) {
      Object.defineProperty(globalThis, "Uno", { configurable: true, enumerable: true, writable: true, value });
      patch(value);
    },
  });
})();
