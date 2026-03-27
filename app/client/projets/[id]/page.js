"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ProjectDetailsPage() {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    fetchProject();
  }, []);

  async function fetchProject() {
    try {
      const res = await fetch(`/api/projets/${params.id}`);
      if (!res.ok) {
        setError("Projet introuvable.");
        return;
      }
      const data = await res.json();
      setProject(data);
    } catch (err) {
      setError("Erreur lors du chargement du projet.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="text-center mt-10 text-black">Chargement...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-6 text-white">{project.title}</h1>
      
      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-64 object-cover rounded-2xl mb-6"
        />
      )}

      <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
        <p className="text-black">{project.description}</p>

        {project.budget && (
          <p className="text-black">
            <strong>Budget :</strong>{" "}
            <span className="text-purple-600 font-semibold">{project.budget} TND</span>
          </p>
        )}

        {project.deadline && (
          <p className="text-black">
            <strong>Deadline :</strong>{" "}
            {new Date(project.deadline).toLocaleDateString()}
          </p>
        )}

        {project.user && (
          <p className="text-black">
            <strong>Créé par :</strong> {project.user.name || project.user.email}
          </p>
        )}

        <div className="mt-6 flex gap-4">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 rounded-lg border border-purple-600 text-purple-600 hover:bg-purple-50 transition"
          >
            Retour
          </button>

          <button
            onClick={() => router.push(`/projects/${project.id}/applications`)}
            className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
          >
            Voir candidatures
          </button>
        </div>
      </div>
    </div>
  );
}