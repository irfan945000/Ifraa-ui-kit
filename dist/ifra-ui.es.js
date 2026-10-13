import e, { createContext as t, forwardRef as n, useContext as r, useEffect as i, useState as a } from "react";
import { createPortal as o } from "react-dom";
//#region \0rolldown/runtime.js
var s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), c = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), l = {
	primary: {
		50: "#eef2ff",
		100: "#e0e7ff",
		200: "#c7d2fe",
		300: "#a5b4fc",
		400: "#818cf8",
		500: "#6366f1",
		600: "#4f46e5",
		700: "#4338ca",
		800: "#3730a3",
		900: "#312e81",
		950: "#1e1b4b"
	},
	secondary: {
		50: "#f8fafc",
		100: "#f1f5f9",
		200: "#e2e8f0",
		300: "#cbd5e1",
		400: "#94a3b8",
		500: "#64748b",
		600: "#475569",
		700: "#334155",
		800: "#1e293b",
		900: "#0f172a",
		950: "#020617"
	},
	accent: {
		50: "#fdf4ff",
		100: "#fae8ff",
		200: "#f5d0fe",
		300: "#f0abfc",
		400: "#e879f9",
		500: "#d946ef",
		600: "#c026d3",
		700: "#a21caf",
		800: "#86198f",
		900: "#701a75"
	},
	success: {
		light: "#dcfce7",
		main: "#22c55e",
		dark: "#15803d",
		contrastText: "#ffffff"
	},
	warning: {
		light: "#fef9c3",
		main: "#eab308",
		dark: "#a16207",
		contrastText: "#000000"
	},
	error: {
		light: "#fee2e2",
		main: "#ef4444",
		dark: "#b91c1c",
		contrastText: "#ffffff"
	},
	info: {
		light: "#e0f2fe",
		main: "#06b6d4",
		dark: "#0e7490",
		contrastText: "#ffffff"
	},
	neutral: {
		white: "#ffffff",
		black: "#000000",
		transparent: "transparent",
		gray100: "#f3f4f6",
		gray200: "#e5e7eb",
		gray300: "#d1d5db",
		gray400: "#9ca3af",
		gray500: "#6b7280",
		gray600: "#4b5563",
		gray700: "#374151",
		gray800: "#1f2937",
		gray900: "#111827"
	}
}, u = {
	fontFamily: {
		sans: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
		mono: "'Fira Code', JetBrains Mono, Menlo, Monaco, Consolas, 'Liberation Mono', monospace"
	},
	fontSize: {
		xs: "0.75rem",
		sm: "0.875rem",
		md: "1rem",
		lg: "1.125rem",
		xl: "1.25rem",
		"2xl": "1.5rem",
		"3xl": "1.875rem",
		"4xl": "2.25rem"
	},
	fontWeight: {
		regular: 400,
		medium: 500,
		semibold: 600,
		bold: 700
	},
	lineHeight: {
		none: 1,
		tight: 1.25,
		snug: 1.375,
		normal: 1.5,
		relaxed: 1.625,
		loose: 2
	},
	letterSpacing: {
		tighter: "-0.05em",
		tight: "-0.025em",
		normal: "0em",
		wide: "0.025em",
		wider: "0.05em"
	}
}, d = {
	0: "0px",
	xs: "0.25rem",
	sm: "0.5rem",
	md: "1rem",
	lg: "1.5rem",
	xl: "2rem",
	"2xl": "3rem",
	"3xl": "4rem"
}, f = {
	xs: "320px",
	sm: "640px",
	md: "768px",
	lg: "1024px",
	xl: "1280px",
	"2xl": "1536px"
}, p = {
	none: "0px",
	sm: "0.25rem",
	md: "0.375rem",
	lg: "0.5rem",
	xl: "0.75rem",
	"2xl": "1rem",
	full: "9999px"
}, m = {
	none: "none",
	sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
	md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
	lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
	xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
	glow: "0 0 15px rgba(99, 102, 241, 0.4)"
}, h = {
	colors: l,
	typography: u,
	spacing: d,
	breakpoints: f,
	borderRadius: p,
	shadows: m
}, g = t(h), _ = ({ theme: t = h, children: n }) => e.createElement(g.Provider, { value: t }, n), v = () => r(g);
//#endregion
//#region src/utils/index.ts
function y(...e) {
	let t = [];
	for (let n of e) if (n) {
		if (typeof n == "string" || typeof n == "number") t.push(String(n));
		else if (typeof n == "object") for (let e in n) Object.prototype.hasOwnProperty.call(n, e) && n[e] && t.push(e);
	}
	return t.join(" ");
}
function b(e = "ifra") {
	return `${e}-${Math.random().toString(36).substring(2, 9)}`;
}
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var x = /* @__PURE__ */ s(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), S = /* @__PURE__ */ s(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === k ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case w: return "Suspense";
				case T: return "SuspenseList";
				case O: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case S: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case C:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case E: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case D:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === D) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = A.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (j.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function l(e, t) {
			function n() {
				P || (P = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function u() {
			var e = t(this.type);
			return F[e] || (F[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function d(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: u
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, c, u) {
			var f = n.children;
			if (f !== void 0) {
				if (o) {
					if (M(f)) {
						for (o = 0; o < f.length; o++) p(f[o]);
						Object.freeze && Object.freeze(f);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else p(f);
			}
			if (j.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", R[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), R[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), s(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && l(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), d(e, f, i, a(), c, u);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === D && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = c("react"), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), O = Symbol.for("react.activity"), k = Symbol.for("react.client.reference"), A = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = Object.prototype.hasOwnProperty, M = Array.isArray, N = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var P, F = {}, I = h.react_stack_bottom_frame.bind(h, o)(), L = N(i(o)), R = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !1, r ? Error("react-stack-top-frame") : I, r ? N(i(e)) : L);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > A.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !0, r ? Error("react-stack-top-frame") : I, r ? N(i(e)) : L);
		};
	})();
})), C = (/* @__PURE__ */ s(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? x() : S();
})))(), w = n(({ children: e, variant: t = "primary", size: n = "md", isLoading: r = !1, fullWidth: i = !1, leftIcon: a, rightIcon: o, disabled: s, className: c, style: l, type: u = "button", ...d }, f) => {
	let p = () => {
		switch (t) {
			case "secondary": return {
				backgroundColor: h.colors.secondary[700],
				color: h.colors.neutral.white,
				border: "1px solid transparent"
			};
			case "outline": return {
				backgroundColor: "transparent",
				color: h.colors.primary[600],
				border: `1.5px solid ${h.colors.primary[500]}`
			};
			case "ghost": return {
				backgroundColor: "transparent",
				color: h.colors.secondary[700],
				border: "1px solid transparent"
			};
			case "danger": return {
				backgroundColor: h.colors.error.main,
				color: h.colors.error.contrastText,
				border: "1px solid transparent"
			};
			default: return {
				backgroundColor: h.colors.primary[600],
				color: h.colors.neutral.white,
				border: "1px solid transparent"
			};
		}
	}, m = () => {
		switch (n) {
			case "sm": return {
				padding: `${h.spacing.xs} ${h.spacing.sm}`,
				fontSize: h.typography.fontSize.sm,
				height: "32px"
			};
			case "lg": return {
				padding: `${h.spacing.sm} ${h.spacing.lg}`,
				fontSize: h.typography.fontSize.lg,
				height: "48px"
			};
			default: return {
				padding: `${h.spacing.xs} ${h.spacing.md}`,
				fontSize: h.typography.fontSize.md,
				height: "40px"
			};
		}
	}, g = {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: h.spacing.xs,
		fontFamily: h.typography.fontFamily.sans,
		fontWeight: h.typography.fontWeight.medium,
		borderRadius: h.borderRadius.md,
		cursor: s || r ? "not-allowed" : "pointer",
		opacity: s || r ? .6 : 1,
		transition: "all 0.2s ease-in-out",
		outline: "none",
		width: i ? "100%" : "auto",
		boxShadow: t === "primary" ? h.shadows.sm : "none",
		boxSizing: "border-box",
		...p(),
		...m(),
		...l
	};
	return /* @__PURE__ */ (0, C.jsx)("button", {
		ref: f,
		type: u,
		disabled: s || r,
		className: y("ifra-button", `ifra-button--${t}`, `ifra-button--${n}`, c),
		style: g,
		...d,
		children: r ? /* @__PURE__ */ (0, C.jsx)("span", {
			"data-testid": "loading-spinner",
			style: {
				display: "inline-block",
				width: "1em",
				height: "1em",
				border: "2px solid currentColor",
				borderRightColor: "transparent",
				borderRadius: "50%",
				animation: "ifra-spin 0.75s linear infinite"
			}
		}) : /* @__PURE__ */ (0, C.jsxs)(C.Fragment, { children: [
			a && /* @__PURE__ */ (0, C.jsx)("span", {
				className: "ifra-button__icon-left",
				children: a
			}),
			/* @__PURE__ */ (0, C.jsx)("span", { children: e }),
			o && /* @__PURE__ */ (0, C.jsx)("span", {
				className: "ifra-button__icon-right",
				children: o
			})
		] })
	});
});
w.displayName = "Button";
//#endregion
//#region src/components/Input/Input.tsx
var T = n(({ variant: e = "outlined", inputSize: t = "md", error: n = !1, startAdornment: r, endAdornment: i, fullWidth: a = !0, disabled: o, className: s, style: c, type: l = "text", ...u }, d) => {
	let f = () => {
		switch (t) {
			case "sm": return {
				padding: `${h.spacing.xs} ${h.spacing.sm}`,
				fontSize: h.typography.fontSize.sm,
				height: "34px"
			};
			case "lg": return {
				padding: `${h.spacing.sm} ${h.spacing.md}`,
				fontSize: h.typography.fontSize.lg,
				height: "48px"
			};
			default: return {
				padding: `${h.spacing.xs} ${h.spacing.md}`,
				fontSize: h.typography.fontSize.md,
				height: "40px"
			};
		}
	}, p = {
		display: "inline-flex",
		alignItems: "center",
		width: a ? "100%" : "auto",
		position: "relative",
		fontFamily: h.typography.fontFamily.sans,
		boxSizing: "border-box",
		transition: "border-color 0.2s, box-shadow 0.2s",
		opacity: o ? .6 : 1,
		...(() => {
			let t = n ? h.colors.error.main : h.colors.neutral.gray300;
			switch (e) {
				case "filled": return {
					backgroundColor: h.colors.neutral.gray100,
					border: `1px solid ${n ? h.colors.error.main : "transparent"}`,
					borderRadius: h.borderRadius.md
				};
				case "standard": return {
					backgroundColor: "transparent",
					border: "none",
					borderBottom: `2px solid ${t}`,
					borderRadius: "0px"
				};
				default: return {
					backgroundColor: h.colors.neutral.white,
					border: `1px solid ${t}`,
					borderRadius: h.borderRadius.md
				};
			}
		})(),
		...c
	}, m = {
		flex: 1,
		width: "100%",
		border: "none",
		outline: "none",
		background: "transparent",
		color: h.colors.neutral.gray900,
		fontFamily: h.typography.fontFamily.sans,
		boxSizing: "border-box",
		...f()
	};
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		className: y("ifra-input-container", `ifra-input-container--${e}`, `ifra-input-container--${t}`, n && "ifra-input-container--error", o && "ifra-input-container--disabled", s),
		style: p,
		children: [
			r && /* @__PURE__ */ (0, C.jsx)("span", {
				className: "ifra-input__adornment-start",
				style: {
					paddingLeft: h.spacing.sm,
					display: "flex",
					alignItems: "center"
				},
				children: r
			}),
			/* @__PURE__ */ (0, C.jsx)("input", {
				ref: d,
				type: l,
				disabled: o,
				style: m,
				...u
			}),
			i && /* @__PURE__ */ (0, C.jsx)("span", {
				className: "ifra-input__adornment-end",
				style: {
					paddingRight: h.spacing.sm,
					display: "flex",
					alignItems: "center"
				},
				children: i
			})
		]
	});
});
T.displayName = "Input";
//#endregion
//#region src/components/TextField/TextField.tsx
var E = n(({ label: e, helperText: t, errorMessage: n, required: r = !1, error: i, id: a, className: o, style: s, ...c }, l) => {
	let u = a || b("textfield"), d = !!(i || n), f = {
		display: "flex",
		flexDirection: "column",
		gap: h.spacing.xs,
		width: "100%",
		fontFamily: h.typography.fontFamily.sans,
		boxSizing: "border-box",
		...s
	}, p = {
		fontSize: h.typography.fontSize.sm,
		fontWeight: h.typography.fontWeight.medium,
		color: d ? h.colors.error.main : h.colors.neutral.gray700
	}, m = {
		fontSize: h.typography.fontSize.xs,
		color: d ? h.colors.error.main : h.colors.neutral.gray500,
		marginTop: "2px"
	};
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		className: y("ifra-textfield", d && "ifra-textfield--error", o),
		style: f,
		children: [
			e && /* @__PURE__ */ (0, C.jsxs)("label", {
				htmlFor: u,
				style: p,
				children: [e, r && /* @__PURE__ */ (0, C.jsx)("span", {
					style: {
						color: h.colors.error.main,
						marginLeft: "2px"
					},
					children: "*"
				})]
			}),
			/* @__PURE__ */ (0, C.jsx)(T, {
				ref: l,
				id: u,
				error: d,
				...c
			}),
			(n || t) && /* @__PURE__ */ (0, C.jsx)("span", {
				className: "ifra-textfield__helper",
				style: m,
				children: n || t
			})
		]
	});
});
E.displayName = "TextField";
//#endregion
//#region src/components/Dialog/Dialog.tsx
var D = ({ isOpen: e, onClose: t, title: n, children: r, footer: a, closeOnOverlayClick: s = !0, closeOnEsc: c = !0, className: l, style: u }) => {
	if (i(() => {
		let n = (n) => {
			c && n.key === "Escape" && e && t();
		};
		return e && (document.addEventListener("keydown", n), document.body.style.overflow = "hidden"), () => {
			document.removeEventListener("keydown", n), document.body.style.overflow = "unset";
		};
	}, [
		e,
		t,
		c
	]), !e) return null;
	let d = {
		position: "fixed",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "rgba(0, 0, 0, 0.5)",
		backdropFilter: "blur(4px)",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		zIndex: 1e3,
		padding: h.spacing.md,
		animation: "ifra-fade-in 0.2s ease-out"
	}, f = {
		backgroundColor: h.colors.neutral.white,
		borderRadius: h.borderRadius.xl,
		boxShadow: h.shadows.xl,
		width: "100%",
		maxWidth: "520px",
		maxHeight: "90vh",
		display: "flex",
		flexDirection: "column",
		overflow: "hidden",
		position: "relative",
		fontFamily: h.typography.fontFamily.sans,
		animation: "ifra-slide-up 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
		...u
	}, p = {
		padding: `${h.spacing.md} ${h.spacing.lg}`,
		borderBottom: `1px solid ${h.colors.neutral.gray200}`,
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between"
	}, m = {
		padding: h.spacing.lg,
		overflowY: "auto",
		flex: 1,
		color: h.colors.neutral.gray700,
		fontSize: h.typography.fontSize.md,
		lineHeight: h.typography.lineHeight.normal
	}, g = {
		padding: `${h.spacing.md} ${h.spacing.lg}`,
		borderTop: `1px solid ${h.colors.neutral.gray200}`,
		backgroundColor: h.colors.neutral.gray100,
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		gap: h.spacing.sm
	}, _ = {
		background: "none",
		border: "none",
		fontSize: "1.25rem",
		cursor: "pointer",
		color: h.colors.neutral.gray500,
		padding: "4px 8px",
		borderRadius: h.borderRadius.sm,
		lineHeight: 1
	}, v = /* @__PURE__ */ (0, C.jsx)("div", {
		className: "ifra-dialog-overlay",
		style: d,
		onClick: () => s && t(),
		"data-testid": "dialog-overlay",
		children: /* @__PURE__ */ (0, C.jsxs)("div", {
			className: y("ifra-dialog", l),
			style: f,
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			children: [
				n && /* @__PURE__ */ (0, C.jsxs)("div", {
					className: "ifra-dialog__header",
					style: p,
					children: [/* @__PURE__ */ (0, C.jsx)("h3", {
						style: {
							margin: 0,
							fontSize: h.typography.fontSize.xl,
							fontWeight: h.typography.fontWeight.semibold
						},
						children: n
					}), /* @__PURE__ */ (0, C.jsx)("button", {
						type: "button",
						onClick: t,
						style: _,
						"aria-label": "Close dialog",
						className: "ifra-dialog__close",
						children: "✕"
					})]
				}),
				/* @__PURE__ */ (0, C.jsx)("div", {
					className: "ifra-dialog__body",
					style: m,
					children: r
				}),
				a && /* @__PURE__ */ (0, C.jsx)("div", {
					className: "ifra-dialog__footer",
					style: g,
					children: a
				})
			]
		})
	});
	return o(v, document.body);
}, O = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-card__header", t),
	style: {
		padding: `${h.spacing.lg} ${h.spacing.lg} ${h.spacing.xs} ${h.spacing.lg}`,
		display: "flex",
		flexDirection: "column",
		gap: h.spacing.xs,
		...n
	},
	...r,
	children: e
}), k = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("h3", {
	className: y("ifra-card__title", t),
	style: {
		margin: 0,
		fontSize: h.typography.fontSize.xl,
		fontWeight: h.typography.fontWeight.semibold,
		color: h.colors.neutral.gray900,
		fontFamily: h.typography.fontFamily.sans,
		...n
	},
	...r,
	children: e
}), A = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("p", {
	className: y("ifra-card__description", t),
	style: {
		margin: 0,
		fontSize: h.typography.fontSize.sm,
		color: h.colors.neutral.gray500,
		fontFamily: h.typography.fontFamily.sans,
		...n
	},
	...r,
	children: e
}), j = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-card__content", t),
	style: {
		padding: h.spacing.lg,
		color: h.colors.neutral.gray700,
		fontSize: h.typography.fontSize.md,
		fontFamily: h.typography.fontFamily.sans,
		...n
	},
	...r,
	children: e
}), M = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-card__footer", t),
	style: {
		padding: `${h.spacing.sm} ${h.spacing.lg} ${h.spacing.lg} ${h.spacing.lg}`,
		display: "flex",
		alignItems: "center",
		gap: h.spacing.sm,
		borderTop: `1px solid ${h.colors.neutral.gray100}`,
		...n
	},
	...r,
	children: e
}), N = n(({ children: e, variant: t = "elevated", hoverable: n = !1, className: r, style: i, ...a }, o) => {
	let s = {
		borderRadius: h.borderRadius.xl,
		overflow: "hidden",
		transition: "transform 0.2s ease, box-shadow 0.2s ease",
		fontFamily: h.typography.fontFamily.sans,
		boxSizing: "border-box",
		...(() => {
			switch (t) {
				case "outlined": return {
					backgroundColor: h.colors.neutral.white,
					border: `1px solid ${h.colors.neutral.gray200}`,
					boxShadow: "none"
				};
				case "flat": return {
					backgroundColor: h.colors.neutral.gray100,
					border: "none",
					boxShadow: "none"
				};
				default: return {
					backgroundColor: h.colors.neutral.white,
					border: `1px solid ${h.colors.neutral.gray100}`,
					boxShadow: h.shadows.md
				};
			}
		})(),
		...n ? { cursor: "pointer" } : {},
		...i
	};
	return /* @__PURE__ */ (0, C.jsx)("div", {
		ref: o,
		className: y("ifra-card", `ifra-card--${t}`, n && "ifra-card--hoverable", r),
		style: s,
		...a,
		children: e
	});
});
N.displayName = "Card";
//#endregion
//#region src/components/Alert/Alert.tsx
var P = ({ children: e, severity: t = "info", icon: n, onClose: r, className: i, style: a, ...o }) => {
	let s = (() => {
		switch (t) {
			case "success": return {
				bg: "#e6f4ea",
				color: "#137333",
				border: "#ceead6",
				defaultIcon: "✓"
			};
			case "warning": return {
				bg: "#fef7e0",
				color: "#b06000",
				border: "#feefc3",
				defaultIcon: "⚠️"
			};
			case "error": return {
				bg: "#fce8e6",
				color: "#c5221f",
				border: "#fad2cf",
				defaultIcon: "✕"
			};
			default: return {
				bg: "#e8f0fe",
				color: "#1a73e8",
				border: "#d2e3fc",
				defaultIcon: "ℹ"
			};
		}
	})(), c = {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		padding: `${h.spacing.xs} ${h.spacing.md}`,
		borderRadius: h.borderRadius.lg,
		backgroundColor: s.bg,
		color: s.color,
		border: `1px solid ${s.border}`,
		fontSize: h.typography.fontSize.sm,
		fontFamily: h.typography.fontFamily.sans,
		fontWeight: h.typography.fontWeight.medium,
		gap: h.spacing.sm,
		boxSizing: "border-box",
		...a
	};
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		className: y("ifra-alert", `ifra-alert--${t}`, i),
		style: c,
		role: "alert",
		...o,
		children: [/* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: h.spacing.sm
			},
			children: [/* @__PURE__ */ (0, C.jsx)("span", {
				className: "ifra-alert__icon",
				style: {
					display: "flex",
					alignItems: "center",
					fontSize: "1rem"
				},
				children: n === void 0 ? s.defaultIcon : n
			}), /* @__PURE__ */ (0, C.jsx)("div", {
				className: "ifra-alert__content",
				children: e
			})]
		}), r && /* @__PURE__ */ (0, C.jsx)("button", {
			type: "button",
			onClick: r,
			"aria-label": "Close alert",
			style: {
				background: "none",
				border: "none",
				color: "inherit",
				cursor: "pointer",
				padding: "2px 4px",
				fontSize: "1rem",
				lineHeight: 1,
				opacity: .8
			},
			children: "✕"
		})]
	});
}, F = n(({ src: e, alt: t, name: n, size: r = "md", status: i, icon: a, className: o, style: s, ...c }, l) => {
	let u = () => {
		switch (r) {
			case "sm": return {
				dim: 32,
				fontSize: "0.75rem",
				statusDim: 8
			};
			case "lg": return {
				dim: 56,
				fontSize: "1.25rem",
				statusDim: 14
			};
			default: return {
				dim: 42,
				fontSize: "1rem",
				statusDim: 10
			};
		}
	}, d = () => {
		switch (i) {
			case "online": return "#22c55e";
			case "offline": return "#9ca3af";
			case "away": return "#eab308";
			case "busy": return "#ef4444";
			default: return "transparent";
		}
	}, { dim: f, fontSize: p, statusDim: m } = u(), g = (e) => {
		if (!e) return "?";
		let t = e.trim().split(" ");
		return t.length >= 2 ? `${t[0][0]}${t[1][0]}`.toUpperCase() : t[0].substring(0, 2).toUpperCase();
	}, _ = {
		position: "relative",
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: `${f}px`,
		height: `${f}px`,
		borderRadius: "50%",
		backgroundColor: h.colors.primary[100],
		color: h.colors.primary[700],
		fontFamily: h.typography.fontFamily.sans,
		fontWeight: h.typography.fontWeight.semibold,
		fontSize: p,
		userSelect: "none",
		boxSizing: "border-box",
		border: `2px solid ${h.colors.neutral.white}`,
		...s
	};
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		ref: l,
		className: y("ifra-avatar", `ifra-avatar--${r}`, o),
		style: _,
		...c,
		children: [e ? /* @__PURE__ */ (0, C.jsx)("img", {
			src: e,
			alt: t || n || "avatar",
			style: {
				width: "100%",
				height: "100%",
				borderRadius: "50%",
				objectFit: "cover"
			}
		}) : a || /* @__PURE__ */ (0, C.jsx)("span", { children: g(n) }), i && /* @__PURE__ */ (0, C.jsx)("span", {
			"data-testid": "avatar-status",
			style: {
				position: "absolute",
				bottom: 0,
				right: 0,
				width: `${m}px`,
				height: `${m}px`,
				borderRadius: "50%",
				backgroundColor: d(),
				border: `2px solid ${h.colors.neutral.white}`
			}
		})]
	});
});
F.displayName = "Avatar";
//#endregion
//#region src/components/Badge/Badge.tsx
var I = ({ children: e, variant: t = "neutral", pill: n = !1, className: r, style: i, ...a }) => {
	let { bg: o, color: s } = (() => {
		switch (t) {
			case "success": return {
				bg: "#dcfce7",
				color: "#15803d"
			};
			case "warning": return {
				bg: "#fef9c3",
				color: "#a16207"
			};
			case "error": return {
				bg: "#fee2e2",
				color: "#b91c1c"
			};
			case "info": return {
				bg: "#e0f2fe",
				color: "#0369a1"
			};
			case "primary": return {
				bg: h.colors.primary[100],
				color: h.colors.primary[700]
			};
			default: return {
				bg: h.colors.neutral.gray200,
				color: h.colors.neutral.gray800
			};
		}
	})(), c = {
		display: "inline-flex",
		alignItems: "center",
		padding: "2px 8px",
		borderRadius: n ? "9999px" : h.borderRadius.sm,
		fontSize: h.typography.fontSize.xs,
		fontWeight: h.typography.fontWeight.semibold,
		fontFamily: h.typography.fontFamily.sans,
		backgroundColor: o,
		color: s,
		lineHeight: 1.2,
		userSelect: "none",
		boxSizing: "border-box",
		...i
	};
	return /* @__PURE__ */ (0, C.jsx)("span", {
		className: y("ifra-badge", `ifra-badge--${t}`, r),
		style: c,
		...a,
		children: e
	});
}, L = n(({ checked: e = !1, disabled: t = !1, label: n, onChange: r, className: i, style: a, ...o }, s) => {
	let c = {
		position: "relative",
		display: "inline-block",
		width: "44px",
		height: "24px",
		backgroundColor: e ? h.colors.primary[600] : h.colors.neutral.gray300,
		borderRadius: "9999px",
		transition: "background-color 0.2s ease",
		cursor: t ? "not-allowed" : "pointer",
		opacity: t ? .6 : 1
	}, l = {
		position: "absolute",
		top: "2px",
		left: e ? "22px" : "2px",
		width: "20px",
		height: "20px",
		backgroundColor: h.colors.neutral.white,
		borderRadius: "50%",
		transition: "left 0.2s ease",
		boxShadow: h.shadows.sm
	};
	return /* @__PURE__ */ (0, C.jsxs)("label", {
		className: y("ifra-switch-label", i),
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: h.spacing.sm,
			cursor: t ? "not-allowed" : "pointer",
			fontFamily: h.typography.fontFamily.sans,
			fontSize: h.typography.fontSize.md,
			userSelect: "none",
			...a
		},
		children: [/* @__PURE__ */ (0, C.jsxs)("span", {
			style: c,
			children: [/* @__PURE__ */ (0, C.jsx)("input", {
				ref: s,
				type: "checkbox",
				checked: e,
				disabled: t,
				onChange: r,
				style: {
					opacity: 0,
					width: 0,
					height: 0,
					margin: 0,
					position: "absolute"
				},
				...o
			}), /* @__PURE__ */ (0, C.jsx)("span", { style: l })]
		}), n && /* @__PURE__ */ (0, C.jsx)("span", { children: n })]
	});
});
L.displayName = "Switch";
//#endregion
//#region src/components/Checkbox/Checkbox.tsx
var R = n(({ checked: e = !1, disabled: t = !1, label: n, onChange: r, className: i, style: a, ...o }, s) => {
	let c = {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: "18px",
		height: "18px",
		borderRadius: h.borderRadius.sm,
		border: `1.5px solid ${e ? h.colors.primary[600] : h.colors.neutral.gray400}`,
		backgroundColor: e ? h.colors.primary[600] : h.colors.neutral.white,
		transition: "all 0.15s ease",
		color: h.colors.neutral.white,
		fontSize: "0.75rem",
		boxSizing: "border-box"
	};
	return /* @__PURE__ */ (0, C.jsxs)("label", {
		className: y("ifra-checkbox-label", i),
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: h.spacing.xs,
			cursor: t ? "not-allowed" : "pointer",
			fontFamily: h.typography.fontFamily.sans,
			fontSize: h.typography.fontSize.sm,
			color: h.colors.neutral.gray800,
			userSelect: "none",
			opacity: t ? .6 : 1,
			...a
		},
		children: [/* @__PURE__ */ (0, C.jsxs)("span", {
			style: c,
			children: [/* @__PURE__ */ (0, C.jsx)("input", {
				ref: s,
				type: "checkbox",
				checked: e,
				disabled: t,
				onChange: r,
				style: {
					opacity: 0,
					width: 0,
					height: 0,
					margin: 0,
					position: "absolute"
				},
				...o
			}), e && "✓"]
		}), n && /* @__PURE__ */ (0, C.jsx)("span", { children: n })]
	});
});
R.displayName = "Checkbox";
//#endregion
//#region src/components/Radio/Radio.tsx
var z = n(({ checked: e = !1, disabled: t = !1, label: n, onChange: r, className: i, style: a, ...o }, s) => {
	let c = {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: "18px",
		height: "18px",
		borderRadius: "50%",
		border: `1.5px solid ${e ? h.colors.primary[600] : h.colors.neutral.gray400}`,
		backgroundColor: h.colors.neutral.white,
		transition: "all 0.15s ease",
		boxSizing: "border-box"
	}, l = {
		width: "8px",
		height: "8px",
		borderRadius: "50%",
		backgroundColor: h.colors.primary[600],
		display: e ? "block" : "none"
	};
	return /* @__PURE__ */ (0, C.jsxs)("label", {
		className: y("ifra-radio-label", i),
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: h.spacing.xs,
			cursor: t ? "not-allowed" : "pointer",
			fontFamily: h.typography.fontFamily.sans,
			fontSize: h.typography.fontSize.sm,
			color: h.colors.neutral.gray800,
			userSelect: "none",
			opacity: t ? .6 : 1,
			...a
		},
		children: [/* @__PURE__ */ (0, C.jsxs)("span", {
			style: c,
			children: [/* @__PURE__ */ (0, C.jsx)("input", {
				ref: s,
				type: "radio",
				checked: e,
				disabled: t,
				onChange: r,
				style: {
					opacity: 0,
					width: 0,
					height: 0,
					margin: 0,
					position: "absolute"
				},
				...o
			}), /* @__PURE__ */ (0, C.jsx)("span", { style: l })]
		}), n && /* @__PURE__ */ (0, C.jsx)("span", { children: n })]
	});
});
z.displayName = "Radio";
//#endregion
//#region src/components/Table/Table.tsx
var B = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		overflowX: "auto",
		width: "100%",
		borderRadius: h.borderRadius.md
	},
	children: /* @__PURE__ */ (0, C.jsx)("table", {
		className: y("ifra-table", t),
		style: {
			width: "100%",
			borderCollapse: "collapse",
			textAlign: "left",
			fontFamily: h.typography.fontFamily.sans,
			fontSize: h.typography.fontSize.sm,
			...n
		},
		...r,
		children: e
	})
}), ee = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("thead", {
	className: y("ifra-table-head", t),
	style: {
		backgroundColor: h.colors.neutral.gray100,
		color: h.colors.neutral.gray600,
		fontWeight: h.typography.fontWeight.semibold,
		...n
	},
	...r,
	children: e
}), te = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("tbody", {
	className: y("ifra-table-body", t),
	style: n,
	...r,
	children: e
}), ne = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("tr", {
	className: y("ifra-table-row", t),
	style: {
		borderBottom: `1px solid ${h.colors.neutral.gray200}`,
		transition: "background-color 0.15s ease",
		...n
	},
	...r,
	children: e
}), re = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("th", {
	className: y("ifra-table-th", t),
	style: {
		padding: `${h.spacing.xs} ${h.spacing.md}`,
		fontWeight: h.typography.fontWeight.semibold,
		color: h.colors.neutral.gray600,
		fontSize: h.typography.fontSize.xs,
		textTransform: "uppercase",
		letterSpacing: "0.05em",
		...n
	},
	...r,
	children: e
}), V = ({ children: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("td", {
	className: y("ifra-table-td", t),
	style: {
		padding: `${h.spacing.xs} ${h.spacing.md}`,
		color: h.colors.neutral.gray800,
		verticalAlign: "middle",
		...n
	},
	...r,
	children: e
}), H = ({ tabs: e, activeTab: t, onTabChange: n, variant: r = "underline", className: i, style: a, ...o }) => {
	let s = {
		display: "flex",
		alignItems: "center",
		gap: r === "pills" ? h.spacing.xs : "0px",
		borderBottom: r === "underline" ? `1px solid ${h.colors.neutral.gray200}` : "none",
		fontFamily: h.typography.fontFamily.sans,
		...a
	};
	return /* @__PURE__ */ (0, C.jsx)("div", {
		className: y("ifra-tabs", `ifra-tabs--${r}`, i),
		style: s,
		...o,
		children: e.map((e) => {
			let i = e.id === t, a = {
				background: r === "pills" && i ? h.colors.primary[600] : "none",
				color: r === "pills" ? i ? h.colors.neutral.white : h.colors.neutral.gray600 : i ? h.colors.primary[600] : h.colors.neutral.gray600,
				border: "none",
				borderBottom: r === "underline" && i ? `2px solid ${h.colors.primary[600]}` : "none",
				padding: `${h.spacing.xs} ${h.spacing.md}`,
				borderRadius: r === "pills" ? h.borderRadius.md : "0px",
				fontWeight: i ? h.typography.fontWeight.semibold : h.typography.fontWeight.medium,
				fontSize: h.typography.fontSize.sm,
				cursor: "pointer",
				transition: "all 0.15s ease",
				outline: "none"
			};
			return /* @__PURE__ */ (0, C.jsx)("button", {
				type: "button",
				style: a,
				onClick: () => n(e.id),
				role: "tab",
				"aria-selected": i,
				children: e.label
			}, e.id);
		})
	});
}, U = ({ size: e = 36, showText: t = !0, textColor: n = "#0b3c4d", className: r, style: i }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	className: r,
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: `${e * .25}px`,
		...i
	},
	children: [/* @__PURE__ */ (0, C.jsxs)("svg", {
		width: e,
		height: e,
		viewBox: "0 0 100 100",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		style: { flexShrink: 0 },
		children: [
			/* @__PURE__ */ (0, C.jsxs)("defs", { children: [/* @__PURE__ */ (0, C.jsxs)("linearGradient", {
				id: "ifraRibbonGrad",
				x1: "0%",
				y1: "100%",
				x2: "100%",
				y2: "0%",
				children: [
					/* @__PURE__ */ (0, C.jsx)("stop", {
						offset: "0%",
						stopColor: "#0d8a8a"
					}),
					/* @__PURE__ */ (0, C.jsx)("stop", {
						offset: "40%",
						stopColor: "#1e3a8a"
					}),
					/* @__PURE__ */ (0, C.jsx)("stop", {
						offset: "100%",
						stopColor: "#38bdf8"
					})
				]
			}), /* @__PURE__ */ (0, C.jsxs)("linearGradient", {
				id: "ifraDotGrad",
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [/* @__PURE__ */ (0, C.jsx)("stop", {
					offset: "0%",
					stopColor: "#0d8a8a"
				}), /* @__PURE__ */ (0, C.jsx)("stop", {
					offset: "100%",
					stopColor: "#38bdf8"
				})]
			})] }),
			/* @__PURE__ */ (0, C.jsx)("circle", {
				cx: "28",
				cy: "22",
				r: "7",
				fill: "url(#ifraDotGrad)"
			}),
			/* @__PURE__ */ (0, C.jsx)("path", {
				d: "M 28,35 C 18,48 15,68 28,80 C 40,90 55,80 50,60 C 46,45 38,30 52,20 C 68,10 88,25 80,48 C 72,70 54,80 75,82",
				fill: "none",
				stroke: "url(#ifraRibbonGrad)",
				strokeWidth: "12",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, C.jsx)("path", {
				d: "M 38,52 L 56,52",
				fill: "none",
				stroke: "url(#ifraRibbonGrad)",
				strokeWidth: "9",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, C.jsx)("rect", {
				x: "78",
				y: "76",
				width: "10",
				height: "10",
				rx: "3",
				fill: "#38bdf8"
			})
		]
	}), t && /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			display: "flex",
			flexDirection: "column",
			lineHeight: 1.05
		},
		children: [/* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontSize: `${e * .55}px`,
				fontWeight: 800,
				color: n,
				letterSpacing: "0.04em",
				fontFamily: "Inter, system-ui, -apple-system, sans-serif"
			},
			children: "IFRA"
		}), /* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontSize: `${e * .28}px`,
				fontWeight: 700,
				color: n,
				letterSpacing: "0.28em",
				fontFamily: "Inter, system-ui, -apple-system, sans-serif",
				marginTop: "1px"
			},
			children: "UI KIT"
		})]
	})]
}), W = ({ children: e, padding: t, margin: n, bg: r, color: i, borderRadius: a, className: o, style: s, ...c }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-box", o),
	style: {
		padding: t || "0px",
		margin: n || "0px",
		backgroundColor: r || "transparent",
		color: i || "inherit",
		borderRadius: a || "0px",
		boxSizing: "border-box",
		...s
	},
	...c,
	children: e
}), G = ({ children: e, maxWidth: t = "lg", className: n, style: r, ...i }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-container", n),
	style: {
		maxWidth: (() => {
			switch (t) {
				case "sm": return "640px";
				case "md": return "768px";
				case "lg": return "1024px";
				case "xl": return "1280px";
				case "full": return "100%";
			}
		})(),
		margin: "0 auto",
		padding: `0 ${h.spacing.md}`,
		width: "100%",
		boxSizing: "border-box",
		...r
	},
	...i,
	children: e
}), K = ({ children: e, direction: t = "column", gap: n = h.spacing.md, align: r = "stretch", justify: i = "flex-start", className: a, style: o, ...s }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-stack", a),
	style: {
		display: "flex",
		flexDirection: t,
		gap: n,
		alignItems: r,
		justifyContent: i,
		boxSizing: "border-box",
		...o
	},
	...s,
	children: e
}), q = ({ children: e, columns: t = 3, gap: n = h.spacing.md, className: r, style: i, ...a }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-grid", r),
	style: {
		display: "grid",
		gridTemplateColumns: typeof t == "number" ? `repeat(${t}, 1fr)` : t,
		gap: n,
		boxSizing: "border-box",
		...i
	},
	...a,
	children: e
}), J = ({ children: e, align: t = "center", justify: n = "flex-start", wrap: r = "nowrap", gap: i = h.spacing.sm, className: a, style: o, ...s }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-flex", a),
	style: {
		display: "flex",
		alignItems: t,
		justifyContent: n,
		flexWrap: r,
		gap: i,
		boxSizing: "border-box",
		...o
	},
	...s,
	children: e
}), Y = ({ orientation: e = "horizontal", style: t }) => /* @__PURE__ */ (0, C.jsx)("div", { style: {
	backgroundColor: h.colors.neutral.gray200,
	width: e === "horizontal" ? "100%" : "1px",
	height: e === "horizontal" ? "1px" : "100%",
	margin: e === "horizontal" ? `${h.spacing.sm} 0` : `0 ${h.spacing.sm}`,
	...t
} }), X = ({ size: e = h.spacing.md }) => /* @__PURE__ */ (0, C.jsx)("div", { style: {
	width: e,
	height: e,
	flexShrink: 0
} }), ie = ({ ratio: e = 16 / 9, children: t, style: n }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		position: "relative",
		width: "100%",
		paddingTop: `${1 / e * 100}%`,
		overflow: "hidden",
		borderRadius: h.borderRadius.md,
		...n
	},
	children: /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			position: "absolute",
			top: 0,
			left: 0,
			right: 0,
			bottom: 0
		},
		children: t
	})
}), ae = ({ children: e, style: t, ...n }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		width: "100%",
		height: "100%",
		...t
	},
	...n,
	children: e
}), oe = ({ level: e = 2, children: t, className: n, style: r, ...i }) => {
	let a = () => {
		switch (e) {
			case 1: return h.typography.fontSize["4xl"];
			case 2: return h.typography.fontSize["3xl"];
			case 3: return h.typography.fontSize["2xl"];
			case 4: return h.typography.fontSize.xl;
			case 5: return h.typography.fontSize.lg;
			case 6: return h.typography.fontSize.md;
		}
	}, o = `h${e}`;
	return /* @__PURE__ */ (0, C.jsx)(o, {
		className: y("ifra-heading", n),
		style: {
			fontSize: a(),
			fontFamily: h.typography.fontFamily.sans,
			fontWeight: h.typography.fontWeight.semibold,
			color: h.colors.neutral.gray900,
			margin: 0,
			...r
		},
		...i,
		children: t
	});
}, se = ({ size: e = "md", weight: t = "regular", color: n = h.colors.neutral.gray700, children: r, className: i, style: a, ...o }) => /* @__PURE__ */ (0, C.jsx)("p", {
	className: y("ifra-text", i),
	style: {
		fontSize: h.typography.fontSize[e],
		fontWeight: h.typography.fontWeight[t],
		fontFamily: h.typography.fontFamily.sans,
		color: n,
		margin: 0,
		lineHeight: h.typography.lineHeight.normal,
		...a
	},
	...o,
	children: r
}), ce = ({ children: e, href: t, external: n = !1, className: r, style: i, ...a }) => /* @__PURE__ */ (0, C.jsx)("a", {
	href: t,
	target: n ? "_blank" : void 0,
	rel: n ? "noopener noreferrer" : void 0,
	className: y("ifra-link", r),
	style: {
		color: h.colors.primary[600],
		textDecoration: "none",
		fontWeight: h.typography.fontWeight.medium,
		fontFamily: h.typography.fontFamily.sans,
		transition: "color 0.15s ease",
		cursor: "pointer",
		...i
	},
	...a,
	children: e
}), le = ({ children: e, style: t, ...n }) => /* @__PURE__ */ (0, C.jsx)("code", {
	style: {
		fontFamily: h.typography.fontFamily.mono,
		fontSize: "0.85em",
		backgroundColor: h.colors.neutral.gray200,
		color: h.colors.primary[800],
		padding: "2px 6px",
		borderRadius: h.borderRadius.sm,
		...t
	},
	...n,
	children: e
}), ue = ({ items: e, ordered: t = !1 }) => /* @__PURE__ */ (0, C.jsx)(t ? "ol" : "ul", {
	style: {
		paddingLeft: "1.25rem",
		margin: "0.5rem 0",
		fontFamily: h.typography.fontFamily.sans
	},
	children: e.map((e, t) => /* @__PURE__ */ (0, C.jsx)("li", {
		style: {
			marginBottom: "0.25rem",
			color: h.colors.neutral.gray700
		},
		children: e
	}, t))
}), de = ({ children: e, style: t, ...n }) => /* @__PURE__ */ (0, C.jsx)("label", {
	style: {
		fontSize: h.typography.fontSize.sm,
		fontWeight: h.typography.fontWeight.medium,
		color: h.colors.neutral.gray700,
		fontFamily: h.typography.fontFamily.sans,
		display: "inline-block",
		marginBottom: "4px",
		...t
	},
	...n,
	children: e
}), fe = ({ icon: e, style: t, ...n }) => /* @__PURE__ */ (0, C.jsx)(w, {
	style: {
		padding: "0px",
		width: n.size === "sm" ? "32px" : n.size === "lg" ? "48px" : "40px",
		borderRadius: "50%",
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		...t
	},
	...n,
	children: e
}), pe = ({ children: e, className: t }) => /* @__PURE__ */ (0, C.jsx)("div", {
	className: y("ifra-button-group", t),
	style: {
		display: "inline-flex",
		borderRadius: h.borderRadius.md,
		overflow: "hidden",
		boxShadow: h.shadows.sm
	},
	children: e
}), me = ({ selected: e = !1, children: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)(w, {
	variant: e ? "primary" : "outline",
	style: {
		borderRadius: h.borderRadius.md,
		...n
	},
	...r,
	children: t
}), he = ({ icon: e, onClick: t, label: n }) => /* @__PURE__ */ (0, C.jsxs)("button", {
	type: "button",
	onClick: t,
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: h.spacing.xs,
		padding: n ? "0 1.25rem" : "0",
		width: n ? "auto" : "56px",
		height: "56px",
		borderRadius: "28px",
		backgroundColor: h.colors.primary[600],
		color: "#ffffff",
		border: "none",
		boxShadow: h.shadows.xl,
		cursor: "pointer",
		fontSize: "1.25rem",
		justifyContent: "center",
		transition: "transform 0.2s ease"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", { children: e }), n && /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontSize: "0.9rem",
			fontWeight: 600
		},
		children: n
	})]
}), ge = ({ error: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("textarea", {
	className: y("ifra-textarea", t),
	style: {
		width: "100%",
		minHeight: "80px",
		padding: h.spacing.sm,
		borderRadius: h.borderRadius.md,
		border: `1px solid ${e ? h.colors.error.main : h.colors.neutral.gray300}`,
		fontFamily: h.typography.fontFamily.sans,
		fontSize: h.typography.fontSize.sm,
		outline: "none",
		boxSizing: "border-box",
		resize: "vertical",
		...n
	},
	...r
}), _e = ({ options: e, className: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("select", {
	className: y("ifra-select", t),
	style: {
		width: "100%",
		padding: `${h.spacing.xs} ${h.spacing.md}`,
		height: "40px",
		borderRadius: h.borderRadius.md,
		border: `1px solid ${h.colors.neutral.gray300}`,
		backgroundColor: h.colors.neutral.white,
		fontFamily: h.typography.fontFamily.sans,
		fontSize: h.typography.fontSize.md,
		outline: "none",
		cursor: "pointer",
		boxSizing: "border-box",
		...n
	},
	...r,
	children: e.map((e) => /* @__PURE__ */ (0, C.jsx)("option", {
		value: e.value,
		children: e.label
	}, e.value))
}), ve = ({ value: e, onChange: t, min: n = 0, max: r = 100, style: i, ...a }) => /* @__PURE__ */ (0, C.jsx)("input", {
	type: "range",
	min: n,
	max: r,
	value: e,
	onChange: t,
	style: {
		width: "100%",
		accentColor: h.colors.primary[600],
		cursor: "pointer",
		...i
	},
	...a
}), ye = ({ value: e, onChange: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("input", {
	type: "number",
	value: e,
	onChange: t,
	style: {
		width: "100%",
		height: "40px",
		padding: `0 ${h.spacing.md}`,
		borderRadius: h.borderRadius.md,
		border: `1px solid ${h.colors.neutral.gray300}`,
		fontFamily: h.typography.fontFamily.sans,
		fontSize: h.typography.fontSize.md,
		outline: "none",
		boxSizing: "border-box",
		...n
	},
	...r
}), be = ({ onFileSelect: e }) => {
	let [t, n] = a("");
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			border: `2px dashed ${h.colors.neutral.gray300}`,
			borderRadius: h.borderRadius.lg,
			padding: "1.5rem",
			textAlign: "center",
			backgroundColor: h.colors.neutral.gray100,
			cursor: "pointer",
			position: "relative"
		},
		children: [
			/* @__PURE__ */ (0, C.jsx)("input", {
				type: "file",
				onChange: (t) => {
					if (t.target.files && t.target.files[0]) {
						let r = t.target.files[0];
						n(r.name), e && e(r);
					}
				},
				style: {
					position: "absolute",
					top: 0,
					left: 0,
					right: 0,
					bottom: 0,
					opacity: 0,
					cursor: "pointer"
				}
			}),
			/* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					fontSize: "1.5rem",
					marginBottom: "0.25rem"
				},
				children: "📁"
			}),
			/* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					fontSize: "0.875rem",
					fontWeight: 600,
					color: h.colors.neutral.gray800
				},
				children: t || "Click or Drag & Drop file to upload"
			}),
			/* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					fontSize: "0.75rem",
					color: h.colors.neutral.gray500,
					marginTop: "2px"
				},
				children: "PNG, JPG, PDF up to 10MB"
			})
		]
	});
}, xe = ({ value: e = "#6366f1", onChange: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		gap: "0.5rem"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("input", {
		type: "color",
		value: e,
		onChange: (e) => t && t(e.target.value),
		style: {
			width: "36px",
			height: "36px",
			border: "none",
			borderRadius: "6px",
			cursor: "pointer"
		}
	}), /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontFamily: "monospace",
			fontSize: "0.85rem",
			fontWeight: 600
		},
		children: e
	})]
}), Z = ({ size: e = 24, color: t = h.colors.primary[600] }) => /* @__PURE__ */ (0, C.jsx)("span", { style: {
	display: "inline-block",
	width: `${e}px`,
	height: `${e}px`,
	border: `3px solid ${t}`,
	borderRightColor: "transparent",
	borderRadius: "50%",
	animation: "ifra-spin 0.75s linear infinite"
} }), Se = ({ value: e = 65, size: t = 48 }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		position: "relative",
		width: `${t}px`,
		height: `${t}px`,
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center"
	},
	children: [/* @__PURE__ */ (0, C.jsxs)("svg", {
		width: t,
		height: t,
		viewBox: "0 0 36 36",
		children: [/* @__PURE__ */ (0, C.jsx)("path", {
			d: "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831",
			fill: "none",
			stroke: "#e2e8f0",
			strokeWidth: "3.8"
		}), /* @__PURE__ */ (0, C.jsx)("path", {
			d: "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831",
			fill: "none",
			stroke: h.colors.primary[600],
			strokeWidth: "3.8",
			strokeDasharray: `${e}, 100`
		})]
	}), /* @__PURE__ */ (0, C.jsxs)("span", {
		style: {
			position: "absolute",
			fontSize: "0.7rem",
			fontWeight: 600
		},
		children: [e, "%"]
	})]
}), Ce = ({ value: e = 40, height: t = 8 }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		width: "100%",
		height: `${t}px`,
		backgroundColor: "#e2e8f0",
		borderRadius: "9999px",
		overflow: "hidden"
	},
	children: /* @__PURE__ */ (0, C.jsx)("div", { style: {
		width: `${e}%`,
		height: "100%",
		backgroundColor: h.colors.primary[600],
		borderRadius: "9999px",
		transition: "width 0.3s ease"
	} })
}), we = ({ width: e = "100%", height: t = "20px", borderRadius: n = "4px" }) => /* @__PURE__ */ (0, C.jsx)("div", { style: {
	width: e,
	height: t,
	borderRadius: n,
	backgroundColor: "#e2e8f0",
	backgroundImage: "linear-gradient(90deg, #e2e8f0 0%, #f1f5f9 50%, #e2e8f0 100%)",
	animation: "ifra-spin 1.5s ease-in-out infinite"
} }), Te = ({ message: e, isOpen: t, onClose: n }) => t ? /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		position: "fixed",
		bottom: "24px",
		left: "50%",
		transform: "translateX(-50%)",
		backgroundColor: "#0f172a",
		color: "#ffffff",
		padding: "0.75rem 1.5rem",
		borderRadius: "8px",
		boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
		display: "flex",
		alignItems: "center",
		gap: "1rem",
		zIndex: 2e3,
		fontFamily: h.typography.fontFamily.sans,
		fontSize: "0.875rem"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", { children: e }), /* @__PURE__ */ (0, C.jsx)("button", {
		onClick: n,
		style: {
			background: "none",
			border: "none",
			color: "#94a3b8",
			cursor: "pointer",
			fontSize: "1rem"
		},
		children: "✕"
	})]
}) : null, Ee = ({ isLoading: e, children: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		position: "relative",
		width: "100%"
	},
	children: [t, e && /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			position: "absolute",
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
			backgroundColor: "rgba(255, 255, 255, 0.7)",
			backdropFilter: "blur(2px)",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			zIndex: 100
		},
		children: /* @__PURE__ */ (0, C.jsx)(Z, { size: 32 })
	})]
}), De = ({ items: t }) => /* @__PURE__ */ (0, C.jsx)("nav", {
	style: {
		display: "flex",
		alignItems: "center",
		gap: "0.5rem",
		fontFamily: h.typography.fontFamily.sans,
		fontSize: "0.85rem"
	},
	children: t.map((t, n) => /* @__PURE__ */ (0, C.jsxs)(e.Fragment, { children: [n > 0 && /* @__PURE__ */ (0, C.jsx)("span", {
		style: { color: "#94a3b8" },
		children: "/"
	}), t.href ? /* @__PURE__ */ (0, C.jsx)("a", {
		href: t.href,
		style: {
			color: h.colors.primary[600],
			textDecoration: "none",
			fontWeight: 500
		},
		children: t.label
	}) : /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			color: "#475569",
			fontWeight: 600
		},
		children: t.label
	})] }, n))
}), Oe = ({ trigger: e, items: t }) => {
	let [n, r] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "relative",
			display: "inline-block"
		},
		children: [/* @__PURE__ */ (0, C.jsx)("div", {
			onClick: () => r(!n),
			style: { cursor: "pointer" },
			children: e
		}), n && /* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				position: "absolute",
				top: "100%",
				left: 0,
				marginTop: "4px",
				backgroundColor: "#ffffff",
				borderRadius: "8px",
				boxShadow: h.shadows.lg,
				border: "1px solid #e2e8f0",
				minWidth: "160px",
				zIndex: 500,
				overflow: "hidden"
			},
			children: t.map((e, t) => /* @__PURE__ */ (0, C.jsx)("div", {
				onClick: () => {
					e.onClick && e.onClick(), r(!1);
				},
				style: {
					padding: "0.5rem 1rem",
					fontSize: "0.85rem",
					color: "#334155",
					cursor: "pointer",
					transition: "background-color 0.15s ease"
				},
				onMouseEnter: (e) => e.currentTarget.style.backgroundColor = "#f1f5f9",
				onMouseLeave: (e) => e.currentTarget.style.backgroundColor = "transparent",
				children: e.label
			}, t))
		})]
	});
}, ke = ({ steps: t, currentStep: n }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		width: "100%",
		gap: "0.5rem"
	},
	children: t.map((t, r) => {
		let i = r < n, a = r === n;
		return /* @__PURE__ */ (0, C.jsxs)(e.Fragment, { children: [r > 0 && /* @__PURE__ */ (0, C.jsx)("div", { style: {
			flex: 1,
			height: "2px",
			backgroundColor: i ? h.colors.primary[600] : "#e2e8f0"
		} }), /* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				display: "flex",
				alignItems: "center",
				gap: "0.5rem"
			},
			children: [/* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					width: "28px",
					height: "28px",
					borderRadius: "50%",
					backgroundColor: i || a ? h.colors.primary[600] : "#e2e8f0",
					color: i || a ? "#ffffff" : "#64748b",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: "0.8rem",
					fontWeight: 600
				},
				children: i ? "✓" : r + 1
			}), /* @__PURE__ */ (0, C.jsx)("span", {
				style: {
					fontSize: "0.85rem",
					fontWeight: a ? 600 : 400,
					color: a ? "#0f172a" : "#64748b"
				},
				children: t
			})]
		})] }, r);
	})
}), Ae = ({ content: e, children: t }) => {
	let [n, r] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "relative",
			display: "inline-block"
		},
		onMouseEnter: () => r(!0),
		onMouseLeave: () => r(!1),
		children: [t, n && /* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				position: "absolute",
				bottom: "100%",
				left: "50%",
				transform: "translateX(-50%)",
				marginBottom: "6px",
				backgroundColor: "#0f172a",
				color: "#ffffff",
				padding: "4px 8px",
				borderRadius: "4px",
				fontSize: "0.75rem",
				whiteSpace: "nowrap",
				zIndex: 1e3,
				boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
			},
			children: e
		})]
	});
}, je = ({ isOpen: e, onClose: t, children: n, title: r = "Drawer Panel" }) => e ? /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		position: "fixed",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "rgba(0,0,0,0.4)",
		zIndex: 1200
	},
	children: /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "absolute",
			top: 0,
			right: 0,
			bottom: 0,
			width: "360px",
			backgroundColor: "#ffffff",
			boxShadow: "-4px 0 25px rgba(0,0,0,0.15)",
			display: "flex",
			flexDirection: "column",
			padding: "1.5rem"
		},
		children: [/* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				marginBottom: "1.5rem"
			},
			children: [/* @__PURE__ */ (0, C.jsx)("h3", {
				style: {
					margin: 0,
					fontSize: "1.1rem",
					fontWeight: 600
				},
				children: r
			}), /* @__PURE__ */ (0, C.jsx)("button", {
				onClick: t,
				style: {
					background: "none",
					border: "none",
					fontSize: "1.2rem",
					cursor: "pointer"
				},
				children: "✕"
			})]
		}), /* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				flex: 1,
				overflowY: "auto"
			},
			children: n
		})]
	})
}) : null, Me = ({ trigger: e, content: t }) => {
	let [n, r] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "relative",
			display: "inline-block"
		},
		children: [/* @__PURE__ */ (0, C.jsx)("div", {
			onClick: () => r(!n),
			style: { cursor: "pointer" },
			children: e
		}), n && /* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				position: "absolute",
				top: "100%",
				left: "50%",
				transform: "translateX(-50%)",
				marginTop: "8px",
				backgroundColor: "#ffffff",
				borderRadius: "8px",
				padding: "1rem",
				boxShadow: h.shadows.xl,
				border: "1px solid #e2e8f0",
				zIndex: 900,
				width: "240px"
			},
			children: t
		})]
	});
}, Ne = ({ isOpen: e, title: t, message: n, onConfirm: r, onCancel: i }) => e ? /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		position: "fixed",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "rgba(0,0,0,0.5)",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		zIndex: 1500
	},
	children: /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			backgroundColor: "#ffffff",
			borderRadius: "12px",
			padding: "1.5rem",
			width: "380px",
			boxShadow: h.shadows.xl
		},
		children: [
			/* @__PURE__ */ (0, C.jsx)("h3", {
				style: {
					margin: "0 0 0.5rem",
					fontSize: "1.1rem"
				},
				children: t
			}),
			/* @__PURE__ */ (0, C.jsx)("p", {
				style: {
					margin: "0 0 1.5rem",
					color: "#64748b",
					fontSize: "0.9rem"
				},
				children: n
			}),
			/* @__PURE__ */ (0, C.jsxs)("div", {
				style: {
					display: "flex",
					justifyContent: "flex-end",
					gap: "0.5rem"
				},
				children: [/* @__PURE__ */ (0, C.jsx)(w, {
					variant: "ghost",
					size: "sm",
					onClick: i,
					children: "Cancel"
				}), /* @__PURE__ */ (0, C.jsx)(w, {
					variant: "danger",
					size: "sm",
					onClick: r,
					children: "Confirm Action"
				})]
			})
		]
	})
}) : null, Pe = ({ label: e, onDelete: t, icon: n }) => /* @__PURE__ */ (0, C.jsxs)("span", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: "0.35rem",
		backgroundColor: "#e0e7ff",
		color: "#3730a3",
		padding: "4px 10px",
		borderRadius: "9999px",
		fontSize: "0.8rem",
		fontWeight: 500,
		fontFamily: h.typography.fontFamily.sans
	},
	children: [
		n && /* @__PURE__ */ (0, C.jsx)("span", { children: n }),
		/* @__PURE__ */ (0, C.jsx)("span", { children: e }),
		t && /* @__PURE__ */ (0, C.jsx)("span", {
			onClick: t,
			style: {
				cursor: "pointer",
				opacity: .7,
				fontSize: "0.75rem",
				marginLeft: "2px"
			},
			children: "✕"
		})
	]
}), Fe = ({ children: e, color: t = "#1e293b", bg: n = "#f1f5f9" }) => /* @__PURE__ */ (0, C.jsx)("span", {
	style: {
		display: "inline-block",
		padding: "2px 8px",
		borderRadius: "4px",
		fontSize: "0.75rem",
		fontWeight: 600,
		backgroundColor: n,
		color: t,
		fontFamily: h.typography.fontFamily.sans
	},
	children: e
}), Ie = ({ label: e, value: t, change: n, isPositive: r = !0 }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		padding: "1rem",
		backgroundColor: "#ffffff",
		borderRadius: "10px",
		border: "1px solid #e2e8f0"
	},
	children: [
		/* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				fontSize: "0.8rem",
				color: "#64748b",
				fontWeight: 500
			},
			children: e
		}),
		/* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				fontSize: "1.5rem",
				fontWeight: 700,
				color: "#0f172a",
				margin: "4px 0"
			},
			children: t
		}),
		n && /* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				fontSize: "0.75rem",
				fontWeight: 600,
				color: r ? "#16a34a" : "#dc2626"
			},
			children: [
				r ? "↑" : "↓",
				" ",
				n
			]
		})
	]
}), Le = ({ title: e, children: t }) => {
	let [n, r] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			border: "1px solid #e2e8f0",
			borderRadius: "8px",
			overflow: "hidden",
			marginBottom: "0.5rem"
		},
		children: [/* @__PURE__ */ (0, C.jsxs)("div", {
			onClick: () => r(!n),
			style: {
				padding: "0.85rem 1rem",
				backgroundColor: "#f8fafc",
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center",
				cursor: "pointer",
				fontWeight: 600,
				fontSize: "0.9rem"
			},
			children: [/* @__PURE__ */ (0, C.jsx)("span", { children: e }), /* @__PURE__ */ (0, C.jsx)("span", { children: n ? "▲" : "▼" })]
		}), n && /* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				padding: "1rem",
				backgroundColor: "#ffffff",
				borderTop: "1px solid #e2e8f0",
				fontSize: "0.875rem"
			},
			children: t
		})]
	});
}, Re = ({ title: e = "No Data Available", description: t = "There are no records to display at this moment.", action: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		padding: "3rem 1.5rem",
		textAlign: "center",
		backgroundColor: "#ffffff",
		borderRadius: "12px",
		border: "1px border-dashed #cbd5e1"
	},
	children: [
		/* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				fontSize: "2.5rem",
				marginBottom: "0.5rem"
			},
			children: "📦"
		}),
		/* @__PURE__ */ (0, C.jsx)("h3", {
			style: {
				margin: "0 0 0.25rem",
				fontSize: "1.1rem",
				fontWeight: 600
			},
			children: e
		}),
		/* @__PURE__ */ (0, C.jsx)("p", {
			style: {
				margin: "0 0 1rem",
				color: "#64748b",
				fontSize: "0.875rem"
			},
			children: t
		}),
		n
	]
}), ze = ({ src: e, alt: t, style: n, ...r }) => /* @__PURE__ */ (0, C.jsx)("img", {
	src: e,
	alt: t || "image",
	style: {
		maxWidth: "100%",
		height: "auto",
		borderRadius: h.borderRadius.md,
		objectFit: "cover",
		...n
	},
	...r
}), Be = ({ name: e, size: t = 20, color: n = "currentColor" }) => /* @__PURE__ */ (0, C.jsx)("span", {
	style: {
		fontSize: `${t}px`,
		color: n,
		display: "inline-flex",
		alignItems: "center"
	},
	children: (() => {
		switch (e) {
			case "user": return "👤";
			case "settings": return "⚙️";
			case "search": return "🔍";
			case "bell": return "🔔";
			case "star": return "⭐";
			case "check": return "✓";
			case "lock": return "🔒";
			default: return "📦";
		}
	})()
}), Ve = ({ items: e }) => {
	let [t, n] = a(0);
	return !e || e.length === 0 ? null : /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "relative",
			width: "100%",
			borderRadius: "12px",
			overflow: "hidden"
		},
		children: [
			/* @__PURE__ */ (0, C.jsx)("img", {
				src: e[t],
				alt: `slide-${t}`,
				style: {
					width: "100%",
					height: "220px",
					objectFit: "cover"
				}
			}),
			/* @__PURE__ */ (0, C.jsx)("button", {
				onClick: () => n((t - 1 + e.length) % e.length),
				style: {
					position: "absolute",
					left: "10px",
					top: "50%",
					transform: "translateY(-50%)",
					background: "rgba(0,0,0,0.5)",
					color: "#fff",
					border: "none",
					borderRadius: "50%",
					width: "32px",
					height: "32px",
					cursor: "pointer"
				},
				children: "‹"
			}),
			/* @__PURE__ */ (0, C.jsx)("button", {
				onClick: () => n((t + 1) % e.length),
				style: {
					position: "absolute",
					right: "10px",
					top: "50%",
					transform: "translateY(-50%)",
					background: "rgba(0,0,0,0.5)",
					color: "#fff",
					border: "none",
					borderRadius: "50%",
					width: "32px",
					height: "32px",
					cursor: "pointer"
				},
				children: "›"
			})
		]
	});
}, He = ({ children: e, maxHeight: t = "200px" }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		maxHeight: t,
		overflowY: "auto",
		paddingRight: "4px"
	},
	children: e
}), Ue = ({ children: e }) => /* @__PURE__ */ (0, C.jsx)("span", {
	style: {
		position: "absolute",
		width: "1px",
		height: "1px",
		padding: 0,
		margin: "-1px",
		overflow: "hidden",
		clip: "rect(0, 0, 0, 0)",
		whiteSpace: "nowrap",
		border: 0
	},
	children: e
}), We = ({ isExpanded: e, children: t }) => e ? /* @__PURE__ */ (0, C.jsx)("div", { children: t }) : null, Ge = ({ triggerLabel: e, children: t }) => {
	let [n, r] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", { children: [/* @__PURE__ */ (0, C.jsx)("button", {
		onClick: () => r(!n),
		style: {
			background: "none",
			border: "none",
			color: "#2563eb",
			fontWeight: 600,
			cursor: "pointer",
			padding: 0,
			fontSize: "0.85rem"
		},
		children: n ? "▲ Hide Details" : `▼ ${e}`
	}), n && /* @__PURE__ */ (0, C.jsx)("div", {
		style: { marginTop: "0.5rem" },
		children: t
	})] });
}, Ke = ({ columns: e, data: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		border: "1px solid #e2e8f0",
		borderRadius: "8px",
		overflow: "hidden"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			display: "grid",
			gridTemplateColumns: `repeat(${e.length}, 1fr)`,
			backgroundColor: "#f8fafc",
			padding: "0.75rem 1rem",
			fontWeight: 600,
			fontSize: "0.8rem",
			borderBottom: "1px solid #e2e8f0",
			color: "#475569"
		},
		children: e.map((e) => /* @__PURE__ */ (0, C.jsx)("div", { children: e.title }, e.key))
	}), t.map((n, r) => /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			display: "grid",
			gridTemplateColumns: `repeat(${e.length}, 1fr)`,
			padding: "0.75rem 1rem",
			fontSize: "0.85rem",
			borderBottom: r < t.length - 1 ? "1px solid #f1f5f9" : "none",
			color: "#1e293b"
		},
		children: e.map((e) => /* @__PURE__ */ (0, C.jsx)("div", { children: n[e.key] }, e.key))
	}, r))]
}), qe = ({ onSearch: e }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		gap: "1rem",
		backgroundColor: "#ffffff",
		padding: "0.75rem 1rem",
		borderRadius: "8px",
		border: "1px solid #e2e8f0"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("div", {
		style: { width: "260px" },
		children: /* @__PURE__ */ (0, C.jsx)(T, {
			placeholder: "Filter resources...",
			onChange: (t) => e && e(t.target.value),
			startAdornment: /* @__PURE__ */ (0, C.jsx)("span", { children: "🔍" })
		})
	}), /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			display: "flex",
			gap: "0.5rem"
		},
		children: [/* @__PURE__ */ (0, C.jsx)(w, {
			size: "sm",
			variant: "outline",
			children: "Status: All ▾"
		}), /* @__PURE__ */ (0, C.jsx)(w, {
			size: "sm",
			variant: "outline",
			children: "Region: US-East ▾"
		})]
	})]
}), Je = ({ data: e }) => /* @__PURE__ */ (0, C.jsx)("pre", {
	style: {
		backgroundColor: "#0f172a",
		color: "#38bdf8",
		padding: "1rem",
		borderRadius: "8px",
		fontSize: "0.8rem",
		fontFamily: "monospace",
		overflowX: "auto"
	},
	children: JSON.stringify(e, null, 2)
}), Ye = ({ status: e }) => /* @__PURE__ */ (0, C.jsx)(I, {
	variant: (() => {
		switch (e) {
			case "running": return "success";
			case "stopped": return "neutral";
			case "failed": return "error";
			case "pending": return "warning";
		}
	})(),
	children: e.toUpperCase()
}), Xe = ({ isOpen: e, onClose: t }) => e ? /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		position: "fixed",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "rgba(0,0,0,0.5)",
		display: "flex",
		justifyContent: "center",
		paddingTop: "100px",
		zIndex: 3e3
	},
	children: /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			backgroundColor: "#ffffff",
			borderRadius: "12px",
			width: "540px",
			maxHeight: "360px",
			boxShadow: h.shadows.xl,
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				padding: "0.75rem 1rem",
				borderBottom: "1px solid #e2e8f0",
				display: "flex",
				justifyContent: "space-between",
				alignItems: "center"
			},
			children: [/* @__PURE__ */ (0, C.jsx)(T, {
				placeholder: "Type a command or search...",
				autoFocus: !0,
				startAdornment: /* @__PURE__ */ (0, C.jsx)("span", { children: "⚡" })
			}), /* @__PURE__ */ (0, C.jsx)("button", {
				onClick: t,
				style: {
					background: "none",
					border: "none",
					cursor: "pointer",
					fontSize: "1rem",
					marginLeft: "0.5rem"
				},
				children: "✕"
			})]
		}), /* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				padding: "0.5rem",
				fontSize: "0.85rem"
			},
			children: [
				/* @__PURE__ */ (0, C.jsx)("div", {
					style: {
						padding: "0.5rem 0.75rem",
						borderRadius: "6px",
						cursor: "pointer",
						backgroundColor: "#e0e7ff",
						color: "#3730a3",
						fontWeight: 600
					},
					children: "🚀 Deploy to Production"
				}),
				/* @__PURE__ */ (0, C.jsx)("div", {
					style: {
						padding: "0.5rem 0.75rem",
						borderRadius: "6px",
						cursor: "pointer"
					},
					children: "⚙️ Open Project Settings"
				}),
				/* @__PURE__ */ (0, C.jsx)("div", {
					style: {
						padding: "0.5rem 0.75rem",
						borderRadius: "6px",
						cursor: "pointer"
					},
					children: "👥 Manage Workspace Team"
				})
			]
		})]
	})
}) : null, Ze = () => {
	let [e] = a("#6366f1"), [t, n] = a("light");
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			padding: "1.5rem",
			backgroundColor: t === "dark" ? "#0f172a" : "#ffffff",
			color: t === "dark" ? "#f8fafc" : "#0f172a",
			borderRadius: "12px",
			border: "1px solid #e2e8f0"
		},
		children: [
			/* @__PURE__ */ (0, C.jsx)("h3", {
				style: {
					margin: "0 0 1rem",
					fontSize: "1.1rem"
				},
				children: "🎨 Theme Customizer"
			}),
			/* @__PURE__ */ (0, C.jsxs)("div", {
				style: {
					display: "flex",
					gap: "1rem",
					alignItems: "center",
					marginBottom: "1rem"
				},
				children: [/* @__PURE__ */ (0, C.jsx)(w, {
					size: "sm",
					variant: t === "light" ? "primary" : "outline",
					onClick: () => n("light"),
					children: "☀️ Light Theme"
				}), /* @__PURE__ */ (0, C.jsx)(w, {
					size: "sm",
					variant: t === "dark" ? "primary" : "outline",
					onClick: () => n("dark"),
					children: "🌙 Dark Theme"
				})]
			}),
			/* @__PURE__ */ (0, C.jsxs)("div", {
				style: { fontSize: "0.85rem" },
				children: ["Selected Brand Accent: ", /* @__PURE__ */ (0, C.jsx)("span", {
					style: {
						fontWeight: 600,
						color: e
					},
					children: e
				})]
			})
		]
	});
}, Qe = ({ size: e = 36 }) => /* @__PURE__ */ (0, C.jsx)(U, {
	size: e,
	showText: !0
}), $e = ({ zone: e, status: t = "active" }) => /* @__PURE__ */ (0, C.jsxs)("span", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: "6px",
		padding: "4px 10px",
		backgroundColor: "#f1f5f9",
		borderRadius: "6px",
		fontSize: "0.8rem",
		fontFamily: "monospace",
		fontWeight: 600,
		color: "#334155"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", { style: {
		width: "8px",
		height: "8px",
		borderRadius: "50%",
		backgroundColor: t === "active" ? "#22c55e" : "#eab308"
	} }), e]
}), et = ({ text: e }) => {
	let [t, n] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			display: "inline-flex",
			alignItems: "center",
			gap: "8px",
			backgroundColor: "#0f172a",
			color: "#38bdf8",
			padding: "4px 10px",
			borderRadius: "6px",
			fontSize: "0.8rem",
			fontFamily: "monospace"
		},
		children: [/* @__PURE__ */ (0, C.jsx)("span", { children: e }), /* @__PURE__ */ (0, C.jsx)("button", {
			onClick: () => {
				navigator.clipboard.writeText(e), n(!0), setTimeout(() => n(!1), 2e3);
			},
			style: {
				background: "none",
				border: "none",
				color: t ? "#4ade80" : "#cbd5e1",
				cursor: "pointer",
				fontSize: "0.75rem"
			},
			children: t ? "✓ Copied" : "📋"
		})]
	});
}, tt = ({ expression: e, humanText: t = "At 12:00 AM, every day" }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		gap: "8px",
		backgroundColor: "#f8fafc",
		padding: "6px 12px",
		borderRadius: "6px",
		border: "1px solid #e2e8f0",
		fontSize: "0.8rem"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontFamily: "monospace",
			fontWeight: 600,
			color: "#6366f1"
		},
		children: e
	}), /* @__PURE__ */ (0, C.jsxs)("span", {
		style: { color: "#64748b" },
		children: [
			"(",
			t,
			")"
		]
	})]
}), nt = ({ type: e }) => /* @__PURE__ */ (0, C.jsx)("span", {
	style: { fontSize: "1.2rem" },
	children: (() => {
		switch (e) {
			case "postgres": return "🐘";
			case "mysql": return "🐬";
			case "mongodb": return "🍃";
			case "redis": return "⚡";
		}
	})()
}), Q = ({ label: e, value: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		backgroundColor: "#e0e7ff",
		color: "#3730a3",
		borderRadius: "9999px",
		fontSize: "0.75rem",
		fontWeight: 600,
		overflow: "hidden"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			backgroundColor: "#c7d2fe",
			padding: "3px 8px"
		},
		children: e
	}), /* @__PURE__ */ (0, C.jsx)("span", {
		style: { padding: "3px 8px" },
		children: t
	})]
}), rt = ({ items: e }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		display: "flex",
		flexWrap: "wrap",
		gap: "6px"
	},
	children: e.map((e, t) => /* @__PURE__ */ (0, C.jsx)(Q, {
		label: e.label,
		value: e.value
	}, t))
}), it = ({ name: e, engine: t, status: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		padding: "1rem",
		backgroundColor: "#ffffff",
		borderRadius: "10px",
		border: "1px solid #e2e8f0",
		boxShadow: h.shadows.sm
	},
	children: [/* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			display: "flex",
			justifyContent: "space-between",
			alignItems: "center"
		},
		children: [/* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontWeight: 700,
				fontSize: "0.95rem"
			},
			children: e
		}), /* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontSize: "0.75rem",
				padding: "2px 8px",
				borderRadius: "4px",
				backgroundColor: "#dcfce7",
				color: "#15803d",
				fontWeight: 600
			},
			children: n
		})]
	}), /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			fontSize: "0.8rem",
			color: "#64748b",
			marginTop: "4px"
		},
		children: ["Engine: ", t]
	})]
}), at = ({ date: e }) => /* @__PURE__ */ (0, C.jsxs)("span", {
	style: {
		fontSize: "0.85rem",
		color: "#475569",
		fontFamily: h.typography.fontFamily.sans
	},
	children: ["📅 ", e]
}), ot = ({ label: e, value: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "flex",
		justifyContent: "space-between",
		padding: "6px 0",
		borderBottom: "1px solid #f1f5f9",
		fontSize: "0.85rem"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			color: "#64748b",
			fontWeight: 500
		},
		children: e
	}), /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontWeight: 600,
			color: "#0f172a"
		},
		children: t
	})]
}), st = () => /* @__PURE__ */ (0, C.jsx)("span", {
	style: {
		fontSize: "1.2rem",
		color: "#326ce5"
	},
	children: "☸️"
}), ct = ({ logs: e }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		backgroundColor: "#0f172a",
		color: "#38bdf8",
		padding: "1rem",
		borderRadius: "8px",
		fontFamily: "monospace",
		fontSize: "0.8rem",
		maxHeight: "160px",
		overflowY: "auto"
	},
	children: e.map((e, t) => /* @__PURE__ */ (0, C.jsx)("div", {
		style: { marginBottom: "2px" },
		children: e
	}, t))
}), lt = ({ title: e, metric: t, status: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		padding: "1rem",
		backgroundColor: "#ffffff",
		borderRadius: "8px",
		border: `1px solid ${n === "ok" ? "#e2e8f0" : "#fee2e2"}`
	},
	children: [/* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			fontSize: "0.8rem",
			color: "#64748b"
		},
		children: e
	}), /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			fontSize: "1.5rem",
			fontWeight: 700,
			color: n === "ok" ? "#0f172a" : "#ef4444",
			margin: "4px 0"
		},
		children: t
	})]
}), ut = ({ vpc: e, cidr: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		padding: "0.85rem 1rem",
		backgroundColor: "#ffffff",
		borderRadius: "8px",
		border: "1px solid #e2e8f0",
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center"
	},
	children: [/* @__PURE__ */ (0, C.jsxs)("div", { children: [/* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			fontWeight: 600,
			fontSize: "0.9rem"
		},
		children: ["🌐 ", e]
	}), /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			fontSize: "0.75rem",
			color: "#64748b",
			fontFamily: "monospace"
		},
		children: t
	})] }), /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontSize: "0.75rem",
			backgroundColor: "#e0e7ff",
			color: "#3730a3",
			padding: "2px 8px",
			borderRadius: "4px",
			fontWeight: 600
		},
		children: "VPC Connected"
	})]
}), dt = ({ os: e }) => /* @__PURE__ */ (0, C.jsx)("span", {
	style: {
		fontWeight: 600,
		fontSize: "0.85rem",
		color: "#334155"
	},
	children: (() => {
		switch (e) {
			case "ubuntu": return "🐧 Ubuntu";
			case "debian": return "🌀 Debian";
			case "alpine": return "🏔️ Alpine";
			case "rhel": return "🎩 RHEL";
		}
	})()
}), ft = ({ name: e, type: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: "6px"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontWeight: 600,
			color: "#0f172a",
			fontSize: "0.9rem"
		},
		children: e
	}), t && /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			fontSize: "0.7rem",
			color: "#64748b",
			backgroundColor: "#f1f5f9",
			padding: "1px 6px",
			borderRadius: "4px"
		},
		children: t
	})]
}), pt = ({ status: e }) => {
	let { bg: t, color: n } = (() => {
		switch (e) {
			case "active": return {
				bg: "#dcfce7",
				color: "#15803d"
			};
			case "pending": return {
				bg: "#fef9c3",
				color: "#a16207"
			};
			case "failed": return {
				bg: "#fee2e2",
				color: "#b91c1c"
			};
		}
	})();
	return /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			padding: "2px 8px",
			borderRadius: "9999px",
			fontSize: "0.75rem",
			fontWeight: 600,
			backgroundColor: t,
			color: n
		},
		children: e.toUpperCase()
	});
}, mt = ({ units: e, selected: t, onSelect: n }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		display: "inline-flex",
		gap: "4px",
		backgroundColor: "#f1f5f9",
		padding: "3px",
		borderRadius: "6px"
	},
	children: e.map((e) => /* @__PURE__ */ (0, C.jsx)("button", {
		onClick: () => n(e),
		style: {
			border: "none",
			backgroundColor: t === e ? "#ffffff" : "transparent",
			color: t === e ? "#0f172a" : "#64748b",
			fontWeight: t === e ? 600 : 400,
			padding: "3px 8px",
			borderRadius: "4px",
			fontSize: "0.75rem",
			cursor: "pointer",
			boxShadow: t === e ? h.shadows.sm : "none"
		},
		children: e
	}, e))
}), ht = ({ label: e, onClick: t, icon: n }) => /* @__PURE__ */ (0, C.jsx)(w, {
	size: "sm",
	variant: "primary",
	onClick: t,
	leftIcon: n,
	children: e
}), gt = ({ actions: e }) => {
	let [t, n] = a(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "relative",
			display: "inline-block"
		},
		children: [/* @__PURE__ */ (0, C.jsx)(w, {
			size: "sm",
			variant: "outline",
			onClick: () => n(!t),
			children: "Actions ▾"
		}), t && /* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				position: "absolute",
				right: 0,
				top: "100%",
				marginTop: "4px",
				backgroundColor: "#ffffff",
				border: "1px solid #e2e8f0",
				borderRadius: "6px",
				boxShadow: h.shadows.lg,
				zIndex: 100,
				minWidth: "140px"
			},
			children: e.map((e, t) => /* @__PURE__ */ (0, C.jsx)("div", {
				onClick: () => {
					e.onClick(), n(!1);
				},
				style: {
					padding: "6px 12px",
					fontSize: "0.8rem",
					cursor: "pointer",
					color: "#334155"
				},
				children: e.label
			}, t))
		})]
	});
}, _t = ({ placeholder: e = "Search resources...", onSearch: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "flex",
		alignItems: "center",
		backgroundColor: "#ffffff",
		border: "1px solid #cbd5e1",
		borderRadius: "6px",
		padding: "0 8px",
		width: "100%",
		maxWidth: "320px",
		height: "36px"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			color: "#94a3b8",
			fontSize: "0.85rem"
		},
		children: "🔍"
	}), /* @__PURE__ */ (0, C.jsx)("input", {
		type: "text",
		placeholder: e,
		onChange: (e) => t && t(e.target.value),
		style: {
			border: "none",
			outline: "none",
			background: "transparent",
			width: "100%",
			padding: "0 8px",
			fontSize: "0.85rem"
		}
	})]
}), vt = ({ isLoading: e, children: t, onClick: n }) => /* @__PURE__ */ (0, C.jsx)(w, {
	variant: "primary",
	isLoading: e,
	onClick: n,
	children: t
}), yt = ({ count: e, onChange: t }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		border: "1px solid #cbd5e1",
		borderRadius: "6px",
		overflow: "hidden"
	},
	children: [
		/* @__PURE__ */ (0, C.jsx)("button", {
			onClick: () => t && t(Math.max(0, e - 1)),
			style: {
				border: "none",
				background: "#f1f5f9",
				padding: "4px 10px",
				cursor: "pointer"
			},
			children: "-"
		}),
		/* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				padding: "4px 12px",
				fontSize: "0.85rem",
				fontWeight: 600
			},
			children: e
		}),
		/* @__PURE__ */ (0, C.jsx)("button", {
			onClick: () => t && t(e + 1),
			style: {
				border: "none",
				background: "#f1f5f9",
				padding: "4px 10px",
				cursor: "pointer"
			},
			children: "+"
		})
	]
}), $ = ({ options: e, selected: t, onChange: n }) => {
	let r = (e) => {
		t.includes(e) ? n(t.filter((t) => t !== e)) : n([...t, e]);
	};
	return /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			display: "flex",
			flexWrap: "wrap",
			gap: "6px"
		},
		children: e.map((e) => {
			let n = t.includes(e);
			return /* @__PURE__ */ (0, C.jsxs)("button", {
				onClick: () => r(e),
				style: {
					border: `1px solid ${n ? "#4f46e5" : "#cbd5e1"}`,
					backgroundColor: n ? "#e0e7ff" : "#ffffff",
					color: n ? "#3730a3" : "#475569",
					padding: "4px 10px",
					borderRadius: "9999px",
					fontSize: "0.8rem",
					fontWeight: 500,
					cursor: "pointer"
				},
				children: [n ? "✓ " : "", e]
			}, e);
		})
	});
}, bt = ({ isOpen: e, title: t, message: n, onConfirm: r, onCancel: i }) => e ? /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		position: "fixed",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "rgba(0,0,0,0.5)",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		zIndex: 2e3
	},
	children: /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			backgroundColor: "#ffffff",
			borderRadius: "12px",
			padding: "1.5rem",
			width: "380px",
			borderTop: "4px solid #ef4444"
		},
		children: [
			/* @__PURE__ */ (0, C.jsxs)("h3", {
				style: {
					margin: "0 0 0.5rem",
					color: "#991b1b",
					fontSize: "1.1rem"
				},
				children: ["⚠️ ", t]
			}),
			/* @__PURE__ */ (0, C.jsx)("p", {
				style: {
					margin: "0 0 1.25rem",
					color: "#475569",
					fontSize: "0.875rem"
				},
				children: n
			}),
			/* @__PURE__ */ (0, C.jsxs)("div", {
				style: {
					display: "flex",
					justifyContent: "flex-end",
					gap: "0.5rem"
				},
				children: [/* @__PURE__ */ (0, C.jsx)(w, {
					size: "sm",
					variant: "ghost",
					onClick: i,
					children: "Cancel"
				}), /* @__PURE__ */ (0, C.jsx)(w, {
					size: "sm",
					variant: "danger",
					onClick: r,
					children: "Confirm Delete"
				})]
			})
		]
	})
}) : null, xt = ({ title: t, onConfirm: n, children: r }) => {
	let [i, a] = e.useState(!1);
	return /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			position: "relative",
			display: "inline-block"
		},
		children: [/* @__PURE__ */ (0, C.jsx)("div", {
			onClick: () => a(!i),
			children: r
		}), i && /* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				position: "absolute",
				bottom: "100%",
				left: "50%",
				transform: "translateX(-50%)",
				marginBottom: "8px",
				backgroundColor: "#ffffff",
				border: "1px solid #e2e8f0",
				borderRadius: "8px",
				padding: "0.75rem",
				boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
				zIndex: 1e3,
				minWidth: "180px"
			},
			children: [/* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					fontSize: "0.8rem",
					fontWeight: 600,
					marginBottom: "0.5rem"
				},
				children: t
			}), /* @__PURE__ */ (0, C.jsxs)("div", {
				style: {
					display: "flex",
					gap: "0.25rem",
					justifyContent: "flex-end"
				},
				children: [/* @__PURE__ */ (0, C.jsx)("button", {
					onClick: () => a(!1),
					style: {
						fontSize: "0.7rem",
						padding: "2px 6px",
						borderRadius: "4px",
						border: "1px solid #cbd5e1",
						background: "#fff"
					},
					children: "No"
				}), /* @__PURE__ */ (0, C.jsx)("button", {
					onClick: () => {
						n(), a(!1);
					},
					style: {
						fontSize: "0.7rem",
						padding: "2px 6px",
						borderRadius: "4px",
						border: "none",
						background: "#ef4444",
						color: "#fff"
					},
					children: "Yes"
				})]
			})]
		})]
	});
}, St = ({ message: e = "Initializing Cloud Workspace..." }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		height: "200px",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "#f8fafc",
		borderRadius: "8px",
		border: "1px solid #e2e8f0"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("div", { style: {
		width: "36px",
		height: "36px",
		border: "3px solid #6366f1",
		borderRightColor: "transparent",
		borderRadius: "50%",
		animation: "ifra-spin 0.75s linear infinite"
	} }), /* @__PURE__ */ (0, C.jsx)("div", {
		style: {
			marginTop: "0.75rem",
			fontSize: "0.85rem",
			fontWeight: 600,
			color: "#475569"
		},
		children: e
	})]
}), Ct = ({ title: e, description: t, onBack: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		marginBottom: "1.5rem",
		paddingBottom: "1rem",
		borderBottom: "1px solid #e2e8f0"
	},
	children: [
		n && /* @__PURE__ */ (0, C.jsx)("button", {
			onClick: n,
			style: {
				background: "none",
				border: "none",
				color: "#2563eb",
				fontSize: "0.8rem",
				fontWeight: 600,
				cursor: "pointer",
				marginBottom: "0.25rem"
			},
			children: "← Back to List"
		}),
		/* @__PURE__ */ (0, C.jsx)("h2", {
			style: {
				fontSize: "1.5rem",
				fontWeight: 700,
				margin: 0,
				color: "#0f172a"
			},
			children: e
		}),
		t && /* @__PURE__ */ (0, C.jsx)("p", {
			style: {
				margin: "4px 0 0",
				color: "#64748b",
				fontSize: "0.875rem"
			},
			children: t
		})
	]
}), wt = ({ projects: e, active: t, onSelect: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: "0.5rem",
		backgroundColor: "#0f172a",
		color: "#fff",
		padding: "0.4rem 0.85rem",
		borderRadius: "8px",
		fontSize: "0.85rem"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", { children: "📁" }), /* @__PURE__ */ (0, C.jsx)("select", {
		value: t,
		onChange: (e) => n(e.target.value),
		style: {
			background: "none",
			border: "none",
			color: "#fff",
			fontWeight: 600,
			outline: "none",
			cursor: "pointer"
		},
		children: e.map((e) => /* @__PURE__ */ (0, C.jsx)("option", {
			value: e,
			style: { color: "#0f172a" },
			children: e
		}, e))
	})]
}), Tt = ({ regions: e, active: t, onSelect: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "inline-flex",
		alignItems: "center",
		gap: "6px",
		backgroundColor: "#f1f5f9",
		padding: "3px 8px",
		borderRadius: "6px",
		fontSize: "0.8rem",
		fontWeight: 600
	},
	children: [/* @__PURE__ */ (0, C.jsx)("span", { children: "🌎" }), /* @__PURE__ */ (0, C.jsx)("select", {
		value: t,
		onChange: (e) => n(e.target.value),
		style: {
			background: "none",
			border: "none",
			fontWeight: 600,
			outline: "none",
			cursor: "pointer"
		},
		children: e.map((e) => /* @__PURE__ */ (0, C.jsx)("option", {
			value: e,
			children: e
		}, e))
	})]
}), Et = ({ items: e }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		backgroundColor: "#f8fafc",
		padding: "1rem",
		borderRadius: "8px",
		border: "1px solid #e2e8f0"
	},
	children: [/* @__PURE__ */ (0, C.jsx)("h4", {
		style: {
			margin: "0 0 0.75rem",
			fontSize: "0.85rem",
			textTransform: "uppercase",
			color: "#64748b",
			letterSpacing: "0.05em"
		},
		children: "Configuration Summary"
	}), e.map((e, t) => /* @__PURE__ */ (0, C.jsxs)("div", {
		style: {
			display: "flex",
			justifyContent: "space-between",
			fontSize: "0.8rem",
			marginBottom: "6px"
		},
		children: [/* @__PURE__ */ (0, C.jsx)("span", {
			style: { color: "#64748b" },
			children: e.label
		}), /* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontWeight: 600,
				color: "#0f172a"
			},
			children: e.value
		})]
	}, t))]
}), Dt = ({ size: e = "md", direction: t = "horizontal", children: n }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		display: "flex",
		flexDirection: t === "vertical" ? "column" : "row",
		gap: (() => {
			switch (e) {
				case "sm": return "8px";
				case "lg": return "24px";
				default: return "16px";
			}
		})()
	},
	children: n
}), Ot = ({ items: t }) => /* @__PURE__ */ (0, C.jsx)("nav", {
	style: {
		display: "flex",
		alignItems: "center",
		gap: "6px",
		fontSize: "0.8rem",
		marginBottom: "0.75rem"
	},
	children: t.map((t, n) => /* @__PURE__ */ (0, C.jsxs)(e.Fragment, { children: [n > 0 && /* @__PURE__ */ (0, C.jsx)("span", {
		style: { color: "#cbd5e1" },
		children: "/"
	}), t.href ? /* @__PURE__ */ (0, C.jsx)("a", {
		href: t.href,
		style: {
			color: "#4f46e5",
			textDecoration: "none",
			fontWeight: 500
		},
		children: t.label
	}) : /* @__PURE__ */ (0, C.jsx)("span", {
		style: {
			color: "#475569",
			fontWeight: 600
		},
		children: t.label
	})] }, n))
}), kt = ({ items: e, active: t }) => /* @__PURE__ */ (0, C.jsx)("div", {
	style: {
		display: "flex",
		justifyContent: "space-between",
		width: "100%",
		position: "relative"
	},
	children: e.map((e, n) => {
		let r = n < t, i = n === t;
		return /* @__PURE__ */ (0, C.jsxs)("div", {
			style: {
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				flex: 1,
				textAlign: "center"
			},
			children: [/* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					width: "32px",
					height: "32px",
					borderRadius: "50%",
					backgroundColor: r || i ? "#4f46e5" : "#e2e8f0",
					color: r || i ? "#ffffff" : "#64748b",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontWeight: 600,
					fontSize: "0.85rem",
					marginBottom: "4px"
				},
				children: r ? "✓" : n + 1
			}), /* @__PURE__ */ (0, C.jsx)("div", {
				style: {
					fontSize: "0.8rem",
					fontWeight: i ? 600 : 400,
					color: i ? "#0f172a" : "#64748b"
				},
				children: e.title
			})]
		}, n);
	})
}), At = ({ label: e, value: t, hint: n }) => /* @__PURE__ */ (0, C.jsxs)("div", {
	style: {
		display: "flex",
		flexDirection: "column",
		gap: "2px",
		marginBottom: "0.75rem"
	},
	children: [
		/* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontSize: "0.75rem",
				fontWeight: 600,
				color: "#64748b",
				textTransform: "uppercase",
				letterSpacing: "0.04em"
			},
			children: e
		}),
		/* @__PURE__ */ (0, C.jsx)("div", {
			style: {
				fontSize: "0.9rem",
				fontWeight: 600,
				color: "#0f172a"
			},
			children: t
		}),
		n && /* @__PURE__ */ (0, C.jsx)("span", {
			style: {
				fontSize: "0.7rem",
				color: "#94a3b8"
			},
			children: n
		})
	]
});
//#endregion
export { Le as Accordion, ht as ActionButton, gt as ActionMenu, P as Alert, Qe as AppLogo, ie as AspectRatio, $e as AvailabilityZone, F as Avatar, I as Badge, W as Box, De as Breadcrumbs, w as Button, pe as ButtonGroup, N as Card, j as CardContent, A as CardDescription, M as CardFooter, O as CardHeader, k as CardTitle, Ve as Carousel, ae as Center, R as Checkbox, Pe as Chip, Se as CircularProgress, le as Code, We as Collapse, xe as ColorPicker, Xe as CommandPalette, Ne as ConfirmDialog, G as Container, et as CopyClipboard, yt as Count, tt as CronDisplay, nt as DBIcon, bt as DangerConfirmDialog, Q as DataChip, rt as DataChipList, At as DataField, Ke as DataGrid, it as DatabaseCard, at as DateDisplay, D as Dialog, Y as Divider, je as Drawer, Oe as Dropdown, Re as EmptyState, Ge as Expand, be as FileUpload, qe as FilterBar, J as Flex, he as FloatingActionButton, Ct as FormPageHeader, Et as FormSummaryPanel, q as Grid, oe as Heading, Be as Icon, fe as IconButton, U as IfraLogo, ze as Image, T as Input, Je as JSONViewer, ot as KeyValuePair, st as KubernetesDistributionPlatformIcon, de as Label, Ce as LinearProgress, ce as Link, ue as List, vt as LoadingButton, Ee as LoadingOverlay, St as LoadingScreen, ct as LogsTerminal, lt as MonitoringCard, $ as MultiSelect, ut as NetworkCard, ye as NumberInput, dt as OSIcon, Ot as PageBreadcrumb, xt as PopConfirm, Me as Popover, wt as ProjectSwitcher, z as Radio, Tt as RegionSelector, ft as ResourceName, He as ScrollArea, _t as SearchBar, _e as Select, we as Skeleton, ve as Slider, Te as Snackbar, Dt as Space, X as Spacer, Z as Spinner, K as Stack, Ie as Stat, Ye as StatusBadge, pt as StatusChip, ke as Stepper, kt as Steps, L as Switch, B as Table, te as TableBody, V as TableCell, ee as TableHead, re as TableHeaderCell, ne as TableRow, H as Tabs, Fe as Tag, se as Text, E as TextField, ge as Textarea, Ze as ThemeCustomizer, _ as ThemeProvider, me as ToggleButton, Ae as Tooltip, mt as UnitFilter, Ue as VisuallyHidden, p as borderRadius, f as breakpoints, l as colors, y as cx, b as generateId, m as shadows, d as spacing, h as theme, u as typography, v as useTheme };
