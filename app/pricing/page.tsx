import { Navbar } from "@/components/layout/navbar";

export default function PricingPage() {
  return (
    <main>
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-20">
        <h1 className="text-center text-4xl font-bold">Simple pricing</h1>
        <p className="mt-3 text-center text-slate-600">Monthly billing only. Upgrade anytime.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="card p-6">
            <h2 className="text-xl font-semibold">Free</h2>
            <p className="mt-2 text-sm text-slate-600">Great for trying SwiftScribe.</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>10 documents / month</li><li>40 AI requests / month</li><li>Markdown exports</li>
            </ul>
          </article>
          <article className="card border-brand p-6">
            <h2 className="text-xl font-semibold">Premium</h2>
            <p className="mt-1 text-3xl font-extrabold">$3.99<span className="text-base font-medium">/month</span></p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>200 documents / month</li><li>1500 AI requests / month</li><li>All exports + Study Mode + Chat</li>
            </ul>
          </article>
        </div>
      </div>
    </main>
  );
}
