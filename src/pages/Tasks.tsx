import { useEffect, useState } from "react"
import useAuth from "../auth/useAuth"
import { api } from "../api"
import TaskForm from "../components/TaskForm"
import TaskItem from "../components/TaskItem"
import { useNavigate } from "react-router-dom"

export interface Task { id: number; title: string; description?: string; done: boolean }

export default function Tasks(){
  const { token, logout } = useAuth()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const nav = useNavigate()

  const load = async () => {
    setError(null); setLoading(true)
    try {
      const data = await api<Task[]>("/tasks", { token: token ?? undefined })
      setTasks(data)
    } catch(err: any){ setError(err.message) }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const onCreate = async (payload: Pick<Task, "title"|"description">) => {
    await api("/tasks", { method:"POST", body: payload, token: token ?? undefined })
    await load()
  }

  const onToggle = async (task: Task) => {
    await api(`/tasks/${task.id}`, { method:"PATCH", body: { done: !task.done }, token: token ?? undefined })
    await load()
  }

  const onDelete = async (task: Task) => {
    await api(`/tasks/${task.id}`, { method:"DELETE", token: token ?? undefined })
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-brand">Mis Tareas</h2>
        <div className="flex items-center gap-3">
          <button onClick={()=>nav("/login")} className="text-sm text-slate-500 underline">Cambiar de cuenta</button>
          <button onClick={()=>{logout(); nav("/login")}} className="text-sm text-rose-600 underline">Salir</button>
        </div>
      </div>

      <div className="bg-white p-5 rounded-3xl shadow">
        <TaskForm onCreate={onCreate} />
      </div>

      <div className="bg-white p-5 rounded-3xl shadow">
        {loading && <div className="text-slate-500">Cargando…</div>}
        {error && <div className="text-rose-600">{error}</div>}
        {!loading && tasks.length === 0 && (
          <div className="text-slate-500">No hay tareas aún. ¡Crea la primera! 💡</div>
        )}
        <ul className="divide-y">
          {tasks.map(t => (
            <TaskItem key={t.id} task={t} onToggle={()=>onToggle(t)} onDelete={()=>onDelete(t)} />
          ))}
        </ul>
      </div>
    </div>
  )
}
