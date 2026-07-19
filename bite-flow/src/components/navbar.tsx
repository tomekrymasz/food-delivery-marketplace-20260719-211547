"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShoppingBag, User, LogOut, ShieldAlert, Utensils, Bike } from "lucide-react";
import { Button } from "./ui/button";

export default function Navbar() {
  const { data: session } = useSession();
  const user = session?.user as any;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black text-primary tracking-tight">Bite<span className="text-secondary">Flow</span></span>
          </Link>
          <nav className="hidden md:flex items-center space-x-4">
            <Link href="/restaurants" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Browse Restaurants
            </Link>
            <Link href="/promotions" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Deals
            </Link>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </Link>

          {user ? (
            <div className="flex items-center space-x-3">
              {user.role === "ADMIN" && (
                <Link href="/admin">
                  <Button variant="outline" size="sm" className="hidden sm:inline-flex border-red-200 text-red-700 bg-red-50 hover:bg-red-100">
                    <ShieldAlert className="h-4 w-4 mr-1.5" /> Admin
                  </Button>
                </Link>
              )}
              {user.role === "RESTAURANT_OWNER" && (
                <Link href="/restaurant-dashboard">
                  <Button variant="outline" size="sm" className="hidden sm:inline-flex border-orange-200 text-orange-700 bg-orange-50 hover:bg-orange-100">
                    <Utensils className="h-4 w-4 mr-1.5" /> Store Manager
                  </Button>
                </Link>
              )}
              {user.role === "DRIVER" && (
                <Link href="/driver-dashboard">
                  <Button variant="outline" size="sm" className="hidden sm:inline-flex border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100">
                    <Bike className="h-4 w-4 mr-1.5" /> Driver portal
                  </Button>
                </Link>
              )}

              <Link href="/profile">
                <Button variant="ghost" size="sm" className="flex items-center space-x-1.5">
                  <User className="h-4 w-4" />
                  <span className="hidden md:inline-block font-medium">{user.name || "My Account"}</span>
                </Button>
              </Link>
              
              <Button variant="ghost" size="icon" onClick={() => signOut({ callbackUrl: "/" })} className="text-muted-foreground hover:text-red-600">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
