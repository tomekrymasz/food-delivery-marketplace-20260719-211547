"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { CartState, CartItem } from "@/types";

export default function CartPage() {
  const [cart, setCart] = useState<CartState>({ restaurantId: null, restaurantName: null, items: [], totalAmount: 0 });
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    // Check if adding item from query param
    const addItemId = searchParams.get("add");
    const restaurantId = searchParams.get("restaurant");
    const restaurantName = searchParams.get("name");

    // Local storage persistence
    const savedCart = localStorage.getItem("biteflow_cart");
    let currentCart: CartState = savedCart 
      ? JSON.parse(savedCart) 
      : { restaurantId: null, restaurantName: null, items: [], totalAmount: 0 };

    if (addItemId && restaurantId) {
      // Fetch item details dynamically
      fetch(`/api/menu-items/${addItemId}`)
        .then((res) => res.json())
        .then((item) => {
          if (currentCart.restaurantId && currentCart.restaurantId !== restaurantId) {
            // Confirm item switch
            if (confirm("You are switching restaurants. Empty current cart?")) {
              currentCart = { restaurantId, restaurantName, items: [], totalAmount: 0 };
            } else {
              return;
            }
          }

          if (!currentCart.restaurantId) {
            currentCart.restaurantId = restaurantId;
            currentCart.restaurantName = restaurantName;
          }

          const existing = currentCart.items.find((i) => i.menuItemId === item.id);
          if (existing) {
            existing.quantity += 1;
          } else {
            currentCart.items.push({
              id: Math.random().toString(),
              menuItemId: item.id,
              name: item.name,
              price: item.price,
              quantity: 1,
            });
          }

          currentCart.totalAmount = currentCart.items.reduce((acc, i) => acc + i.price * i.quantity, 0);
          localStorage.setItem("biteflow_cart", JSON.stringify(currentCart));
          setCart(currentCart);

          // Clear query params to prevent double adding on reload
          router.replace("/cart");
        });
    } else {
      setCart(currentCart);
    }
  }, [searchParams]);

  const updateQuantity = (itemId: string, diff: number) => {
    const updated = { ...cart };
    const item = updated.items.find((i) => i.id === itemId);
    if (item) {
      item.quantity += diff;
      if (item.quantity <= 0) {
        updated.items = updated.items.filter((i) => i.id !== itemId);
      }
    }

    if (updated.items.length === 0) {
      updated.restaurantId = null;
      updated.restaurantName = null;
    }

    updated.totalAmount = updated.items.reduce((acc, i) => acc + i.price * i.quantity, 0);
    localStorage.setItem("biteflow_cart", JSON.stringify(updated));
    setCart(updated);
  };

  const clearCart = () => {
    const empty: CartState = { restaurantId: null, restaurantName: null, items: [], totalAmount: 0 };
    localStorage.setItem("biteflow_cart", JSON.stringify(empty));
    setCart(empty);
  };

  if (cart.items.length === 0) {
    return (
      <div className="container py-20 text-center max-w-md mx-auto space-y-6">
        <div className="h-20 w-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto text-primary">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-black">Your Cart is Empty</h1>
          <p className="text-muted-foreground text-sm">Add some delicious dishes from our top local restaurants to start your feast!</p>
        </div>
        <Link href="/restaurants">
          <Button className="w-full font-bold">Browse Gourmet Restaurants</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-4xl space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Your Order Basket</h1>
          <p className="text-sm text-muted-foreground">Ordering from: <span className="font-bold text-primary">{cart.restaurantName}</span></p>
        </div>
        <Button variant="outline" size="sm" className="text-xs text-red-500 hover:text-red-600 border-red-100" onClick={clearCart}>
          <Trash2 className="h-4 w-4 mr-1" /> Clear Basket
        </Button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm divide-y">
        {cart.items.map((item) => (
          <div key={item.id} className="p-6 flex justify-between items-center gap-4">
            <div>
              <h3 className="font-bold text-slate-800">{item.name}</h3>
              <span className="text-sm text-primary font-semibold">{formatCurrency(item.price)} each</span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded-lg overflow-hidden">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none border-r" onClick={() => updateQuantity(item.id, -1)}>
                  <Minus className="h-3.5 w-3.5" />
                </Button>
                <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none border-l" onClick={() => updateQuantity(item.id, 1)}>
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
              <span className="font-bold text-slate-950 w-20 text-right">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          </div>
        ))}

        <div className="p-6 bg-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-xs text-muted-foreground uppercase font-semibold">Subtotal summary</span>
            <span className="block text-3xl font-black text-slate-900">{formatCurrency(cart.totalAmount)}</span>
          </div>
          <Link href="/checkout" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto font-bold flex items-center justify-center">
              Proceed to Secure Checkout <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
