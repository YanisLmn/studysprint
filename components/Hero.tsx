export default function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center">

      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        🚀 Le coach IA des étudiants
      </span>

      <h1 className="mt-8 text-7xl font-black tracking-tight text-slate-900">
        Révise moins.
        <br />
        Réussis plus.
      </h1>

      <p className="mt-8 max-w-2xl text-xl text-slate-700">
        StudySprint transforme automatiquement tes cours en résumés,
        flashcards, QCM et planning personnalisé.
      </p>

      <div className="mt-10 flex gap-4">

        <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700 transition">
          Commencer gratuitement
        </button>

        <button className="rounded-xl border border-slate-300 px-8 py-4 font-semibold hover:bg-slate-100 transition">
          Voir une démo
        </button>

      </div>

    </section>
  );
}