"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error || "Failed to log in. Please check credentials.");
      } else {
        router.push("/restaurants");
        router.refresh();
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected system error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container min-h-[calc(100vh-4rem)] flex items-center justify-center py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-black text-center">Log in to BiteFlow</CardTitle>
          <CardDescription className="text-center">Enter your details to manage orders and explore menus</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-md text-xs font-semibold">
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Email address</label>
              <Input 
                type="email" 
                placeholder="you@example.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold">Password</label>
                <Link href="/reset-password" className="text-xs text-primary font-bold hover:underline">Forgot password?</Link>
              </div>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <Button type="submit" className="w-full font-bold" disabled={loading}>
              {loading ? "Authenticating session..." : "Log in"}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground font-semibold">Or login via</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full font-semibold" onClick={() => signIn("github", { callbackUrl: "/restaurants" })}>
              GitHub
            </Button>
            <Button variant="outline" className="w-full font-semibold" onClick={() => signIn("google", { callbackUrl: "/restaurants" })}>
              Google
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          <span className="text-muted-foreground mr-1">New to the platform?</span>
          <Link href="/signup" className="text-primary font-bold hover:underline">Create an account</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
