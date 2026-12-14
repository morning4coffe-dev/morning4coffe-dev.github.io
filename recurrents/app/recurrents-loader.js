// Smaller first visits on hosts that don't compress WebAssembly (GitHub Pages sends .wasm and .dat as they are: about
// 63 MB on a first visit). The publish writes a .gz copy of every file; this fetches that copy of the runtime's
// files and unpacks it in the browser (DecompressionStream), so a first visit downloads 28 MB.
// It replaces Uno.Wasm.Bootstrap's ResourceLoader.download, through which every runtime file is fetched; anything that
// goes wrong falls back to Uno's own download of the uncompressed file. upstream-issues.md #28
(() => {
  "use strict";

  const compressible = /\.(wasm|dat|dll|pdb)(\?|$)/;

  // gzip: every current browser can unpack it (DecompressionStream); Brotli isn't offered by all of them.
  const canUnpack = typeof DecompressionStream === "function";

  async function readAll(stream) {
    const chunks = [];
    let length = 0;
    const reader = stream.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      length += value.length;
    }
    const body = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.length;
    }
    return body;
  }

  function patch(uno) {
    const loader = uno && uno.WebAssembly && uno.WebAssembly.Bootstrap && uno.WebAssembly.Bootstrap.ResourceLoader;
    if (!loader || loader.__recurrentsCompressed || !canUnpack) return;
    const original = loader.download.bind(loader);
    loader.download = async (url, cache, integrity) => {
      // Without crypto.subtle Uno lets fetch check the integrity of the uncompressed file: leave those to it.
      if (!compressible.test(url) || (integrity && !loader.canVerify(integrity))) return original(url, cache, integrity);
      try {
        const [path, query] = url.split("?");
        const response = await fetch(path + ".gz" + (query ? "?" + query : ""), { cache, credentials: "same-origin" });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const body = await readAll(response.body.pipeThrough(new DecompressionStream("gzip")));
        const contentType = /\.wasm(\?|$)/.test(url) ? "application/wasm" : "application/octet-stream";
        // Uno checks the integrity of the unpacked bytes, as for a plain download.
        return { body, contentType, cacheable: false };
      } catch (error) {
        console.warn("Recurrents: the compressed copy of " + url + " couldn't be used (" + error + "); loading it as it is.");
        return original(url, cache, integrity);
      }
    };
    loader.__recurrentsCompressed = true;
  }

  // uno-bootstrap.js is a module that runs after this script and publishes its namespace as globalThis.Uno before the
  // runtime fetches anything; patch it the moment it appears.
  if (globalThis.Uno) {
    patch(globalThis.Uno);
  } else {
    Object.defineProperty(globalThis, "Uno", {
      configurable: true,
      enumerable: true,
      get() { return undefined; },
      set(value) {
        Object.defineProperty(globalThis, "Uno", { configurable: true, enumerable: true, writable: true, value });
        patch(value);
      },
    });
  }
})();
