import { useState } from "react"
import { api } from "../api"
import useAuth from "../auth/useAuth"
import { useNavigate } from "react-router-dom"

export default function LoginRegister(){
  const [mode, setMode] = useState<"login"|"register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { login } = useAuth()
  const nav = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try {
      if (mode === "register") {
        await api("/auth/register", { method: "POST", body: { email, password } })
        setMode("login")
      } else {
        const { access_token } = await api<{ access_token: string }>("/auth/login", { method: "POST", body: { email, password } })
        login(access_token)
        nav("/tasks")
      }
    } catch (err: any){
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="hidden md:block">
        <div className="rounded-3xl p-8 bg-gradient-to-br from-brand to-accent text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-2">Bienvenido ✨</h2>
          <p className="text-white/90">
            Gestiona tus tareas con una interfaz suave, elegante y con colores pastel.
          </p>
          <ul className="mt-6 space-y-2 text-white/90">
            <li>• Registro e inicio de sesión seguros</li>
            <li>• Tareas protegidas con JWT</li>
            <li>• Marca como hecho o elimina con un clic</li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-2xl font-bold mb-1 text-brand">Gestor de Tareas</h1>
        <p className="text-slate-500 mb-6">{mode === "login" ? "Inicia sesión" : "Crea tu cuenta"}</p>

        <form onSubmit={submit} className="space-y-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email"
                 className="w-full border rounded-2xl p-3 outline-brand/30 focus:ring-2 focus:ring-brand/40" required />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Contraseña (mín. 6)"
                 className="w-full border rounded-2xl p-3 outline-brand/30 focus:ring-2 focus:ring-brand/40" required />
          {error && <div className="text-rose-600 text-sm">{error}</div>}
          <button disabled={loading}
                  className="w-full bg-brand hover:bg-brand-dark transition text-white rounded-2xl p-3 font-semibold disabled:opacity-60">
            {loading ? "Procesando…" : (mode === "login" ? "Entrar" : "Registrarme")}
          </button>
        </form>

        <div className="text-center mt-5 text-sm">
          {mode === "login" ? (
            <button className="text-brand" onClick={()=>setMode("register")}>¿No tienes cuenta? Regístrate</button>
          ) : (
            <button className="text-brand" onClick={()=>setMode("login")}>¿Ya tienes cuenta? Inicia sesión</button>
          )}
        </div>
      </div>
    </div>
  )
}
