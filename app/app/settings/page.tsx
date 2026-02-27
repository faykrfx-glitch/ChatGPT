export default function SettingsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Settings</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="card p-5">Profile + delete account</div>
        <div className="card p-5">Billing portal + plan status</div>
      </div>
    </main>
  );
}
