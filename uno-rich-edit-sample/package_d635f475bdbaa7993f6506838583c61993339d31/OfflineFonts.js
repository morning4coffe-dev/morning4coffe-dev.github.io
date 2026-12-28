// The first Japanese character makes Uno's browser build download a 16 MB font from GitHub, and the text stays blank
// until it arrives. On stage that download is answered from a small copy that ships with the app.
const fetchFromNetwork = globalThis.fetch;
globalThis.fetch = (resource, options) =>
  /\/NotoSansCJK\w+-Regular\.otf$/.test(String(resource?.url ?? resource))
    ? fetchFromNetwork(new URL("fonts/NotoSansJP-Stage.otf", document.baseURI), options)
    : fetchFromNetwork(resource, options);
