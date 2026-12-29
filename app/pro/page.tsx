'use client'
import { useState } from 'react'
export default function Pro() {
  const [ok, setOk] = useState(false)
  if (ok) return <div className="max-w-md mx-auto p-8 text-center"><h1 className="text-2xl font-bold">Aplicația trimisă</h1><p>Te contactăm pentru verificare.</p></div>
  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Devino partener</h1>
      <form onSubmit={e => { e.preventDefault(); setOk(true) }} className="space-y-3">
        <input required placeholder="Nume" className="w-full border p-2 rounded" />
        <select className="w-full border p-2 rounded"><option>Electrician</option><option>Instalator</option></select>
        <input required placeholder="Orașe" className="w-full border p-2 rounded" />
        <input required type="tel" placeholder="Telefon" className="w-full border p-2 rounded" />
        <button className="w-full bg-slate-800 text-white py-3 rounded">Trimite</button>
      </form>
    </div>
  )
}
