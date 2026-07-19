"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to complete registration");
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    }
  };

  return (
    <div className="container min-h-[calc(100vh-4rem)] flex items-center justify-center py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-black text-center">Create your Account</CardTitle>
          <CardDescription className="text-center">Choose your role and register to begin trading or ordering</CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-md text-sm text-center font-bold">
              Account created successfully! Redirecting you to sign in...
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-md text-xs font-semibold">
                  {error}
                </div>
              )}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Full Name</label>
                <Input 
                  type="text" 
                  placeholder="John Doe" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Email address</label>
                <Input 
                  type="email" 
                  placeholder="john@example.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Password</label>
                <Input 
                  type="password" 
                  placeholder="•••••••• (Min 8 characters)" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Account Role</label>
                <Select value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="CUSTOMER">Customer (Order food)</option>
                  <option value="RESTAURANT_OWNER">Restaurant Owner (Sell food)</option>
                  <option value="DRIVER">Delivery Driver (Deliver food)</option>
                </Select>
              </div>
              <Button type="submit" className="w-full font-bold">
                Complete Registration
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          <span className="text-muted-foreground mr-1">Already registered?</span>
          <Link href="/login" className="text-primary font-bold hover:underline">Sign in</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
