"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function FreelancerProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [links, setLinks] = useState({ githubUrl: "", linkedinUrl: "", portfolioUrl: "" });
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  // Récupérer le profil
  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("/api/freelancer/profile");
        if (!res.ok) return;
        const data = await res.json();
        setUser(data);
        setLinks({
          githubUrl: data.githubUrl || "",
          linkedinUrl: data.linkedinUrl || "",
          portfolioUrl: data.portfolioUrl || "",
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setLinks({ ...links, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/freelancer/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(links),
      });
      if (!res.ok) throw new Error("Erreur lors de la sauvegarde");
      const data = await res.json();
      setUser(data);
      alert("Profil mis à jour !");
    } catch (error) {
      console.error(error);
      alert("Erreur serveur !");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center mt-10 text-black">Chargement...</p>;
  if (!user) return <p className="text-center mt-10 text-black">Utilisateur introuvable</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-6 text-white">Mon Profil</h1>

      <div className="bg-white rounded-2xl shadow-md p-6 space-y-6">
        <div className="flex items-center gap-6">
          {user.image && (
            <img
              src={user.image}
              alt={user.name}
              className="w-20 h-20 rounded-full object-cover"
            />
          )}
          <div>
            <h2 className="text-2xl font-semibold text-black">
              {user.name || "Nom non renseigné"}
            </h2>
            <p className="text-black">{user.email}</p>
            <p className="text-black capitalize">{user.role}</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* GitHub */}
          <div>
            <label className="block font-medium mb-1 text-black">GitHub</label>
            {user.githubUrl ? (
              <a
                href={user.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 underline"
              >
                {user.githubUrl}
              </a>
            ) : (
              <input
                type="text"
                name="githubUrl"
                value={links.githubUrl}
                onChange={handleChange}
                placeholder="Ajouter votre lien GitHub"
                className="w-full px-4 py-2 border rounded-lg text-black"
              />
            )}
          </div>

          {/* LinkedIn */}
          <div>
            <label className="block font-medium mb-1 text-black">LinkedIn</label>
            {user.linkedinUrl ? (
              <a
                href={user.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 underline"
              >
                {user.linkedinUrl}
              </a>
            ) : (
              <input
                type="text"
                name="linkedinUrl"
                value={links.linkedinUrl}
                onChange={handleChange}
                placeholder="Ajouter votre lien LinkedIn"
                className="w-full px-4 py-2 border rounded-lg text-black"
              />
            )}
          </div>

          {/* Portfolio */}
          <div>
            <label className="block font-medium mb-1 text-black">Portfolio</label>
            {user.portfolioUrl ? (
              <a
                href={user.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 underline"
              >
                {user.portfolioUrl}
              </a>
            ) : (
              <input
                type="text"
                name="portfolioUrl"
                value={links.portfolioUrl}
                onChange={handleChange}
                placeholder="Ajouter votre lien Portfolio"
                className="w-full px-4 py-2 border rounded-lg text-black"
              />
            )}
          </div>
        </div>

        {(!user.githubUrl || !user.linkedinUrl || !user.portfolioUrl) && (
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            {saving ? "Enregistrement..." : "Sauvegarder"}
          </button>
        )}
      </div>
    </div>
  );
}