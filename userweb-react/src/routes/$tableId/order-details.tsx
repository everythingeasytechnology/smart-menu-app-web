import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/$tableId/order-details")({ component: OrderDetailsPage });

function OrderDetailsPage() {
  const { tableId } = Route.useParams();
  const [order, setOrder] = useState<any>(null);
  useEffect(() => { const raw = sessionStorage.getItem("smart-menu-last-order"); if (raw) setOrder(JSON.parse(raw)); }, []);
  const items = order?.items ?? order?.order_items ?? [];
  return <div className="min-h-screen bg-background px-4 py-8"><div className="mx-auto max-w-lg rounded-3xl bg-card p-6 shadow-sm">
    <p className="text-sm font-bold text-brand-green">Order submitted</p><h1 className="mt-2 text-2xl font-extrabold">Order details</h1>
    {order?.display_order_id || order?.order_number ? <p className="mt-2 text-muted-foreground">Order {order.display_order_id ?? order.order_number}</p> : null}
    {order ? <><div className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-4 text-sm"><div><span className="block text-muted-foreground">Status</span><strong className="capitalize">{order.order_status ?? order.status ?? "Pending"}</strong></div><div><span className="block text-muted-foreground">Payment</span><strong className="capitalize">{order.payment_status ?? "Unpaid"}</strong></div></div><div className="mt-6 space-y-3">{items.map((item: any, index: number) => <div key={item.id ?? index} className="flex justify-between text-sm"><span>{item.quantity ?? 1} × {item.item_name ?? item.name ?? "Item"}</span><span>₹{item.total ?? item.price ?? 0}</span></div>)}</div><div className="mt-6 flex justify-between border-t border-border pt-4 text-base font-extrabold"><span>Total</span><span>₹{order.total ?? order.grand_total ?? 0}</span></div></> : <p className="mt-6 text-sm text-muted-foreground">Your order was submitted successfully.</p>}
    <Link to="/$tableId" params={{ tableId }} className="mt-8 flex h-12 items-center justify-center rounded-xl bg-brand-green font-bold text-primary-foreground">Back to menu</Link>
  </div></div>;
}
