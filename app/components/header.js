"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
  const { data: session, status } = useSession();

  // Navbar par défaut si pas connecté
  if (status !== "authenticated") {
    return (
      <header className="fixed top-0 left-0 w-full z-50 
        backdrop-blur-lg bg-white/10 border-b border-white/20 shadow-lg">

        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="text-white font-bold text-xl tracking-wide">
            Freelanci
          </div>

          <nav className="flex gap-6">
            <Link
              href="/auth/login"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-purple-800
                hover:from-purple-700 hover:to-purple-900 text-white font-semibold transition"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-purple-800
                hover:from-purple-700 hover:to-purple-900 text-white font-semibold transition"
            >
              Register
            </Link>
          </nav>

        </div>
      </header>
    );
  }

  // Navbar pour utilisateur connecté
  const isClient = session.user.role === "CLIENT";
  const isFreelancer = session.user.role === "FREELANCER";

  return (
    <header className="fixed top-0 left-0 w-full z-50 
      backdrop-blur-lg bg-white/10 border-b border-white/20 shadow-lg">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="text-white font-bold text-xl tracking-wide">
          Freelanci
        </div>

        <nav className="flex gap-4 items-center">

          {/* Client */}
          {isClient && (
            <>
              <Link
                href="/client/projets"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold transition"
              >
                Liste des projets
              </Link>
              <Link
                href="/client/projets/create"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold transition"
              >
                Ajouter projet
              </Link>
              <Link
                href="/client/applications"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold transition"
              >
                Candidatures
              </Link>
            </>
          )}

          {/* Freelancer */}
          {isFreelancer && (
            <>
              <Link
                href="/freelancer/profile"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold transition"
              >
                Profil
              </Link>
              <Link
                href="/freelancer/projets"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold transition"
              >
                Liste des projets
              </Link>
              <Link
                href="/freelancer/applications"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold transition"
              >
                Mes candidatures
              </Link>
            </>
          )}

          {/* Logout */}
          <button
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
            className="px-4 py-2 rounded-xl bg-white/80 hover:bg-white text-purple-700 font-semibold transition"
          >
            Logout
          </button>

        </nav>

      </div>
    </header>
  );
}