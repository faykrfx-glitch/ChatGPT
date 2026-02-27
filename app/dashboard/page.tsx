import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-600">Create documents and turn them into study assets fast.</p>
        </div>
        <Link href="/app/new" className="rounded-xl bg-brand px-4 py-2 font-semibold text-white">New document</Link>
      </header>
      <section className="grid gap-4 md:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-slate-500">Usage this month</p><p className="mt-2 text-2xl font-bold">0 / 10 docs</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">AI requests</p><p className="mt-2 text-2xl font-bold">0 / 40</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Upgrade</p><p className="mt-2 text-sm">Unlock chat, quizzes, exports, and study mode.</p></div>
      </section>
    </main>
  );
}
