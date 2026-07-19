"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="container min-h-[calc(100vh-4rem)] flex items-center justify-center py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-black text-center">Reset Password</CardTitle>
          <CardDescription className="text-center">Enter your email and we will issue a secure recovery key</CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-md text-sm text-center">
              <p className="font-bold">Reset email dispatched!</p>
              <p className="text-xs mt-1 text-emerald-700">Please check your inbox (and spam folder) for further recovery instructions.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Email address</label>
                <Input 
                  type="email" 
                  placeholder="recovery@example.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <Button type="submit" className="w-full font-bold">
                Send Reset Link
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          <Link href="/login" className="text-primary font-bold hover:underline">Back to Login</Link>
        </CardFooter>
      </Card>
    </div>
  );
}
