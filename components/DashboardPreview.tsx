export default function DashboardPreview() {
  return (
    <section className="mx-auto mt-20 max-w-5xl px-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Bonjour Yanis 👋
            </h2>

            <p className="mt-2 text-slate-600">
              Examen de Biomécanique dans 8 jours
            </p>
          </div>

          <div className="rounded-2xl bg-blue-600 px-6 py-3 text-white font-semibold">
            🔥 Série : 6 jours
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl bg-slate-100 p-6">
            <h3 className="text-xl font-bold">Aujourd'hui</h3>

            <div className="mt-6 space-y-3">

              <div className="rounded-xl bg-white p-4">
                ✅ Résumé
              </div>

              <div className="rounded-xl bg-white p-4">
                🧠 Flashcards
              </div>

              <div className="rounded-xl bg-white p-4">
                ❓ QCM
              </div>

            </div>

            <button className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
              ▶ Commencer
            </button>
          </div>

          <div className="rounded-2xl bg-slate-100 p-6">

            <h3 className="text-xl font-bold">
              Progression
            </h3>

            <div className="mt-8 h-4 rounded-full bg-slate-300">

              <div className="h-4 w-[72%] rounded-full bg-blue-600"></div>

            </div>

            <p className="mt-4 text-2xl font-bold">
              72 %
            </p>

            <p className="mt-8 text-slate-600">
              Continue comme ça 💪
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}