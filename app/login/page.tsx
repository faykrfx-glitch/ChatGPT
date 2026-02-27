"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="card p-6">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <div className="mt-4 space-y-3">
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button className="w-full" onClick={() => signIn("credentials", { email, password, callbackUrl: "/dashboard" })}>Log in</Button>
        </div>
      </div>
    </main>
  );
}
