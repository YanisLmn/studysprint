export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 p-6">

        <h1 className="text-3xl font-bold text-blue-600">
          StudySprint
        </h1>

        <nav className="mt-10 space-y-4">

          <div className="rounded-xl bg-blue-600 p-3 text-white font-semibold">
            🏠 Dashboard
          </div>

          <div className="rounded-xl p-3 hover:bg-slate-100 cursor-pointer">
            📚 Révisions
          </div>

          <div className="rounded-xl p-3 hover:bg-slate-100 cursor-pointer">
            📅 Planning
          </div>

          <div className="rounded-xl p-3 hover:bg-slate-100 cursor-pointer">
            👤 Profil
          </div>

        </nav>

      </aside>

      {/* Contenu */}
      <section className="flex-1 p-10">

        <h2 className="text-4xl font-bold text-slate-900">
          Bonjour Yanis 👋
        </h2>

        <p className="mt-2 text-slate-600">
          Ton prochain examen est dans <strong>8 jours</strong>.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">

          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="text-xl font-bold">📚 Aujourd'hui</h3>

            <div className="mt-6 space-y-3">
              <div className="rounded-xl bg-slate-100 p-4">✅ Résumé</div>
              <div className="rounded-xl bg-slate-100 p-4">🧠 Flashcards</div>
              <div className="rounded-xl bg-slate-100 p-4">❓ QCM</div>
            </div>

            <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
              Commencer
            </button>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="text-xl font-bold">📈 Progression</h3>

            <div className="mt-6 h-4 rounded-full bg-slate-200">
              <div className="h-4 w-3/4 rounded-full bg-blue-600"></div>
            </div>

            <p className="mt-4 text-3xl font-bold text-slate-900">75%</p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg">
            <h3 className="text-xl font-bold">🔥 Série</h3>

            <p className="mt-6 text-5xl font-bold text-blue-600">
              6 jours
            </p>

            <p className="mt-4 text-slate-600">
              Continue comme ça !
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}