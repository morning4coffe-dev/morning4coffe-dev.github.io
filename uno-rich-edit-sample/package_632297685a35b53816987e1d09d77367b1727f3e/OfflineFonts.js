// Uno's browser build downloads a font from GitHub when a text needs one, and the text stays blank until it arrives.
// These downloads are answered from copies that ship with the app, so every page works without the internet.
const shippedFonts = [
  [/\/NotoSansCJK\w+-Regular\.otf$/, "fonts/NotoSansJP-Stage.otf"],
  [/\/NotoSansArabic-Regular\.ttf$/, "fonts/NotoSansArabic-Regular.ttf"],
  [/\/NotoSansMath-Regular\.ttf$/, "fonts/NotoSansMath-Stage.ttf"],
];
const fetchFromNetwork = globalThis.fetch;
globalThis.fetch = (resource, options) => {
  const shipped = shippedFonts.find(([name]) => name.test(String(resource?.url ?? resource)));
  return fetchFromNetwork(shipped ? new URL(shipped[1], document.baseURI) : resource, options);
};
