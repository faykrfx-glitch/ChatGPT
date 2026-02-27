import Link from "next/link";
import { PenSquare } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <PenSquare className="h-5 w-5 text-brand" /> SwiftScribe
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/pricing">Pricing</Link>
          <Link href="/login">Login</Link>
          <Link href="/signup" className="rounded-lg bg-brand px-3 py-2 text-white">Get Started</Link>
        </nav>
      </div>
    </header>
  );
}
