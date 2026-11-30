import { s as __toESM } from "./_runtime.mjs";
import { g as require_react } from "./_libs/@ant-design/cssinjs+[...].mjs";
import { d as Outlet } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { a as Route$3 } from "./_ssr/router-B9SgnAgu.mjs";
import { n as CartProvider, o as useMenuData, t as API_BASE_URL } from "./_ssr/cart-context-CmnkH4wE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_tableId-BgPsUgWI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MenuItemSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-4 border-b border-border/70 p-4 animate-pulse",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-3/4 rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2 h-4 w-1/4 rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-3 h-3 w-full rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 h-3 w-5/6 rounded bg-muted" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative h-[110px] w-[110px] shrink-0 rounded-xl bg-muted" })]
	});
}
function TableLayout() {
	const { tableId } = Route$3.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationGate, {
		tableId,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveOrdersGate, {
			tableId,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuDataLayout, { tableId })
		})
	});
}
function LocationGate({ children, tableId }) {
	const [status, setStatus] = (0, import_react.useState)("checking");
	const [distance, setDistance] = (0, import_react.useState)(null);
	const verifyLocation = (0, import_react.useCallback)(async () => {
		if (!navigator.geolocation) {
			setStatus("unsupported");
			return;
		}
		setStatus("checking");
		try {
			const result = await (await fetch(`${API_BASE_URL}/api/v1/service-points/code/${encodeURIComponent(tableId)}/business-location`)).json();
			const latitude = Number(result.data?.latitude);
			const longitude = Number(result.data?.longitude);
			if (!result.success || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
				setStatus("location-error");
				return;
			}
			navigator.geolocation.getCurrentPosition((position) => {
				const currentDistance = distanceBetweenMeters(position.coords.latitude, position.coords.longitude, latitude, longitude);
				setDistance(Math.round(currentDistance));
				setStatus(currentDistance <= 100 ? "verified" : "outside");
			}, () => setStatus("denied"), {
				enableHighAccuracy: true,
				timeout: 1e4,
				maximumAge: 0
			});
		} catch {
			setStatus("location-error");
		}
	}, [tableId]);
	(0, import_react.useEffect)(() => {
		verifyLocation();
	}, [verifyLocation]);
	if (status === "verified") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	const title = status === "checking" ? "Getting your location..." : status === "outside" ? "You are outside the restaurant" : "Location access required";
	const message = status === "outside" ? `Please return to the restaurant to view the menu. You are approximately ${distance ?? ""}m away.` : status === "denied" ? "Please allow location access in your browser settings, then try again." : status === "unsupported" ? "This browser does not support location access. Please open the menu on a mobile browser." : status === "location-error" ? "Restaurant location is not available for this table. Please contact the restaurant team." : status === "checking" ? "Please wait while we get your location and verify that you are at the restaurant." : "Please allow location access in your browser settings, then try again.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-muted text-2xl",
					children: "📍"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold text-foreground",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-[15px] leading-6 text-muted-foreground",
					children: message
				}),
				status !== "checking" && status !== "unsupported" && status !== "location-error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: verifyLocation,
					className: "mt-6 rounded-xl bg-brand-green px-5 py-3 font-bold text-primary-foreground",
					children: "Verify My Location"
				})
			]
		})
	});
}
function ActiveOrdersGate({ children, tableId }) {
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [value, setValue] = (0, import_react.useState)("");
	const [matchedOrder, setMatchedOrder] = (0, import_react.useState)(null);
	const [addingItems, setAddingItems] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("loading");
	const [message, setMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		fetch(`${API_BASE_URL}/api/v1/service-points/code/${encodeURIComponent(tableId)}/active-orders`).then(async (response) => {
			const result = await response.json();
			if (!response.ok || !result.success) throw new Error(result.message || "Unable to load active orders");
			setOrders(result.data || []);
			if (!result.data?.length) try {
				sessionStorage.removeItem("rominus-active-order-customer");
			} catch {}
			setStatus("ready");
		}).catch(() => setStatus("error"));
	}, [tableId]);
	if (status === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background text-muted-foreground",
		children: "Checking active orders..."
	});
	if (status === "error") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-6 text-center text-red-500",
		children: "Unable to check active orders. Please try again."
	});
	if (orders.length === 0 || matchedOrder && addingItems) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
	if (matchedOrder) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-page px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-[430px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-card p-6 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-brand-green",
						children: "Active order"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-2xl font-extrabold",
						children: matchedOrder.display_order_id || matchedOrder.order_number
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: [
							matchedOrder.customer_name || "Guest",
							" · ",
							matchedOrder.order_status
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-muted p-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: "Order status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold capitalize",
								children: matchedOrder.order_status
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: "Payment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold capitalize",
								children: matchedOrder.payment_status
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: "Placed on"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: new Date(matchedOrder.created_at).toLocaleString()
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: "Customer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: matchedOrder.customer_name || "Guest"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 space-y-3 border-t border-border pt-4",
						children: [matchedOrder.items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-4 text-[15px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								item.quantity,
								" × ",
								item.item_name,
								item.variant_label ? ` (${item.variant_label})` : ""
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold",
								children: ["₹", item.total]
							})]
						}, `${item.item_name}-${index}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 border-t border-border pt-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Subtotal"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", matchedOrder.subtotal] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Tax"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", matchedOrder.tax] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Discount"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["-₹", matchedOrder.discount] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between border-t border-border pt-3 text-[16px] font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["₹", matchedOrder.total] })]
								})
							]
						})]
					}),
					matchedOrder.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-xl bg-muted p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold",
							children: "Notes: "
						}), matchedOrder.notes]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setAddingItems(true),
						className: "mt-7 h-14 w-full rounded-xl bg-brand-green font-bold text-primary-foreground",
						children: "Add items to this order"
					})
				]
			})
		})
	});
	const verifyOrder = () => {
		const search = value.trim().toLowerCase();
		const match = orders.find((order) => [
			order.order_number,
			order.display_order_id,
			order.customer_name,
			order.customer_email,
			order.customer_phone
		].filter(Boolean).some((field) => String(field).toLowerCase() === search));
		if (match) {
			setMatchedOrder(match);
			try {
				sessionStorage.setItem("rominus-active-order-customer", JSON.stringify({
					customer_name: match.customer_name || "",
					customer_email: match.customer_email || "",
					customer_phone: match.customer_phone || ""
				}));
			} catch {}
			setMessage("");
		} else setMessage("No active order matched. Enter the order number, name, email, or phone used for the order.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-page px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-[430px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-card p-6 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-5 grid h-14 w-14 place-items-center rounded-full bg-brand-green text-2xl text-primary-foreground",
						children: "🍽️"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-extrabold",
						children: "Active order at this table"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[15px] leading-6 text-muted-foreground",
						children: "An order is already active. Enter any detail used on the order to continue."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value,
						onChange: (event) => setValue(event.target.value),
						onKeyDown: (event) => {
							if (event.key === "Enter") verifyOrder();
						},
						placeholder: "Order number, name, email or phone",
						className: "mt-6 h-14 w-full rounded-xl border border-border bg-background px-4 text-[15px] outline-none"
					}),
					message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-red-500",
						children: message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: verifyOrder,
						className: "mt-5 h-14 w-full rounded-xl bg-brand-green font-bold text-primary-foreground",
						children: "View active order"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-center text-xs text-muted-foreground",
						children: "Only guests with order details can access the active order."
					})
				]
			})
		})
	});
}
function MenuDataLayout({ tableId }) {
	const { data, isLoading, isError, error } = useMenuData(tableId);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-0 z-20 bg-background px-4 pt-3 pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-12 w-full rounded-2xl bg-muted animate-pulse" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 px-4 pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-32 rounded bg-muted animate-pulse" })
			}),
			Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItemSkeleton, {}, i))
		]
	});
	if (isError || !data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen items-center justify-center bg-background text-red-500",
		children: ["Failed to load menu: ", error?.message || "Unknown error"]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartProvider, {
		menuItems: data.allItems,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
function distanceBetweenMeters(latitude1, longitude1, latitude2, longitude2) {
	const earthRadius = 6371e3;
	const toRadians = (value) => value * Math.PI / 180;
	const latitudeDelta = toRadians(latitude2 - latitude1);
	const longitudeDelta = toRadians(longitude2 - longitude1);
	const a = Math.sin(latitudeDelta / 2) ** 2 + Math.cos(toRadians(latitude1)) * Math.cos(toRadians(latitude2)) * Math.sin(longitudeDelta / 2) ** 2;
	return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
//#endregion
export { TableLayout as component };
