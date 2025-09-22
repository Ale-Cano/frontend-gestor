
import { useState } from "react"

export default function TaskForm({ onCreate }: { onCreate: (payload: { title: string; description?: string })=>Promise<void> }){
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    await onCreate({ title, description })
    setTitle(""); setDescription("")
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Título"
             className="w-full border rounded-2xl p-3 outline-brand/30 focus:ring-2 focus:ring-brand/40" />
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Descripción (opcional)"
                className="w-full border rounded-2xl p-3 outline-brand/30 focus:ring-2 focus:ring-brand/40" rows={3} />
      <button className="bg-brand hover:bg-brand-dark text-white rounded-2xl px-4 py-2 font-semibold transition">
        Crear
      </button>
    </form>
  )
}
