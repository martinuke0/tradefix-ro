export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">TradeFix RO</h1>
        <p className="text-xl text-slate-600 mb-10">
          Electricieni și instalatori verificați. Răspuns rapid, preț clar, treabă făcută.
        </p>
        <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
          <a href="/cerere" className="bg-blue-600 text-white py-4 rounded-lg font-medium">Am nevoie de meseriaș</a>
          <a href="/pro" className="bg-slate-800 text-white py-4 rounded-lg font-medium">Sunt electrician / instalator</a>
        </div>
        <p className="mt-12 text-sm text-slate-500">
          România are deficit cronic de electricieni și instalatori. Oamenii așteaptă zile întregi. Noi scurtăm timpul.
        </p>
      </div>
    </main>
  )
}
