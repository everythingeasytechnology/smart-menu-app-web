globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { a as toEventHandler, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-11-30T08:58:20.159Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-11-30T08:58:20.159Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/smart-menu-splash-icon.png": {
		"type": "image/png",
		"etag": "\"448b-GbU2QKle/cLMx/wg8+pNDTgbtcQ\"",
		"mtime": "2026-11-30T08:58:20.159Z",
		"size": 17547,
		"path": "../public/smart-menu-splash-icon.png"
	},
	"/smart-menu-logo.png": {
		"type": "image/png",
		"etag": "\"1d477-7dCTEDI/7BxhD/tWJXKEngRQmWU\"",
		"mtime": "2026-11-30T08:58:20.159Z",
		"size": 119927,
		"path": "../public/smart-menu-logo.png"
	},
	"/assets/ArrowLeftOutlined-BudUeGHY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ead3-0ExZhNRs+2UD7hb0Hc0HVj39uWQ\"",
		"mtime": "2026-11-30T08:58:19.934Z",
		"size": 60115,
		"path": "../public/assets/ArrowLeftOutlined-BudUeGHY.js"
	},
	"/smart-menu-splash.png": {
		"type": "image/png",
		"etag": "\"36c06-xJnVgQUwqw1NB+EivOvrg/rfKOw\"",
		"mtime": "2026-11-30T08:58:20.160Z",
		"size": 224262,
		"path": "../public/smart-menu-splash.png"
	},
	"/assets/_tableId-DN3vndGm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2605-S2WoiXWxT3tjR/Xt70fZWgPQZDs\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 9733,
		"path": "../public/assets/_tableId-DN3vndGm.js"
	},
	"/assets/QtyStepper-GCtsxToj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d823-UWHQhyBDTL6N29xXfsivoZ03VxE\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 55331,
		"path": "../public/assets/QtyStepper-GCtsxToj.js"
	},
	"/assets/_tableId-DPhK7qCc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d5b-xgsN6Hfsg9gzux7eP9CM5WI6K6Q\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 11611,
		"path": "../public/assets/_tableId-DPhK7qCc.js"
	},
	"/assets/cart-DEiNrjsL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"390-mozfQ+eczGfsdzuz91fKZHyzPG8\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 912,
		"path": "../public/assets/cart-DEiNrjsL.js"
	},
	"/assets/cart-context-hqWuYLCs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3087-61PrCnHByk76tSkMGGCC0L5LV/s\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 12423,
		"path": "../public/assets/cart-context-hqWuYLCs.js"
	},
	"/assets/ContextIsolator-vl0pZXob.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16849-IDANcC+9IeQlTyNbEYnDUeCLSR4\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 92233,
		"path": "../public/assets/ContextIsolator-vl0pZXob.js"
	},
	"/assets/_tableId-XfYBgfRS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf4b-trRGPOkgyUCav+p6X0rVZ4ro2js\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 48971,
		"path": "../public/assets/_tableId-XfYBgfRS.js"
	},
	"/assets/SizeContext-qJysenGP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e01e-Yjfv7HyboCVK+mhC7c1CYXCgb2A\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 253982,
		"path": "../public/assets/SizeContext-qJysenGP.js"
	},
	"/assets/coupons-y-bw8XGz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42e4-W/NXHsVJrTFs+7vkfsExqYGxaG0\"",
		"mtime": "2026-11-30T08:58:19.936Z",
		"size": 17124,
		"path": "../public/assets/coupons-y-bw8XGz.js"
	},
	"/assets/index-ConoYWZG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3ce-QeQF8XDi+JTgNrOvXYmm2oT7O/I\"",
		"mtime": "2026-11-30T08:58:19.934Z",
		"size": 62414,
		"path": "../public/assets/index-ConoYWZG.js"
	},
	"/assets/rolldown-runtime-CbXtAM7H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24d-+aXgvbJ1Wwcp2A8AXKIBByksYC8\"",
		"mtime": "2026-11-30T08:58:19.936Z",
		"size": 589,
		"path": "../public/assets/rolldown-runtime-CbXtAM7H.js"
	},
	"/assets/config-provider-D4YUV7HS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8173-412K/DkP23g5Hx2Cdfz418l+1FE\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 33139,
		"path": "../public/assets/config-provider-D4YUV7HS.js"
	},
	"/assets/preload-helper-BtR4z4r8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db3c-Y43nyCDE8OEJUP1u+7+EhntchFs\"",
		"mtime": "2026-11-30T08:58:19.936Z",
		"size": 56124,
		"path": "../public/assets/preload-helper-BtR4z4r8.js"
	},
	"/assets/styles-jqzXXWyb.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"140ad-6rQHCZCbrxAepgnOh7OQlxoqwB4\"",
		"mtime": "2026-11-30T08:58:19.936Z",
		"size": 82093,
		"path": "../public/assets/styles-jqzXXWyb.css"
	},
	"/assets/cart-lJFpphBC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14ac9-3NnFEqgjOQPasChfHKeIrCvQbHY\"",
		"mtime": "2026-11-30T08:58:19.935Z",
		"size": 84681,
		"path": "../public/assets/cart-lJFpphBC.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_bQJtI9 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_bQJtI9
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
