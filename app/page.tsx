import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";

const features = [
  "Summaries in short, medium, deep, and ELI12",
  "Flashcards with spaced repetition",
  "Quiz generator with auto grading",
  "Exam cram sheets + predicted questions",
  "Document chat and mistake bank",
  "Project folders, tags, and sharing"
];

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">Built for students & creators</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Learn faster with AI notes, flashcards, and quizzes.</h1>
          <p className="mt-4 text-lg text-slate-600">SwiftScribe turns PDFs, docs, videos, and links into study-ready content in seconds.</p>
          <div className="mt-8 flex gap-3">
            <Link href="/signup" className="rounded-xl bg-brand px-5 py-3 font-semibold text-white">Start free</Link>
            <Link href="/pricing" className="rounded-xl border border-slate-300 px-5 py-3 font-semibold">See pricing</Link>
          </div>
        </div>
        <div className="card p-4">
          <Image src="/placeholders/dashboard.svg" alt="SwiftScribe dashboard preview" width={1200} height={800} className="w-full rounded-xl border" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-bold">Everything in one clean workflow</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature} className="card p-5 text-sm text-slate-700">{feature}</div>
          ))}
        </div>
      </section>
    </main>
  );
}
