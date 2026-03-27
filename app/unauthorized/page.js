import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 px-6">

      <div className="backdrop-blur-lg bg-white/10 border border-white/20 
        shadow-2xl rounded-3xl p-12 text-center text-white max-w-lg w-full">

        {/* Code */}
        <h1 className="text-7xl font-extrabold mb-4 tracking-wider 
          bg-gradient-to-r from-purple-200 to-white bg-clip-text text-transparent">
          403
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-3">
          Accès non autorisé
        </h2>

        {/* Message */}
        <p className="text-white/80 mb-8">
          Vous n'avez pas les permissions nécessaires pour accéder à cette page.
          Si vous pensez qu'il s'agit d'une erreur, veuillez contacter l’administrateur.
        </p>

        {/* Button */}
        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-xl font-semibold
          bg-gradient-to-r from-purple-600 to-purple-800
          hover:from-purple-700 hover:to-purple-900
          transition duration-300 shadow-lg"
        >
          Retour à l’accueil
        </Link>

      </div>
    </div>
  );
}