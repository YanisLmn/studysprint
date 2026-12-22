export default function Features() {
  return (
    <section className="mx-auto mt-10 grid max-w-7xl gap-8 px-6 pb-20 md:grid-cols-3">

      <div className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <h3 className="text-2xl font-bold">📄 Importe ton cours</h3>

        <p className="mt-4 text-slate-800">
          Dépose simplement un PDF ou un document.
        </p>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <h3 className="text-2xl font-bold">🧠 L'IA travaille</h3>

        <p className="mt-4 text-slate-800">
          Résumé, flashcards et QCM générés automatiquement.
        </p>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <h3 className="text-2xl font-bold">🎓 Réussis ton examen</h3>

        <p className="mt-4 text-slate-800">
          Suis ton planning personnalisé jusqu'au jour J.
        </p>
      </div>

    </section>
  );
}