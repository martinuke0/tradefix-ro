'use client'
import { useState } from 'react'
export default function Cerere() {
  const [ok, setOk] = useState(false)
  if (ok) return <div className="max-w-md mx-auto p-8 text-center"><h1 className="text-2xl font-bold">Cererea a fost trimisă</h1><p className="mt-2">Primești 2-3 oferte în câteva ore.</p></div>
  return (
    <div className="max-w-md mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Ce ai nevoie?</h1>
      <form onSubmit={e => { e.preventDefault(); setOk(true) }} className="space-y-3">
        <select className="w-full border p-2 rounded"><option>Electrician</option><option>Instalator / Plumber</option><option>Aer condiționat</option></select>
        <input required placeholder="Oraș" className="w-full border p-2 rounded" />
        <textarea required placeholder="Descrie problema (ex: nu merge priza din bucătărie, curge țeava...)" className="w-full border p-2 rounded" rows={4} />
        <input required type="tel" placeholder="Telefon" className="w-full border p-2 rounded" />
        <button className="w-full bg-blue-600 text-white py-3 rounded">Trimite</button>
      </form>
    </div>
  )
}
