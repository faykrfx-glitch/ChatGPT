export default function NewDocumentPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">New Document</h1>
      <p className="mt-2 text-slate-600">Choose input type, upload content, and process in background.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {['Paste text','Upload PDF','Upload DOCX','Web article link','YouTube + transcript'].map((mode)=> (
          <button key={mode} className="card p-4 text-left text-sm font-medium hover:border-brand">{mode}</button>
        ))}
      </div>
    </main>
  );
}
