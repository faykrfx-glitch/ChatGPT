export default function DocumentDetailPage({ params }: { params: { id: string } }) {
  const tabs = ["Summary", "Notes", "Flashcards", "Quiz", "Chat", "Exports"];
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Document {params.id}</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button key={tab} className="rounded-lg border px-3 py-2 text-sm">{tab}</button>
        ))}
      </div>
      <section className="card mt-6 p-6">
        <p className="text-sm text-slate-500">Output appears here after processing.</p>
      </section>
    </main>
  );
}
