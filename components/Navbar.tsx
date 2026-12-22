export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">

      <h1 className="text-3xl font-extrabold text-blue-600">
        StudySprint
      </h1>

      <div className="flex items-center gap-8 text-slate-800 font-medium">

        <a href="#">Accueil</a>

        <a href="#">Fonctionnalités</a>

        <a href="#">Tarifs</a>

        <button className="rounded-xl bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 transition">
          Commencer
        </button>

      </div>

    </nav>
  );
}