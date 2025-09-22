import RoutesDef from "./routes"

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="py-6">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-brand">Gestor de Tareas</h1>
          <p className="text-slate-500">Organiza tu día con estilo</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-8">
        <RoutesDef />
      </main>

      <footer className="py-8 text-center text-sm text-slate-400">
        Hecho con ❤️ y colores pastel
      </footer>
    </div>
  )
}
