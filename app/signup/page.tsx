"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SignupPage() {
  const [state, setState] = useState({ name: "", email: "", password: "" });

  async function register() {
    await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    });
    window.location.href = "/login";
  }

  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="card p-6">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <div className="mt-4 space-y-3">
          <Input placeholder="Name" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} />
          <Input placeholder="Email" value={state.email} onChange={(e) => setState({ ...state, email: e.target.value })} />
          <Input placeholder="Password" type="password" value={state.password} onChange={(e) => setState({ ...state, password: e.target.value })} />
          <Button className="w-full" onClick={register}>Sign up</Button>
        </div>
      </div>
    </main>
  );
}
