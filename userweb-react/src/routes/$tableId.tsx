import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useMenuData } from "@/lib/api";
import { CartProvider } from "@/lib/cart-context";
import { MenuItemSkeleton } from "@/components/MenuItemSkeleton";
import { API_BASE_URL } from "@/lib/config";

export const Route = createFileRoute("/$tableId")({
  component: TableLayout,
});

function TableLayout() {
  const { tableId } = Route.useParams();

  return (
    <LocationGate tableId={tableId}>
      <ActiveOrdersGate tableId={tableId}>
        <MenuDataLayout tableId={tableId} />
      </ActiveOrdersGate>
    </LocationGate>
  );
}

function LocationGate({ children, tableId }: { children: ReactNode; tableId: string }) {
  const [status, setStatus] = useState<
    "checking" | "verified" | "outside" | "denied" | "unsupported" | "location-error"
  >("checking");
  const [distance, setDistance] = useState<number | null>(null);

  const verifyLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      console.error("[LocationGate] Browser geolocation is not supported");
      setStatus("unsupported");
      return;
    }

    setStatus("checking");
    console.log("[LocationGate] Requesting current device location...");
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/service-points/code/${encodeURIComponent(tableId)}/business-location`);
      const result = await response.json();
      const latitude = Number(result.data?.latitude);
      const longitude = Number(result.data?.longitude);
      console.log("[LocationGate] Service point code:", tableId);
      console.log("[LocationGate] Restaurant API location:", { latitude, longitude, response: result });
      if (!result.success || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
        console.error("[LocationGate] Restaurant location is missing or invalid", result);
        setStatus("location-error");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const currentDistance = distanceBetweenMeters(position.coords.latitude, position.coords.longitude, latitude, longitude);
          console.log("[LocationGate] Customer device location:", {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
          console.log("[LocationGate] My current location:", {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          console.log("[LocationGate] Distance from restaurant (meters):", currentDistance);
          setDistance(Math.round(currentDistance));
          setStatus(currentDistance <= 100 ? "verified" : "outside");
        },
        (error) => {
          console.error("[LocationGate] Unable to get current device location:", {
            code: error.code,
            message: error.message,
          });
          setStatus(error.code === 1 ? "denied" : "location-error");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
      );
    } catch (error) {
      console.error("[LocationGate] Location verification request failed:", error);
      setStatus("location-error");
    }
  }, [tableId]);

  useEffect(() => {
    verifyLocation();
  }, [verifyLocation]);

  if (status === "verified") return <>{children}</>;

  const title =
    status === "checking"
      ? "Getting your location..."
      : status === "outside"
      ? "You are outside the restaurant"
      : "Location access required";
  const message =
    status === "outside"
      ? `Please return to the restaurant to view the menu. You are approximately ${distance ?? ""}m away.`
      : status === "denied"
        ? "Please allow location access in your browser settings, then try again."
        : status === "unsupported"
          ? "This browser does not support location access. Please open the menu on a mobile browser."
          : status === "location-error"
            ? "This QR code is not linked to a restaurant location yet. Please ask the restaurant team to update the service-point location and try again."
          : status === "checking"
            ? "Please wait while we get your location and verify that you are at the restaurant."
            : "Please allow location access in your browser settings, then try again.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div className="max-w-sm">
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-muted text-2xl">
          📍
        </div>
        <h1 className="text-xl font-bold text-foreground">{title}</h1>
        <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
          {message}
        </p>
        {status !== "checking" && status !== "unsupported" && status !== "location-error" && (
          <button
            type="button"
            onClick={verifyLocation}
            className="mt-6 rounded-xl bg-brand-green px-5 py-3 font-bold text-primary-foreground"
          >
            Verify My Location
          </button>
        )}
      </div>
    </div>
  );
}

type ActiveOrder = {
  id: number;
  order_number: string;
  display_order_id: string;
  order_status: string;
  payment_status: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  notes: string | null;
  created_at: string;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  items: Array<{ item_name: string; quantity: number; variant_label?: string | null; total: number }>;
};

function ActiveOrdersGate({ children, tableId }: { children: ReactNode; tableId: string }) {
  const [forceMenu, setForceMenu] = useState(() => {
    const requested = sessionStorage.getItem("smart-menu-force-menu") === "1";
    if (requested) sessionStorage.removeItem("smart-menu-force-menu");
    return requested;
  });
  const [orders, setOrders] = useState<ActiveOrder[]>([]);
  const [value, setValue] = useState("");
  const [matchedOrder, setMatchedOrder] = useState<ActiveOrder | null>(null);
  const [addingItems, setAddingItems] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/v1/service-points/code/${encodeURIComponent(tableId)}/active-orders`)
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "Unable to load active orders");
        setOrders(result.data || []);
        if (!result.data?.length) {
          try { sessionStorage.removeItem("rominus-active-order-customer"); } catch { /* ignore */ }
        }
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [tableId]);

  if (forceMenu) return <>{children}</>;

  if (status === "loading") {
    return <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">Checking active orders...</div>;
  }

  if (status === "error") {
    return <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-red-500">Unable to check active orders. Please try again.</div>;
  }

  if (orders.length === 0 || (matchedOrder && addingItems)) return <>{children}</>;

  if (matchedOrder) {
    return (
      <div className="min-h-screen bg-page px-4 py-10">
        <div className="mx-auto max-w-[430px]">
          <div className="rounded-3xl bg-card p-6 shadow-sm">
            <p className="text-sm font-bold text-brand-green">Active order</p>
            <h1 className="mt-2 text-2xl font-extrabold">{matchedOrder.display_order_id || matchedOrder.order_number}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{matchedOrder.customer_name || "Guest"} · {matchedOrder.order_status}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-muted p-3 text-sm">
              <div><span className="block text-xs text-muted-foreground">Order status</span><span className="font-bold capitalize">{matchedOrder.order_status}</span></div>
              <div><span className="block text-xs text-muted-foreground">Payment</span><span className="font-bold capitalize">{matchedOrder.payment_status}</span></div>
              <div><span className="block text-xs text-muted-foreground">Placed on</span><span className="font-bold">{new Date(matchedOrder.created_at).toLocaleString()}</span></div>
              <div><span className="block text-xs text-muted-foreground">Customer</span><span className="font-bold">{matchedOrder.customer_name || "Guest"}</span></div>
            </div>
            <div className="mt-6 space-y-3 border-t border-border pt-4">
              {matchedOrder.items.map((item, index) => <div key={`${item.item_name}-${index}`} className="flex justify-between gap-4 text-[15px]"><span>{item.quantity} × {item.item_name}{item.variant_label ? ` (${item.variant_label})` : ""}</span><span className="font-semibold">₹{item.total}</span></div>)}
              <div className="space-y-2 border-t border-border pt-3 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{matchedOrder.subtotal}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>₹{matchedOrder.tax}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Discount</span><span>-₹{matchedOrder.discount}</span></div><div className="flex justify-between border-t border-border pt-3 text-[16px] font-extrabold"><span>Total</span><span>₹{matchedOrder.total}</span></div></div>
            </div>
            {matchedOrder.notes && <div className="mt-4 rounded-xl bg-muted p-3 text-sm"><span className="font-bold">Notes: </span>{matchedOrder.notes}</div>}
            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem("smart-menu-force-menu", "1");
                window.location.assign(`/${encodeURIComponent(tableId)}`);
              }}
              className="mt-7 h-14 w-full rounded-xl bg-brand-green font-bold text-primary-foreground"
            >
              Add items to this order
            </button>
          </div>
        </div>
      </div>
    );
  }

  const verifyOrder = () => {
    const search = value.trim().toLowerCase();
    const match = orders.find((order) => [order.order_number, order.display_order_id, order.customer_name, order.customer_email, order.customer_phone].filter(Boolean).some((field) => String(field).toLowerCase() === search));
    if (match) {
      setMatchedOrder(match);
      try {
        sessionStorage.setItem("rominus-active-order-customer", JSON.stringify({
          customer_name: match.customer_name || "",
          customer_email: match.customer_email || "",
          customer_phone: match.customer_phone || "",
        }));
      } catch {
        /* ignore storage errors */
      }
      setMessage("");
    } else {
      setMessage("No active order matched. Enter the order number, name, email, or phone used for the order.");
    }
  };

  return (
    <div className="min-h-screen bg-page px-4 py-10">
      <div className="mx-auto max-w-[430px]">
        <div className="rounded-3xl bg-card p-6 shadow-sm">
          <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-brand-green text-2xl text-primary-foreground">🍽️</div>
          <h1 className="text-2xl font-extrabold">Active order at this table</h1>
          <p className="mt-2 text-[15px] leading-6 text-muted-foreground">An order is already active. Enter any detail used on the order to continue.</p>
          <input value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") verifyOrder(); }} placeholder="Order number, name, email or phone" className="mt-6 h-14 w-full rounded-xl border border-border bg-background px-4 text-[15px] outline-none" />
          {message && <p className="mt-3 text-sm text-red-500">{message}</p>}
          <button type="button" onClick={verifyOrder} className="mt-5 h-14 w-full rounded-xl bg-brand-green font-bold text-primary-foreground">View active order</button>
          <p className="mt-4 text-center text-xs text-muted-foreground">Only guests with order details can access the active order.</p>
        </div>
      </div>
    </div>
  );
}

function MenuDataLayout({ tableId }: { tableId: string }) {
  const { data, isLoading, isError, error } = useMenuData(tableId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 z-20 bg-background px-4 pt-3 pb-2">
          <div className="h-12 w-full rounded-2xl bg-muted animate-pulse"></div>
        </div>
        <div className="mt-4 px-4 pb-2">
          <div className="h-6 w-32 rounded bg-muted animate-pulse"></div>
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <MenuItemSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-red-500">
        Failed to load menu: {error?.message || "Unknown error"}
      </div>
    );
  }

  return (
    <CartProvider menuItems={data.allItems}>
      <Outlet />
    </CartProvider>
  );
}

function distanceBetweenMeters(
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number,
) {
  const earthRadius = 6_371_000;
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const latitudeDelta = toRadians(latitude2 - latitude1);
  const longitudeDelta = toRadians(longitude2 - longitude1);
  const a =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
      Math.cos(toRadians(latitude2)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
