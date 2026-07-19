"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createOrderAction } from "@/actions/orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { CartState } from "@/types";

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartState | null>(null);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("biteflow_cart");
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  const applyPromo = async () => {
    if (!cart?.restaurantId) return;
    try {
      const res = await fetch(`/api/promotions/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: coupon, restaurantId: cart.restaurantId }),
      });
      const data = await res.json();
      if (res.ok) {
        setDiscount(data.discountPct);
        setErr("");
      } else {
        setErr(data.message || "Invalid coupon code");
      }
    } catch {
      setErr("Failed to validate promo coupon.");
    }
  };

  const handlePayAndOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart || cart.items.length === 0) return;
    setLoading(true);

    try {
      const subtotal = cart.totalAmount;
      const finalAmount = subtotal - (subtotal * discount) / 100;

      // Execute Secure Server Action
      const order = await createOrderAction({
        restaurantId: cart.restaurantId!,
        address,
        notes,
        totalAmount: finalAmount,
        items: cart.items.map((i) => ({
          menuItemId: i.menuItemId,
          quantity: i.quantity,
          price: i.price,
        })),
      });

      // Clear local shopping state
      localStorage.removeItem("biteflow_cart");

      // Route straight to Real-Time Delivery Tracking Page
      router.push(`/orders/${order.id}`);
    } catch (error: any) {
      setErr(error?.message || "Order payment transaction failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart) return <p className="text-center py-20 font-bold">Cart is loading...</p>;

  const subtotal = cart.totalAmount;
  const deliveryFee = 3.99;
  const tax = subtotal * 0.08;
  const discountAmt = (subtotal * discount) / 100;
  const finalTotal = subtotal - discountAmt + deliveryFee + tax;

  return (
    <div className="container py-8 max-w-4xl grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <h1 className="text-3xl font-black tracking-tight">Checkout Securely</h1>

        <form onSubmit={handlePayAndOrder} className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Delivery Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                type="text"
                placeholder="Street address, City, postal code"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
              <Input
                type="text"
                placeholder="Delivery instructions (e.g., Gate code #452)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Mock Payment Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-slate-50 p-4 border rounded-md text-xs text-muted-foreground">
                Payment transactions are sandbox mocked. Feel free to use test numbers or any credit credentials.
              </div>
              <Input type="text" placeholder="Cardholder Name" required />
              <div className="grid grid-cols-3 gap-2">
                <Input type="text" placeholder="Card Number" className="col-span-2" required />
                <Input type="text" placeholder="CVV" required />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full font-bold" disabled={loading}>
                {loading ? "Processing Payment & Cart..." : `Pay and Order ${formatCurrency(finalTotal)}`}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>

      <div>
        <Card className="shadow-sm sticky top-24">
          <CardHeader>
            <CardTitle className="text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm border-b pb-4">
            {cart.items.map((i) => (
              <div key={i.id} className="flex justify-between">
                <span className="text-muted-foreground">{i.quantity}x {i.name}</span>
                <span className="font-semibold">{formatCurrency(i.price * i.quantity)}</span>
              </div>
            ))}
          </CardContent>
          <CardContent className="space-y-2 text-sm pt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount ({discount}%)</span>
                <span>-{formatCurrency(discountAmt)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>{formatCurrency(deliveryFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-base font-black border-t pt-2 text-slate-900">
              <span>Total Price</span>
              <span>{formatCurrency(finalTotal)}</span>
            </div>
          </CardContent>

          <CardContent className="pt-2 border-t">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">Apply Promotion</label>
            <div className="flex gap-2">
              <Input type="text" placeholder="Promo Code" value={coupon} onChange={(e) => setCoupon(e.target.value.toUpperCase())} />
              <Button type="button" variant="outline" size="sm" className="font-bold" onClick={applyPromo}>Apply</Button>
            </div>
            {err && <p className="text-xs text-red-500 mt-1">{err}</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
