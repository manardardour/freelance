"use client";

import { useState, Suspense } from "react"; // Ajout de Suspense
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

// 1. On crée un composant interne qui contient la logique useSearchParams
function LoginContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  // registered peut maintenant être utilisé sans faire planter le build
  const registered = searchParams.get("registered") === "true";

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Email ou mot de passe incorrect");
    } else {
      const res = await fetch("/api/auth/session");
      const session = await res.json();
      const role = session?.user?.role;

      if (role === "CLIENT") {
        router.push("/client/projets");
      } else if (role === "FREELANCER") {
        router.push("/freelancer/projets");
      } else {
        router.push("/");
      }
      router.refresh();
    }
    setLoading(false);
  }

  function handleOAuth(provider) {
    signIn(provider, { callbackUrl: "/" });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 px-4">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 text-white">
        <h1 className="text-3xl font-bold text-center mb-6">Connexion</h1>

        {registered && (
          <div className="bg-green-500/20 border border-green-400 text-green-200 px-4 py-2 rounded-xl mb-4 text-sm">
            Inscription réussie ! Connectez-vous.
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-400 text-red-200 px-4 py-2 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm opacity-80">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>

          <div>
            <label className="text-sm opacity-80">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 transition duration-300 shadow-lg"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-white/30"></div>
          <span className="px-3 text-sm opacity-70">ou</span>
          <div className="flex-1 border-t border-white/30"></div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleOAuth("google")}
            className="w-full py-2 rounded-xl border border-white/30 hover:bg-white/20 transition"
          >
            Continuer avec Google
          </button>
          <button
            onClick={() => handleOAuth("github")}
            className="w-full py-2 rounded-xl border border-white/30 hover:bg-white/20 transition"
          >
            Continuer avec GitHub
          </button>
        </div>

        <p className="mt-6 text-center text-sm opacity-80">
          Pas encore de compte ?{" "}
          <Link href="/auth/register" className="text-purple-200 hover:underline font-semibold">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}

// 2. Le composant principal exporté enveloppe le contenu dans Suspense
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-white text-center mt-10">Chargement...</div>}>
      <LoginContent />
    </Suspense>
  );
}