import { r as __exportAll } from "../_runtime.mjs";
import { An as handleCallbackErrors, Ar as debug$1, At as severityLevelFromString, Cr as isObjectLike, Dn as startSpanManual, Dr as getFramesFromEvent, Dt as _INTERNAL_copyFlagsFromScopeToEvent, En as startSpan, Er as isThenable, Et as _INTERNAL_addFeatureFlagToActiveSpan, Fn as forEachEnvelopeItem, Ft as addBreadcrumb, Jn as dsnFromString, Jt as getEnvelopeEndpointWithUrlEncodedAuth, Mr as GLOBAL_OBJ, Nn as createEnvelope, Nr as DEBUG_BUILD, Or as CONSOLE_LEVELS, Ot as _INTERNAL_insertFlagToScope, Qn as SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, Sr as isError, Tr as isPrimitive, Wt as _INTERNAL_captureLog, Xn as setHttpStatus, Zn as SEMANTIC_ATTRIBUTE_SENTRY_OP, Zt as captureException, fr as safeJoin, gr as normalize, hr as truncate, jn as hasSpanStreamingEnabled, jt as addConsoleInstrumentationHandler, mr as stringify, nr as getCurrentScope, or as withScope, qt as defineIntegration, tr as getClient, ur as addExceptionMechanism, wr as isPlainObject, yr as setSkipNormalizationHint } from "./@sentry/browser+[...].mjs";
//#region node_modules/@sentry/core/build/esm/utils/debounce.js
function debounce(func, wait, options) {
	let callbackReturnValue;
	let timerId;
	let maxTimerId;
	const maxWait = options?.maxWait ? Math.max(options.maxWait, wait) : 0;
	const setTimeoutImpl = options?.setTimeoutImpl || setTimeout;
	function invokeFunc() {
		cancelTimers();
		callbackReturnValue = func();
		return callbackReturnValue;
	}
	function cancelTimers() {
		timerId !== void 0 && clearTimeout(timerId);
		maxTimerId !== void 0 && clearTimeout(maxTimerId);
		timerId = maxTimerId = void 0;
	}
	function flush() {
		if (timerId !== void 0 || maxTimerId !== void 0) return invokeFunc();
		return callbackReturnValue;
	}
	function debounced() {
		if (timerId) clearTimeout(timerId);
		timerId = setTimeoutImpl(invokeFunc, wait);
		if (maxWait && maxTimerId === void 0) maxTimerId = setTimeoutImpl(invokeFunc, maxWait);
		return callbackReturnValue;
	}
	debounced.cancel = cancelTimers;
	debounced.flush = flush;
	return debounced;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/bindScopeToEmitter.js
var ADD_LISTENER_METHODS = [
	"addListener",
	"on",
	"once",
	"prependListener",
	"prependOnceListener",
	"addEventListener"
];
var REMOVE_LISTENER_METHODS = [
	"removeListener",
	"off",
	"removeEventListener"
];
var SCOPE_BOUND_LISTENERS = /* @__PURE__ */ Symbol("SentryScopeBoundListeners");
var registeringWrapper;
function isReentrantWrapperRegistration(listener) {
	return registeringWrapper !== void 0 && (listener === registeringWrapper || listener.listener === registeringWrapper);
}
function bindScopeToEmitter(emitter, scope = getCurrentScope()) {
	const ee = emitter;
	if (getPatchMap(ee)) return emitter;
	createPatchMap(ee);
	for (const methodName of ADD_LISTENER_METHODS) {
		if (typeof ee[methodName] !== "function") continue;
		ee[methodName] = patchAddListener(ee, ee[methodName], scope);
	}
	for (const methodName of REMOVE_LISTENER_METHODS) {
		if (typeof ee[methodName] !== "function") continue;
		ee[methodName] = patchRemoveListener(ee, ee[methodName]);
	}
	if (typeof ee.removeAllListeners === "function") ee.removeAllListeners = patchRemoveAllListeners(ee, ee.removeAllListeners);
	return emitter;
}
function bindListenerToScope(listener, scope) {
	return function(...args) {
		return withScope(scope, () => listener.apply(this, args));
	};
}
function isBoundListener(listener) {
	return typeof listener === "function";
}
function patchAddListener(ee, original, scope) {
	return function(...args) {
		const event = args[0];
		const listener = args[1];
		const rest = args.slice(2);
		if (!isBoundListener(listener) || isReentrantWrapperRegistration(listener)) return original.apply(this, args);
		const map = getPatchMap(ee) || createPatchMap(ee);
		let listeners = map.get(event);
		if (!listeners) {
			listeners = /* @__PURE__ */ new WeakMap();
			map.set(event, listeners);
		}
		let boundListener = listeners.get(listener);
		if (!boundListener) {
			boundListener = bindListenerToScope(listener, scope);
			listeners.set(listener, boundListener);
		}
		const previous = registeringWrapper;
		registeringWrapper = boundListener;
		try {
			return original.call(this, event, boundListener, ...rest);
		} finally {
			registeringWrapper = previous;
		}
	};
}
function patchRemoveListener(ee, original) {
	return function(...args) {
		const event = args[0];
		const listener = args[1];
		const rest = args.slice(2);
		const boundListener = isBoundListener(listener) ? getPatchMap(ee)?.get(event)?.get(listener) : void 0;
		if (!boundListener) return original.apply(this, args);
		return original.call(this, event, boundListener, ...rest);
	};
}
function patchRemoveAllListeners(ee, original) {
	return function(...args) {
		const map = getPatchMap(ee);
		if (map) if (args.length === 0) createPatchMap(ee);
		else {
			const event = args[0];
			map.delete(event);
		}
		return original.apply(this, args);
	};
}
function createPatchMap(ee) {
	const map = /* @__PURE__ */ new Map();
	ee[SCOPE_BOUND_LISTENERS] = map;
	return map;
}
function getPatchMap(ee) {
	return ee[SCOPE_BOUND_LISTENERS];
}
//#endregion
//#region node_modules/@sentry/core/build/esm/transports/multiplexed.js
var MULTIPLEXED_TRANSPORT_EXTRA_KEY = "MULTIPLEXED_TRANSPORT_EXTRA_KEY";
function eventFromEnvelope(env, types) {
	let event;
	forEachEnvelopeItem(env, (item, type) => {
		if (types.includes(type)) event = Array.isArray(item) ? item[1] : void 0;
		return !!event;
	});
	return event;
}
function makeOverrideReleaseTransport(createTransport, release) {
	return (options) => {
		const transport = createTransport(options);
		return {
			...transport,
			send: async (envelope) => {
				const event = eventFromEnvelope(envelope, [
					"event",
					"transaction",
					"profile",
					"replay_event"
				]);
				if (event) event.release = release;
				return transport.send(envelope);
			}
		};
	};
}
function overrideDsn(envelope, dsn) {
	return createEnvelope(dsn ? {
		...envelope[0],
		dsn
	} : envelope[0], envelope[1]);
}
function makeMultiplexedTransport(createTransport, matcher) {
	return (options) => {
		const fallbackTransport = createTransport(options);
		const otherTransports = /* @__PURE__ */ new Map();
		const actualMatcher = matcher || ((args) => {
			const event = args.getEvent();
			if (event?.extra?.["MULTIPLEXED_TRANSPORT_EXTRA_KEY"] && Array.isArray(event.extra["MULTIPLEXED_TRANSPORT_EXTRA_KEY"])) return event.extra["MULTIPLEXED_TRANSPORT_EXTRA_KEY"];
			return [];
		});
		function getTransport(dsn, release) {
			const key = release ? `${dsn}:${release}` : dsn;
			let transport = otherTransports.get(key);
			if (!transport) {
				const validatedDsn = dsnFromString(dsn);
				if (!validatedDsn) return;
				const url = getEnvelopeEndpointWithUrlEncodedAuth(validatedDsn, options.tunnel);
				transport = release ? makeOverrideReleaseTransport(createTransport, release)({
					...options,
					url
				}) : createTransport({
					...options,
					url
				});
				otherTransports.set(key, transport);
			}
			return [dsn, transport];
		}
		async function send(envelope) {
			function getEvent(types) {
				return eventFromEnvelope(envelope, types?.length ? types : ["event"]);
			}
			const transports = actualMatcher({
				envelope,
				getEvent
			}).map((result) => {
				if (typeof result === "string") return getTransport(result, void 0);
				else return getTransport(result.dsn, result.release);
			}).filter((t) => !!t);
			const transportsWithFallback = transports.length ? transports : [["", fallbackTransport]];
			return (await Promise.all(transportsWithFallback.map(([dsn, transport]) => transport.send(overrideDsn(envelope, dsn)))))[0];
		}
		async function flush(timeout) {
			const allTransports = [...otherTransports.values(), fallbackTransport];
			return (await Promise.all(allTransports.map((transport) => transport.flush(timeout)))).every((r) => r);
		}
		return {
			send,
			flush
		};
	};
}
//#endregion
//#region node_modules/@sentry/core/build/esm/utils/parameterize.js
function parameterize(strings, ...values) {
	const formatted = new String(String.raw(strings, ...values));
	formatted.__sentry_template_string__ = strings.join("\0").replace(/%/g, "%%").replace(/\0/g, "%s");
	formatted.__sentry_template_values__ = values;
	return formatted;
}
var fmt = parameterize;
//#endregion
//#region node_modules/@sentry/core/build/esm/metadata.js
var filenameMetadataMap = /* @__PURE__ */ new Map();
var parsedStacks = /* @__PURE__ */ new Set();
function ensureMetadataStacksAreParsed(parser) {
	if (!GLOBAL_OBJ._sentryModuleMetadata) return;
	for (const stack of Object.keys(GLOBAL_OBJ._sentryModuleMetadata)) {
		const metadata = GLOBAL_OBJ._sentryModuleMetadata[stack];
		if (parsedStacks.has(stack)) continue;
		parsedStacks.add(stack);
		const frames = parser(stack);
		for (const frame of frames.reverse()) if (frame.filename) {
			filenameMetadataMap.set(frame.filename, metadata);
			break;
		}
	}
}
function getMetadataForUrl(parser, filename) {
	ensureMetadataStacksAreParsed(parser);
	return filenameMetadataMap.get(filename);
}
function addMetadataToStackFrames(parser, event) {
	event.exception?.values?.forEach((exception) => {
		exception.stacktrace?.frames?.forEach((frame) => {
			if (!frame.filename || frame.module_metadata) return;
			const metadata = getMetadataForUrl(parser, frame.filename);
			if (metadata) frame.module_metadata = metadata;
		});
	});
}
function stripMetadataFromStackFrames(event) {
	event.exception?.values?.forEach((exception) => {
		exception.stacktrace?.frames?.forEach((frame) => {
			delete frame.module_metadata;
		});
	});
}
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/moduleMetadata.js
var moduleMetadataIntegration = defineIntegration(() => {
	return {
		name: "ModuleMetadata",
		setup(client) {
			client.on("beforeEnvelope", (envelope) => {
				forEachEnvelopeItem(envelope, (item, type) => {
					if (type === "event") {
						const event = Array.isArray(item) ? item[1] : void 0;
						if (event) {
							stripMetadataFromStackFrames(event);
							item[1] = event;
						}
					}
				});
			});
			client.on("applyFrameMetadata", (event) => {
				if (event.type) return;
				const stackParser = client.getOptions().stackParser;
				addMetadataToStackFrames(stackParser, event);
			});
		}
	};
});
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/captureconsole.js
var INTEGRATION_NAME$5 = "CaptureConsole";
var _captureConsoleIntegration = ((options = {}) => {
	const levels = options.levels || CONSOLE_LEVELS;
	const handled = options.handled ?? true;
	return {
		name: INTEGRATION_NAME$5,
		setup(client) {
			if (!("console" in GLOBAL_OBJ)) return;
			addConsoleInstrumentationHandler(({ args, level }) => {
				if (getClient() !== client || !levels.includes(level)) return;
				consoleHandler(args, level, handled);
			});
		}
	};
});
var captureConsoleIntegration = defineIntegration(_captureConsoleIntegration);
function consoleHandler(args, level, handled) {
	const severityLevel = severityLevelFromString(level);
	const syntheticException = /* @__PURE__ */ new Error();
	const captureContext = {
		level: severityLevelFromString(level),
		extra: { arguments: args }
	};
	withScope((scope) => {
		scope.addEventProcessor((event) => {
			event.logger = "console";
			addExceptionMechanism(event, {
				handled,
				type: "auto.core.capture_console"
			});
			return event;
		});
		if (level === "assert") {
			if (!args[0]) {
				const message2 = `Assertion failed: ${safeJoin(args.slice(1), " ") || "console.assert"}`;
				scope.setExtra("arguments", args.slice(1));
				scope.captureMessage(message2, severityLevel, {
					captureContext,
					syntheticException
				});
			}
			return;
		}
		const error = args.find((arg) => arg instanceof Error);
		if (error) {
			captureException(error, captureContext);
			return;
		}
		const message = safeJoin(args, " ");
		scope.captureMessage(message, severityLevel, {
			captureContext,
			syntheticException
		});
	});
}
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/extraerrordata.js
var INTEGRATION_NAME$4 = "ExtraErrorData";
var _extraErrorDataIntegration = ((options = {}) => {
	const { depth = 3, captureErrorCause = true } = options;
	return {
		name: INTEGRATION_NAME$4,
		processEvent(event, hint, client) {
			const { maxValueLength } = client.getOptions();
			return _enhanceEventWithErrorData(event, hint, depth, captureErrorCause, maxValueLength);
		}
	};
});
var extraErrorDataIntegration = defineIntegration(_extraErrorDataIntegration);
function _enhanceEventWithErrorData(event, hint = {}, depth, captureErrorCause, maxValueLength) {
	if (!hint.originalException || !isError(hint.originalException)) return event;
	const exceptionName = hint.originalException.name || hint.originalException.constructor.name;
	const errorData = _extractErrorData(hint.originalException, captureErrorCause, maxValueLength);
	if (errorData) {
		const contexts = { ...event.contexts };
		const normalizedErrorData = normalize(errorData, depth);
		if (isPlainObject(normalizedErrorData)) {
			setSkipNormalizationHint(normalizedErrorData);
			contexts[exceptionName] = normalizedErrorData;
		}
		return {
			...event,
			contexts
		};
	}
	return event;
}
function _extractErrorData(error, captureErrorCause, maxValueLength) {
	try {
		const nativeKeys = [
			"name",
			"message",
			"stack",
			"line",
			"column",
			"fileName",
			"lineNumber",
			"columnNumber",
			"toJSON"
		];
		const extraErrorInfo = {};
		for (const key of Object.keys(error)) {
			if (nativeKeys.indexOf(key) !== -1) continue;
			const value = error[key];
			extraErrorInfo[key] = isError(value) || typeof value === "string" ? maxValueLength ? truncate(`${value}`, maxValueLength) : `${value}` : value;
		}
		if (captureErrorCause && error.cause !== void 0) if (isError(error.cause)) extraErrorInfo.cause = { [error.cause.name || error.cause.constructor.name]: _extractErrorData(error.cause, false, maxValueLength) };
		else extraErrorInfo.cause = error.cause;
		if (typeof error.toJSON === "function") {
			const serializedError = error.toJSON();
			for (const key of Object.keys(serializedError)) {
				const value = serializedError[key];
				extraErrorInfo[key] = isError(value) ? value.toString() : value;
			}
		}
		return extraErrorInfo;
	} catch (oO) {
		DEBUG_BUILD && debug$1.error("Unable to extract extra data from the Error object:", oO);
	}
	return null;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/utils/path.js
function normalizeArray(parts, allowAboveRoot) {
	let up = 0;
	for (let i = parts.length - 1; i >= 0; i--) {
		const last = parts[i];
		if (last === ".") parts.splice(i, 1);
		else if (last === "..") {
			parts.splice(i, 1);
			up++;
		} else if (up) {
			parts.splice(i, 1);
			up--;
		}
	}
	if (allowAboveRoot) for (; up--;) parts.unshift("..");
	return parts;
}
var splitPathRe = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;
function splitPath(filename) {
	const truncated = filename.length > 1024 ? `<truncated>${filename.slice(-1024)}` : filename;
	const parts = splitPathRe.exec(truncated);
	return parts ? parts.slice(1) : [];
}
function resolve(...args) {
	let resolvedPath = "";
	let resolvedAbsolute = false;
	for (let i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
		const path = i >= 0 ? args[i] : "/";
		if (!path) continue;
		resolvedPath = `${path}/${resolvedPath}`;
		resolvedAbsolute = path.charAt(0) === "/";
	}
	resolvedPath = normalizeArray(resolvedPath.split("/").filter((p) => !!p), !resolvedAbsolute).join("/");
	return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
}
function trim(arr) {
	let start = 0;
	for (; start < arr.length; start++) if (arr[start] !== "") break;
	let end = arr.length - 1;
	for (; end >= 0; end--) if (arr[end] !== "") break;
	if (start > end) return [];
	return arr.slice(start, end - start + 1);
}
function relative(from, to) {
	from = resolve(from).slice(1);
	to = resolve(to).slice(1);
	const fromParts = trim(from.split("/"));
	const toParts = trim(to.split("/"));
	const length = Math.min(fromParts.length, toParts.length);
	let samePartsLength = length;
	for (let i = 0; i < length; i++) if (fromParts[i] !== toParts[i]) {
		samePartsLength = i;
		break;
	}
	let outputParts = [];
	for (let i = samePartsLength; i < fromParts.length; i++) outputParts.push("..");
	outputParts = outputParts.concat(toParts.slice(samePartsLength));
	return outputParts.join("/");
}
function basename(path, ext) {
	let f = splitPath(path)[2] || "";
	if (ext && f.slice(ext.length * -1) === ext) f = f.slice(0, f.length - ext.length);
	return f;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/rewriteframes.js
var INTEGRATION_NAME$3 = "RewriteFrames";
var rewriteFramesIntegration = defineIntegration((options = {}) => {
	const root = options.root;
	const prefix = options.prefix || "app:///";
	const isBrowser = "window" in GLOBAL_OBJ && !!GLOBAL_OBJ.window;
	const iteratee = options.iteratee || generateIteratee({
		isBrowser,
		root,
		prefix
	});
	function _processExceptionsEvent(event) {
		try {
			return {
				...event,
				exception: {
					...event.exception,
					values: event.exception.values.map((value) => ({
						...value,
						...value.stacktrace && { stacktrace: _processStacktrace(value.stacktrace) }
					}))
				}
			};
		} catch {
			return event;
		}
	}
	function _processStacktrace(stacktrace) {
		return {
			...stacktrace,
			frames: stacktrace?.frames?.map((f) => iteratee(f))
		};
	}
	return {
		name: INTEGRATION_NAME$3,
		processEvent(originalEvent) {
			let processedEvent = originalEvent;
			if (originalEvent.exception && Array.isArray(originalEvent.exception.values)) processedEvent = _processExceptionsEvent(processedEvent);
			return processedEvent;
		}
	};
});
function generateIteratee({ isBrowser, root, prefix }) {
	return (frame) => {
		if (!frame.filename) return frame;
		const isWindowsFrame = /^[a-zA-Z]:\\/.test(frame.filename) || frame.filename.includes("\\") && !frame.filename.includes("/");
		const startsWithSlash = /^\//.test(frame.filename);
		if (isBrowser) {
			if (root) {
				const oldFilename = frame.filename;
				if (oldFilename.indexOf(root) === 0) frame.filename = oldFilename.replace(root, prefix);
			}
		} else if (isWindowsFrame || startsWithSlash) {
			const filename = isWindowsFrame ? frame.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : frame.filename;
			frame.filename = `${prefix}${root ? relative(root, filename) : basename(filename)}`;
		}
		return frame;
	};
}
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/supabase.js
var AUTH_OPERATIONS_TO_INSTRUMENT = [
	"reauthenticate",
	"signInAnonymously",
	"signInWithOAuth",
	"signInWithIdToken",
	"signInWithOtp",
	"signInWithPassword",
	"signInWithSSO",
	"signOut",
	"signUp",
	"verifyOtp"
];
var AUTH_ADMIN_OPERATIONS_TO_INSTRUMENT = [
	"createUser",
	"deleteUser",
	"listUsers",
	"getUserById",
	"updateUserById",
	"inviteUserByEmail"
];
var FILTER_MAPPINGS = {
	eq: "eq",
	neq: "neq",
	gt: "gt",
	gte: "gte",
	lt: "lt",
	lte: "lte",
	like: "like",
	"like(all)": "likeAllOf",
	"like(any)": "likeAnyOf",
	ilike: "ilike",
	"ilike(all)": "ilikeAllOf",
	"ilike(any)": "ilikeAnyOf",
	is: "is",
	in: "in",
	cs: "contains",
	cd: "containedBy",
	sr: "rangeGt",
	nxl: "rangeGte",
	sl: "rangeLt",
	nxr: "rangeLte",
	adj: "rangeAdjacent",
	ov: "overlaps",
	fts: "",
	plfts: "plain",
	phfts: "phrase",
	wfts: "websearch",
	not: "not"
};
var DB_OPERATIONS_TO_INSTRUMENT = [
	"select",
	"insert",
	"upsert",
	"update",
	"delete"
];
function markAsInstrumented(fn) {
	try {
		fn.__SENTRY_INSTRUMENTED__ = true;
	} catch {}
}
function isInstrumented(fn) {
	try {
		return fn.__SENTRY_INSTRUMENTED__;
	} catch {
		return false;
	}
}
function getMutationBodyPayloadForTelemetry(rawBody, plainBody) {
	if (Object.keys(plainBody).length > 0) return plainBody;
	if (Array.isArray(rawBody) && rawBody.length > 0) return rawBody;
}
function hasMutationBodyForDescription(rawBody, plainBody) {
	return getMutationBodyPayloadForTelemetry(rawBody, plainBody) !== void 0;
}
function extractOperation(method, headers = {}) {
	switch (method) {
		case "GET": return "select";
		case "POST": if (headers["Prefer"]?.includes("resolution=")) return "upsert";
		else return "insert";
		case "PATCH": return "update";
		case "DELETE": return "delete";
		default: return "<unknown-op>";
	}
}
function translateFiltersIntoMethods(key, query) {
	if (query === "" || query === "*") return "select(*)";
	if (key === "select") return `select(${query})`;
	if (key === "or" || key.endsWith(".or")) return `${key}${query}`;
	const [filter, ...value] = query.split(".");
	let method;
	if (filter?.startsWith("fts")) method = "textSearch";
	else if (filter?.startsWith("plfts")) method = "textSearch[plain]";
	else if (filter?.startsWith("phfts")) method = "textSearch[phrase]";
	else if (filter?.startsWith("wfts")) method = "textSearch[websearch]";
	else method = filter && FILTER_MAPPINGS[filter] || "filter";
	return `${method}(${key}, ${value.join(".")})`;
}
function instrumentAuthOperation(operation, isAdmin = false) {
	return new Proxy(operation, { apply(target, thisArg, argumentsList) {
		return startSpan({
			name: `auth ${isAdmin ? "(admin) " : ""}${operation.name}`,
			attributes: {
				[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.supabase",
				[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "db",
				"db.system": "postgresql",
				"db.operation": `auth.${isAdmin ? "admin." : ""}${operation.name}`
			}
		}, (span) => {
			return Reflect.apply(target, thisArg, argumentsList).then((res) => {
				if (isObjectLike(res) && "error" in res && res.error) {
					span.setStatus({ code: 2 });
					captureException(res.error, { mechanism: {
						handled: false,
						type: "auto.db.supabase.auth"
					} });
				} else span.setStatus({ code: 1 });
				span.end();
				return res;
			}).catch((err) => {
				span.setStatus({ code: 2 });
				span.end();
				captureException(err, { mechanism: {
					handled: false,
					type: "auto.db.supabase.auth"
				} });
				throw err;
			}).then(...argumentsList);
		});
	} });
}
function instrumentSupabaseAuthClient(supabaseClientInstance) {
	const auth = supabaseClientInstance.auth;
	if (!auth || isInstrumented(supabaseClientInstance.auth)) return;
	for (const operation of AUTH_OPERATIONS_TO_INSTRUMENT) {
		const authOperation = auth[operation];
		if (!authOperation) continue;
		if (typeof supabaseClientInstance.auth[operation] === "function") supabaseClientInstance.auth[operation] = instrumentAuthOperation(authOperation);
	}
	for (const operation of AUTH_ADMIN_OPERATIONS_TO_INSTRUMENT) {
		const authOperation = auth.admin[operation];
		if (!authOperation) continue;
		if (typeof supabaseClientInstance.auth.admin[operation] === "function") supabaseClientInstance.auth.admin[operation] = instrumentAuthOperation(authOperation, true);
	}
	markAsInstrumented(supabaseClientInstance.auth);
}
function instrumentSupabaseClientConstructor(SupabaseClient, _options) {
	if (isInstrumented(SupabaseClient.prototype.from)) return;
	SupabaseClient.prototype.from = new Proxy(SupabaseClient.prototype.from, { apply(target, thisArg, argumentsList) {
		const rv = Reflect.apply(target, thisArg, argumentsList);
		const PostgRESTQueryBuilder = rv.constructor;
		instrumentPostgRESTQueryBuilder(PostgRESTQueryBuilder, _options);
		return rv;
	} });
	markAsInstrumented(SupabaseClient.prototype.from);
}
function instrumentPostgRESTFilterBuilder(PostgRESTFilterBuilder, _options) {
	if (isInstrumented(PostgRESTFilterBuilder.prototype.then)) return;
	PostgRESTFilterBuilder.prototype.then = new Proxy(PostgRESTFilterBuilder.prototype.then, { apply(target, thisArg, argumentsList) {
		const operations = DB_OPERATIONS_TO_INSTRUMENT;
		const typedThis = thisArg;
		const operation = extractOperation(typedThis.method, typedThis.headers);
		if (!operations.includes(operation)) return Reflect.apply(target, thisArg, argumentsList);
		if (!typedThis?.url?.pathname || typeof typedThis.url.pathname !== "string") return Reflect.apply(target, thisArg, argumentsList);
		const pathParts = typedThis.url.pathname.split("/");
		const table = pathParts.length > 0 ? pathParts[pathParts.length - 1] : "";
		const queryItems = [];
		for (const [key, value] of typedThis.url.searchParams.entries()) queryItems.push(translateFiltersIntoMethods(key, value));
		const body = /* @__PURE__ */ Object.create(null);
		if (isPlainObject(typedThis.body)) for (const [key, value] of Object.entries(typedThis.body)) body[key] = value;
		const client = getClient();
		const shouldSendData = _options.sendOperationData ?? client?.getDataCollectionOptions().databaseQueryData === true;
		const bodyPayload = getMutationBodyPayloadForTelemetry(typedThis.body, body);
		const mutationPart = operation === "select" ? "" : `${operation}${hasMutationBodyForDescription(typedThis.body, body) ? "(...) " : ""}`;
		const queryPart = shouldSendData ? queryItems.join(" ") : queryItems.length > 0 ? "[redacted]" : "";
		const descriptionMiddle = [mutationPart.trimEnd(), queryPart].filter(Boolean).join(" ");
		const description = descriptionMiddle ? `${descriptionMiddle} from(${table})` : `from(${table})`;
		const attributes = {
			"db.table": table,
			"db.schema": typedThis.schema,
			"db.url": typedThis.url.origin,
			"db.sdk": typedThis.headers["X-Client-Info"],
			"db.system": "postgresql",
			"db.operation": operation,
			[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.supabase",
			[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "db"
		};
		if (queryItems.length && shouldSendData) attributes["db.query"] = queryItems;
		if (bodyPayload !== void 0 && shouldSendData) attributes["db.body"] = bodyPayload;
		return startSpan({
			name: description,
			attributes
		}, (span) => {
			return Reflect.apply(target, thisArg, []).then((res) => {
				if (span) {
					if (res && typeof res === "object" && "status" in res) setHttpStatus(span, res.status || 500);
					span.end();
				}
				if (res?.error) {
					const err = new Error(res.error.message);
					if (res.error.code) err.code = res.error.code;
					if (res.error.details) err.details = res.error.details;
					const supabaseContext = {};
					if (queryItems.length && shouldSendData) supabaseContext.query = queryItems;
					if (bodyPayload !== void 0 && shouldSendData) supabaseContext.body = bodyPayload;
					captureException(err, (scope) => {
						scope.addEventProcessor((e) => {
							addExceptionMechanism(e, {
								handled: false,
								type: "auto.db.supabase.postgres"
							});
							return e;
						});
						scope.setContext("supabase", supabaseContext);
						return scope;
					});
				}
				const breadcrumb = {
					type: "supabase",
					category: `db.${operation}`,
					message: description
				};
				const data = {};
				if (queryItems.length && shouldSendData) data.query = queryItems;
				if (bodyPayload !== void 0 && shouldSendData) data.body = bodyPayload;
				if (Object.keys(data).length) breadcrumb.data = data;
				addBreadcrumb(breadcrumb);
				return res;
			}, (err) => {
				if (span) {
					setHttpStatus(span, 500);
					span.end();
				}
				throw err;
			}).then(...argumentsList);
		});
	} });
	markAsInstrumented(PostgRESTFilterBuilder.prototype.then);
}
function instrumentPostgRESTQueryBuilder(PostgRESTQueryBuilder, _options) {
	for (const operation of DB_OPERATIONS_TO_INSTRUMENT) {
		if (isInstrumented(PostgRESTQueryBuilder.prototype[operation])) continue;
		PostgRESTQueryBuilder.prototype[operation] = new Proxy(PostgRESTQueryBuilder.prototype[operation], { apply(target, thisArg, argumentsList) {
			const rv = Reflect.apply(target, thisArg, argumentsList);
			const PostgRESTFilterBuilder = rv.constructor;
			DEBUG_BUILD && debug$1.log(`Instrumenting ${operation} operation's PostgRESTFilterBuilder`);
			instrumentPostgRESTFilterBuilder(PostgRESTFilterBuilder, _options);
			return rv;
		} });
		markAsInstrumented(PostgRESTQueryBuilder.prototype[operation]);
	}
}
var instrumentSupabaseClient = (supabaseClient, options = {}) => {
	if (!supabaseClient) {
		DEBUG_BUILD && debug$1.warn("Supabase integration was not installed because no Supabase client was provided.");
		return;
	}
	instrumentSupabaseClientConstructor(supabaseClient.constructor === Function ? supabaseClient : supabaseClient.constructor, options);
	instrumentSupabaseAuthClient(supabaseClient);
};
var INTEGRATION_NAME$2 = "Supabase";
var _supabaseIntegration = ((supabaseClient, options) => {
	return {
		setupOnce() {
			instrumentSupabaseClient(supabaseClient, options);
		},
		name: INTEGRATION_NAME$2
	};
});
var supabaseIntegration = defineIntegration((options) => {
	return _supabaseIntegration(options.supabaseClient, { sendOperationData: options.sendOperationData });
});
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/zoderrors.js
var DEFAULT_LIMIT = 10;
var INTEGRATION_NAME$1 = "ZodErrors";
function originalExceptionIsZodError(originalException) {
	return isError(originalException) && originalException.name === "ZodError" && Array.isArray(originalException.issues);
}
function flattenIssue(issue) {
	return {
		...issue,
		path: "path" in issue && Array.isArray(issue.path) ? issue.path.join(".") : void 0,
		keys: "keys" in issue ? JSON.stringify(issue.keys) : void 0,
		unionErrors: "unionErrors" in issue ? JSON.stringify(issue.unionErrors) : void 0
	};
}
function flattenIssuePath(path) {
	return path.map((p) => {
		if (typeof p === "number") return "<array>";
		else return p;
	}).join(".");
}
function formatIssueMessage(zodError) {
	const errorKeyMap = /* @__PURE__ */ new Set();
	for (const iss of zodError.issues) {
		const issuePath = flattenIssuePath(iss.path);
		if (issuePath.length > 0) errorKeyMap.add(issuePath);
	}
	const errorKeys = Array.from(errorKeyMap);
	if (errorKeys.length === 0) {
		let rootExpectedType = "variable";
		if (zodError.issues.length > 0) {
			const iss = zodError.issues[0];
			if (iss !== void 0 && "expected" in iss && typeof iss.expected === "string") rootExpectedType = iss.expected;
		}
		return `Failed to validate ${rootExpectedType}`;
	}
	return `Failed to validate keys: ${truncate(errorKeys.join(", "), 100)}`;
}
function applyZodErrorsToEvent(limit, saveZodIssuesAsAttachment = false, event, hint) {
	if (!event.exception?.values || !hint.originalException || !originalExceptionIsZodError(hint.originalException) || hint.originalException.issues.length === 0) return event;
	try {
		const flattenedIssues = (saveZodIssuesAsAttachment ? hint.originalException.issues : hint.originalException.issues.slice(0, limit)).map(flattenIssue);
		if (saveZodIssuesAsAttachment) {
			if (!Array.isArray(hint.attachments)) hint.attachments = [];
			hint.attachments.push({
				filename: "zod_issues.json",
				data: JSON.stringify({ issues: flattenedIssues })
			});
		}
		return {
			...event,
			exception: {
				...event.exception,
				values: [{
					...event.exception.values[0],
					value: formatIssueMessage(hint.originalException)
				}, ...event.exception.values.slice(1)]
			},
			extra: {
				...event.extra,
				"zoderror.issues": flattenedIssues.slice(0, limit)
			}
		};
	} catch (e) {
		return {
			...event,
			extra: {
				...event.extra,
				"zoderrors sentry integration parse error": {
					message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
					error: e instanceof Error ? `${e.name}: ${e.message}
${e.stack}` : "unknown"
				}
			}
		};
	}
}
var _zodErrorsIntegration = ((options = {}) => {
	const limit = options.limit ?? DEFAULT_LIMIT;
	return {
		name: INTEGRATION_NAME$1,
		processEvent(originalEvent, hint) {
			return applyZodErrorsToEvent(limit, options.saveZodIssuesAsAttachment, originalEvent, hint);
		}
	};
});
var zodErrorsIntegration = defineIntegration(_zodErrorsIntegration);
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/third-party-errors-filter.js
var thirdPartyErrorFilterIntegration = defineIntegration((options) => {
	return {
		name: "ThirdPartyErrorsFilter",
		setup(client) {
			client.on("beforeEnvelope", (envelope) => {
				forEachEnvelopeItem(envelope, (item, type) => {
					if (type === "event") {
						const event = Array.isArray(item) ? item[1] : void 0;
						if (event) {
							stripMetadataFromStackFrames(event);
							item[1] = event;
						}
					}
				});
			});
			client.on("applyFrameMetadata", (event) => {
				if (event.type) return;
				const stackParser = client.getOptions().stackParser;
				addMetadataToStackFrames(stackParser, event);
			});
		},
		preprocessEvent(event) {
			if (options.ignoreSentryInternalFrames && (GLOBAL_OBJ._sentryWrappedDepth ?? 0) > 0) event.sdkProcessingMetadata = {
				...event.sdkProcessingMetadata,
				insideSentryWrapped: true
			};
		},
		processEvent(event) {
			const insideSentryWrapped = options.ignoreSentryInternalFrames ? event.sdkProcessingMetadata?.insideSentryWrapped === true && event.exception?.values?.length === 1 : false;
			const frameKeys = getBundleKeysForAllFramesWithFilenames(event, options.ignoreSentryInternalFrames, insideSentryWrapped);
			if (frameKeys) {
				if (frameKeys[options.behaviour === "drop-error-if-contains-third-party-frames" || options.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every"]((keys) => !keys.some((key) => options.filterKeys.includes(key)))) if (options.behaviour === "drop-error-if-contains-third-party-frames" || options.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
				else event.tags = {
					...event.tags,
					third_party_code: true
				};
			}
			return event;
		}
	};
});
function isSentryInternalFrame(frame, frameIndex, insideSentryWrapped) {
	if (frameIndex !== 0) return false;
	if (insideSentryWrapped && isLikelyMinifiedSentryWrappedFrame(frame)) return true;
	if (frame.function === "sentryWrapped") return true;
	if (!frame.context_line || !frame.filename) return false;
	if (!frame.filename.includes("sentry") || !frame.filename.includes("helpers") || !frame.context_line.includes(SENTRY_INTERNAL_FN_APPLY)) return false;
	if (frame.pre_context) {
		const len = frame.pre_context.length;
		for (let i = 0; i < len; i++) if (frame.pre_context[i]?.includes(SENTRY_INTERNAL_COMMENT)) return true;
	}
	return false;
}
function getBundleKeysForAllFramesWithFilenames(event, ignoreSentryInternalFrames, insideSentryWrapped) {
	const frames = getFramesFromEvent(event);
	if (!frames) return;
	return frames.filter((frame, index) => {
		if (!frame.filename) return false;
		if (frame.lineno == null && frame.colno == null && frame.instruction_addr == null) return false;
		return !ignoreSentryInternalFrames || !isSentryInternalFrame(frame, index, !!insideSentryWrapped);
	}).map((frame) => {
		if (!frame.module_metadata) return [];
		return Object.keys(frame.module_metadata).filter((key) => key.startsWith(BUNDLER_PLUGIN_APP_KEY_PREFIX)).map((key) => key.slice(BUNDLER_PLUGIN_APP_KEY_PREFIX.length));
	});
}
function isLikelyMinifiedSentryWrappedFrame(frame) {
	return !frame.context_line && !frame.pre_context && !!frame.function && frame.function.length <= 2;
}
var BUNDLER_PLUGIN_APP_KEY_PREFIX = "_sentryBundlerPluginAppKey:";
var SENTRY_INTERNAL_COMMENT = "Attempt to invoke user-land function";
var SENTRY_INTERNAL_FN_APPLY = "fn.apply(this, wrappedArguments)";
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/featureFlags/featureFlagsIntegration.js
var featureFlagsIntegration = defineIntegration(() => {
	return {
		name: "FeatureFlags",
		processEvent(event, _hint, _client) {
			return _INTERNAL_copyFlagsFromScopeToEvent(event);
		},
		addFeatureFlag(name, value) {
			_INTERNAL_insertFlagToScope(name, value);
			_INTERNAL_addFeatureFlagToActiveSpan(name, value);
		}
	};
});
//#endregion
//#region node_modules/@sentry/core/build/esm/logs/public-api.js
var public_api_exports = /* @__PURE__ */ __exportAll({
	debug: () => debug,
	error: () => error,
	fatal: () => fatal,
	fmt: () => fmt,
	info: () => info,
	trace: () => trace,
	warn: () => warn
});
function captureLog(level, message, attributes, scope, severityNumber) {
	_INTERNAL_captureLog({
		level,
		message,
		attributes,
		severityNumber
	}, scope);
}
function trace(message, attributes, { scope } = {}) {
	captureLog("trace", message, attributes, scope);
}
function debug(message, attributes, { scope } = {}) {
	captureLog("debug", message, attributes, scope);
}
function info(message, attributes, { scope } = {}) {
	captureLog("info", message, attributes, scope);
}
function warn(message, attributes, { scope } = {}) {
	captureLog("warn", message, attributes, scope);
}
function error(message, attributes, { scope } = {}) {
	captureLog("error", message, attributes, scope);
}
function fatal(message, attributes, { scope } = {}) {
	captureLog("fatal", message, attributes, scope);
}
//#endregion
//#region node_modules/@sentry/core/build/esm/logs/utils.js
function formatConsoleArgs(values, normalizeDepth, normalizeMaxBreadth) {
	return "util" in GLOBAL_OBJ && typeof GLOBAL_OBJ.util.format === "function" ? GLOBAL_OBJ.util.format(...values) : safeJoinConsoleArgs(values, normalizeDepth, normalizeMaxBreadth);
}
function safeJoinConsoleArgs(values, normalizeDepth, normalizeMaxBreadth) {
	return values.map((value) => isPrimitive(value) ? String(value) : JSON.stringify(normalize(value, normalizeDepth, normalizeMaxBreadth))).join(" ");
}
function hasConsoleSubstitutions(str) {
	return /%[sdifocO]/.test(str);
}
function createConsoleTemplateAttributes(firstArg, followingArgs) {
	const attributes = {};
	attributes["sentry.message.template"] = `${firstArg} ${new Array(followingArgs.length).fill("{}").join(" ")}`;
	followingArgs.forEach((arg, index) => {
		attributes[`sentry.message.parameter.${index}`] = arg;
	});
	return attributes;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/logs/console-integration.js
var INTEGRATION_NAME = "ConsoleLogs";
var DEFAULT_ATTRIBUTES = { [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.log.console" };
var _consoleLoggingIntegration = ((options = {}) => {
	const levels = options.levels || CONSOLE_LEVELS;
	return {
		name: INTEGRATION_NAME,
		setup(client) {
			const { enableLogs, normalizeDepth = 3, normalizeMaxBreadth = 1e3 } = client.getOptions();
			if (!enableLogs) {
				DEBUG_BUILD && debug$1.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
				return;
			}
			const unsubscribe = addConsoleInstrumentationHandler(({ args, level }) => {
				if (getClient() !== client || !levels.includes(level)) return;
				const firstArg = args[0];
				const followingArgs = args.slice(1);
				if (level === "assert") {
					if (!firstArg) {
						const assertionMessage = followingArgs.length > 0 ? `Assertion failed: ${formatConsoleArgs(followingArgs, normalizeDepth, normalizeMaxBreadth)}` : "Assertion failed";
						_INTERNAL_captureLog({
							level: "error",
							message: assertionMessage,
							attributes: DEFAULT_ATTRIBUTES
						});
					}
					return;
				}
				const isLevelLog = level === "log";
				const attributes = { ...DEFAULT_ATTRIBUTES };
				if (isPlainObject(firstArg)) {
					Object.assign(attributes, normalize(firstArg, normalizeDepth, normalizeMaxBreadth));
					const remainingArgsStartIndex = typeof args[1] === "string" ? 2 : 1;
					args.slice(remainingArgsStartIndex).forEach((arg, index) => {
						attributes[`sentry.message.parameter.${index}`] = normalize(arg, normalizeDepth, normalizeMaxBreadth);
					});
				} else if (followingArgs.length > 0 && typeof firstArg === "string" && !hasConsoleSubstitutions(firstArg)) {
					const templateAttrs = createConsoleTemplateAttributes(firstArg, followingArgs);
					for (const [key, value] of Object.entries(templateAttrs)) attributes[key] = key.startsWith("sentry.message.parameter.") ? normalize(value, normalizeDepth, normalizeMaxBreadth) : value;
				}
				_INTERNAL_captureLog({
					level: isLevelLog ? "info" : level,
					message: formatConsoleArgs(args, normalizeDepth, normalizeMaxBreadth),
					severityNumber: isLevelLog ? 10 : void 0,
					attributes
				});
			});
			client.registerCleanup(unsubscribe);
		}
	};
});
var consoleLoggingIntegration = defineIntegration(_consoleLoggingIntegration);
//#endregion
//#region node_modules/@sentry/core/build/esm/integrations/consola.js
var DEFAULT_CAPTURED_LEVELS = [
	"trace",
	"debug",
	"info",
	"warn",
	"error",
	"fatal"
];
function createConsolaReporter(options = {}) {
	const levels = new Set(options.levels ?? DEFAULT_CAPTURED_LEVELS);
	const providedClient = options.client;
	return { log(logObj) {
		const { type, level, message: consolaMessage, args, tag, date: _date, ...rest } = logObj;
		const client = providedClient || getClient();
		if (!client) return;
		const logSeverityLevel = getLogSeverityLevel(type, level);
		if (!levels.has(logSeverityLevel)) return;
		const { normalizeDepth = 3, normalizeMaxBreadth = 1e3 } = client.getOptions();
		const attributes = {};
		for (const [key, value] of Object.entries(rest)) attributes[key] = normalize(value, normalizeDepth, normalizeMaxBreadth);
		attributes["sentry.origin"] = "auto.log.consola";
		if (tag) attributes["consola.tag"] = tag;
		if (type) attributes["consola.type"] = type;
		if (level != null && typeof level === "number") attributes["consola.level"] = level;
		const extractionResult = processExtractedAttributes(defaultExtractAttributes(args, normalizeDepth, normalizeMaxBreadth), normalizeDepth, normalizeMaxBreadth);
		if (extractionResult?.attributes) Object.assign(attributes, extractionResult.attributes);
		_INTERNAL_captureLog({
			level: logSeverityLevel,
			message: extractionResult?.message || consolaMessage || args && formatConsoleArgs(args, normalizeDepth, normalizeMaxBreadth) || "",
			attributes
		});
	} };
}
var CONSOLA_TYPE_TO_LOG_SEVERITY_LEVEL_MAP = {
	silent: "trace",
	fatal: "fatal",
	error: "error",
	warn: "warn",
	log: "info",
	info: "info",
	success: "info",
	fail: "error",
	ready: "info",
	start: "info",
	box: "info",
	debug: "debug",
	trace: "trace",
	verbose: "debug",
	critical: "fatal",
	notice: "info"
};
var CONSOLA_LEVEL_TO_LOG_SEVERITY_LEVEL_MAP = {
	0: "fatal",
	1: "warn",
	2: "info",
	3: "info",
	4: "debug",
	5: "trace"
};
function getLogSeverityLevel(type, level) {
	if (type === "verbose") return "debug";
	if (type === "silent") return "trace";
	if (type) {
		const mappedLevel = CONSOLA_TYPE_TO_LOG_SEVERITY_LEVEL_MAP[type];
		if (mappedLevel) return mappedLevel;
	}
	if (typeof level === "number") {
		const mappedLevel = CONSOLA_LEVEL_TO_LOG_SEVERITY_LEVEL_MAP[level];
		if (mappedLevel) return mappedLevel;
	}
	return "info";
}
function defaultExtractAttributes(args, normalizeDepth, normalizeMaxBreadth) {
	if (!args?.length) return { message: "" };
	const message = formatConsoleArgs(args, normalizeDepth, normalizeMaxBreadth);
	const firstArg = args[0];
	if (isPlainObject(firstArg)) {
		const remainingArgsStartIndex = typeof args[1] === "string" ? 2 : 1;
		return {
			message,
			attributes: firstArg,
			messageParameters: args.slice(remainingArgsStartIndex)
		};
	} else {
		const followingArgs = args.slice(1);
		const shouldAddTemplateAttr = followingArgs.length > 0 && typeof firstArg === "string" && !hasConsoleSubstitutions(firstArg);
		return {
			message,
			messageTemplate: shouldAddTemplateAttr ? firstArg : void 0,
			messageParameters: shouldAddTemplateAttr ? followingArgs : void 0
		};
	}
}
function processExtractedAttributes(extractionResult, normalizeDepth, normalizeMaxBreadth) {
	const { message, attributes, messageTemplate, messageParameters } = extractionResult;
	const messageParamAttributes = {};
	if (messageTemplate && messageParameters) {
		const templateAttrs = createConsoleTemplateAttributes(messageTemplate, messageParameters);
		for (const [key, value] of Object.entries(templateAttrs)) messageParamAttributes[key] = key.startsWith("sentry.message.parameter.") ? normalize(value, normalizeDepth, normalizeMaxBreadth) : value;
	} else if (messageParameters && messageParameters.length > 0) messageParameters.forEach((arg, index) => {
		messageParamAttributes[`sentry.message.parameter.${index}`] = normalize(arg, normalizeDepth, normalizeMaxBreadth);
	});
	return {
		message,
		attributes: {
			...normalize(attributes, normalizeDepth, normalizeMaxBreadth),
			...messageParamAttributes
		}
	};
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/ai/gen-ai-attributes.js
var GEN_AI_PROMPT_ATTRIBUTE = "gen_ai.prompt";
var GEN_AI_SYSTEM_ATTRIBUTE = "gen_ai.system";
var GEN_AI_REQUEST_MODEL_ATTRIBUTE = "gen_ai.request.model";
var GEN_AI_REQUEST_STREAM_ATTRIBUTE = "gen_ai.request.stream";
var GEN_AI_REQUEST_TEMPERATURE_ATTRIBUTE = "gen_ai.request.temperature";
var GEN_AI_REQUEST_MAX_TOKENS_ATTRIBUTE = "gen_ai.request.max_tokens";
var GEN_AI_REQUEST_FREQUENCY_PENALTY_ATTRIBUTE = "gen_ai.request.frequency_penalty";
var GEN_AI_REQUEST_PRESENCE_PENALTY_ATTRIBUTE = "gen_ai.request.presence_penalty";
var GEN_AI_REQUEST_TOP_P_ATTRIBUTE = "gen_ai.request.top_p";
var GEN_AI_REQUEST_TOP_K_ATTRIBUTE = "gen_ai.request.top_k";
var GEN_AI_REQUEST_ENCODING_FORMAT_ATTRIBUTE = "gen_ai.request.encoding_format";
var GEN_AI_REQUEST_DIMENSIONS_ATTRIBUTE = "gen_ai.request.dimensions";
var GEN_AI_RESPONSE_FINISH_REASONS_ATTRIBUTE = "gen_ai.response.finish_reasons";
var GEN_AI_RESPONSE_MODEL_ATTRIBUTE = "gen_ai.response.model";
var GEN_AI_RESPONSE_ID_ATTRIBUTE = "gen_ai.response.id";
var GEN_AI_RESPONSE_STOP_REASON_ATTRIBUTE = "gen_ai.response.stop_reason";
var GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE = "gen_ai.usage.input_tokens";
var GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE = "gen_ai.usage.output_tokens";
var GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE = "gen_ai.usage.total_tokens";
var GEN_AI_OPERATION_NAME_ATTRIBUTE = "gen_ai.operation.name";
var GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE = "sentry.sdk_meta.gen_ai.input.messages.original_length";
var GEN_AI_INPUT_MESSAGES_ATTRIBUTE = "gen_ai.input.messages";
var GEN_AI_SYSTEM_INSTRUCTIONS_ATTRIBUTE = "gen_ai.system_instructions";
var GEN_AI_RESPONSE_TEXT_ATTRIBUTE = "gen_ai.response.text";
var GEN_AI_REQUEST_AVAILABLE_TOOLS_ATTRIBUTE = "gen_ai.request.available_tools";
var GEN_AI_RESPONSE_STREAMING_ATTRIBUTE = "gen_ai.response.streaming";
var GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE = "gen_ai.response.tool_calls";
var GEN_AI_AGENT_NAME_ATTRIBUTE = "gen_ai.agent.name";
var GEN_AI_PIPELINE_NAME_ATTRIBUTE = "gen_ai.pipeline.name";
var GEN_AI_CONVERSATION_ID_ATTRIBUTE = "gen_ai.conversation.id";
var GEN_AI_USAGE_CACHE_CREATION_INPUT_TOKENS_ATTRIBUTE = "gen_ai.usage.cache_creation_input_tokens";
var GEN_AI_USAGE_CACHE_READ_INPUT_TOKENS_ATTRIBUTE = "gen_ai.usage.cache_read_input_tokens";
var GEN_AI_INVOKE_AGENT_OPERATION_ATTRIBUTE = "gen_ai.invoke_agent";
var GEN_AI_EMBEDDINGS_INPUT_ATTRIBUTE = "gen_ai.embeddings.input";
var GEN_AI_EMBEDDINGS_OPERATION_ATTRIBUTE = "gen_ai.embeddings";
var GEN_AI_EXECUTE_TOOL_OPERATION_ATTRIBUTE = "gen_ai.execute_tool";
var GEN_AI_TOOL_NAME_ATTRIBUTE = "gen_ai.tool.name";
var GEN_AI_TOOL_CALL_ID_ATTRIBUTE = "gen_ai.tool.call.id";
var GEN_AI_TOOL_TYPE_ATTRIBUTE = "gen_ai.tool.type";
var GEN_AI_TOOL_INPUT_ATTRIBUTE = "gen_ai.tool.input";
var GEN_AI_TOOL_OUTPUT_ATTRIBUTE = "gen_ai.tool.output";
var GEN_AI_TOOL_DESCRIPTION_ATTRIBUTE = "gen_ai.tool.description";
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/ai/mediaStripping.js
function isContentMedia(part) {
	if (!part || typeof part !== "object") return false;
	return isContentMediaSource(part) || hasInlineData(part) || hasImageUrl(part) || hasInputAudio(part) || hasFileData(part) || hasMediaTypeData(part) || hasVercelFileData(part) || hasVercelImageData(part) || hasBlobOrBase64Type(part) || hasB64Json(part) || hasImageGenerationResult(part) || hasDataUri(part);
}
function hasImageUrl(part) {
	if (!("image_url" in part)) return false;
	if (typeof part.image_url === "string") return part.image_url.startsWith("data:");
	return hasNestedImageUrl(part);
}
function hasNestedImageUrl(part) {
	return "image_url" in part && !!part.image_url && typeof part.image_url === "object" && "url" in part.image_url && typeof part.image_url.url === "string" && part.image_url.url.startsWith("data:");
}
function isContentMediaSource(part) {
	return "type" in part && typeof part.type === "string" && "source" in part && isContentMedia(part.source);
}
function hasInlineData(part) {
	return "inlineData" in part && !!part.inlineData && typeof part.inlineData === "object" && "data" in part.inlineData && typeof part.inlineData.data === "string";
}
function hasInputAudio(part) {
	return "type" in part && part.type === "input_audio" && "input_audio" in part && !!part.input_audio && typeof part.input_audio === "object" && "data" in part.input_audio && typeof part.input_audio.data === "string";
}
function hasFileData(part) {
	return "type" in part && part.type === "file" && "file" in part && !!part.file && typeof part.file === "object" && "file_data" in part.file && typeof part.file.file_data === "string";
}
function hasMediaTypeData(part) {
	return "media_type" in part && typeof part.media_type === "string" && "data" in part;
}
function hasVercelFileData(part) {
	return "type" in part && part.type === "file" && "mediaType" in part && typeof part.mediaType === "string" && "data" in part && typeof part.data === "string" && !part.data.startsWith("http://") && !part.data.startsWith("https://");
}
function hasVercelImageData(part) {
	return "type" in part && part.type === "image" && "image" in part && typeof part.image === "string" && !part.image.startsWith("http://") && !part.image.startsWith("https://");
}
function hasBlobOrBase64Type(part) {
	return "type" in part && (part.type === "blob" || part.type === "base64");
}
function hasB64Json(part) {
	return "b64_json" in part;
}
function hasImageGenerationResult(part) {
	return "type" in part && "result" in part && part.type === "image_generation";
}
function hasDataUri(part) {
	return "uri" in part && typeof part.uri === "string" && part.uri.startsWith("data:");
}
var REMOVED_STRING = "[Blob substitute]";
var MEDIA_FIELDS = [
	"image_url",
	"data",
	"content",
	"b64_json",
	"result",
	"uri",
	"image"
];
function stripInlineMediaFromSingleMessage(part) {
	const strip = { ...part };
	if (isContentMedia(strip.source)) strip.source = stripInlineMediaFromSingleMessage(strip.source);
	if (hasInlineData(part)) strip.inlineData = {
		...part.inlineData,
		data: REMOVED_STRING
	};
	if (hasNestedImageUrl(part)) strip.image_url = {
		...part.image_url,
		url: REMOVED_STRING
	};
	if (hasInputAudio(part)) strip.input_audio = {
		...part.input_audio,
		data: REMOVED_STRING
	};
	if (hasFileData(part)) strip.file = {
		...part.file,
		file_data: REMOVED_STRING
	};
	for (const field of MEDIA_FIELDS) if (typeof strip[field] === "string") strip[field] = REMOVED_STRING;
	return strip;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/ai/messageTruncation.js
var DEFAULT_GEN_AI_MESSAGES_BYTE_LIMIT = 2e4;
var utf8Bytes = (text) => {
	return new TextEncoder().encode(text).length;
};
var jsonBytes = (value) => {
	return utf8Bytes(JSON.stringify(value));
};
function truncateTextByBytes(text, maxBytes) {
	if (utf8Bytes(text) <= maxBytes) return text;
	let low = 0;
	let high = text.length;
	let bestFit = "";
	while (low <= high) {
		const mid = Math.floor((low + high) / 2);
		const candidate = text.slice(0, mid);
		if (utf8Bytes(candidate) <= maxBytes) {
			bestFit = candidate;
			low = mid + 1;
		} else high = mid - 1;
	}
	return bestFit;
}
function getItemText(item) {
	if (typeof item === "string") return item;
	if ("text" in item && typeof item.text === "string") return item.text;
	return "";
}
function withItemText(item, text) {
	if (typeof item === "string") return text;
	return {
		...item,
		text
	};
}
function isContentMessage(message) {
	return message !== null && typeof message === "object" && "content" in message && typeof message.content === "string";
}
function isContentArrayMessage(message) {
	return message !== null && typeof message === "object" && "content" in message && Array.isArray(message.content);
}
function isPartsMessage(message) {
	return message !== null && typeof message === "object" && "parts" in message && Array.isArray(message.parts) && message.parts.length > 0;
}
function truncateContentMessage(message, maxBytes) {
	const availableForContent = maxBytes - jsonBytes({
		...message,
		content: ""
	});
	if (availableForContent <= 0) return [];
	const truncatedContent = truncateTextByBytes(message.content, availableForContent);
	return [{
		...message,
		content: truncatedContent
	}];
}
function getArrayItems(message) {
	if ("parts" in message && Array.isArray(message.parts)) return {
		key: "parts",
		items: message.parts
	};
	if ("content" in message && Array.isArray(message.content)) return {
		key: "content",
		items: message.content
	};
	return {
		key: null,
		items: []
	};
}
function truncateArrayMessage(message, maxBytes) {
	const { key, items } = getArrayItems(message);
	if (key === null || items.length === 0) return [];
	const emptyItems = items.map((item) => withItemText(item, ""));
	let remainingBytes = maxBytes - jsonBytes({
		...message,
		[key]: emptyItems
	});
	if (remainingBytes <= 0) return [];
	const includedItems = [];
	for (const item of items) {
		const text = getItemText(item);
		const textSize = utf8Bytes(text);
		if (textSize <= remainingBytes) {
			includedItems.push(item);
			remainingBytes -= textSize;
		} else if (includedItems.length === 0) {
			const truncated = truncateTextByBytes(text, remainingBytes);
			if (truncated) includedItems.push(withItemText(item, truncated));
			break;
		} else break;
	}
	if (includedItems.length <= 0) return [];
	else return [{
		...message,
		[key]: includedItems
	}];
}
function truncateSingleMessage(message, maxBytes) {
	if (!message) return [];
	if (typeof message === "string") {
		const truncated = truncateTextByBytes(message, maxBytes);
		return truncated ? [truncated] : [];
	}
	if (typeof message !== "object") return [];
	if (isContentMessage(message)) return truncateContentMessage(message, maxBytes);
	if (isContentArrayMessage(message) || isPartsMessage(message)) return truncateArrayMessage(message, maxBytes);
	return [];
}
function stripInlineMediaFromMessages(messages) {
	return messages.map((message) => {
		let newMessage = void 0;
		if (!!message && typeof message === "object") {
			if (isContentArrayMessage(message)) newMessage = {
				...message,
				content: stripInlineMediaFromMessages(message.content)
			};
			else if ("content" in message && isContentMedia(message.content)) newMessage = {
				...message,
				content: stripInlineMediaFromSingleMessage(message.content)
			};
			if (isPartsMessage(message)) newMessage = {
				...newMessage ?? message,
				parts: stripInlineMediaFromMessages(message.parts)
			};
			if (isContentMedia(newMessage)) newMessage = stripInlineMediaFromSingleMessage(newMessage);
			else if (isContentMedia(message)) newMessage = stripInlineMediaFromSingleMessage(message);
		}
		return newMessage ?? message;
	});
}
function truncateMessagesByBytes(messages, maxBytes) {
	if (!Array.isArray(messages) || messages.length === 0) return messages;
	const effectiveMaxBytes = maxBytes - 2;
	const lastMessage = messages[messages.length - 1];
	const stripped = stripInlineMediaFromMessages([lastMessage]);
	const strippedMessage = stripped[0];
	if (jsonBytes(strippedMessage) <= effectiveMaxBytes) return stripped;
	return truncateSingleMessage(strippedMessage, effectiveMaxBytes);
}
function truncateGenAiMessages(messages) {
	return truncateMessagesByBytes(messages, DEFAULT_GEN_AI_MESSAGES_BYTE_LIMIT);
}
function truncateGenAiStringInput(input) {
	return truncateTextByBytes(input, DEFAULT_GEN_AI_MESSAGES_BYTE_LIMIT);
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/ai/utils.js
function resolveAIRecordingOptions(options) {
	const genAI = getClient()?.getDataCollectionOptions().genAI;
	return {
		...options,
		recordInputs: options?.recordInputs ?? genAI?.inputs ?? false,
		recordOutputs: options?.recordOutputs ?? genAI?.outputs ?? false
	};
}
function shouldEnableTruncation(enableTruncation) {
	if (enableTruncation !== void 0) return enableTruncation;
	const client = getClient();
	if (!client) return true;
	return !hasSpanStreamingEnabled(client) && client.getOptions().streamGenAiSpans === false;
}
function buildMethodPath(currentPath, prop) {
	return currentPath ? `${currentPath}.${prop}` : prop;
}
function setTokenUsageAttributes(span, promptTokens, completionTokens, cachedInputTokens, cachedOutputTokens) {
	if (promptTokens !== void 0) span.setAttributes({ [GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE]: promptTokens });
	if (completionTokens !== void 0) span.setAttributes({ [GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE]: completionTokens });
	if (promptTokens !== void 0 || completionTokens !== void 0 || cachedInputTokens !== void 0 || cachedOutputTokens !== void 0) {
		const totalTokens = (promptTokens ?? 0) + (completionTokens ?? 0) + (cachedInputTokens ?? 0) + (cachedOutputTokens ?? 0);
		span.setAttributes({ [GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE]: totalTokens });
	}
}
function endStreamSpan(span, state, recordOutputs) {
	if (!span.isRecording()) return;
	const attrs = { [GEN_AI_RESPONSE_STREAMING_ATTRIBUTE]: true };
	if (state.responseId) attrs[GEN_AI_RESPONSE_ID_ATTRIBUTE] = state.responseId;
	if (state.responseModel) attrs[GEN_AI_RESPONSE_MODEL_ATTRIBUTE] = state.responseModel;
	if (state.promptTokens !== void 0) attrs[GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE] = state.promptTokens;
	if (state.completionTokens !== void 0) attrs[GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE] = state.completionTokens;
	if (state.totalTokens !== void 0) attrs[GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE] = state.totalTokens;
	else if (state.promptTokens !== void 0 || state.completionTokens !== void 0 || state.cacheCreationInputTokens !== void 0 || state.cacheReadInputTokens !== void 0) attrs[GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE] = (state.promptTokens ?? 0) + (state.completionTokens ?? 0) + (state.cacheCreationInputTokens ?? 0) + (state.cacheReadInputTokens ?? 0);
	if (state.finishReasons.length) attrs[GEN_AI_RESPONSE_FINISH_REASONS_ATTRIBUTE] = JSON.stringify(state.finishReasons);
	if (recordOutputs && state.responseTexts.length) attrs[GEN_AI_RESPONSE_TEXT_ATTRIBUTE] = state.responseTexts.join("");
	if (recordOutputs && state.toolCalls.length) attrs[GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE] = JSON.stringify(state.toolCalls);
	span.setAttributes(attrs);
	span.end();
}
function getTruncatedJsonString(value) {
	if (typeof value === "string") return truncateGenAiStringInput(value);
	try {
		return JSON.stringify(Array.isArray(value) ? truncateGenAiMessages(value) : value);
	} catch {
		return "[unserializable]";
	}
}
function extractSystemInstructions(messages) {
	if (!Array.isArray(messages)) return {
		systemInstructions: void 0,
		filteredMessages: messages
	};
	const systemMessageIndex = messages.findIndex((msg) => msg && typeof msg === "object" && "role" in msg && msg.role === "system");
	if (systemMessageIndex === -1) return {
		systemInstructions: void 0,
		filteredMessages: messages
	};
	const systemMessage = messages[systemMessageIndex];
	const systemContent = typeof systemMessage.content === "string" ? systemMessage.content : systemMessage.content !== void 0 ? JSON.stringify(systemMessage.content) : void 0;
	if (!systemContent) return {
		systemInstructions: void 0,
		filteredMessages: messages
	};
	return {
		systemInstructions: JSON.stringify([{
			type: "text",
			content: systemContent
		}]),
		filteredMessages: [...messages.slice(0, systemMessageIndex), ...messages.slice(systemMessageIndex + 1)]
	};
}
async function createWithResponseWrapper(originalWithResponse, instrumentedPromise, mechanismType) {
	const safeOriginalWithResponse = originalWithResponse.catch((error) => {
		captureException(error, { mechanism: {
			handled: false,
			type: mechanismType
		} });
		throw error;
	});
	const instrumentedResult = await instrumentedPromise;
	const originalWrapper = await safeOriginalWithResponse;
	if (originalWrapper && typeof originalWrapper === "object" && "data" in originalWrapper) return {
		...originalWrapper,
		data: instrumentedResult
	};
	return instrumentedResult;
}
function wrapPromiseWithMethods(originalPromiseLike, instrumentedPromise, mechanismType) {
	if (!isThenable(originalPromiseLike)) return instrumentedPromise;
	return new Proxy(originalPromiseLike, { get(target, prop) {
		const source = prop in Promise.prototype || prop === Symbol.toStringTag ? instrumentedPromise : target;
		const value = Reflect.get(source, prop);
		if (prop === "withResponse" && typeof value === "function") return function wrappedWithResponse() {
			return createWithResponseWrapper(value.call(target), instrumentedPromise, mechanismType);
		};
		return typeof value === "function" ? value.bind(source) : value;
	} });
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/openai/constants.js
var OPENAI_METHOD_REGISTRY = {
	"responses.create": { operation: "chat" },
	"chat.completions.create": { operation: "chat" },
	"embeddings.create": { operation: "embeddings" },
	"conversations.create": { operation: "chat" }
};
var RESPONSE_EVENT_TYPES = [
	"response.created",
	"response.in_progress",
	"response.failed",
	"response.completed",
	"response.incomplete",
	"response.queued",
	"response.output_text.delta",
	...[
		"response.output_item.added",
		"response.function_call_arguments.delta",
		"response.function_call_arguments.done",
		"response.output_item.done"
	]
];
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/openai/utils.js
function isResponsesApiStreamEvent(event) {
	return event !== null && typeof event === "object" && "type" in event && typeof event.type === "string" && event.type.startsWith("response.");
}
function isChatCompletionChunk(event) {
	return event !== null && typeof event === "object" && "object" in event && event.object === "chat.completion.chunk";
}
function addResponseAttributes$2(span, result, recordOutputs) {
	if (!result || typeof result !== "object") return;
	const response = result;
	const attrs = {};
	if (typeof response.id === "string") attrs[GEN_AI_RESPONSE_ID_ATTRIBUTE] = response.id;
	if (typeof response.model === "string") attrs[GEN_AI_RESPONSE_MODEL_ATTRIBUTE] = response.model;
	if (response.object === "conversation" && typeof response.id === "string") attrs[GEN_AI_CONVERSATION_ID_ATTRIBUTE] = response.id;
	if (response.usage && typeof response.usage === "object") {
		const usage = response.usage;
		const inputTokens = usage.prompt_tokens ?? usage.input_tokens;
		if (typeof inputTokens === "number") attrs[GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE] = inputTokens;
		const outputTokens = usage.completion_tokens ?? usage.output_tokens;
		if (typeof outputTokens === "number") attrs[GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE] = outputTokens;
		if (typeof usage.total_tokens === "number") attrs[GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE] = usage.total_tokens;
	}
	if (Array.isArray(response.choices)) {
		const choices = response.choices;
		const finishReasons = choices.map((choice) => choice.finish_reason).filter((reason) => typeof reason === "string");
		if (finishReasons.length > 0) attrs[GEN_AI_RESPONSE_FINISH_REASONS_ATTRIBUTE] = JSON.stringify(finishReasons);
		if (recordOutputs) {
			const responseTexts = choices.map((choice) => {
				return choice.message?.content || "";
			});
			attrs[GEN_AI_RESPONSE_TEXT_ATTRIBUTE] = JSON.stringify(responseTexts);
			const toolCalls = choices.map((choice) => {
				return choice.message?.tool_calls;
			}).filter((calls) => Array.isArray(calls) && calls.length > 0).flat();
			if (toolCalls.length > 0) attrs[GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE] = JSON.stringify(toolCalls);
		}
	}
	if (typeof response.status === "string") {
		if (!attrs["gen_ai.response.finish_reasons"]) attrs[GEN_AI_RESPONSE_FINISH_REASONS_ATTRIBUTE] = JSON.stringify([response.status]);
	}
	if (recordOutputs) {
		if (typeof response.output_text === "string" && !attrs["gen_ai.response.text"]) attrs[GEN_AI_RESPONSE_TEXT_ATTRIBUTE] = response.output_text;
		if (Array.isArray(response.output) && response.output.length > 0 && !attrs["gen_ai.response.tool_calls"]) {
			const functionCalls = response.output.filter((item) => item?.type === "function_call");
			if (functionCalls.length > 0) attrs[GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE] = JSON.stringify(functionCalls);
		}
	}
	span.setAttributes(attrs);
}
function extractConversationId(params) {
	if ("conversation" in params && typeof params.conversation === "string") return params.conversation;
	if ("previous_response_id" in params && typeof params.previous_response_id === "string") return params.previous_response_id;
}
function extractRequestParameters(params) {
	const attributes = { [GEN_AI_REQUEST_MODEL_ATTRIBUTE]: params.model ?? "unknown" };
	if ("temperature" in params) attributes[GEN_AI_REQUEST_TEMPERATURE_ATTRIBUTE] = params.temperature;
	if ("top_p" in params) attributes[GEN_AI_REQUEST_TOP_P_ATTRIBUTE] = params.top_p;
	if ("frequency_penalty" in params) attributes[GEN_AI_REQUEST_FREQUENCY_PENALTY_ATTRIBUTE] = params.frequency_penalty;
	if ("presence_penalty" in params) attributes[GEN_AI_REQUEST_PRESENCE_PENALTY_ATTRIBUTE] = params.presence_penalty;
	if ("stream" in params) attributes[GEN_AI_REQUEST_STREAM_ATTRIBUTE] = params.stream;
	if ("encoding_format" in params) attributes[GEN_AI_REQUEST_ENCODING_FORMAT_ATTRIBUTE] = params.encoding_format;
	if ("dimensions" in params) attributes[GEN_AI_REQUEST_DIMENSIONS_ATTRIBUTE] = params.dimensions;
	const conversationId = extractConversationId(params);
	if (conversationId) attributes[GEN_AI_CONVERSATION_ID_ATTRIBUTE] = conversationId;
	return attributes;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/openai/streaming.js
function processChatCompletionToolCalls(toolCalls, state) {
	for (const toolCall of toolCalls) {
		const index = toolCall.index;
		if (index === void 0 || !toolCall.function) continue;
		if (!(index in state.chatCompletionToolCalls)) state.chatCompletionToolCalls[index] = {
			...toolCall,
			function: {
				name: toolCall.function.name,
				arguments: toolCall.function.arguments || ""
			}
		};
		else {
			const existingToolCall = state.chatCompletionToolCalls[index];
			if (toolCall.function.arguments && existingToolCall?.function) existingToolCall.function.arguments += toolCall.function.arguments;
		}
	}
}
function processChatCompletionChunk(chunk, state, recordOutputs) {
	state.responseId = chunk.id ?? state.responseId;
	state.responseModel = chunk.model ?? state.responseModel;
	if (chunk.usage) {
		state.promptTokens = chunk.usage.prompt_tokens;
		state.completionTokens = chunk.usage.completion_tokens;
		state.totalTokens = chunk.usage.total_tokens;
	}
	for (const choice of chunk.choices ?? []) {
		if (recordOutputs) {
			if (choice.delta?.content) state.responseTexts.push(choice.delta.content);
			if (choice.delta?.tool_calls) processChatCompletionToolCalls(choice.delta.tool_calls, state);
		}
		if (choice.finish_reason) state.finishReasons.push(choice.finish_reason);
	}
}
function processResponsesApiEvent(streamEvent, state, recordOutputs, span) {
	if (!(streamEvent && typeof streamEvent === "object")) {
		state.eventTypes.push("unknown:non-object");
		return;
	}
	if (streamEvent instanceof Error) {
		span.setStatus({
			code: 2,
			message: "internal_error"
		});
		captureException(streamEvent, { mechanism: {
			handled: false,
			type: "auto.ai.openai.stream-response"
		} });
		return;
	}
	if (!("type" in streamEvent)) return;
	const event = streamEvent;
	if (!RESPONSE_EVENT_TYPES.includes(event.type)) {
		state.eventTypes.push(event.type);
		return;
	}
	if (recordOutputs) {
		if (event.type === "response.output_item.done" && "item" in event) state.responsesApiToolCalls.push(event.item);
		if (event.type === "response.output_text.delta" && "delta" in event && event.delta) {
			state.responseTexts.push(event.delta);
			return;
		}
	}
	if ("response" in event) {
		const { response } = event;
		state.responseId = response.id ?? state.responseId;
		state.responseModel = response.model ?? state.responseModel;
		if (response.usage) {
			state.promptTokens = response.usage.input_tokens;
			state.completionTokens = response.usage.output_tokens;
			state.totalTokens = response.usage.total_tokens;
		}
		if (response.status) state.finishReasons.push(response.status);
		if (recordOutputs && response.output_text) state.responseTexts.push(response.output_text);
	}
}
async function* instrumentStream$1(stream, span, recordOutputs) {
	const state = {
		eventTypes: [],
		responseTexts: [],
		finishReasons: [],
		responseId: "",
		responseModel: "",
		promptTokens: void 0,
		completionTokens: void 0,
		totalTokens: void 0,
		chatCompletionToolCalls: {},
		responsesApiToolCalls: []
	};
	try {
		for await (const event of stream) {
			if (isChatCompletionChunk(event)) processChatCompletionChunk(event, state, recordOutputs);
			else if (isResponsesApiStreamEvent(event)) processResponsesApiEvent(event, state, recordOutputs, span);
			yield event;
		}
	} finally {
		const allToolCalls = [...Object.values(state.chatCompletionToolCalls), ...state.responsesApiToolCalls];
		endStreamSpan(span, {
			...state,
			toolCalls: allToolCalls
		}, recordOutputs);
	}
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/openai/index.js
function extractAvailableTools(params) {
	const tools = Array.isArray(params.tools) ? params.tools : [];
	const webSearchOptions = params.web_search_options && typeof params.web_search_options === "object" ? [{
		type: "web_search_options",
		...params.web_search_options
	}] : [];
	const availableTools = [...tools, ...webSearchOptions];
	if (availableTools.length === 0) return;
	try {
		return JSON.stringify(availableTools);
	} catch (error) {
		DEBUG_BUILD && debug$1.error("Failed to serialize OpenAI tools:", error);
		return;
	}
}
function extractRequestAttributes$2(args, operationName) {
	const attributes = {
		[GEN_AI_SYSTEM_ATTRIBUTE]: "openai",
		[GEN_AI_OPERATION_NAME_ATTRIBUTE]: operationName,
		[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ai.openai"
	};
	if (args.length > 0 && typeof args[0] === "object" && args[0] !== null) {
		const params = args[0];
		const availableTools = extractAvailableTools(params);
		if (availableTools) attributes[GEN_AI_REQUEST_AVAILABLE_TOOLS_ATTRIBUTE] = availableTools;
		Object.assign(attributes, extractRequestParameters(params));
	} else attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = "unknown";
	return attributes;
}
function addRequestAttributes(span, params, operationName, enableTruncation) {
	if (operationName === "embeddings" && "input" in params) {
		const input = params.input;
		if (input == null) return;
		if (typeof input === "string" && input.length === 0) return;
		if (Array.isArray(input) && input.length === 0) return;
		span.setAttribute(GEN_AI_EMBEDDINGS_INPUT_ATTRIBUTE, typeof input === "string" ? input : JSON.stringify(input));
		return;
	}
	const src = "input" in params ? params.input : "messages" in params ? params.messages : void 0;
	if (!src) return;
	if (Array.isArray(src) && src.length === 0) return;
	const { systemInstructions, filteredMessages } = extractSystemInstructions(src);
	if (systemInstructions) span.setAttribute(GEN_AI_SYSTEM_INSTRUCTIONS_ATTRIBUTE, systemInstructions);
	span.setAttribute(GEN_AI_INPUT_MESSAGES_ATTRIBUTE, enableTruncation ? getTruncatedJsonString(filteredMessages) : stringify(filteredMessages));
	if (Array.isArray(filteredMessages)) span.setAttribute(GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE, filteredMessages.length);
	else span.setAttribute(GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE, 1);
}
function instrumentMethod$2(originalMethod, methodPath, instrumentedMethod, context, options) {
	return function instrumentedCall(...args) {
		const operationName = instrumentedMethod.operation || "unknown";
		const requestAttributes = extractRequestAttributes$2(args, operationName);
		const model = requestAttributes["gen_ai.request.model"] || "unknown";
		const params = args[0];
		const isStreamRequested = params && typeof params === "object" && params.stream === true;
		const spanConfig = {
			name: `${operationName} ${model}`,
			op: `gen_ai.${operationName}`,
			attributes: requestAttributes
		};
		if (isStreamRequested) {
			let originalResult2;
			const instrumentedPromise2 = startSpanManual(spanConfig, (span) => {
				originalResult2 = originalMethod.apply(context, args);
				if (options.recordInputs && params) addRequestAttributes(span, params, operationName, shouldEnableTruncation(options.enableTruncation));
				return (async () => {
					try {
						return instrumentStream$1(await originalResult2, span, options.recordOutputs ?? false);
					} catch (error) {
						span.setStatus({
							code: 2,
							message: "internal_error"
						});
						captureException(error, { mechanism: {
							handled: false,
							type: "auto.ai.openai.stream",
							data: { function: methodPath }
						} });
						span.end();
						throw error;
					}
				})();
			});
			return wrapPromiseWithMethods(originalResult2, instrumentedPromise2, "auto.ai.openai");
		}
		let originalResult;
		const instrumentedPromise = startSpan(spanConfig, (span) => {
			originalResult = originalMethod.apply(context, args);
			if (options.recordInputs && params) addRequestAttributes(span, params, operationName, shouldEnableTruncation(options.enableTruncation));
			return originalResult.then((result) => {
				addResponseAttributes$2(span, result, options.recordOutputs);
				return result;
			}, (error) => {
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.openai",
					data: { function: methodPath }
				} });
				throw error;
			});
		});
		return wrapPromiseWithMethods(originalResult, instrumentedPromise, "auto.ai.openai");
	};
}
function createDeepProxy$1(target, currentPath = "", options) {
	return new Proxy(target, { get(obj, prop) {
		const value = obj[prop];
		const methodPath = buildMethodPath(currentPath, String(prop));
		const instrumentedMethod = OPENAI_METHOD_REGISTRY[methodPath];
		if (typeof value === "function" && instrumentedMethod) return instrumentMethod$2(value, methodPath, instrumentedMethod, obj, options);
		if (typeof value === "function") return value.bind(obj);
		if (value && typeof value === "object") return createDeepProxy$1(value, methodPath, options);
		return value;
	} });
}
function instrumentOpenAiClient(client, options) {
	return createDeepProxy$1(client, "", resolveAIRecordingOptions(options));
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/anthropic-ai/constants.js
var ANTHROPIC_METHOD_REGISTRY = {
	"messages.create": { operation: "chat" },
	"messages.stream": {
		operation: "chat",
		streaming: true
	},
	"messages.countTokens": { operation: "chat" },
	"models.get": { operation: "models" },
	"completions.create": { operation: "chat" },
	"models.retrieve": { operation: "models" },
	"beta.messages.create": { operation: "chat" }
};
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/anthropic-ai/utils.js
function setMessagesAttribute(span, messages, enableTruncation) {
	if (Array.isArray(messages) && messages.length === 0) return;
	const { systemInstructions, filteredMessages } = extractSystemInstructions(messages);
	if (systemInstructions) span.setAttributes({ [GEN_AI_SYSTEM_INSTRUCTIONS_ATTRIBUTE]: systemInstructions });
	const filteredLength = Array.isArray(filteredMessages) ? filteredMessages.length : 1;
	span.setAttributes({
		[GEN_AI_INPUT_MESSAGES_ATTRIBUTE]: enableTruncation ? getTruncatedJsonString(filteredMessages) : stringify(filteredMessages),
		[GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE]: filteredLength
	});
}
var ANTHROPIC_ERROR_TYPE_TO_SPAN_STATUS = {
	invalid_request_error: "invalid_argument",
	authentication_error: "unauthenticated",
	permission_error: "permission_denied",
	not_found_error: "not_found",
	request_too_large: "failed_precondition",
	rate_limit_error: "resource_exhausted",
	api_error: "internal_error",
	overloaded_error: "unavailable"
};
function mapAnthropicErrorToStatusMessage(errorType) {
	if (!errorType) return "internal_error";
	return ANTHROPIC_ERROR_TYPE_TO_SPAN_STATUS[errorType] || "internal_error";
}
function handleResponseError(span, response) {
	if (response.error) {
		span.setStatus({
			code: 2,
			message: mapAnthropicErrorToStatusMessage(response.error.type)
		});
		captureException(response.error, { mechanism: {
			handled: false,
			type: "auto.ai.anthropic.anthropic_error"
		} });
	}
}
function messagesFromParams(params) {
	const { system, messages, input } = params;
	const systemMessages = typeof system === "string" ? [{
		role: "system",
		content: params.system
	}] : [];
	const userMessages = (Array.isArray(input) ? input : input != null ? [input] : void 0) ?? (Array.isArray(messages) ? messages : messages != null ? [messages] : []);
	return [...systemMessages, ...userMessages];
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/anthropic-ai/streaming.js
function isErrorEvent(event, span) {
	if ("type" in event && typeof event.type === "string") {
		if (event.type === "error") {
			span.setStatus({
				code: 2,
				message: mapAnthropicErrorToStatusMessage(event.error?.type)
			});
			captureException(event.error, { mechanism: {
				handled: false,
				type: "auto.ai.anthropic.anthropic_error"
			} });
			return true;
		}
	}
	return false;
}
function handleMessageMetadata(event, state) {
	if (event.type === "message_delta") {
		if (event.usage && typeof event.usage.output_tokens === "number") state.completionTokens = event.usage.output_tokens;
		if (event.delta?.stop_reason) state.finishReasons.push(event.delta.stop_reason);
	}
	if (event.message) {
		const message = event.message;
		if (message.id) state.responseId = message.id;
		if (message.model) state.responseModel = message.model;
		if (message.usage) {
			if (typeof message.usage.input_tokens === "number") state.promptTokens = message.usage.input_tokens;
			if (typeof message.usage.cache_creation_input_tokens === "number") state.cacheCreationInputTokens = message.usage.cache_creation_input_tokens;
			if (typeof message.usage.cache_read_input_tokens === "number") state.cacheReadInputTokens = message.usage.cache_read_input_tokens;
		}
	}
}
function handleContentBlockStart(event, state) {
	if (event.type !== "content_block_start" || typeof event.index !== "number" || !event.content_block) return;
	if (event.content_block.type === "tool_use" || event.content_block.type === "server_tool_use") state.activeToolBlocks[event.index] = {
		id: event.content_block.id,
		name: event.content_block.name,
		inputJsonParts: []
	};
}
function handleContentBlockDelta(event, state, recordOutputs) {
	if (event.type !== "content_block_delta" || !event.delta) return;
	if (typeof event.index === "number" && "partial_json" in event.delta && typeof event.delta.partial_json === "string") {
		const active = state.activeToolBlocks[event.index];
		if (active) active.inputJsonParts.push(event.delta.partial_json);
	}
	if (recordOutputs && typeof event.delta.text === "string") state.responseTexts.push(event.delta.text);
}
function handleContentBlockStop(event, state) {
	if (event.type !== "content_block_stop" || typeof event.index !== "number") return;
	const active = state.activeToolBlocks[event.index];
	if (!active) return;
	const raw = active.inputJsonParts.join("");
	let parsedInput;
	try {
		parsedInput = raw ? JSON.parse(raw) : {};
	} catch {
		parsedInput = { __unparsed: raw };
	}
	state.toolCalls.push({
		type: "tool_use",
		id: active.id,
		name: active.name,
		input: parsedInput
	});
	delete state.activeToolBlocks[event.index];
}
function processEvent(event, state, recordOutputs, span) {
	if (!(event && typeof event === "object")) return;
	if (isErrorEvent(event, span)) return;
	handleMessageMetadata(event, state);
	handleContentBlockStart(event, state);
	handleContentBlockDelta(event, state, recordOutputs);
	handleContentBlockStop(event, state);
}
async function* instrumentAsyncIterableStream(stream, span, recordOutputs) {
	const state = {
		responseTexts: [],
		finishReasons: [],
		responseId: "",
		responseModel: "",
		promptTokens: void 0,
		completionTokens: void 0,
		cacheCreationInputTokens: void 0,
		cacheReadInputTokens: void 0,
		toolCalls: [],
		activeToolBlocks: {}
	};
	try {
		for await (const event of stream) {
			processEvent(event, state, recordOutputs, span);
			yield event;
		}
	} finally {
		endStreamSpan(span, state, recordOutputs);
	}
}
function instrumentMessageStream(stream, span, recordOutputs) {
	const state = {
		responseTexts: [],
		finishReasons: [],
		responseId: "",
		responseModel: "",
		promptTokens: void 0,
		completionTokens: void 0,
		cacheCreationInputTokens: void 0,
		cacheReadInputTokens: void 0,
		toolCalls: [],
		activeToolBlocks: {}
	};
	stream.on("streamEvent", (event) => {
		processEvent(event, state, recordOutputs, span);
	});
	stream.on("message", () => {
		endStreamSpan(span, state, recordOutputs);
	});
	stream.on("error", (error) => {
		captureException(error, { mechanism: {
			handled: false,
			type: "auto.ai.anthropic.stream_error"
		} });
		if (span.isRecording()) {
			span.setStatus({
				code: 2,
				message: "internal_error"
			});
			span.end();
		}
	});
	return stream;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/anthropic-ai/index.js
var suppressDelegatedCreate = false;
var INSTRUMENTED_METHODS = /* @__PURE__ */ new WeakSet();
function extractRequestAttributes$1(args, methodPath, operationName) {
	const attributes = {
		[GEN_AI_SYSTEM_ATTRIBUTE]: "anthropic",
		[GEN_AI_OPERATION_NAME_ATTRIBUTE]: operationName,
		[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ai.anthropic"
	};
	if (args.length > 0 && typeof args[0] === "object" && args[0] !== null) {
		const params = args[0];
		if (params.tools && Array.isArray(params.tools)) attributes[GEN_AI_REQUEST_AVAILABLE_TOOLS_ATTRIBUTE] = JSON.stringify(params.tools);
		attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = params.model ?? "unknown";
		if ("temperature" in params) attributes[GEN_AI_REQUEST_TEMPERATURE_ATTRIBUTE] = params.temperature;
		if ("top_p" in params) attributes[GEN_AI_REQUEST_TOP_P_ATTRIBUTE] = params.top_p;
		if ("stream" in params) attributes[GEN_AI_REQUEST_STREAM_ATTRIBUTE] = params.stream;
		if ("top_k" in params) attributes[GEN_AI_REQUEST_TOP_K_ATTRIBUTE] = params.top_k;
		if ("frequency_penalty" in params) attributes[GEN_AI_REQUEST_FREQUENCY_PENALTY_ATTRIBUTE] = params.frequency_penalty;
		if ("max_tokens" in params) attributes[GEN_AI_REQUEST_MAX_TOKENS_ATTRIBUTE] = params.max_tokens;
	} else if (methodPath === "models.retrieve" || methodPath === "models.get") attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = args[0];
	else attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = "unknown";
	return attributes;
}
function addPrivateRequestAttributes$1(span, params, enableTruncation) {
	setMessagesAttribute(span, messagesFromParams(params), enableTruncation);
	if ("prompt" in params) span.setAttributes({ [GEN_AI_PROMPT_ATTRIBUTE]: JSON.stringify(params.prompt) });
}
function addContentAttributes(span, response) {
	if ("content" in response) {
		if (Array.isArray(response.content)) {
			span.setAttributes({ [GEN_AI_RESPONSE_TEXT_ATTRIBUTE]: response.content.map((item) => item.text).filter((text) => !!text).join("") });
			const toolCalls = [];
			for (const item of response.content) if (item.type === "tool_use" || item.type === "server_tool_use") toolCalls.push(item);
			if (toolCalls.length > 0) span.setAttributes({ [GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE]: JSON.stringify(toolCalls) });
		}
	}
	if ("completion" in response) span.setAttributes({ [GEN_AI_RESPONSE_TEXT_ATTRIBUTE]: response.completion });
	if ("input_tokens" in response) span.setAttributes({ [GEN_AI_RESPONSE_TEXT_ATTRIBUTE]: JSON.stringify(response.input_tokens) });
}
function addMetadataAttributes(span, response) {
	if ("id" in response && "model" in response) {
		span.setAttributes({
			[GEN_AI_RESPONSE_ID_ATTRIBUTE]: response.id,
			[GEN_AI_RESPONSE_MODEL_ATTRIBUTE]: response.model
		});
		if ("usage" in response && response.usage) setTokenUsageAttributes(span, response.usage.input_tokens, response.usage.output_tokens, response.usage.cache_creation_input_tokens, response.usage.cache_read_input_tokens);
	}
}
function addResponseAttributes$1(span, response, recordOutputs) {
	if (!response || typeof response !== "object") return;
	if ("type" in response && response.type === "error") {
		handleResponseError(span, response);
		return;
	}
	if (recordOutputs) addContentAttributes(span, response);
	addMetadataAttributes(span, response);
}
function handleStreamingError(error, span, methodPath) {
	captureException(error, { mechanism: {
		handled: false,
		type: "auto.ai.anthropic",
		data: { function: methodPath }
	} });
	if (span.isRecording()) {
		span.setStatus({
			code: 2,
			message: "internal_error"
		});
		span.end();
	}
	throw error;
}
function handleStreamingRequest(target, invocationThis, args, requestAttributes, operationName, methodPath, params, options, isStreamRequested, isStreamingMethod) {
	const spanConfig = {
		name: `${operationName} ${requestAttributes["gen_ai.request.model"] ?? "unknown"}`,
		op: `gen_ai.${operationName}`,
		attributes: requestAttributes
	};
	if (isStreamRequested && !isStreamingMethod) {
		let originalResult;
		const instrumentedPromise = startSpanManual(spanConfig, (span) => {
			originalResult = target.apply(invocationThis, args);
			if (options.recordInputs && params) addPrivateRequestAttributes$1(span, params, shouldEnableTruncation(options.enableTruncation));
			return (async () => {
				try {
					return instrumentAsyncIterableStream(await originalResult, span, options.recordOutputs ?? false);
				} catch (error) {
					return handleStreamingError(error, span, methodPath);
				}
			})();
		});
		return wrapPromiseWithMethods(originalResult, instrumentedPromise, "auto.ai.anthropic");
	} else return startSpanManual(spanConfig, (span) => {
		try {
			if (options.recordInputs && params) addPrivateRequestAttributes$1(span, params, shouldEnableTruncation(options.enableTruncation));
			suppressDelegatedCreate = true;
			const messageStream = target.apply(invocationThis, args);
			suppressDelegatedCreate = false;
			return instrumentMessageStream(messageStream, span, options.recordOutputs ?? false);
		} catch (error) {
			suppressDelegatedCreate = false;
			return handleStreamingError(error, span, methodPath);
		}
	});
}
function instrumentMethod$1(originalMethod, methodPath, instrumentedMethod, context, options) {
	return new Proxy(originalMethod, { apply(target, thisArg, args) {
		const invocationThis = thisArg !== void 0 ? thisArg : context;
		const isStreamingMethod = instrumentedMethod.streaming === true;
		if (!isStreamingMethod && suppressDelegatedCreate) return target.apply(invocationThis, args);
		const operationName = instrumentedMethod.operation || "unknown";
		const requestAttributes = extractRequestAttributes$1(args, methodPath, operationName);
		const model = requestAttributes["gen_ai.request.model"] ?? "unknown";
		const params = typeof args[0] === "object" ? args[0] : void 0;
		const isStreamRequested = Boolean(params?.stream);
		if (isStreamRequested || isStreamingMethod) return handleStreamingRequest(target, invocationThis, args, requestAttributes, operationName, methodPath, params, options, isStreamRequested, isStreamingMethod);
		let originalResult;
		const instrumentedPromise = startSpan({
			name: `${operationName} ${model}`,
			op: `gen_ai.${operationName}`,
			attributes: requestAttributes
		}, (span) => {
			originalResult = target.apply(invocationThis, args);
			if (options.recordInputs && params) addPrivateRequestAttributes$1(span, params, shouldEnableTruncation(options.enableTruncation));
			return originalResult.then((result) => {
				addResponseAttributes$1(span, result, options.recordOutputs);
				return result;
			}, (error) => {
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.anthropic",
					data: { function: methodPath }
				} });
				throw error;
			});
		});
		return wrapPromiseWithMethods(originalResult, instrumentedPromise, "auto.ai.anthropic");
	} });
}
function instrumentClientInPlace(client, options) {
	for (const methodPath of Object.keys(ANTHROPIC_METHOD_REGISTRY)) {
		const segments = methodPath.split(".");
		const methodName = segments.pop();
		let owner = client;
		for (const segment of segments) owner = owner?.[segment];
		if (!owner || typeof owner[methodName] !== "function") continue;
		const originalMethod = owner[methodName];
		if (INSTRUMENTED_METHODS.has(originalMethod)) continue;
		const instrumented = instrumentMethod$1(originalMethod, methodPath, ANTHROPIC_METHOD_REGISTRY[methodPath], owner, options);
		INSTRUMENTED_METHODS.add(instrumented);
		owner[methodName] = instrumented;
	}
	return client;
}
function instrumentAnthropicAiClient(anthropicAiClient, options) {
	return instrumentClientInPlace(anthropicAiClient, resolveAIRecordingOptions(options));
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/google-genai/constants.js
var GOOGLE_GENAI_METHOD_REGISTRY = {
	"models.generateContent": { operation: "generate_content" },
	"models.generateContentStream": {
		operation: "generate_content",
		streaming: true
	},
	"models.embedContent": { operation: "embeddings" },
	"chats.create": { proxyResultPath: "chat" },
	"chat.sendMessage": { operation: "chat" },
	"chat.sendMessageStream": {
		operation: "chat",
		streaming: true
	}
};
var GOOGLE_GENAI_SYSTEM_NAME = "google_genai";
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/google-genai/streaming.js
function isErrorChunk(chunk, span) {
	const feedback = chunk?.promptFeedback;
	if (feedback?.blockReason) {
		const message = feedback.blockReasonMessage ?? feedback.blockReason;
		span.setStatus({
			code: 2,
			message: "internal_error"
		});
		captureException(`Content blocked: ${message}`, { mechanism: {
			handled: false,
			type: "auto.ai.google_genai"
		} });
		return true;
	}
	return false;
}
function handleResponseMetadata(chunk, state) {
	if (typeof chunk.responseId === "string") state.responseId = chunk.responseId;
	if (typeof chunk.modelVersion === "string") state.responseModel = chunk.modelVersion;
	const usage = chunk.usageMetadata;
	if (usage) {
		if (typeof usage.promptTokenCount === "number") state.promptTokens = usage.promptTokenCount;
		if (typeof usage.candidatesTokenCount === "number") state.completionTokens = usage.candidatesTokenCount;
		if (typeof usage.totalTokenCount === "number") state.totalTokens = usage.totalTokenCount;
	}
}
function handleCandidateContent(chunk, state, recordOutputs) {
	if (Array.isArray(chunk.functionCalls)) state.toolCalls.push(...chunk.functionCalls);
	for (const candidate of chunk.candidates ?? []) {
		if (candidate?.finishReason && !state.finishReasons.includes(candidate.finishReason)) state.finishReasons.push(candidate.finishReason);
		for (const part of candidate?.content?.parts ?? []) {
			if (recordOutputs && part.text) state.responseTexts.push(part.text);
			if (part.functionCall) state.toolCalls.push({
				type: "function",
				id: part.functionCall.id,
				name: part.functionCall.name,
				arguments: part.functionCall.args
			});
		}
	}
}
function processChunk(chunk, state, recordOutputs, span) {
	if (!chunk || isErrorChunk(chunk, span)) return;
	handleResponseMetadata(chunk, state);
	handleCandidateContent(chunk, state, recordOutputs);
}
async function* instrumentStream(stream, span, recordOutputs) {
	const state = {
		responseTexts: [],
		finishReasons: [],
		toolCalls: []
	};
	try {
		for await (const chunk of stream) {
			processChunk(chunk, state, recordOutputs, span);
			yield chunk;
		}
	} finally {
		endStreamSpan(span, state, recordOutputs);
	}
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/google-genai/utils.js
function contentUnionToMessages(content, role = "user") {
	if (typeof content === "string") return [{
		role,
		content
	}];
	if (Array.isArray(content)) return content.flatMap((content2) => contentUnionToMessages(content2, role));
	if (typeof content !== "object" || !content) return [];
	if ("role" in content && typeof content.role === "string") return [content];
	if ("parts" in content) return [{
		...content,
		role
	}];
	return [{
		role,
		content
	}];
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/google-genai/index.js
function extractModel(params, context) {
	if ("model" in params && typeof params.model === "string") return params.model;
	if (context && typeof context === "object") {
		const contextObj = context;
		if ("model" in contextObj && typeof contextObj.model === "string") return contextObj.model;
		if ("modelVersion" in contextObj && typeof contextObj.modelVersion === "string") return contextObj.modelVersion;
	}
	return "unknown";
}
function extractConfigAttributes(config) {
	const attributes = {};
	if ("temperature" in config && typeof config.temperature === "number") attributes[GEN_AI_REQUEST_TEMPERATURE_ATTRIBUTE] = config.temperature;
	if ("topP" in config && typeof config.topP === "number") attributes[GEN_AI_REQUEST_TOP_P_ATTRIBUTE] = config.topP;
	if ("topK" in config && typeof config.topK === "number") attributes[GEN_AI_REQUEST_TOP_K_ATTRIBUTE] = config.topK;
	if ("maxOutputTokens" in config && typeof config.maxOutputTokens === "number") attributes[GEN_AI_REQUEST_MAX_TOKENS_ATTRIBUTE] = config.maxOutputTokens;
	if ("frequencyPenalty" in config && typeof config.frequencyPenalty === "number") attributes[GEN_AI_REQUEST_FREQUENCY_PENALTY_ATTRIBUTE] = config.frequencyPenalty;
	if ("presencePenalty" in config && typeof config.presencePenalty === "number") attributes[GEN_AI_REQUEST_PRESENCE_PENALTY_ATTRIBUTE] = config.presencePenalty;
	return attributes;
}
function extractRequestAttributes(operationName, params, context) {
	const attributes = {
		[GEN_AI_SYSTEM_ATTRIBUTE]: GOOGLE_GENAI_SYSTEM_NAME,
		[GEN_AI_OPERATION_NAME_ATTRIBUTE]: operationName,
		[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ai.google_genai"
	};
	if (params) {
		attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = extractModel(params, context);
		if ("config" in params && typeof params.config === "object" && params.config) {
			const config = params.config;
			Object.assign(attributes, extractConfigAttributes(config));
			if ("tools" in config && Array.isArray(config.tools)) {
				const functionDeclarations = config.tools.flatMap((tool) => tool.functionDeclarations);
				attributes[GEN_AI_REQUEST_AVAILABLE_TOOLS_ATTRIBUTE] = JSON.stringify(functionDeclarations);
			}
		}
	} else attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = extractModel({}, context);
	return attributes;
}
function addPrivateRequestAttributes(span, params, operationName, enableTruncation) {
	if (operationName === "embeddings") {
		const contents = params.contents;
		if (contents != null) span.setAttribute(GEN_AI_EMBEDDINGS_INPUT_ATTRIBUTE, typeof contents === "string" ? contents : JSON.stringify(contents));
		return;
	}
	const messages = [];
	if ("config" in params && params.config && typeof params.config === "object" && "systemInstruction" in params.config && params.config.systemInstruction) messages.push(...contentUnionToMessages(params.config.systemInstruction, "system"));
	if ("history" in params) messages.push(...contentUnionToMessages(params.history, "user"));
	if ("contents" in params) messages.push(...contentUnionToMessages(params.contents, "user"));
	if ("message" in params) messages.push(...contentUnionToMessages(params.message, "user"));
	if (Array.isArray(messages) && messages.length) {
		const { systemInstructions, filteredMessages } = extractSystemInstructions(messages);
		if (systemInstructions) span.setAttribute(GEN_AI_SYSTEM_INSTRUCTIONS_ATTRIBUTE, systemInstructions);
		const filteredLength = Array.isArray(filteredMessages) ? filteredMessages.length : 0;
		span.setAttributes({
			[GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE]: filteredLength,
			[GEN_AI_INPUT_MESSAGES_ATTRIBUTE]: enableTruncation ? getTruncatedJsonString(filteredMessages) : stringify(filteredMessages)
		});
	}
}
function addResponseAttributes(span, response, recordOutputs) {
	if (!response || typeof response !== "object") return;
	if (response.modelVersion) span.setAttribute(GEN_AI_RESPONSE_MODEL_ATTRIBUTE, response.modelVersion);
	if (response.usageMetadata && typeof response.usageMetadata === "object") {
		const usage = response.usageMetadata;
		if (typeof usage.promptTokenCount === "number") span.setAttributes({ [GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE]: usage.promptTokenCount });
		if (typeof usage.candidatesTokenCount === "number") span.setAttributes({ [GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE]: usage.candidatesTokenCount });
		if (typeof usage.totalTokenCount === "number") span.setAttributes({ [GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE]: usage.totalTokenCount });
	}
	if (recordOutputs && Array.isArray(response.candidates) && response.candidates.length > 0) {
		const responseTexts = response.candidates.map((candidate) => {
			if (candidate.content?.parts && Array.isArray(candidate.content.parts)) return candidate.content.parts.map((part) => typeof part.text === "string" ? part.text : "").filter((text) => text.length > 0).join("");
			return "";
		}).filter((text) => text.length > 0);
		if (responseTexts.length > 0) span.setAttributes({ [GEN_AI_RESPONSE_TEXT_ATTRIBUTE]: responseTexts.join("") });
	}
	if (recordOutputs && response.functionCalls) {
		const functionCalls = response.functionCalls;
		if (Array.isArray(functionCalls) && functionCalls.length > 0) span.setAttributes({ [GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE]: JSON.stringify(functionCalls) });
	}
}
function instrumentMethod(originalMethod, methodPath, instrumentedMethod, context, options) {
	const isEmbeddings = instrumentedMethod.operation === "embeddings";
	return new Proxy(originalMethod, { apply(target, _, args) {
		const operationName = instrumentedMethod.operation || "unknown";
		const params = args[0];
		const requestAttributes = extractRequestAttributes(operationName, params, context);
		const model = requestAttributes["gen_ai.request.model"] ?? "unknown";
		if (instrumentedMethod.streaming) return startSpanManual({
			name: `${operationName} ${model}`,
			op: `gen_ai.${operationName}`,
			attributes: requestAttributes
		}, async (span) => {
			try {
				if (options.recordInputs && params) addPrivateRequestAttributes(span, params, operationName, shouldEnableTruncation(options.enableTruncation));
				return instrumentStream(await target.apply(context, args), span, Boolean(options.recordOutputs));
			} catch (error) {
				span.setStatus({
					code: 2,
					message: "internal_error"
				});
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.google_genai",
					data: { function: methodPath }
				} });
				span.end();
				throw error;
			}
		});
		return startSpan({
			name: `${operationName} ${model}`,
			op: `gen_ai.${operationName}`,
			attributes: requestAttributes
		}, (span) => {
			if (options.recordInputs && params) addPrivateRequestAttributes(span, params, operationName, shouldEnableTruncation(options.enableTruncation));
			return handleCallbackErrors(() => target.apply(context, args), (error) => {
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.google_genai",
					data: { function: methodPath }
				} });
			}, () => {}, (result) => {
				if (!isEmbeddings) addResponseAttributes(span, result, options.recordOutputs);
			});
		});
	} });
}
function createDeepProxy(target, currentPath = "", options) {
	return new Proxy(target, { get: (t, prop, receiver) => {
		const value = Reflect.get(t, prop, receiver);
		const methodPath = buildMethodPath(currentPath, String(prop));
		const instrumentedMethod = GOOGLE_GENAI_METHOD_REGISTRY[methodPath];
		if (typeof value === "function" && instrumentedMethod) {
			const wrappedMethod = instrumentedMethod.operation ? instrumentMethod(value, methodPath, instrumentedMethod, t, options) : value.bind(t);
			if (!instrumentedMethod.proxyResultPath) return wrappedMethod;
			return function(...args) {
				const result = wrappedMethod(...args);
				if (result && typeof result === "object") return createDeepProxy(result, instrumentedMethod.proxyResultPath, options);
				return result;
			};
		}
		if (typeof value === "function") return value.bind(t);
		if (value && typeof value === "object") return createDeepProxy(value, methodPath, options);
		return value;
	} });
}
function instrumentGoogleGenAIClient(client, options) {
	return createDeepProxy(client, "", resolveAIRecordingOptions(options));
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langchain/constants.js
var LANGCHAIN_ORIGIN = "auto.ai.langchain";
var ROLE_MAP = {
	human: "user",
	ai: "assistant",
	assistant: "assistant",
	system: "system",
	function: "function",
	tool: "tool"
};
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langchain/utils.js
var setIfDefined = (target, key, value) => {
	if (value != null) target[key] = value;
};
var setNumberIfDefined = (target, key, value) => {
	const n = Number(value);
	if (!Number.isNaN(n)) target[key] = n;
};
function normalizeContent(v) {
	if (Array.isArray(v)) try {
		const stripped = v.map((part) => part && typeof part === "object" && isContentMedia(part) ? stripInlineMediaFromSingleMessage(part) : part);
		return JSON.stringify(stripped);
	} catch {
		return String(v);
	}
	return stringify(v, String);
}
function normalizeMessageRole(role) {
	const normalized = role.toLowerCase();
	return ROLE_MAP[normalized] ?? normalized;
}
function normalizeRoleNameFromCtor(name) {
	if (name.includes("System")) return "system";
	if (name.includes("Human")) return "user";
	if (name.includes("AI") || name.includes("Assistant")) return "assistant";
	if (name.includes("Function")) return "function";
	if (name.includes("Tool")) return "tool";
	return "user";
}
function getInvocationParams(tags) {
	if (!tags || Array.isArray(tags)) return void 0;
	return tags.invocation_params;
}
function normalizeLangChainMessages(messages) {
	return messages.map((message) => {
		const maybeGetType = message._getType;
		if (typeof maybeGetType === "function") return {
			role: normalizeMessageRole(maybeGetType.call(message)),
			content: normalizeContent(message.content)
		};
		if (message.lc === 1 && message.kwargs) {
			const id = message.id;
			const messageType = Array.isArray(id) && id.length > 0 ? id[id.length - 1] : "";
			return {
				role: normalizeMessageRole(typeof messageType === "string" ? normalizeRoleNameFromCtor(messageType) : "user"),
				content: normalizeContent(message.kwargs?.content)
			};
		}
		if (message.type) return {
			role: normalizeMessageRole(String(message.type).toLowerCase()),
			content: normalizeContent(message.content)
		};
		if (message.role) return {
			role: normalizeMessageRole(String(message.role)),
			content: normalizeContent(message.content)
		};
		const ctor = message.constructor?.name;
		if (ctor && ctor !== "Object") return {
			role: normalizeMessageRole(normalizeRoleNameFromCtor(ctor)),
			content: normalizeContent(message.content)
		};
		return {
			role: "user",
			content: normalizeContent(message.content)
		};
	});
}
function extractCommonRequestAttributes(serialized, invocationParams, langSmithMetadata) {
	const attrs = {};
	const kwargs = "kwargs" in serialized ? serialized.kwargs : void 0;
	setNumberIfDefined(attrs, GEN_AI_REQUEST_TEMPERATURE_ATTRIBUTE, invocationParams?.temperature ?? langSmithMetadata?.ls_temperature ?? kwargs?.temperature);
	setNumberIfDefined(attrs, GEN_AI_REQUEST_MAX_TOKENS_ATTRIBUTE, invocationParams?.max_tokens ?? langSmithMetadata?.ls_max_tokens ?? kwargs?.max_tokens);
	setNumberIfDefined(attrs, GEN_AI_REQUEST_TOP_P_ATTRIBUTE, invocationParams?.top_p ?? kwargs?.top_p);
	const frequencyPenalty = invocationParams?.frequency_penalty;
	setNumberIfDefined(attrs, GEN_AI_REQUEST_FREQUENCY_PENALTY_ATTRIBUTE, frequencyPenalty);
	const presencePenalty = invocationParams?.presence_penalty;
	setNumberIfDefined(attrs, GEN_AI_REQUEST_PRESENCE_PENALTY_ATTRIBUTE, presencePenalty);
	if (invocationParams && "stream" in invocationParams) setIfDefined(attrs, GEN_AI_REQUEST_STREAM_ATTRIBUTE, Boolean(invocationParams.stream));
	return attrs;
}
function baseRequestAttributes(system, modelName, serialized, invocationParams, langSmithMetadata) {
	return {
		[GEN_AI_SYSTEM_ATTRIBUTE]: stringify(system ?? "langchain", String),
		[GEN_AI_OPERATION_NAME_ATTRIBUTE]: "chat",
		[GEN_AI_REQUEST_MODEL_ATTRIBUTE]: stringify(modelName, String),
		[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: LANGCHAIN_ORIGIN,
		...extractCommonRequestAttributes(serialized, invocationParams, langSmithMetadata)
	};
}
function extractLLMRequestAttributes(llm, prompts, recordInputs, enableTruncation, invocationParams, langSmithMetadata) {
	const system = langSmithMetadata?.ls_provider;
	const attrs = baseRequestAttributes(system, invocationParams?.model ?? langSmithMetadata?.ls_model_name ?? "unknown", llm, invocationParams, langSmithMetadata);
	if (recordInputs && Array.isArray(prompts) && prompts.length > 0) {
		setIfDefined(attrs, GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE, prompts.length);
		const messages = prompts.map((p) => ({
			role: "user",
			content: p
		}));
		setIfDefined(attrs, GEN_AI_INPUT_MESSAGES_ATTRIBUTE, enableTruncation ? getTruncatedJsonString(messages) : stringify(messages));
	}
	return attrs;
}
function extractChatModelRequestAttributes(llm, langChainMessages, recordInputs, enableTruncation, invocationParams, langSmithMetadata) {
	const attrs = baseRequestAttributes(langSmithMetadata?.ls_provider ?? llm.id?.[2], invocationParams?.model ?? langSmithMetadata?.ls_model_name ?? "unknown", llm, invocationParams, langSmithMetadata);
	if (recordInputs && Array.isArray(langChainMessages) && langChainMessages.length > 0) {
		const { systemInstructions, filteredMessages } = extractSystemInstructions(normalizeLangChainMessages(langChainMessages.flat()));
		if (systemInstructions) setIfDefined(attrs, GEN_AI_SYSTEM_INSTRUCTIONS_ATTRIBUTE, systemInstructions);
		setIfDefined(attrs, GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE, Array.isArray(filteredMessages) ? filteredMessages.length : 0);
		setIfDefined(attrs, GEN_AI_INPUT_MESSAGES_ATTRIBUTE, enableTruncation ? getTruncatedJsonString(filteredMessages) : stringify(filteredMessages));
	}
	return attrs;
}
function addToolCallsAttributes(generations, attrs) {
	const toolCalls = [];
	const flatGenerations = generations.flat();
	for (const gen of flatGenerations) {
		const msgToolCalls = gen.message?.tool_calls;
		if (Array.isArray(msgToolCalls) && msgToolCalls.length > 0) toolCalls.push(...msgToolCalls);
		else {
			const content = gen.message?.content;
			if (Array.isArray(content)) for (const item of content) {
				const t = item;
				if (t.type === "tool_use") toolCalls.push(t);
			}
		}
	}
	if (toolCalls.length > 0) setIfDefined(attrs, GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE, stringify(toolCalls, String));
}
function addTokenUsageAttributes(llmOutput, attrs) {
	if (!llmOutput) return;
	const tokenUsage = llmOutput.tokenUsage;
	const anthropicUsage = llmOutput.usage;
	if (tokenUsage) {
		setNumberIfDefined(attrs, GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE, tokenUsage.promptTokens);
		setNumberIfDefined(attrs, GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE, tokenUsage.completionTokens);
		setNumberIfDefined(attrs, GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE, tokenUsage.totalTokens);
	} else if (anthropicUsage) {
		setNumberIfDefined(attrs, GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE, anthropicUsage.input_tokens);
		setNumberIfDefined(attrs, GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE, anthropicUsage.output_tokens);
		const input = Number(anthropicUsage.input_tokens);
		const output = Number(anthropicUsage.output_tokens);
		const total = (Number.isNaN(input) ? 0 : input) + (Number.isNaN(output) ? 0 : output);
		if (total > 0) setNumberIfDefined(attrs, GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE, total);
		if (anthropicUsage.cache_creation_input_tokens !== void 0) setNumberIfDefined(attrs, GEN_AI_USAGE_CACHE_CREATION_INPUT_TOKENS_ATTRIBUTE, anthropicUsage.cache_creation_input_tokens);
		if (anthropicUsage.cache_read_input_tokens !== void 0) setNumberIfDefined(attrs, GEN_AI_USAGE_CACHE_READ_INPUT_TOKENS_ATTRIBUTE, anthropicUsage.cache_read_input_tokens);
	}
}
function extractLlmResponseAttributes(llmResult, recordOutputs) {
	if (!llmResult) return;
	const attrs = {};
	if (Array.isArray(llmResult.generations)) {
		const finishReasons = llmResult.generations.flat().map((g) => {
			if (g.generationInfo?.finish_reason) return g.generationInfo.finish_reason;
			if (g.generation_info?.finish_reason) return g.generation_info.finish_reason;
			return null;
		}).filter((r) => typeof r === "string");
		if (finishReasons.length > 0) setIfDefined(attrs, GEN_AI_RESPONSE_FINISH_REASONS_ATTRIBUTE, stringify(finishReasons, String));
		addToolCallsAttributes(llmResult.generations, attrs);
		if (recordOutputs) {
			const texts = llmResult.generations.flat().map((gen) => gen.text ?? gen.message?.content).filter((t) => typeof t === "string");
			if (texts.length > 0) setIfDefined(attrs, GEN_AI_RESPONSE_TEXT_ATTRIBUTE, stringify(texts, String));
		}
	}
	addTokenUsageAttributes(llmResult.llmOutput, attrs);
	const llmOutput = llmResult.llmOutput;
	const v1Message = (llmResult.generations?.[0]?.[0])?.message;
	const modelName = llmOutput?.model_name ?? llmOutput?.model ?? v1Message?.response_metadata?.model_name;
	if (modelName) setIfDefined(attrs, GEN_AI_RESPONSE_MODEL_ATTRIBUTE, modelName);
	const responseId = llmOutput?.id ?? v1Message?.id;
	if (responseId) setIfDefined(attrs, GEN_AI_RESPONSE_ID_ATTRIBUTE, responseId);
	const stopReason = llmOutput?.stop_reason ?? v1Message?.response_metadata?.finish_reason;
	if (stopReason) setIfDefined(attrs, GEN_AI_RESPONSE_STOP_REASON_ATTRIBUTE, stringify(stopReason, String));
	return attrs;
}
function getAgentNameFromMetadata(metadata) {
	const attrs = {};
	const agentName = metadata?.lc_agent_name;
	if (typeof agentName === "string") attrs[GEN_AI_AGENT_NAME_ATTRIBUTE] = agentName;
	return attrs;
}
function extractToolDefinitions(extraParams) {
	const tools = extraParams?.invocation_params?.tools ?? extraParams?.options?.tools;
	if (!Array.isArray(tools) || tools.length === 0) return void 0;
	const toolDefs = tools.map((tool) => {
		const fn = tool.function;
		return {
			type: "function",
			name: tool.name ?? fn?.name ?? "",
			description: tool.description ?? fn?.description
		};
	});
	return JSON.stringify(toolDefs);
}
function isCallbackManager(value) {
	if (!value || typeof value !== "object") return false;
	const candidate = value;
	return typeof candidate.addHandler === "function" && typeof candidate.copy === "function";
}
function isSentryHandler(handler) {
	return typeof handler === "object" && handler?.name === "SentryCallbackHandler";
}
function containsSentryHandler(handlers) {
	return handlers.some(isSentryHandler);
}
function _INTERNAL_mergeLangChainCallbackHandler(existing, sentryHandler) {
	if (!existing) return [sentryHandler];
	if (isCallbackManager(existing)) {
		if (containsSentryHandler(existing.handlers ?? [])) return existing;
		const copied = existing.copy();
		copied.addHandler(sentryHandler, true);
		return copied;
	}
	const handlers = Array.isArray(existing) ? existing : [existing];
	if (containsSentryHandler(handlers)) return existing;
	return [...handlers, sentryHandler];
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langchain/index.js
function createLangChainCallbackHandler(options = {}) {
	const { recordInputs, recordOutputs } = resolveAIRecordingOptions(options);
	const enableTruncation = shouldEnableTruncation(options.enableTruncation);
	const spanMap = /* @__PURE__ */ new Map();
	const exitSpan = (runId) => {
		const span = spanMap.get(runId);
		if (span?.isRecording()) {
			span.end();
			spanMap.delete(runId);
		}
	};
	const handler = {
		lc_serializable: false,
		lc_namespace: [
			"langchain_core",
			"callbacks",
			"sentry"
		],
		lc_secrets: void 0,
		lc_attributes: void 0,
		lc_aliases: void 0,
		lc_serializable_keys: void 0,
		lc_id: [
			"langchain_core",
			"callbacks",
			"sentry"
		],
		lc_kwargs: {},
		name: "SentryCallbackHandler",
		ignoreLLM: false,
		ignoreChain: false,
		ignoreAgent: false,
		ignoreRetriever: false,
		ignoreCustomEvent: false,
		raiseError: false,
		awaitHandlers: true,
		handleLLMStart(llm, prompts, runId, _parentRunId, _extraParams, tags, metadata, _runName) {
			const invocationParams = getInvocationParams(tags);
			const attributes = extractLLMRequestAttributes(llm, prompts, recordInputs, enableTruncation, invocationParams, metadata);
			const modelName = attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE];
			const operationName = attributes[GEN_AI_OPERATION_NAME_ATTRIBUTE];
			startSpanManual({
				name: `${operationName} ${modelName}`,
				op: "gen_ai.chat",
				attributes: {
					...getAgentNameFromMetadata(metadata),
					...attributes,
					[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "gen_ai.chat"
				}
			}, (span) => {
				spanMap.set(runId, span);
				return span;
			});
		},
		handleChatModelStart(llm, messages, runId, _parentRunId, extraParams, tags, metadata, _runName) {
			const invocationParams = getInvocationParams(tags);
			const attributes = extractChatModelRequestAttributes(llm, messages, recordInputs, enableTruncation, invocationParams, metadata);
			const toolDefsJson = extractToolDefinitions(extraParams);
			if (toolDefsJson) attributes[GEN_AI_REQUEST_AVAILABLE_TOOLS_ATTRIBUTE] = toolDefsJson;
			const modelName = attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE];
			const operationName = attributes[GEN_AI_OPERATION_NAME_ATTRIBUTE];
			startSpanManual({
				name: `${operationName} ${modelName}`,
				op: "gen_ai.chat",
				attributes: {
					...getAgentNameFromMetadata(metadata),
					...attributes,
					[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "gen_ai.chat"
				}
			}, (span) => {
				spanMap.set(runId, span);
				return span;
			});
		},
		handleLLMEnd(output, runId, _parentRunId, _tags, _extraParams) {
			const span = spanMap.get(runId);
			if (span?.isRecording()) {
				const attributes = extractLlmResponseAttributes(output, recordOutputs);
				if (attributes) span.setAttributes(attributes);
				exitSpan(runId);
			}
		},
		handleLLMError(error, runId) {
			const span = spanMap.get(runId);
			if (span?.isRecording()) {
				span.setStatus({
					code: 2,
					message: "internal_error"
				});
				exitSpan(runId);
			}
			captureException(error, { mechanism: {
				handled: false,
				type: `${LANGCHAIN_ORIGIN}.llm_error_handler`
			} });
		},
		handleChainStart(chain, inputs, runId, _parentRunId, _tags, metadata, _runType, runName) {
			if (metadata?.__sentry_langgraph__) return;
			const chainName = runName || chain.name || "unknown_chain";
			const attributes = {
				[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ai.langchain",
				"langchain.chain.name": chainName
			};
			if (recordInputs) attributes["langchain.chain.inputs"] = JSON.stringify(inputs);
			startSpanManual({
				name: `chain ${chainName}`,
				op: "gen_ai.invoke_agent",
				attributes: {
					...attributes,
					[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "gen_ai.invoke_agent"
				}
			}, (span) => {
				spanMap.set(runId, span);
				return span;
			});
		},
		handleChainEnd(outputs, runId) {
			const span = spanMap.get(runId);
			if (span?.isRecording()) {
				if (recordOutputs) span.setAttributes({ "langchain.chain.outputs": JSON.stringify(outputs) });
				exitSpan(runId);
			}
		},
		handleChainError(error, runId) {
			const span = spanMap.get(runId);
			if (span?.isRecording()) {
				span.setStatus({
					code: 2,
					message: "internal_error"
				});
				exitSpan(runId);
			}
			captureException(error, { mechanism: {
				handled: false,
				type: `${LANGCHAIN_ORIGIN}.chain_error_handler`
			} });
		},
		handleToolStart(tool, input, runId, _parentRunId, _tags, metadata, runName) {
			if (metadata?.__sentry_langgraph__) return;
			const toolName = runName || tool.name || "unknown_tool";
			const attributes = {
				...getAgentNameFromMetadata(metadata),
				[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: LANGCHAIN_ORIGIN,
				[GEN_AI_OPERATION_NAME_ATTRIBUTE]: "execute_tool",
				[GEN_AI_TOOL_NAME_ATTRIBUTE]: toolName
			};
			if (recordInputs) attributes[GEN_AI_TOOL_INPUT_ATTRIBUTE] = input;
			startSpanManual({
				name: `execute_tool ${toolName}`,
				op: "gen_ai.execute_tool",
				attributes: {
					...attributes,
					[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "gen_ai.execute_tool"
				}
			}, (span) => {
				spanMap.set(runId, span);
				return span;
			});
		},
		handleToolEnd(output, runId) {
			const span = spanMap.get(runId);
			if (span?.isRecording()) {
				if (recordOutputs) {
					const outputObj = output;
					const content = outputObj && typeof outputObj === "object" && "content" in outputObj ? outputObj.content : output;
					span.setAttributes({ [GEN_AI_TOOL_OUTPUT_ATTRIBUTE]: typeof content === "string" ? content : JSON.stringify(content) });
				}
				exitSpan(runId);
			}
		},
		handleToolError(error, runId) {
			const span = spanMap.get(runId);
			if (span?.isRecording()) {
				span.setStatus({
					code: 2,
					message: "internal_error"
				});
				exitSpan(runId);
			}
			captureException(error, { mechanism: {
				handled: false,
				type: `${LANGCHAIN_ORIGIN}.tool_error_handler`
			} });
		},
		copy() {
			return handler;
		},
		toJSON() {
			return {
				lc: 1,
				type: "not_implemented",
				id: handler.lc_id
			};
		},
		toJSONNotImplemented() {
			return {
				lc: 1,
				type: "not_implemented",
				id: handler.lc_id
			};
		}
	};
	return handler;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langchain/embeddings.js
function inferSystemFromInstance(instance) {
	const name = instance.constructor?.name ?? "";
	if (name.includes("OpenAI")) return "openai";
	if (name.includes("Google")) return "google_genai";
	if (name.includes("Mistral")) return "mistralai";
	if (name.includes("Vertex")) return "google_vertexai";
	if (name.includes("Bedrock")) return "aws_bedrock";
	if (name.includes("Ollama")) return "ollama";
	if (name.includes("Cloudflare")) return "cloudflare";
	if (name.includes("Cohere")) return "cohere";
	return "langchain";
}
function extractEmbeddingAttributes(instance) {
	const embeddingsInstance = instance ?? {};
	const attributes = {
		[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: LANGCHAIN_ORIGIN,
		[SEMANTIC_ATTRIBUTE_SENTRY_OP]: GEN_AI_EMBEDDINGS_OPERATION_ATTRIBUTE,
		[GEN_AI_OPERATION_NAME_ATTRIBUTE]: "embeddings",
		[GEN_AI_REQUEST_MODEL_ATTRIBUTE]: embeddingsInstance.model ?? "unknown"
	};
	attributes[GEN_AI_SYSTEM_ATTRIBUTE] = inferSystemFromInstance(embeddingsInstance);
	if ("dimensions" in embeddingsInstance) attributes[GEN_AI_REQUEST_DIMENSIONS_ATTRIBUTE] = embeddingsInstance.dimensions;
	if ("encodingFormat" in embeddingsInstance) attributes[GEN_AI_REQUEST_ENCODING_FORMAT_ATTRIBUTE] = embeddingsInstance.encodingFormat;
	return attributes;
}
function _INTERNAL_getLangChainEmbeddingsSpanOptions(instance, input, options = {}) {
	const { recordInputs } = resolveAIRecordingOptions(options);
	const attributes = extractEmbeddingAttributes(instance);
	const modelName = attributes["gen_ai.request.model"] || "unknown";
	if (recordInputs && input != null) attributes[GEN_AI_EMBEDDINGS_INPUT_ATTRIBUTE] = typeof input === "string" ? input : JSON.stringify(input);
	return {
		name: `embeddings ${modelName}`,
		op: GEN_AI_EMBEDDINGS_OPERATION_ATTRIBUTE,
		attributes
	};
}
function instrumentEmbeddingMethod(originalMethod, options = {}) {
	return new Proxy(originalMethod, { apply(target, thisArg, args) {
		return startSpan(_INTERNAL_getLangChainEmbeddingsSpanOptions(thisArg, args[0], options), () => {
			return Reflect.apply(target, thisArg, args).then(void 0, (error) => {
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.langchain"
				} });
				throw error;
			});
		});
	} });
}
function instrumentLangChainEmbeddings(instance, options) {
	const embeddingsInstance = instance;
	if (typeof embeddingsInstance.embedQuery === "function") embeddingsInstance.embedQuery = instrumentEmbeddingMethod(embeddingsInstance.embedQuery, options);
	if (typeof embeddingsInstance.embedDocuments === "function") embeddingsInstance.embedDocuments = instrumentEmbeddingMethod(embeddingsInstance.embedDocuments, options);
	return instance;
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langgraph/constants.js
var LANGGRAPH_ORIGIN = "auto.ai.langgraph";
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langgraph/utils.js
function extractLLMFromParams(args) {
	const arg = args[0];
	if (typeof arg !== "object" || !arg || !("llm" in arg) || !arg.llm || typeof arg.llm !== "object") return null;
	const llm = arg.llm;
	if (typeof llm.modelName !== "string" && typeof llm.model !== "string") return null;
	return llm;
}
function extractAgentNameFromParams(args) {
	const arg = args[0];
	if (typeof arg === "object" && !!arg && "name" in arg && typeof arg.name === "string") return arg.name;
	return null;
}
function wrapToolsWithSpans(tools, options, agentName) {
	const SENTRY_WRAPPED = "__sentry_tool_wrapped__";
	for (const tool of tools) {
		if (!tool || typeof tool !== "object") continue;
		const t = tool;
		const originalInvoke = t.invoke;
		if (typeof originalInvoke !== "function" || Object.prototype.hasOwnProperty.call(t, SENTRY_WRAPPED)) continue;
		const toolName = typeof t.name === "string" ? t.name : "unknown_tool";
		const toolDescription = typeof t.description === "string" ? t.description : void 0;
		t.invoke = new Proxy(originalInvoke, { apply(target, thisArg, args) {
			const spanAttributes = {
				[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: LANGGRAPH_ORIGIN,
				[SEMANTIC_ATTRIBUTE_SENTRY_OP]: GEN_AI_EXECUTE_TOOL_OPERATION_ATTRIBUTE,
				[GEN_AI_OPERATION_NAME_ATTRIBUTE]: "execute_tool",
				[GEN_AI_TOOL_NAME_ATTRIBUTE]: toolName,
				[GEN_AI_TOOL_TYPE_ATTRIBUTE]: "function"
			};
			const callAgentName = args[1]?.metadata?.lc_agent_name ?? agentName;
			if (typeof callAgentName === "string") spanAttributes[GEN_AI_AGENT_NAME_ATTRIBUTE] = callAgentName;
			if (toolDescription) spanAttributes[GEN_AI_TOOL_DESCRIPTION_ATTRIBUTE] = toolDescription;
			const input = args[0];
			if (typeof input === "object" && !!input) {
				if ("id" in input && typeof input.id === "string") spanAttributes[GEN_AI_TOOL_CALL_ID_ATTRIBUTE] = input.id;
				if (options.recordInputs) {
					const toolArgs = "args" in input && typeof input.args === "object" ? input.args : input;
					try {
						spanAttributes[GEN_AI_TOOL_INPUT_ATTRIBUTE] = JSON.stringify(toolArgs);
					} catch {}
				}
			}
			return startSpan({
				op: GEN_AI_EXECUTE_TOOL_OPERATION_ATTRIBUTE,
				name: `execute_tool ${toolName}`,
				attributes: spanAttributes
			}, async (span) => {
				try {
					const result = await Reflect.apply(target, thisArg, args);
					if (options.recordOutputs) try {
						const resultObj = result;
						const content = resultObj && typeof resultObj === "object" && "content" in resultObj ? resultObj.content : result;
						span.setAttribute(GEN_AI_TOOL_OUTPUT_ATTRIBUTE, typeof content === "string" ? content : JSON.stringify(content));
					} catch {}
					return result;
				} catch (error) {
					span.setStatus({
						code: 2,
						message: "internal_error"
					});
					captureException(error, { mechanism: {
						handled: false,
						type: "auto.ai.langgraph.error"
					} });
					throw error;
				}
			});
		} });
		Object.defineProperty(t, SENTRY_WRAPPED, {
			value: true,
			enumerable: false
		});
	}
	return tools;
}
function extractToolCalls(messages) {
	if (!messages || messages.length === 0) return null;
	const toolCalls = [];
	for (const message of messages) if (message && typeof message === "object") {
		const msgToolCalls = message.tool_calls;
		if (msgToolCalls && Array.isArray(msgToolCalls)) toolCalls.push(...msgToolCalls);
	}
	return toolCalls.length > 0 ? toolCalls : null;
}
function extractTokenUsageFromMessage(message) {
	const msg = message;
	let inputTokens = 0;
	let outputTokens = 0;
	let totalTokens = 0;
	if (msg.usage_metadata && typeof msg.usage_metadata === "object") {
		const usage = msg.usage_metadata;
		if (typeof usage.input_tokens === "number") inputTokens = usage.input_tokens;
		if (typeof usage.output_tokens === "number") outputTokens = usage.output_tokens;
		if (typeof usage.total_tokens === "number") totalTokens = usage.total_tokens;
		return {
			inputTokens,
			outputTokens,
			totalTokens
		};
	}
	if (msg.response_metadata && typeof msg.response_metadata === "object") {
		const metadata = msg.response_metadata;
		if (metadata.tokenUsage && typeof metadata.tokenUsage === "object") {
			const tokenUsage = metadata.tokenUsage;
			if (typeof tokenUsage.promptTokens === "number") inputTokens = tokenUsage.promptTokens;
			if (typeof tokenUsage.completionTokens === "number") outputTokens = tokenUsage.completionTokens;
			if (typeof tokenUsage.totalTokens === "number") totalTokens = tokenUsage.totalTokens;
		}
	}
	return {
		inputTokens,
		outputTokens,
		totalTokens
	};
}
function extractModelMetadata(span, message) {
	const msg = message;
	if (msg.response_metadata && typeof msg.response_metadata === "object") {
		const metadata = msg.response_metadata;
		if (metadata.model_name && typeof metadata.model_name === "string") span.setAttribute(GEN_AI_RESPONSE_MODEL_ATTRIBUTE, metadata.model_name);
		if (metadata.finish_reason && typeof metadata.finish_reason === "string") span.setAttribute(GEN_AI_RESPONSE_FINISH_REASONS_ATTRIBUTE, [metadata.finish_reason]);
	}
}
function extractToolsFromCompiledGraph(compiledGraph) {
	if (!compiledGraph.builder?.nodes?.tools?.runnable?.tools) return null;
	const tools = compiledGraph.builder?.nodes?.tools?.runnable?.tools;
	if (!tools || !Array.isArray(tools) || tools.length === 0) return null;
	return tools.map((tool) => ({
		name: tool.lc_kwargs?.name,
		description: tool.lc_kwargs?.description,
		schema: tool.lc_kwargs?.schema
	}));
}
function setResponseAttributes(span, inputMessages, result) {
	const outputMessages = result?.messages;
	if (!outputMessages || !Array.isArray(outputMessages)) return;
	const inputCount = inputMessages?.length ?? 0;
	const newMessages = outputMessages.length > inputCount ? outputMessages.slice(inputCount) : [];
	if (newMessages.length === 0) return;
	const toolCalls = extractToolCalls(newMessages);
	if (toolCalls) span.setAttribute(GEN_AI_RESPONSE_TOOL_CALLS_ATTRIBUTE, JSON.stringify(toolCalls));
	const normalizedNewMessages = normalizeLangChainMessages(newMessages);
	span.setAttribute(GEN_AI_RESPONSE_TEXT_ATTRIBUTE, JSON.stringify(normalizedNewMessages));
	let totalInputTokens = 0;
	let totalOutputTokens = 0;
	let totalTokens = 0;
	for (const message of newMessages) {
		const tokens = extractTokenUsageFromMessage(message);
		totalInputTokens += tokens.inputTokens;
		totalOutputTokens += tokens.outputTokens;
		totalTokens += tokens.totalTokens;
		extractModelMetadata(span, message);
	}
	if (totalInputTokens > 0) span.setAttribute(GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE, totalInputTokens);
	if (totalOutputTokens > 0) span.setAttribute(GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE, totalOutputTokens);
	if (totalTokens > 0) span.setAttribute(GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE, totalTokens);
}
//#endregion
//#region node_modules/@sentry/core/build/esm/tracing/langgraph/index.js
var _insideCreateReactAgent = false;
var SENTRY_PATCHED = "__sentry_patched__";
function _INTERNAL_getLangGraphCreateAgentSpanOptions(agentName) {
	const attributes = {
		[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: LANGGRAPH_ORIGIN,
		[SEMANTIC_ATTRIBUTE_SENTRY_OP]: "gen_ai.create_agent",
		[GEN_AI_OPERATION_NAME_ATTRIBUTE]: "create_agent"
	};
	if (agentName) attributes[GEN_AI_AGENT_NAME_ATTRIBUTE] = agentName;
	return {
		op: "gen_ai.create_agent",
		name: agentName ? `create_agent ${agentName}` : "create_agent",
		attributes
	};
}
function instrumentStateGraphCompile(originalCompile, options) {
	if (Object.prototype.hasOwnProperty.call(originalCompile, SENTRY_PATCHED)) return originalCompile;
	const sentryHandler = createLangChainCallbackHandler(options);
	const wrapped = new Proxy(originalCompile, { apply(target, thisArg, args) {
		if (_insideCreateReactAgent) return Reflect.apply(target, thisArg, args);
		return startSpan(_INTERNAL_getLangGraphCreateAgentSpanOptions(), (span) => {
			try {
				const compiledGraph = Reflect.apply(target, thisArg, args);
				const compileOptions = args.length > 0 ? args[0] : {};
				if (compileOptions?.name && typeof compileOptions.name === "string") {
					span.setAttribute(GEN_AI_AGENT_NAME_ATTRIBUTE, compileOptions.name);
					span.updateName(`create_agent ${compileOptions.name}`);
				}
				const originalInvoke = compiledGraph.invoke;
				if (originalInvoke && typeof originalInvoke === "function") compiledGraph.invoke = instrumentCompiledGraphInvoke(originalInvoke.bind(compiledGraph), compiledGraph, compileOptions, options, void 0, sentryHandler);
				return compiledGraph;
			} catch (error) {
				span.setStatus({
					code: 2,
					message: "internal_error"
				});
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.langgraph.error"
				} });
				throw error;
			}
		});
	} });
	Object.defineProperty(wrapped, SENTRY_PATCHED, {
		value: true,
		enumerable: false
	});
	return wrapped;
}
function instrumentCompiledGraphInvoke(originalInvoke, graphInstance, compileOptions, options, llm, sentryCallbackHandler) {
	return new Proxy(originalInvoke, { apply(target, thisArg, args) {
		const modelName = llm?.modelName ?? llm?.model;
		return startSpan({
			op: "gen_ai.invoke_agent",
			name: "invoke_agent",
			attributes: {
				[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: LANGGRAPH_ORIGIN,
				[SEMANTIC_ATTRIBUTE_SENTRY_OP]: GEN_AI_INVOKE_AGENT_OPERATION_ATTRIBUTE,
				[GEN_AI_OPERATION_NAME_ATTRIBUTE]: "invoke_agent"
			}
		}, async (span) => {
			try {
				const graphName = compileOptions?.name;
				if (graphName && typeof graphName === "string") {
					span.setAttribute(GEN_AI_PIPELINE_NAME_ATTRIBUTE, graphName);
					span.setAttribute(GEN_AI_AGENT_NAME_ATTRIBUTE, graphName);
					span.updateName(`invoke_agent ${graphName}`);
				}
				if (modelName) span.setAttribute(GEN_AI_REQUEST_MODEL_ATTRIBUTE, modelName);
				const threadId = ((args.length > 1 ? args[1] : void 0)?.configurable)?.thread_id;
				if (threadId && typeof threadId === "string") span.setAttribute(GEN_AI_CONVERSATION_ID_ATTRIBUTE, threadId);
				if (sentryCallbackHandler) {
					const invokeConfig = args[1] ?? {};
					args[1] = invokeConfig;
					invokeConfig.metadata = {
						...invokeConfig.metadata ?? {},
						__sentry_langgraph__: true,
						...typeof graphName === "string" ? { lc_agent_name: graphName } : {}
					};
					invokeConfig.callbacks = _INTERNAL_mergeLangChainCallbackHandler(invokeConfig.callbacks, sentryCallbackHandler);
				}
				const tools = extractToolsFromCompiledGraph(graphInstance);
				if (tools) span.setAttribute(GEN_AI_REQUEST_AVAILABLE_TOOLS_ATTRIBUTE, JSON.stringify(tools));
				const recordInputs = options.recordInputs;
				const recordOutputs = options.recordOutputs;
				const inputMessages = args.length > 0 ? args[0]?.messages ?? [] : [];
				if (inputMessages && recordInputs) {
					const { systemInstructions, filteredMessages } = extractSystemInstructions(normalizeLangChainMessages(inputMessages));
					if (systemInstructions) span.setAttribute(GEN_AI_SYSTEM_INSTRUCTIONS_ATTRIBUTE, systemInstructions);
					const enableTruncation = shouldEnableTruncation(options.enableTruncation);
					const filteredLength = Array.isArray(filteredMessages) ? filteredMessages.length : 0;
					span.setAttributes({
						[GEN_AI_INPUT_MESSAGES_ATTRIBUTE]: enableTruncation ? getTruncatedJsonString(filteredMessages) : stringify(filteredMessages),
						[GEN_AI_INPUT_MESSAGES_ORIGINAL_LENGTH_ATTRIBUTE]: filteredLength
					});
				}
				const result = await Reflect.apply(target, thisArg, args);
				if (recordOutputs) setResponseAttributes(span, inputMessages ?? null, result);
				return result;
			} catch (error) {
				span.setStatus({
					code: 2,
					message: "internal_error"
				});
				captureException(error, { mechanism: {
					handled: false,
					type: "auto.ai.langgraph.error"
				} });
				throw error;
			}
		});
	} });
}
function instrumentCreateReactAgent(originalCreateReactAgent, options) {
	if (Object.prototype.hasOwnProperty.call(originalCreateReactAgent, SENTRY_PATCHED)) return originalCreateReactAgent;
	const resolvedOptions = resolveAIRecordingOptions(options);
	const sentryHandler = createLangChainCallbackHandler(resolvedOptions);
	const wrapped = new Proxy(originalCreateReactAgent, { apply(target, thisArg, args) {
		const llm = extractLLMFromParams(args);
		const agentName = extractAgentNameFromParams(args);
		const params = args[0];
		if (params && Array.isArray(params.tools) && params.tools.length > 0) wrapToolsWithSpans(params.tools, resolvedOptions, agentName ?? void 0);
		_insideCreateReactAgent = true;
		let compiledGraph;
		try {
			compiledGraph = Reflect.apply(target, thisArg, args);
		} finally {
			_insideCreateReactAgent = false;
		}
		const originalInvoke = compiledGraph.invoke;
		if (originalInvoke && typeof originalInvoke === "function") {
			const compileOptions = {};
			if (agentName) compileOptions.name = agentName;
			compiledGraph.invoke = instrumentCompiledGraphInvoke(originalInvoke.bind(compiledGraph), compiledGraph, compileOptions, resolvedOptions, llm, sentryHandler);
		}
		return compiledGraph;
	} });
	Object.defineProperty(wrapped, SENTRY_PATCHED, {
		value: true,
		enumerable: false
	});
	return wrapped;
}
function instrumentStateGraph(stateGraph, options) {
	stateGraph.compile = instrumentStateGraphCompile(stateGraph.compile, resolveAIRecordingOptions(options));
	return stateGraph;
}
var instrumentLangGraph = instrumentStateGraph;
//#endregion
export { makeMultiplexedTransport as C, MULTIPLEXED_TRANSPORT_EXTRA_KEY as S, debounce as T, rewriteFramesIntegration as _, createLangChainCallbackHandler as a, moduleMetadataIntegration as b, instrumentOpenAiClient as c, public_api_exports as d, featureFlagsIntegration as f, supabaseIntegration as g, instrumentSupabaseClient as h, instrumentLangChainEmbeddings as i, createConsolaReporter as l, zodErrorsIntegration as m, instrumentLangGraph as n, instrumentGoogleGenAIClient as o, thirdPartyErrorFilterIntegration as p, instrumentStateGraph as r, instrumentAnthropicAiClient as s, instrumentCreateReactAgent as t, consoleLoggingIntegration as u, extraErrorDataIntegration as v, bindScopeToEmitter as w, parameterize as x, captureConsoleIntegration as y };
