import type { Task } from '../pages/Tasks'

export default function TaskItem({ task, onToggle, onDelete }: { task: Task; onToggle: ()=>void; onDelete: ()=>void }){
  return (
    <li className="py-3 flex items-start gap-3">
      <input type="checkbox" checked={task.done} onChange={onToggle} className="mt-1 h-5 w-5 accent-brand" />
      <div className="flex-1">
        <div className={`font-semibold ${task.done ? "line-through text-slate-400" : ""}`}>{task.title}</div>
        {task.description && <div className="text-sm text-slate-500">{task.description}</div>}
      </div>
      <div className="flex gap-2">
        <button onClick={onToggle} className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent hover:bg-accent/20 transition">
          {task.done ? "Deshacer" : "Hecha"}
        </button>
        <button onClick={onDelete} className="text-xs px-3 py-1 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 transition">
          Eliminar
        </button>
      </div>
    </li>
  )
}
