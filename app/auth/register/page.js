"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("CLIENT");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email et mot de passe requis");
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (password.length < 6) {
      setError("Mot de passe minimum 6 caractères");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Erreur inscription");
        return;
      }

      router.push("/auth/login?registered=true");
    } catch (err) {
      setError("Erreur serveur");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 px-4">

      <div className="w-full max-w-md backdrop-blur-lg 
        bg-white/10 border border-white/20 
        shadow-2xl rounded-3xl p-8 text-white">

        <h1 className="text-3xl font-bold text-center mb-6">
          Créer un compte
        </h1>

        {error && (
          <div className="bg-red-500/20 border border-red-400 
            text-red-200 px-4 py-2 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Nom */}
          <div>
            <label className="text-sm opacity-80">Nom</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Votre nom"
              className="w-full mt-1 px-4 py-2 rounded-xl 
              bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm opacity-80">Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-xl 
              bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="text-sm opacity-80">Type de compte *</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-xl 
              bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-300 text-black"
            >
              <option value="CLIENT">Client</option>
              <option value="FREELANCER">Freelancer</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm opacity-80">Mot de passe *</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-xl 
              bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>

          {/* Confirm */}
          <div>
            <label className="text-sm opacity-80">
              Confirmer le mot de passe *
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2 rounded-xl 
              bg-white/20 border border-white/30 
              focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold 
            bg-gradient-to-r from-purple-600 to-purple-800 
            hover:from-purple-700 hover:to-purple-900 
            transition duration-300 shadow-lg"
          >
            {loading ? "Inscription..." : "S'inscrire"}
          </button>
        </form>

        {/* Login link */}
        <p className="mt-6 text-center text-sm opacity-80">
          Déjà un compte ?{" "}
          <Link
            href="/auth/login"
            className="text-purple-200 hover:underline font-semibold"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}