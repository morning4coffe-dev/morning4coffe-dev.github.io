//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

var e=!1;const t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,6,64,25,11,11])),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),n=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),r=Symbol.for("wasm promise_control");function i(e,t){let o=null;const n=new Promise((function(n,r){o={isDone:!1,promise:null,resolve:t=>{o.isDone||(o.isDone=!0,n(t),e&&e())},reject:e=>{o.isDone||(o.isDone=!0,r(e),t&&t())}}}));o.promise=n;const i=n;return i[r]=o,{promise:i,promise_control:o}}function s(e){return e[r]}function a(e){e&&function(e){return void 0!==e[r]}(e)||Be(!1,"Promise is not controllable")}const l="__mono_message__",c=["debug","log","trace","warn","info","error"],d="MONO_WASM: ";let u,f,m,g,p,h;function w(e){g=e}function b(e){if(Pe.diagnosticTracing){const t="function"==typeof e?e():e;console.debug(d+t)}}function y(e,...t){console.info(d+e,...t)}function v(e,...t){console.info(e,...t)}function E(e,...t){console.warn(d+e,...t)}function _(e,...t){if(t&&t.length>0&&t[0]&&"object"==typeof t[0]){if(t[0].silent)return;if(t[0].toString)return void console.error(d+e,t[0].toString())}console.error(d+e,...t)}function x(e,t,o){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}t(o?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){m.error(`proxyConsole failed: ${e}`)}}}function j(e,t,o){f=t,g=e,m={...t};const n=`${o}/console`.replace("https://","wss://").replace("http://","ws://");u=new WebSocket(n),u.addEventListener("error",A),u.addEventListener("close",S),function(){for(const e of c)f[e]=x(`console.${e}`,T,!0)}()}function R(e){let t=30;const o=()=>{u?0==u.bufferedAmount||0==t?(e&&v(e),function(){for(const e of c)f[e]=x(`console.${e}`,m.log,!1)}(),u.removeEventListener("error",A),u.removeEventListener("close",S),u.close(1e3,e),u=void 0):(t--,globalThis.setTimeout(o,100)):e&&m&&m.log(e)};o()}function T(e){u&&u.readyState===WebSocket.OPEN?u.send(e):m.log(e)}function A(e){m.error(`[${g}] proxy console websocket error: ${e}`,e)}function S(e){m.debug(`[${g}] proxy console websocket closed: ${e}`,e)}function D(){Pe.preferredIcuAsset=O(Pe.config);let e="invariant"==Pe.config.globalizationMode;if(!e)if(Pe.preferredIcuAsset)Pe.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Pe.config.globalizationMode||"all"===Pe.config.globalizationMode||"sharded"===Pe.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}Pe.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Pe.preferredIcuAsset=null}const t="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",o=Pe.config.environmentVariables;if(void 0===o[t]&&e&&(o[t]="1"),void 0===o.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(o.TZ=e)}catch(e){y("failed to detect timezone, will fallback to UTC")}}function O(e){var t;if((null===(t=e.resources)||void 0===t?void 0:t.icu)&&"invariant"!=e.globalizationMode){const t=e.applicationCulture||(ke?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale),o=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(o.length>=1)return o[0].name}else t&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const t=e.split("-")[0];return"en"===t||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(t)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(t)):n="icudt.dat";if(n)for(let e=0;e<o.length;e++){const t=o[e];if(t.virtualPath===n)return t.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const C=class{constructor(e){this.url=e}toString(){return this.url}};async function k(e,t){try{const o="function"==typeof globalThis.fetch;if(Se){const n=e.startsWith("file://");if(!n&&o)return globalThis.fetch(e,t||{credentials:"same-origin"});p||(h=Ne.require("url"),p=Ne.require("fs")),n&&(e=h.fileURLToPath(e));const r=await p.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(o)return globalThis.fetch(e,t||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(t){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+t,arrayBuffer:()=>{throw t},json:()=>{throw t},text:()=>{throw t}}}throw new Error("No fetch implementation available")}function I(e){return"string"!=typeof e&&Be(!1,"url must be a string"),!M(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}const U=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,P=/[a-zA-Z]:[\\/]/;function M(e){return Se||Ie?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||P.test(e):U.test(e)}let L,N=0;const $=[],z=[],W=new Map,F={"js-module-threads":!0,"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},B={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},q={...B,manifest:!0},H={...B,dotnetwasm:!0},J={dotnetwasm:!0,symbols:!0},Z={...B,dotnetwasm:!0,symbols:!0},Q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=Pe.preferredIcuAsset)}function K(e,t,o){null!=t||(t=[]),Be(1==t.length,`Expect to have one ${o} asset in resources`);const n=t[0];return n.behavior=o,X(n),e.push(n),n}function X(e){V[e.behavior]&&W.set(e.behavior,e)}function Y(e){Be(V[e],`Unknown single asset behavior ${e}`);const t=W.get(e);if(t&&!t.resolvedUrl)if(t.resolvedUrl=Pe.locateFile(t.name),F[t.behavior]){const e=ge(t);e?("string"!=typeof e&&Be(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),t.resolvedUrl=e):t.resolvedUrl=ce(t.resolvedUrl,t.behavior)}else if("dotnetwasm"!==t.behavior)throw new Error(`Unknown single asset behavior ${e}`);return t}function ee(e){const t=Y(e);return Be(t,`Single asset for ${e} not found`),t}let te=!1;async function oe(){if(!te){te=!0,Pe.diagnosticTracing&&b("mono_download_assets");try{const e=[],t=[],o=(e,t)=>{!Z[e.behavior]&&G(e)&&Pe.expected_instantiated_assets_count++,!H[e.behavior]&&G(e)&&(Pe.expected_downloaded_assets_count++,t.push(se(e)))};for(const t of $)o(t,e);for(const e of z)o(e,t);Pe.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...t]).then((()=>{Pe.allDownloadsFinished.promise_control.resolve()})).catch((e=>{throw Pe.err("Error in mono_download_assets: "+e),Xe(1,e),e})),await Pe.runtimeModuleLoaded.promise;const n=async e=>{const t=await e;if(t.buffer){if(!Z[t.behavior]){t.buffer&&"object"==typeof t.buffer||Be(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof t.resolvedUrl&&Be(!1,"resolvedUrl must be string");const e=t.resolvedUrl,o=await t.buffer,n=new Uint8Array(o);pe(t),await Ue.beforeOnRuntimeInitialized.promise,Ue.instantiate_asset(t,e,n)}}else J[t.behavior]?("symbols"===t.behavior&&(await Ue.instantiate_symbols_asset(t),pe(t)),J[t.behavior]&&++Pe.actual_downloaded_assets_count):(t.isOptional||Be(!1,"Expected asset to have the downloaded buffer"),!H[t.behavior]&&G(t)&&Pe.expected_downloaded_assets_count--,!Z[t.behavior]&&G(t)&&Pe.expected_instantiated_assets_count--)},r=[],i=[];for(const t of e)r.push(n(t));for(const e of t)i.push(n(e));Promise.all(r).then((()=>{Ce||Ue.coreAssetsInMemory.promise_control.resolve()})).catch((e=>{throw Pe.err("Error in mono_download_assets: "+e),Xe(1,e),e})),Promise.all(i).then((async()=>{Ce||(await Ue.coreAssetsInMemory.promise,Ue.allAssetsInMemory.promise_control.resolve())})).catch((e=>{throw Pe.err("Error in mono_download_assets: "+e),Xe(1,e),e}))}catch(e){throw Pe.err("Error in mono_download_assets: "+e),e}}}let ne=!1;function re(){if(ne)return;ne=!0;const e=Pe.config,t=[];if(e.assets)for(const t of e.assets)"object"!=typeof t&&Be(!1,`asset must be object, it was ${typeof t} : ${t}`),"string"!=typeof t.behavior&&Be(!1,"asset behavior must be known string"),"string"!=typeof t.name&&Be(!1,"asset name must be string"),t.resolvedUrl&&"string"!=typeof t.resolvedUrl&&Be(!1,"asset resolvedUrl could be string"),t.hash&&"string"!=typeof t.hash&&Be(!1,"asset resolvedUrl could be string"),t.pendingDownload&&"object"!=typeof t.pendingDownload&&Be(!1,"asset pendingDownload could be object"),t.isCore?$.push(t):z.push(t),X(t);else if(e.resources){const o=e.resources;o.wasmNative||Be(!1,"resources.wasmNative must be defined"),o.jsModuleNative||Be(!1,"resources.jsModuleNative must be defined"),o.jsModuleRuntime||Be(!1,"resources.jsModuleRuntime must be defined"),K(z,o.wasmNative,"dotnetwasm"),K(t,o.jsModuleNative,"js-module-native"),K(t,o.jsModuleRuntime,"js-module-runtime"),o.jsModuleDiagnostics&&K(t,o.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,t,o)=>{const n=e;n.behavior=t,o?(n.isCore=!0,$.push(n)):z.push(n)};if(o.coreAssembly)for(let e=0;e<o.coreAssembly.length;e++)n(o.coreAssembly[e],"assembly",!0);if(o.assembly)for(let e=0;e<o.assembly.length;e++)n(o.assembly[e],"assembly",!o.coreAssembly);if(0!=e.debugLevel&&Pe.isDebuggingSupported()){if(o.corePdb)for(let e=0;e<o.corePdb.length;e++)n(o.corePdb[e],"pdb",!0);if(o.pdb)for(let e=0;e<o.pdb.length;e++)n(o.pdb[e],"pdb",!o.corePdb)}if(e.loadAllSatelliteResources&&o.satelliteResources)for(const e in o.satelliteResources)for(let t=0;t<o.satelliteResources[e].length;t++){const r=o.satelliteResources[e][t];r.culture=e,n(r,"resource",!o.coreAssembly)}if(o.coreVfs)for(let e=0;e<o.coreVfs.length;e++)n(o.coreVfs[e],"vfs",!0);if(o.vfs)for(let e=0;e<o.vfs.length;e++)n(o.vfs[e],"vfs",!o.coreVfs);const r=O(e);if(r&&o.icu)for(let e=0;e<o.icu.length;e++){const t=o.icu[e];t.name===r&&n(t,"icu",!1)}if(o.wasmSymbols)for(let e=0;e<o.wasmSymbols.length;e++)n(o.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let t=0;t<e.appsettings.length;t++){const o=e.appsettings[t],n=he(o);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||z.push({name:o,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...$,...z,...t]}async function ie(e){const t=await se(e);return await t.pendingDownloadInternal.response,t.buffer}async function se(e){try{return await ae(e)}catch(t){if(!Pe.enableDownloadRetry)throw t;if(Ie||Se)throw t;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw t;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw t;if(t&&404==t.status)throw t;e.pendingDownloadInternal=void 0,await Pe.allDownloadsQueued.promise;try{return Pe.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ae(e)}catch(t){return e.pendingDownloadInternal=void 0,await new Promise((e=>globalThis.setTimeout(e,100))),Pe.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ae(e)}}}async function ae(e){for(;L;)await L.promise;try{++N,N==Pe.maxParallelDownloads&&(Pe.diagnosticTracing&&b("Throttling further parallel downloads"),L=i());const t=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const t=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>t,json:()=>JSON.parse(new TextDecoder("utf-8").decode(t)),text:()=>{throw new Error("NotImplementedException")},headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const t=e.loadRemote&&Pe.config.remoteSources?Pe.config.remoteSources:[""];let o;for(let n of t){n=n.trim(),"./"===n&&(n="");const t=le(e,n);e.name===t?Pe.diagnosticTracing&&b(`Attempting to download '${t}'`):Pe.diagnosticTracing&&b(`Attempting to download '${t}' for ${e.name}`);try{e.resolvedUrl=t;const n=fe(e);if(e.pendingDownloadInternal=n,o=await n.response,!o||!o.ok)continue;return o}catch(e){o||(o={ok:!1,url:t,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Pe.config.ignorePdbLoadErrors;if(o||Be(!1,`Response undefined ${e.name}`),!n){const t=new Error(`download '${o.url}' for ${e.name} failed ${o.status} ${o.statusText}`);throw t.status=o.status,t}y(`optional download '${o.url}' for ${e.name} failed ${o.status} ${o.statusText}`)}(e);return t?(J[e.behavior]||(e.buffer=await t.arrayBuffer(),++Pe.actual_downloaded_assets_count),e):e}finally{if(--N,L&&N==Pe.maxParallelDownloads-1){Pe.diagnosticTracing&&b("Resuming more parallel downloads");const e=L;L=void 0,e.promise_control.resolve()}}}function le(e,t){let o;return null==t&&Be(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?o=e.resolvedUrl:(o=""===t?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:t+e.name,o=ce(Pe.locateFile(o),e.behavior)),o&&"string"==typeof o||Be(!1,"attemptUrl need to be path or url string"),o}function ce(e,t){return Pe.modulesUniqueQuery&&q[t]&&(e+=Pe.modulesUniqueQuery),e}let de=0;const ue=new Set;function fe(e){try{e.resolvedUrl||Be(!1,"Request's resolvedUrl must be set");const t=function(e){let t=e.resolvedUrl;if(Pe.loadBootResource){const o=ge(e);if(o instanceof Promise)return o;"string"==typeof o&&(t=o)}const o={};return e.cache?o.cache=e.cache:Pe.config.disableNoCacheFetch||(o.cache="no-cache"),e.useCredentials?o.credentials="include":!Pe.config.disableIntegrityCheck&&e.hash&&(o.integrity=e.hash),Pe.fetch_like(t,o)}(e),o={name:e.name,url:e.resolvedUrl,response:t};return ue.add(e.name),o.response.then((()=>{"assembly"==e.behavior&&Pe.loadedAssemblies.push(e.name),de++,Pe.onDownloadResourceProgress&&Pe.onDownloadResourceProgress(de,ue.size)})),o}catch(t){const o={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+t,arrayBuffer:()=>{throw t},json:()=>{throw t}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(o)}}}const me={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs","js-module-threads":"dotnetjs"};function ge(e){var t;if(Pe.loadBootResource){const o=null!==(t=e.hash)&&void 0!==t?t:"",n=e.resolvedUrl,r=me[e.behavior];if(r){const t=Pe.loadBootResource(r,e.name,n,o,e.behavior);return"string"==typeof t?I(t):t}}}function pe(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function he(e){let t=e.lastIndexOf("/");return t>=0&&t++,e.substring(t)}async function we(e){e&&await Promise.all((null!=e?e:[]).map((e=>async function(e){try{const t=e.name;if(!e.moduleExports){const o=ce(Pe.locateFile(t),"js-module-library-initializer");Pe.diagnosticTracing&&b(`Attempting to import '${o}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */o)}Pe.libraryInitializers.push({scriptName:t,exports:e.moduleExports})}catch(t){E(`Failed to import library initializer '${e}': ${t}`)}}(e))))}async function be(e,t){if(!Pe.libraryInitializers)return;const o=[];for(let n=0;n<Pe.libraryInitializers.length;n++){const r=Pe.libraryInitializers[n];r.exports[e]&&o.push(ye(r.scriptName,e,(()=>r.exports[e](...t))))}await Promise.all(o)}async function ye(e,t,o){try{await o()}catch(o){throw E(`Failed to invoke '${t}' on library initializer '${e}': ${o}`),Xe(1,o),o}}function ve(e,t){if(e===t)return e;const o={...t};return void 0!==o.assets&&o.assets!==e.assets&&(o.assets=[...e.assets||[],...o.assets||[]]),void 0!==o.resources&&(o.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},o.resources)),void 0!==o.environmentVariables&&(o.environmentVariables={...e.environmentVariables||{},...o.environmentVariables||{}}),void 0!==o.runtimeOptions&&o.runtimeOptions!==e.runtimeOptions&&(o.runtimeOptions=[...e.runtimeOptions||[],...o.runtimeOptions||[]]),Object.assign(e,o)}function Ee(e,t){if(e===t)return e;const o={...t};return o.config&&(e.config||(e.config={}),o.config=ve(e.config,o.config)),Object.assign(e,o)}function _e(e,t){if(e===t)return e;const o={...t};return void 0!==o.coreAssembly&&(o.coreAssembly=[...e.coreAssembly||[],...o.coreAssembly||[]]),void 0!==o.assembly&&(o.assembly=[...e.assembly||[],...o.assembly||[]]),void 0!==o.lazyAssembly&&(o.lazyAssembly=[...e.lazyAssembly||[],...o.lazyAssembly||[]]),void 0!==o.corePdb&&(o.corePdb=[...e.corePdb||[],...o.corePdb||[]]),void 0!==o.pdb&&(o.pdb=[...e.pdb||[],...o.pdb||[]]),void 0!==o.jsModuleWorker&&(o.jsModuleWorker=[...e.jsModuleWorker||[],...o.jsModuleWorker||[]]),void 0!==o.jsModuleNative&&(o.jsModuleNative=[...e.jsModuleNative||[],...o.jsModuleNative||[]]),void 0!==o.jsModuleDiagnostics&&(o.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...o.jsModuleDiagnostics||[]]),void 0!==o.jsModuleRuntime&&(o.jsModuleRuntime=[...e.jsModuleRuntime||[],...o.jsModuleRuntime||[]]),void 0!==o.wasmSymbols&&(o.wasmSymbols=[...e.wasmSymbols||[],...o.wasmSymbols||[]]),void 0!==o.wasmNative&&(o.wasmNative=[...e.wasmNative||[],...o.wasmNative||[]]),void 0!==o.icu&&(o.icu=[...e.icu||[],...o.icu||[]]),void 0!==o.satelliteResources&&(o.satelliteResources=function(e,t){if(e===t)return e;for(const o in t)e[o]=[...e[o]||[],...t[o]||[]];return e}(e.satelliteResources||{},o.satelliteResources||{})),void 0!==o.modulesAfterConfigLoaded&&(o.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...o.modulesAfterConfigLoaded||[]]),void 0!==o.modulesAfterRuntimeReady&&(o.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...o.modulesAfterRuntimeReady||[]]),void 0!==o.extensions&&(o.extensions={...e.extensions||{},...o.extensions||{}}),void 0!==o.vfs&&(o.vfs=[...e.vfs||[],...o.vfs||[]]),Object.assign(e,o)}function xe(){const e=Pe.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleWorker:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Pe.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const t of e.assets){const o={};switch(t.behavior){case"assembly":o.assembly=[t];break;case"pdb":o.pdb=[t];break;case"resource":o.satelliteResources={},o.satelliteResources[t.culture]=[t];break;case"icu":o.icu=[t];break;case"symbols":o.wasmSymbols=[t];break;case"vfs":o.vfs=[t];break;case"dotnetwasm":o.wasmNative=[t];break;case"js-module-threads":o.jsModuleWorker=[t];break;case"js-module-runtime":o.jsModuleRuntime=[t];break;case"js-module-native":o.jsModuleNative=[t];break;case"js-module-diagnostics":o.jsModuleDiagnostics=[t];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${t.behavior} of asset ${t.name}`)}_e(e.resources,o)}}e.debugLevel,e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Ue.diagnosticTracing=Pe.diagnosticTracing=!!e.diagnosticTracing,Ue.waitForDebugger=e.waitForDebugger,Pe.maxParallelDownloads=e.maxParallelDownloads||Pe.maxParallelDownloads,Pe.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Pe.enableDownloadRetry}let je=!1;async function Re(e){var t;if(je)return void await Pe.afterConfigLoaded.promise;let o;try{if(e.configSrc||Pe.config&&0!==Object.keys(Pe.config).length&&(Pe.config.assets||Pe.config.resources)||(e.configSrc="dotnet.boot.js"),o=e.configSrc,je=!0,o&&(Pe.diagnosticTracing&&b("mono_wasm_load_config"),await async function(e){const t=e.configSrc,o=Pe.locateFile(t);let n=null;void 0!==Pe.loadBootResource&&(n=Pe.loadBootResource("manifest",t,o,"","manifest"));let r,i=null;if(n)if("string"==typeof n)n.includes(".json")?(i=await s(I(n)),r=await Ae(i)):r=(await import(I(n))).config;else{const e=await n;"function"==typeof e.json?(i=e,r=await Ae(i)):r=e.config}else o.includes(".json")?(i=await s(ce(o,"manifest")),r=await Ae(i)):r=(await import(ce(o,"manifest"))).config;function s(e){return Pe.fetch_like(e,{method:"GET",credentials:"include",cache:"no-cache"})}Pe.config.applicationEnvironment&&(r.applicationEnvironment=Pe.config.applicationEnvironment),ve(Pe.config,r)}(e)),xe(),await we(null===(t=Pe.config.resources)||void 0===t?void 0:t.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[Pe.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Pe.config,Le),xe()}catch(e){throw _("onConfigLoaded() failed",e),e}xe(),Pe.afterConfigLoaded.promise_control.resolve(Pe.config)}catch(t){const n=`Failed to load config file ${o} ${t} ${null==t?void 0:t.stack}`;throw Pe.config=e.config=Object.assign(Pe.config,{message:n,error:t,isError:!0}),Xe(1,new Error(n)),t}}function Te(){return!!globalThis.navigator&&(Pe.isChromium||Pe.isFirefox)}async function Ae(e){const t=Pe.config,o=await e.json();t.applicationEnvironment||o.applicationEnvironment||(o.applicationEnvironment=e.headers.get("Blazor-Environment")||e.headers.get("DotNet-Environment")||void 0),o.environmentVariables||(o.environmentVariables={});const n=e.headers.get("DOTNET-MODIFIABLE-ASSEMBLIES");n&&(o.environmentVariables.DOTNET_MODIFIABLE_ASSEMBLIES=n);const r=e.headers.get("ASPNETCORE-BROWSER-TOOLS");return r&&(o.environmentVariables.__ASPNETCORE_BROWSER_TOOLS=r),o}"function"!=typeof importScripts||globalThis.onmessage||(globalThis.dotnetSidecar=!0);const Se="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,De="function"==typeof importScripts,Oe=De&&"undefined"!=typeof dotnetSidecar,Ce=De&&!Oe,ke="object"==typeof window||De&&!Se,Ie=!ke&&!Se;let Ue={},Pe={},Me={},Le={},Ne={},$e=!1;const ze={},We={config:ze},Fe={mono:{},binding:{},internal:Ne,module:We,loaderHelpers:Pe,runtimeHelpers:Ue,diagnosticHelpers:Me,api:Le};function Be(e,t){if(e)return;const o="Assert failed: "+("function"==typeof t?t():t),n=new Error(o);_(o,n),Ue.nativeAbort(n)}function Ve(){return void 0!==Pe.exitCode}function qe(){return Ue.runtimeReady&&!Ve()}function He(){Ve()&&Be(!1,`.NET runtime already exited with ${Pe.exitCode} ${Pe.exitReason}. You can use runtime.runMain() which doesn't exit the runtime.`),Ue.runtimeReady||Be(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function Je(){ke&&(globalThis.addEventListener("unhandledrejection",et),globalThis.addEventListener("error",tt))}let Ze,Qe;function Ge(e){Qe&&Qe(e),Xe(e,Pe.exitReason)}function Ke(e){Ze&&Ze(e||Pe.exitReason),Xe(1,e||Pe.exitReason)}function Xe(t,o){var n,r;const i=o&&"object"==typeof o;t=i&&"number"==typeof o.status?o.status:void 0===t?-1:t;const s=i&&"string"==typeof o.message?o.message:""+o;(o=i?o:Ue.ExitStatus?function(e,t){const o=new Ue.ExitStatus(e);return o.message=t,o.toString=()=>t,o}(t,s):new Error("Exit with code "+t+" "+s)).status=t,o.message||(o.message=s);const a=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>a})}catch(e){}const l=!!o.silent;if(o.silent=!0,Ve())Pe.diagnosticTracing&&b("mono_exit called after exit");else{try{We.onAbort==Ke&&(We.onAbort=Ze),We.onExit==Ge&&(We.onExit=Qe),ke&&(globalThis.removeEventListener("unhandledrejection",et),globalThis.removeEventListener("error",tt)),Ue.runtimeReady?(Ue.jiterpreter_dump_stats&&Ue.jiterpreter_dump_stats(!1),0===t&&(null===(n=Pe.config)||void 0===n?void 0:n.interopCleanupOnExit)&&Ue.forceDisposeProxies(!0,!0),e&&0!==t&&(null===(r=Pe.config)||void 0===r||r.dumpThreadsOnNonZeroExit)):(Pe.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){Pe.allDownloadsQueued.promise_control.reject(e),Pe.allDownloadsFinished.promise_control.reject(e),Pe.afterConfigLoaded.promise_control.reject(e),Pe.wasmCompilePromise.promise_control.reject(e),Pe.runtimeModuleLoaded.promise_control.reject(e),Ue.dotnetReady&&(Ue.dotnetReady.promise_control.reject(e),Ue.afterInstantiateWasm.promise_control.reject(e),Ue.beforePreInit.promise_control.reject(e),Ue.afterPreInit.promise_control.reject(e),Ue.afterPreRun.promise_control.reject(e),Ue.beforeOnRuntimeInitialized.promise_control.reject(e),Ue.afterOnRuntimeInitialized.promise_control.reject(e),Ue.afterPostRun.promise_control.reject(e))}(o))}catch(e){E("mono_exit A failed",e)}try{l||(function(e,t){if(0!==e&&t){const e=Ue.ExitStatus&&t instanceof Ue.ExitStatus?b:_;"string"==typeof t?e(t):(void 0===t.stack&&(t.stack=(new Error).stack+""),t.message?e(Ue.stringify_as_error_with_stack?Ue.stringify_as_error_with_stack(t.message+"\n"+t.stack):t.message+"\n"+t.stack):e(JSON.stringify(t)))}!Ce&&Pe.config&&(Pe.config.logExitCode?Pe.config.forwardConsoleLogsToWS?R("WASM EXIT "+e):v("WASM EXIT "+e):Pe.config.forwardConsoleLogsToWS&&R())}(t,o),function(e){if(ke&&!Ce&&Pe.config&&Pe.config.appendElementOnExit&&document){const t=document.createElement("label");t.id="tests_done",0!==e&&(t.style.background="red"),t.innerHTML=""+e,document.body.appendChild(t)}}(t))}catch(e){E("mono_exit B failed",e)}Pe.exitCode=t,Pe.exitReason||(Pe.exitReason=o),!Ce&&Ue.runtimeReady&&We.runtimeKeepalivePop()}if(Pe.config&&Pe.config.asyncFlushOnExit&&0===t)throw(async()=>{try{await async function(){try{const e=await import(/*! webpackIgnore: true */"process"),t=e=>new Promise(((t,o)=>{e.on("error",o),e.end("","utf8",t)})),o=t(e.stderr),n=t(e.stdout);let r;const i=new Promise((e=>{r=setTimeout((()=>e("timeout")),1e3)}));await Promise.race([Promise.all([n,o]),i]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(t,o)}})(),o;Ye(t,o)}function Ye(e,t){if(Ue.runtimeReady&&Ue.nativeExit)try{Ue.nativeExit(e)}catch(e){!Ue.ExitStatus||e instanceof Ue.ExitStatus||E("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!ke)throw Se&&Ne.process?Ne.process.exit(e):Ue.quit&&Ue.quit(e,t),t}function et(e){ot(e,e.reason,"rejection")}function tt(e){ot(e,e.error,"error")}function ot(e,t,o){e.preventDefault();try{t||(t=new Error("Unhandled "+o)),void 0===t.stack&&(t.stack=(new Error).stack),t.stack=t.stack+"",t.silent||(_("Unhandled error:",t),Xe(1,t))}catch(e){}}!function(e){if($e)throw new Error("Loader module already loaded");$e=!0,Ue=e.runtimeHelpers,Pe=e.loaderHelpers,Me=e.diagnosticHelpers,Le=e.api,Ne=e.internal,Object.assign(Le,{INTERNAL:Ne,invokeLibraryInitializers:be}),Object.assign(e.module,{config:ve(ze,{environmentVariables:{}})});const r={mono_wasm_bindings_is_ready:!1,config:e.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"8e0f8ed2312954727f8919d7d1c2f78b483b4ee7",config:e.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:i(),allDownloadsQueued:i(),allDownloadsFinished:i(),wasmCompilePromise:i(),runtimeModuleLoaded:i(),loadingWorkers:i(),is_exited:Ve,is_runtime_running:qe,assert_runtime_running:He,mono_exit:Xe,createPromiseController:i,getPromiseController:s,assertIsControllablePromise:a,mono_download_assets:oe,resolve_single_asset_path:ee,setup_proxy_console:j,set_thread_prefix:w,installUnhandledErrorHandler:Je,retrieve_asset_download:ie,invokeLibraryInitializers:be,isDebuggingSupported:Te,exceptions:t,simd:n,relaxedSimd:o};Object.assign(Ue,r),Object.assign(Pe,l)}(Fe);let nt,rt,it,st=!1,at=!1;async function lt(e){if(!at){if(at=!0,ke&&Pe.config.forwardConsoleLogsToWS&&void 0!==globalThis.WebSocket&&j("main",globalThis.console,globalThis.location.origin),We||Be(!1,"Null moduleConfig"),Pe.config||Be(!1,"Null moduleConfig.config"),"function"==typeof e){const t=e(Fe.api);if(t.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(We,t),Ee(We,t)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");Ee(We,e)}await async function(e){if(Se){const e=await import(/*! webpackIgnore: true */"process"),t=14;if(e.versions.node.split(".")[0]<t)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${t}. See also https://aka.ms/dotnet-wasm-features`)}const t=/*! webpackIgnore: true */import.meta.url,o=t.indexOf("?");var n;if(o>0&&(Pe.modulesUniqueQuery=t.substring(o)),Pe.scriptUrl=t.replace(/\\/g,"/").replace(/[?#].*/,""),Pe.scriptDirectory=(n=Pe.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Pe.locateFile=e=>"URL"in globalThis&&globalThis.URL!==C?new URL(e,Pe.scriptDirectory).toString():M(e)?e:Pe.scriptDirectory+e,Pe.fetch_like=k,Pe.out=console.log,Pe.err=console.error,Pe.onDownloadResourceProgress=e.onDownloadResourceProgress,ke&&globalThis.navigator){const e=globalThis.navigator,t=e.userAgentData&&e.userAgentData.brands;t&&t.length>0?Pe.isChromium=t.some((e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand)):e.userAgent&&(Pe.isChromium=e.userAgent.includes("Chrome"),Pe.isFirefox=e.userAgent.includes("Firefox"))}Ne.require=Se?await import(/*! webpackIgnore: true */"module").then((e=>e.createRequire(/*! webpackIgnore: true */import.meta.url))):Promise.resolve((()=>{throw new Error("require not supported")})),void 0===globalThis.URL&&(globalThis.URL=C)}(We)}}async function ct(e){return await lt(e),Ze=We.onAbort,Qe=We.onExit,We.onAbort=Ke,We.onExit=Ge,We.ENVIRONMENT_IS_PTHREAD?async function(){(function(){const e=new MessageChannel,t=e.port1,o=e.port2;t.addEventListener("message",(e=>{var n,r;n=JSON.parse(e.data.config),r=JSON.parse(e.data.monoThreadInfo),st?Pe.diagnosticTracing&&b("mono config already received"):(ve(Pe.config,n),Ue.monoThreadInfo=r,xe(),Pe.diagnosticTracing&&b("mono config received"),st=!0,Pe.afterConfigLoaded.promise_control.resolve(Pe.config),ke&&n.forwardConsoleLogsToWS&&void 0!==globalThis.WebSocket&&Pe.setup_proxy_console("worker-idle",console,globalThis.location.origin)),t.close(),o.close()}),{once:!0}),t.start(),self.postMessage({[l]:{monoCmd:"preload",port:o}},[o])})(),await Pe.afterConfigLoaded.promise,function(){const e=Pe.config;e.assets||Be(!1,"config.assets must be defined");for(const t of e.assets)X(t),Q[t.behavior]&&z.push(t)}(),setTimeout((async()=>{try{await oe()}catch(e){Xe(1,e)}}),0);const e=dt(),t=await Promise.all(e);return await ut(t),We}():async function(){var e;await Re(We),re();const t=dt();(async function(){try{const e=ee("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||Be(!1,"Can't load dotnet.native.wasm");const t=await e.pendingDownloadInternal.response,o=t.headers&&t.headers.get?t.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===o)n=await WebAssembly.compileStreaming(t);else{ke&&"application/wasm"!==o&&E('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await t.arrayBuffer();Pe.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Ie?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Pe.wasmCompilePromise.promise_control.resolve(n)}catch(e){Pe.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout((async()=>{try{D(),await oe()}catch(e){Xe(1,e)}}),0);const o=await Promise.all(t);return await ut(o),await Ue.dotnetReady.promise,await we(null===(e=Pe.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Le}()}function dt(){const e=ee("js-module-runtime"),t=ee("js-module-native");if(nt&&rt)return[nt,rt,it];"object"==typeof e.moduleExports?nt=e.moduleExports:(Pe.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),nt=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof t.moduleExports?rt=t.moduleExports:(Pe.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),rt=import(/*! webpackIgnore: true */t.resolvedUrl));const o=Y("js-module-diagnostics");return o&&("object"==typeof o.moduleExports?it=o.moduleExports:(Pe.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),it=import(/*! webpackIgnore: true */o.resolvedUrl))),[nt,rt,it]}async function ut(e){const{initializeExports:t,initializeReplacements:o,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:i,setRuntimeGlobals:s,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];s(Fe),t(Fe),c&&c.setRuntimeGlobals(Fe),await n(We),Pe.runtimeModuleLoaded.promise_control.resolve(),l((e=>(Object.assign(We,{ready:e.ready,__dotnet_runtime:{initializeReplacements:o,configureEmscriptenStartup:r,configureWorkerStartup:i,passEmscriptenInternals:a}}),We))).catch((e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize. See also https://aka.ms/dotnet-wasm-features");throw e}))}const ft=new class{withModuleConfig(e){try{return Ee(We,e),this}catch(e){throw Xe(1,e),e}}withOnConfigLoaded(e){try{return Ee(We,{onConfigLoaded:e}),this}catch(e){throw Xe(1,e),e}}withConsoleForwarding(){try{return ve(ze,{forwardConsoleLogsToWS:!0}),this}catch(e){throw Xe(1,e),e}}withExitOnUnhandledError(){try{return ve(ze,{exitOnUnhandledError:!0}),Je(),this}catch(e){throw Xe(1,e),e}}withAsyncFlushOnExit(){try{return ve(ze,{asyncFlushOnExit:!0}),this}catch(e){throw Xe(1,e),e}}withExitCodeLogging(){try{return ve(ze,{logExitCode:!0}),this}catch(e){throw Xe(1,e),e}}withElementOnExit(){try{return ve(ze,{appendElementOnExit:!0}),this}catch(e){throw Xe(1,e),e}}withInteropCleanupOnExit(){try{return ve(ze,{interopCleanupOnExit:!0}),this}catch(e){throw Xe(1,e),e}}withDumpThreadsOnNonZeroExit(){try{return ve(ze,{dumpThreadsOnNonZeroExit:!0}),this}catch(e){throw Xe(1,e),e}}withWaitingForDebugger(e){try{return ve(ze,{waitForDebugger:e}),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,t){try{return ve(ze,{interpreterPgo:e,interpreterPgoSaveDelay:t}),ze.runtimeOptions?ze.runtimeOptions.push("--interp-pgo-recording"):ze.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){try{return e&&"string"==typeof e||Be(!1,"must be file path or URL"),Ee(We,{configSrc:e}),this}catch(e){throw Xe(1,e),e}}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||Be(!1,"must be directory path"),ve(ze,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,t){try{const o={};return o[e]=t,ve(ze,{environmentVariables:o}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||Be(!1,"must be dictionary object"),ve(ze,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&Be(!1,"must be boolean"),ve(ze,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||Be(!1,"must be number"),ve(ze,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||Be(!1,"must be array of strings"),ve(ze,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||Be(!1,"must be array of strings"),ze.runtimeOptions?ze.runtimeOptions.push(...e):ze.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ve(ze,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ve(ze,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ve(ze,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return Pe.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lt(We),await Re(We),re(),D(),oe(),await Pe.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await ct(We),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}async run(){try{return We.config||Be(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}},mt=Xe,gt=ct;Ie||"function"==typeof globalThis.URL||Be(!1,"This browser/engine doesn't support URL API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),"function"!=typeof globalThis.BigInt64Array&&Be(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),ft.withConfig(/*json-start*/{
  "mainAssemblyName": "Recurrents.Web",
  "resources": {
    "hash": "sha256-EDDFDLxIdbFrAGTe16stg53Mjw7usEHSsqPba624iIs=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.h6bgqk7h3t.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.v2rwe8u38b.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.7fg6307mvi.wasm",
        "hash": "sha256-o2t7pP7UNWgeyZkHNM5KJPKhuw8oujuI1LlwxE+RSZc=",
        "cache": "force-cache"
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.tjcz0u77k5.dat",
        "hash": "sha256-SZLtQnRc0JkwqHab0VUVP7T3uBPSeYzxzDnpxPpUnHk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.tptq2av103.dat",
        "hash": "sha256-8fItetYY8kQ0ww6oxwTLiT3oXlBwHKumbeP2pRF4yTc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.lfu7j35m59.dat",
        "hash": "sha256-L7sV7NEYP37/Qr2FPCePo5cJqRgTXRwGHuwF5Q+0Nfs=",
        "cache": "force-cache"
      }
    ],
    "coreAssembly": [
      {
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.x5ehn18i1m.wasm",
        "hash": "sha256-C4PpG0/bnC3qkTVR5JTuY8CINuzIMdXIWfb5zcOEXN0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.5uzo4xcs41.wasm",
        "hash": "sha256-bTOjasHXO/0+in2I+neGYwuCnHmjPF3CCcRZ8w7GST0=",
        "cache": "force-cache"
      }
    ],
    "assembly": [
      {
        "virtualPath": "CommunityToolkit.Mvvm.wasm",
        "name": "CommunityToolkit.Mvvm.xa5k0p3puf.wasm",
        "hash": "sha256-JzSsHt2LnuL+sAndipYpCAASsA6tE8STfZB3S3fmHJw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "HarfBuzzSharp.wasm",
        "name": "HarfBuzzSharp.fz5ay1ir7v.wasm",
        "hash": "sha256-yyK8Svjf0p0BRqZ3aTEVKZSemoc/+o8OeGyWWnfyLv0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.qyv4cplepg.wasm",
        "hash": "sha256-0tr9rT93addN85GribhsmpXlft9vDO0PD+Erc+Pg7ew=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.Binder.wasm",
        "name": "Microsoft.Extensions.Configuration.Binder.vge0k8adh3.wasm",
        "hash": "sha256-wSKd7PCMFb7EX3jTLRu0+kGfNglZIq584D5uJnVkeqA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Configuration.wasm",
        "name": "Microsoft.Extensions.Configuration.56zmjne2hf.wasm",
        "hash": "sha256-jWqIC6ZLz4oezEkt3S/eI9AzCTOHXq974ilA75p+Hl0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.f4yll9w3ke.wasm",
        "hash": "sha256-/1hy4L7gf7Rf59Bo7oEoomIXWAaGku0FUCQIrhth2Cs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.DependencyInjection.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.645uh2d19v.wasm",
        "hash": "sha256-Zn5l9IRpWIAqOMdMfunw+hDfCfgtzknhFYcVIJZXzTw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.0e48qb60uo.wasm",
        "hash": "sha256-yHECV35HDiWz0K1s/KUIwJTgU4jBLP355QyR/XOA7wc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.o8kqjkyho9.wasm",
        "hash": "sha256-CPRC0bu5oyf3EsoZCu1gDtpCrizjx+J3b0cSQk1OtLA=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.4u5gqo6eld.wasm",
        "hash": "sha256-jBugnLD667hK/XLtcVgqY+6NTNneVdnPLVDTBM46/oQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Http.wasm",
        "name": "Microsoft.Extensions.Http.0mfr6vrlwd.wasm",
        "hash": "sha256-OOayk4ldv13uLeDhK+JdairHtiBr6bPHj9pn4ljIa4g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.bi69e3e2bk.wasm",
        "hash": "sha256-M6MHiz9vQUJ4/00VEXKEKN4+DOc/6w95DomPyOLjTqs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Logging.wasm",
        "name": "Microsoft.Extensions.Logging.cka844kazb.wasm",
        "hash": "sha256-fLth2Nqq+d0bqOPrkgpXYyOLw/9FQUQwBrzk/CIkOmE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.1ta5wxumbk.wasm",
        "hash": "sha256-C5YAGWe/3TjR9cx1KopCGg7rDRAk37cryd6En5R6Y6w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.r0c30bslaw.wasm",
        "hash": "sha256-ZZQdPooAXCP+JhwRYHZfpjcFSiT/RRiVmbmHOlw+gAE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Maui.Controls.Xaml.wasm",
        "name": "Microsoft.Maui.Controls.Xaml.b67126m41z.wasm",
        "hash": "sha256-k1TlzAt6t5MeQrV/7EHOeyzXvqCN01NwPE133zElp7E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Maui.Controls.wasm",
        "name": "Microsoft.Maui.Controls.1yidbtb6n0.wasm",
        "hash": "sha256-16+VW1R41BWRgdbDjV+wYz8fkzEn/39Bd1jag68MByg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Maui.Essentials.wasm",
        "name": "Microsoft.Maui.Essentials.8h7xv47frr.wasm",
        "hash": "sha256-5BzN1SNpFC+QIkzY6+VJgVShopFePhMIibL9qa9QBs8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Maui.Graphics.Skia.wasm",
        "name": "Microsoft.Maui.Graphics.Skia.z40wk01ety.wasm",
        "hash": "sha256-TRO9K2i29CGedMhWWH4uPqkrD3BIP3DMEjv+Un0Vd3M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Maui.Graphics.wasm",
        "name": "Microsoft.Maui.Graphics.tpw81oytns.wasm",
        "hash": "sha256-objTR+wQTm4PRpVnsMVMleUNJtI/cZTQFTVE0bbUXAg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Maui.wasm",
        "name": "Microsoft.Maui.904346gjjl.wasm",
        "hash": "sha256-96xQ0EDRbD3Zupn0SyWRhwHC9rUbyZPuGVuUE2RqGgg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.txhlmzee6a.wasm",
        "hash": "sha256-7w8w3c2VLpm6ZxaViAd76khj9wE3/RmoTtWDWJj7g+M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Recurrents.Cloud.wasm",
        "name": "Recurrents.Cloud.6kculqbhhc.wasm",
        "hash": "sha256-6pcS0YNSBm3z0hUuCYOI0W29k/s1xJFFIISQbi38q9I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Recurrents.Core.wasm",
        "name": "Recurrents.Core.tmzjdftsd7.wasm",
        "hash": "sha256-2yv4mT17o7aawM5dYs15/EK9fh1LvCp7pUvmrtR2yRM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Recurrents.Presentation.wasm",
        "name": "Recurrents.Presentation.02079v7oxb.wasm",
        "hash": "sha256-CPER/sCYHWQnfUleh2zAWUq+29cDfedWy6+F8soQQd0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Recurrents.UI.wasm",
        "name": "Recurrents.UI.lowan9dix1.wasm",
        "hash": "sha256-9U5ujiP+3cwlQW5ZabFx/j3oX4Mt9iKfPBTNvi4dxKw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Recurrents.Web.wasm",
        "name": "Recurrents.Web.nnuj8wdmrh.wasm",
        "hash": "sha256-DQbU3i+LxuGMm5BQHn+wLBrey9DpG4ge9uKzlnWqoAE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Sentry.wasm",
        "name": "Sentry.9wrqyjnpci.wasm",
        "hash": "sha256-uU3H67epgCoPvR2dImpgF6/Dow8zxOPsVF9gfAXp2Y8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Sentry.Extensions.Logging.wasm",
        "name": "Sentry.Extensions.Logging.dg4t1xhgmt.wasm",
        "hash": "sha256-zZDL/bxJHQEhaGzceI+nS9D3XqBQ0aNI0o01QaqdEFE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Sentry.Maui.wasm",
        "name": "Sentry.Maui.ruy15cspbf.wasm",
        "hash": "sha256-szvCFl/guzc7sAP8J3ZKTp9lDgRJQ50DKdSJbPDAQPk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Silk.NET.Core.wasm",
        "name": "Silk.NET.Core.05mp9e4tf7.wasm",
        "hash": "sha256-rKKtVMZFpUC6gJ1dYyZsQjSY9Fp1Hx/5mX3HHUb2xfw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Silk.NET.WebGPU.Extensions.WGPU.wasm",
        "name": "Silk.NET.WebGPU.Extensions.WGPU.t34j2p7yju.wasm",
        "hash": "sha256-dy4saX1EkF2k/yzXgMPChlUI6MbGgIRXkGY/iEUbNbE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Silk.NET.WebGPU.wasm",
        "name": "Silk.NET.WebGPU.g6zbt3i4le.wasm",
        "hash": "sha256-2M+UziE20Og7UIYMzcdarQR7ERGMflGnpKGoA1KDJyQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SkiaSharp.wasm",
        "name": "SkiaSharp.vw89vseqap.wasm",
        "hash": "sha256-X2Sezr2AiD40rSywjBVqjNPc9M7QUb5TRORcnaII2AQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SkiaSharp.SceneGraph.wasm",
        "name": "SkiaSharp.SceneGraph.ww91odmn4f.wasm",
        "hash": "sha256-kIuq0xjvz5zpXeBanili+HkNBKYeMTGix9R9j8U+Ij4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "SkiaSharp.Skottie.wasm",
        "name": "SkiaSharp.Skottie.ia1elwalvv.wasm",
        "hash": "sha256-9mwK6wL9oPeo1imlSw/JOVsISKDiczQ8dOmFj5YTvMs=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.s6xd6qdf8l.wasm",
        "hash": "sha256-ROeNvzMmJucpvNQxNSTEDYZh7Uyy1wU6tMlO7l6ZQ6w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.4zd6yh3i21.wasm",
        "hash": "sha256-wH2bVkACA4jv4r7VyRz+7dqjDpZwADhoPIaGsph/LhM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.jj622d0fqy.wasm",
        "hash": "sha256-YRwZfQxbfMjek9u7K/1T10aC0MGq9p+GSDdicaLegpk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.fwg5nsbsl4.wasm",
        "hash": "sha256-MQRb1QKhOZqnffRyVm3XjvMm+HR2DyO9opI3sUwDBr8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.bba6n2rrnd.wasm",
        "hash": "sha256-t6i5A/iLFUgwgyw1q9ypJ0m/MzNj33w7FLpCleOS1Uw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.57d4oqkwwp.wasm",
        "hash": "sha256-L+RX4KkfTNTs8tOTcx7TLrpl/aoNUcCd99MWQuH8ZzQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.9eor3ld5tl.wasm",
        "hash": "sha256-v+RDy6usFHT/4ehsWh68/9X2YDQyUYu7gdq4p3H+xsI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.8t3unsq38b.wasm",
        "hash": "sha256-NMosKtlTyoyU3apGVnqj9tVUn18enS3Z19yjVUIITEc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.ytwawerg14.wasm",
        "hash": "sha256-SnOTYg3IeNG8IVMVAwvSaF3cEv3k4WQ48KcL41wziy0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.r65qaqxx99.wasm",
        "hash": "sha256-PSE0l6mKVALr3f/86eLOcrtwAFsPGlMVcrFOOEhtehQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.sfmihzldup.wasm",
        "hash": "sha256-GO/s26QyigUtAS+lIBENbvCXkBdiK3PrmuwQTziX9xM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.17b8lfyhu3.wasm",
        "hash": "sha256-rRvMqUwBmL4Cd1SJ53ZNGTYAaaTysSEtjZftCLXEinw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.fgb3jktwrm.wasm",
        "hash": "sha256-QRASCB6d/BiUXIBbcoRlY/ddHohATn50waU0zK2kkN8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.rhc2f2wha2.wasm",
        "hash": "sha256-v6JtsuGy4n8RSa0kljStPFAkv3ez8/Xe6fpLQvttVWo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.2cnwup71oo.wasm",
        "hash": "sha256-3i/+Imkw1Haia+ovtbjoaRv25Ve9OBOBPiLh5CG4+R0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.rx8n7tsh9l.wasm",
        "hash": "sha256-AXiyENg6vlqzIILPLmfZ9GXxYPw1Jl0kWciPGXUFd7w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.wtvi458m6l.wasm",
        "hash": "sha256-pCnVgG0aMaUKqwexo00VRtPOE+K2Yz7EGX/s+hZUUyE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.uxxioc395v.wasm",
        "hash": "sha256-rks9bzzEZcDnCFUQSH7It96zMLr50b8rgM/gMgStZNw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.wxjzmra0vj.wasm",
        "hash": "sha256-tBE+JhY8aYIGUaoOuB6FGDhkeunFGg56RDJiFjNyTsI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.uf9iwlavr1.wasm",
        "hash": "sha256-SvSPhIEkb556xwinAmjTR3hUavXA6zE2QUdGu9jZP5s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.1fzitqf1sw.wasm",
        "hash": "sha256-zZg1B8QKjzN4vYy4XYG9UhsfOdZUUzz+bvp4POvWZSc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.qf803pnxac.wasm",
        "hash": "sha256-tsHh0NDVAgtBDWCAqdJ1d4vCWv6mbFcpygq6iUGJrN4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.v7zkmnic2j.wasm",
        "hash": "sha256-tV5Qe1yUmQ2vBiRR1t+Rh0CUfvJDpIJrPerebkdmhbE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.1bwjw49tq2.wasm",
        "hash": "sha256-s1U8Z3xk2RrwfIgiA4+L68+SMxYsjDpuONPlwk3U6Zk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.npfhd4hs6h.wasm",
        "hash": "sha256-Ncly/ReesK+mkbOPCIC8gArNI/T2RcPDoqLDkrR2+no=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.fg65khjmqd.wasm",
        "hash": "sha256-ESgxbOgx6Eril2ORmQkVAJB7F0uFWcH8MypYCK61noU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.iwmfvc1zpr.wasm",
        "hash": "sha256-siDMItdBFGtOkKPADgNu0c/q0IH7+63kizBZop/9GUY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.yqls343z9e.wasm",
        "hash": "sha256-5j/zcc+LhTbAZlzlDRz5vaHijRji2L8MfBi71w823kI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.v85ys7gkd4.wasm",
        "hash": "sha256-8ZjUVxsy5RqeuMy0WTvinCV7oEu/V3JJmLEZUMGMbPo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.lxlncz9d9w.wasm",
        "hash": "sha256-N2mt0g9GPuSj92/LtdIM7fccrHCFt1q6j/oeJ5BAoTg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.8vwfm39vvp.wasm",
        "hash": "sha256-3JmMEc2BxHjNfEY3N3qBXFi+7mjKqdlbzbseBqu/9vE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.zawjs3nbia.wasm",
        "hash": "sha256-S+KMZVQfmGFcHRxbHXeCI5pOoWbVhlMpLQ7/nBXnMOc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.o1rq3aaof1.wasm",
        "hash": "sha256-lAnWvKnfH1rM+64mpuLGO6iXkrAsr8uy/lBUXiDVLws=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.zgzc7icb1h.wasm",
        "hash": "sha256-bVId9ouCk5XtvStAaq5r+qF11DqmI8ItLoBprCOAQp8=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.n4vvjn3p23.wasm",
        "hash": "sha256-V84BLVSiiio1TpZoEkTOtmD6sWk4h0A0RcglyII/5uU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.nv054f06t0.wasm",
        "hash": "sha256-szMcQGNAHRx7ry9xz8JcOFr8vLpyF8SMdxZD/8cBjxk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.ycn4l8w5yi.wasm",
        "hash": "sha256-vhu6h8y0EV2xh1qxgEr7OvpkOK6nuI8iegt+g4aEG+Y=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.gc4vfwxnss.wasm",
        "hash": "sha256-wOZ/hCXdxsgCCIvimOOGTjaXldlmV4wHE02S/MDT+O0=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.1he818xstf.wasm",
        "hash": "sha256-uzMCYmMrcMD44SZwfOthA9P3RSShShaVSQ8f93+tyFI=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.fn4g282fzx.wasm",
        "hash": "sha256-i72OsUtfvjN53P193HpOAqiHf3RTGHyAUqhKRyxd9ww=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.f8f33t3dku.wasm",
        "hash": "sha256-IanZsHCJILj5JhrpX700YhZ6ecmycewkKZ4lPZqY4RU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.p1oyfvzfhb.wasm",
        "hash": "sha256-wxbbo+dEhrq3ncUXiqw8jALMxUNa2jnF2rj7BOm6Yyc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.niaepvq0ah.wasm",
        "hash": "sha256-QZ51qO23OZKJcVo5H2TXG6Ir4Gs+RdxL0L0unVq0Qpg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.jydn96qkn9.wasm",
        "hash": "sha256-lTgZ2dwO8SXK4t5LqswSeZ3hxZa4g+OPqpL2XPcO67Q=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.69zu40sqzh.wasm",
        "hash": "sha256-+tHrfkRiRGYXlngJjwNqFAseiQ1jtEbeST4iBytS4Fc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.u9w6y2s95v.wasm",
        "hash": "sha256-4pI4NhMAd0VzFwe/28LVtScV64G7MRO7LTQjxCErieU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.0jrp6tpn5t.wasm",
        "hash": "sha256-nAFqYU05jktCmWB7C0l6WO1HhaQJr0kFd6B8QDhoJDw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.6wop0bcj36.wasm",
        "hash": "sha256-RtaVhP5YSyJGWXEIogR4kAakos393tA9p//mJ9CSIYo=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.6wuwtpojma.wasm",
        "hash": "sha256-mhrhqbcdU5bX1y5th/2l7O/RTTxzxI2wcDTxJp2SrvY=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.33r6tkev7q.wasm",
        "hash": "sha256-YYQTbifE6LLDUWXxGLlj7s/uOZAGvtRU94UwNKlXNiM=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.j24a8n067m.wasm",
        "hash": "sha256-5YjiGaD+3vPpo0laq2mbMx2Qp7kceY9lC8X9BbCcNks=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.qrbkrij4bk.wasm",
        "hash": "sha256-atRrs4RDTz276rf/4dCBdU4sWKMyoJ1yGvdcb2I7DEU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "System.wasm",
        "name": "System.bzv2fdl90t.wasm",
        "hash": "sha256-mZ7y24m4d4nPhekDCaX/s4ndZUg4tuEzoGPjRPw1Xsw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Diagnostics.Eventing.wasm",
        "name": "Uno.Diagnostics.Eventing.kryhd2wywe.wasm",
        "hash": "sha256-QL+Nu1f0hDZpB+j8EPjCAiof5yPb/X7Xb1rQ237ordQ=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Foundation.Logging.wasm",
        "name": "Uno.Foundation.Logging.jjbigxx8no.wasm",
        "hash": "sha256-705wopLd4KIoT/J0ylvnx9MXvkRbASbrbp3OLqPiY8E=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Foundation.Runtime.WebAssembly.wasm",
        "name": "Uno.Foundation.Runtime.WebAssembly.wlod9ce2ms.wasm",
        "hash": "sha256-1HYla0VTSzMh0fi36g8jFKPgfwpWsxEX34xHu+4SrnE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Foundation.wasm",
        "name": "Uno.Foundation.ce9ljcw2sy.wasm",
        "hash": "sha256-LLpXYsNzYfDlXw10L6bF/UyOG96lle2ywFnulysQm3w=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Maui.Platform.wasm",
        "name": "Uno.Maui.Platform.627pfm6vbr.wasm",
        "hash": "sha256-/pbHiLb8JZ9QGigqXCTV895RCBvUWgU9TKSIw+CzzWc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Maui.Platform.Resources.wasm",
        "name": "Uno.Maui.Platform.Resources.dzwmthfk3a.wasm",
        "hash": "sha256-h545xQ6tg8zpEZhJg6UUGDWsdg6KOzHJLfbU7sZuf1M=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Composition.Drawing.wasm",
        "name": "Uno.UI.Composition.Drawing.3jvxkuj6a7.wasm",
        "hash": "sha256-35mh2063YZRz22m5WBAY5N79XxRxq+80OL/kwvp3Plk=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Composition.Managed.wasm",
        "name": "Uno.UI.Composition.Managed.n2rfuif7pm.wasm",
        "hash": "sha256-z0xS8nkyIfY9npHAE8DmDKBhtoSZiSsIuOz7KD+Bncc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Composition.Skia.wasm",
        "name": "Uno.UI.Composition.Skia.0oj4m6ev83.wasm",
        "hash": "sha256-kIrHMqnGNDp7ak998OVab/PPN9ja+Qp0x9XbpyPwr+g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Composition.WebGpu.Init.wasm",
        "name": "Uno.UI.Composition.WebGpu.Init.a0e34ifocg.wasm",
        "hash": "sha256-VprzP2koz9S0qRszwt1FMFUsZr36Uq48Ob+8MeYEQvw=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Composition.wasm",
        "name": "Uno.UI.Composition.0rj8nayjyt.wasm",
        "hash": "sha256-/NTSS9O/ZmVld8qU9Oc/OIbaXYJd+emCSdTGcFVBS1g=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Dispatching.wasm",
        "name": "Uno.UI.Dispatching.o1mxrwl987.wasm",
        "hash": "sha256-3PgApQW34DYjlzCJYO7E4vDrvdFP/xOksazLLDdb5bc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Extras.wasm",
        "name": "Uno.UI.Extras.0gp0nt9rn1.wasm",
        "hash": "sha256-0NvlMI7K2J9r+RMP3H+pwfuy8qGSbzz51xTaOx+r8Ic=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.FluentTheme.wasm",
        "name": "Uno.UI.FluentTheme.z48dn4y7vv.wasm",
        "hash": "sha256-ja4/J1GenTXqFfKKSd8rn3/pPciDZRj5hzDlxdNA54I=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Runtime.wasm",
        "name": "Uno.UI.Runtime.zdsqzvp1in.wasm",
        "hash": "sha256-yT4tItT6w8aP6CzobkrmRIHknXW9pZ1+SH8DqlTqico=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.Runtime.WebAssembly.Browser.wasm",
        "name": "Uno.UI.Runtime.WebAssembly.Browser.ggowpoei7z.wasm",
        "hash": "sha256-MEOi/I0MRiXYYsN1qoidm/ZvUxWh1rmdaWedvbDDQNc=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.UI.wasm",
        "name": "Uno.UI.9aixozhr92.wasm",
        "hash": "sha256-0S7V+O/p5DpTcBqJeIKl4GROaQ03bFzFLYK/SJTJCwE=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.WinRT.wasm",
        "name": "Uno.WinRT.qr7sw72opa.wasm",
        "hash": "sha256-qi0IcKIEO1mpyf4NZp1jNUhb36t93ReTMowOa0CPnGg=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.WinUI.Graphics2DSK.wasm",
        "name": "Uno.WinUI.Graphics2DSK.c2vmn8lplr.wasm",
        "hash": "sha256-PJI7By6l+mmlsx5kXo8Q1+MHOxYwocw6Bz+phJXKkp4=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.WinUI.Retarget.Platform.wasm",
        "name": "Uno.WinUI.Retarget.Platform.vbuhqljuz7.wasm",
        "hash": "sha256-Nc6w5TsDx7vK/pqESu1WtL0H4FFMOerSoZTIl6nVHiU=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "Uno.Xaml.wasm",
        "name": "Uno.Xaml.jvlg96jw7b.wasm",
        "hash": "sha256-QXwEsxeq2ZO1GU8elCLZDly3+6hXGb07z0l5uLXrz4s=",
        "cache": "force-cache"
      },
      {
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.a3se9y0gn4.wasm",
        "hash": "sha256-tvYVYKeTXbZkwG8EYWKMi4uxZsa9PBsM6sUeSAZG4eQ=",
        "cache": "force-cache"
      }
    ],
    "satelliteResources": {
      "ar": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.qrv5ddl0bw.wasm",
          "hash": "sha256-6v4MBm3R9aWsAsz+H5bi/7Cr/1SJgmUBfhfEZtCBd/4=",
          "cache": "force-cache"
        }
      ],
      "ca": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.2m6tijetzj.wasm",
          "hash": "sha256-umRrDP7DRUs2kRVjcK80omNHruPEKtz36CEQQgkh3NQ=",
          "cache": "force-cache"
        }
      ],
      "cs": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.e8okehttqy.wasm",
          "hash": "sha256-UobRRWHn1/2kZ5SMDrUJ/jdjxU7amwvUdrt7bbF4a7Q=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "Recurrents.Core.resources.wasm",
          "name": "Recurrents.Core.resources.3t4q445729.wasm",
          "hash": "sha256-KUFnXCiHId7moR4ith0F9kvd/A9vUZ/7N3Pgz7vhfho=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "Recurrents.Presentation.resources.wasm",
          "name": "Recurrents.Presentation.resources.gdqu4vfsuz.wasm",
          "hash": "sha256-BDEhVuggsLQKIUYRU22wI1pAvtzbV8sS3JGP6BLhJRI=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "Recurrents.UI.resources.wasm",
          "name": "Recurrents.UI.resources.4sx78z63d9.wasm",
          "hash": "sha256-PMVCqDuWb/KECIt1tHpWx+EYKpoNTDrwCd80wh4SjWk=",
          "cache": "force-cache"
        }
      ],
      "da": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.5uva4yt398.wasm",
          "hash": "sha256-U2S/a7tsZ22OZE6ym4keiw1mS6KPceyr+bom/9zGGw4=",
          "cache": "force-cache"
        }
      ],
      "de": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.4gdmwezj2y.wasm",
          "hash": "sha256-lPWAd/MZkCwMQTsAt1NWCZcPtQRMKk4YKUOl/NvhzdE=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "Recurrents.Core.resources.wasm",
          "name": "Recurrents.Core.resources.xu4q208szc.wasm",
          "hash": "sha256-GV1gTwWMu6EP6YseNUqV3RVnloai7kIfCqI3MfDcyFY=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "Recurrents.Presentation.resources.wasm",
          "name": "Recurrents.Presentation.resources.rpcv2qek1z.wasm",
          "hash": "sha256-4eOEI4yAH0mrGjitzT62WHpx6H6qJ2uh3EQxDlaMrRI=",
          "cache": "force-cache"
        },
        {
          "virtualPath": "Recurrents.UI.resources.wasm",
          "name": "Recurrents.UI.resources.t68gw2pwi8.wasm",
          "hash": "sha256-i3oYK4ZgnzyhkFQWdXI5cCNYl39mU05NOR/6OEl1CQA=",
          "cache": "force-cache"
        }
      ],
      "el": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.2u4upaxrtw.wasm",
          "hash": "sha256-+mS/IsLzshI8zrGkPkrbTidyHh5Ptqp97A5Vr4xB12Q=",
          "cache": "force-cache"
        }
      ],
      "es": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.3kmljsdska.wasm",
          "hash": "sha256-cxjfyvdfmaAIIJ0O6A2v/8e6yagysYpXF2OP34H8lfc=",
          "cache": "force-cache"
        }
      ],
      "fi": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.bpr1kny0sh.wasm",
          "hash": "sha256-gU0ZCxwKTTeyfuFEOYx1T/EedxLbPYpuTZkaU7Mg5OY=",
          "cache": "force-cache"
        }
      ],
      "fr": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.sf5n5gogxj.wasm",
          "hash": "sha256-uJ/KyDgpqgP+nw+ZHP80z8zv9fFcWaOo86KFRilQKdY=",
          "cache": "force-cache"
        }
      ],
      "he": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.rvs92q3k23.wasm",
          "hash": "sha256-dxSXZ3dpyXFWKMAlzq/nXSbBSkdXH+nUWvCcHer8N7M=",
          "cache": "force-cache"
        }
      ],
      "hi": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.xjdwgyvg1x.wasm",
          "hash": "sha256-YysZUlYMikHGftRA0T1SK/4LzMyBjJkB7yaCsZ41guI=",
          "cache": "force-cache"
        }
      ],
      "hr": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.4n5zp8hag4.wasm",
          "hash": "sha256-sI9CPDTotP3RpJa7mNuT8oFa1VxGG3yJ8CleLM1hD7Y=",
          "cache": "force-cache"
        }
      ],
      "hu": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.uojxdk14dx.wasm",
          "hash": "sha256-EhGtK20AbPjpcGmsrdTuZvsXS48pgAfxTWNuWoW/IhQ=",
          "cache": "force-cache"
        }
      ],
      "id": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.l0tvkmnojk.wasm",
          "hash": "sha256-pcD0ateT078FO+Xi5H3dXPYdcWtN4eBL3P/xYXlQYqg=",
          "cache": "force-cache"
        }
      ],
      "it": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.hgjah1oz5z.wasm",
          "hash": "sha256-ARaj60bGoZg4y/q226lZkaWO5akZB1YoXOzg9p2FHbw=",
          "cache": "force-cache"
        }
      ],
      "ja": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.pyqstz5cji.wasm",
          "hash": "sha256-f49eh5HGJfPGCLOBOFpT+Y0bzACuFYb/+SfrFAoojiY=",
          "cache": "force-cache"
        }
      ],
      "ko": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.hft27vwwp7.wasm",
          "hash": "sha256-g7uxaA6XAN78ym9TsZqrxUrGBJart3mhA0PtC9iNIIw=",
          "cache": "force-cache"
        }
      ],
      "ms": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.m0a0hkz13p.wasm",
          "hash": "sha256-StxSnHkyAZnZwmIMsbkQQjU/47eTJlQJo5tNfZzJ5vk=",
          "cache": "force-cache"
        }
      ],
      "nb": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.iidh1acw0u.wasm",
          "hash": "sha256-qifFhUp9F+Rtz4WrI7kHznKZ6J2IwptUwHUJKJVNaXY=",
          "cache": "force-cache"
        }
      ],
      "nl": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.rwydxmnobj.wasm",
          "hash": "sha256-+zrZPmYXAcgZLr0FOZ3SPdcUrFQOcAjkHimWnBnh47I=",
          "cache": "force-cache"
        }
      ],
      "pl": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.sfewxiiuro.wasm",
          "hash": "sha256-6AUGGsu6s8eYsp4dnKV8B+HoBF3KtAPhKJUlQn6JWSc=",
          "cache": "force-cache"
        }
      ],
      "pt-BR": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.ps9le0ks0r.wasm",
          "hash": "sha256-J80hI6ZRP87YMBriXCvDOagf2wgkVYHXz3dTLC4fPGo=",
          "cache": "force-cache"
        }
      ],
      "pt": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.n7pvs01rj6.wasm",
          "hash": "sha256-nQKxrMvYrWvE2eFCUsXNY67tBrVxtHaBMEh1bKlvX5c=",
          "cache": "force-cache"
        }
      ],
      "ro": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.dqe7oodihf.wasm",
          "hash": "sha256-q/FyjjAhAK2h0jA6aA/N9cX7Z9F3XUA6qDTccEp3fso=",
          "cache": "force-cache"
        }
      ],
      "ru": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.3c57absi9l.wasm",
          "hash": "sha256-PVNicA16EVyrAiMS2JV3xH3m44whfv2BC1tyiIOUR30=",
          "cache": "force-cache"
        }
      ],
      "sk": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.xllsfogdo5.wasm",
          "hash": "sha256-ZWsaYzimrmsKJ2X5DVNucrtqinXuYnmSaKZ66p16spU=",
          "cache": "force-cache"
        }
      ],
      "sv": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.7lsokl9w15.wasm",
          "hash": "sha256-uz427KvnkIQOWy7g5fWuDgzsAmpKQ7pM4C0TL6uDlhQ=",
          "cache": "force-cache"
        }
      ],
      "th": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.0no8vz17cc.wasm",
          "hash": "sha256-RBasOsf7k/rNbCBkOumLluXxPF2ThXmSJAnZMseZ+GM=",
          "cache": "force-cache"
        }
      ],
      "tr": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.f9brwakzkh.wasm",
          "hash": "sha256-PQbmNbIuM8K7jvp4et4FNH5iYF+DzPVdHpZpHWhuUag=",
          "cache": "force-cache"
        }
      ],
      "uk": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.fxt33s28ay.wasm",
          "hash": "sha256-vVI0V+KOHynJiKtY0nisia7H2pYUhRKOLYNikAPmogk=",
          "cache": "force-cache"
        }
      ],
      "vi": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.0v44grtrga.wasm",
          "hash": "sha256-ZCL2y4Ka5K3g2EGKrevP0ilJX9Dt3nwhJuM8m0bZ4XA=",
          "cache": "force-cache"
        }
      ],
      "zh-HK": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.qt480p9ov2.wasm",
          "hash": "sha256-bl4UWzchyagEwPH3sCfI0dxQqS8/mNISF/ccspJa/1Y=",
          "cache": "force-cache"
        }
      ],
      "zh-Hans": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.02k9avk89m.wasm",
          "hash": "sha256-yDMR1yYCWcJq41QbHNVt0uU9SDZt1BeWZ4Ca4M8vY/A=",
          "cache": "force-cache"
        }
      ],
      "zh-Hant": [
        {
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.7wlnmo3h6r.wasm",
          "hash": "sha256-l3S1K+HmeWo0WIpggrULduy12fbjG2QPISB1MYhKkvU=",
          "cache": "force-cache"
        }
      ]
    }
  },
  "debugLevel": 0,
  "linkerEnabled": true,
  "globalizationMode": "sharded",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Is_System_Dynamic_DynamicObject_Available": false,
        "Is_System_Dynamic_ExpandoObject_Available": false,
        "Uno.UI.EnableDynamicDataTemplateUpdate": false,
        "Uno.UI.EnableAlcAppSupport": false,
        "MVVMTOOLKIT_ENABLE_INOTIFYPROPERTYCHANGING_SUPPORT": true,
        "Microsoft.Extensions.DependencyInjection.VerifyOpenGenericServiceTrimmability": true,
        "System.ComponentModel.DefaultValueAttribute.IsSupported": false,
        "System.ComponentModel.Design.IDesignerHost.IsSupported": false,
        "System.ComponentModel.TypeConverter.EnableUnsafeBinaryFormatterInDesigntimeLicenseContextSerialization": false,
        "System.ComponentModel.TypeDescriptor.IsComObjectDescriptorSupported": false,
        "System.Data.DataSet.XmlSerializationIsSupported": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.ResourceManager.AllowCustomResourceTypes": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.CompilerServices.RuntimeFeature.IsDynamicCodeSupported": true,
        "System.Runtime.InteropServices.BuiltInComInterop.IsSupported": false,
        "System.Runtime.InteropServices.EnableConsumingManagedCodeFromNativeHosting": false,
        "System.Runtime.InteropServices.EnableCppCLIHostActivation": false,
        "System.Runtime.InteropServices.Marshalling.EnableGeneratedComInterfaceComImportInterop": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.StartupHookProvider.IsSupported": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "System.Threading.Thread.EnableAutoreleasePool": false,
        "Microsoft.Maui.RuntimeFeature.IsIVisualAssemblyScanningEnabled": false,
        "Microsoft.Maui.RuntimeFeature.IsShellSearchResultsRendererDisplayMemberNameSupported": false,
        "Microsoft.Maui.RuntimeFeature.IsQueryPropertyAttributeSupported": false,
        "Microsoft.Maui.RuntimeFeature.IsImplicitCastOperatorsUsageViaReflectionSupported": false,
        "Microsoft.Maui.RuntimeFeature.AreBindingInterceptorsSupported": true,
        "Microsoft.Maui.RuntimeFeature.IsXamlCBindingWithSourceCompilationEnabled": true,
        "Microsoft.Maui.RuntimeFeature.IsHybridWebViewSupported": false,
        "Microsoft.Maui.RuntimeFeature.EnableDiagnostics": false,
        "Microsoft.Maui.RuntimeFeature.EnableMauiAspire": false
      }
    }
  }
}/*json-end*/);export{gt as default,ft as dotnet,mt as exit};
