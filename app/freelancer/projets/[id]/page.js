"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function ProjectDetailsPage() {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const router = useRouter();
  const params = useParams();
  const { id } = params; // id du projet

  useEffect(() => {
    fetchProject();
  }, [id]);

  async function fetchProject() {
    try {
      const res = await fetch(`/api/projets/${id}`);
      if (!res.ok) {
        setProject(null);
        return;
      }
      const data = await res.json();
      setProject(data);
    } catch (error) {
      setProject(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleApply() {
    if (!project) return;

    setApplying(true);
    try {
      const res = await fetch("/api/freelancer/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: project.id,
          message: "Je souhaite postuler à ce projet.", // tu peux adapter pour un champ input
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.message || "Erreur lors de la candidature");
        return;
      }

      // Redirection vers la liste des candidatures
      router.push("/freelancer/applications");
    } catch (error) {
      alert("Erreur lors de la candidature");
    } finally {
      setApplying(false);
    }
  }

  if (loading)
    return (
      <p className="text-center text-gray-500 mt-10 text-lg">
        Chargement...
      </p>
    );

  if (!project)
    return (
      <p className="text-center text-red-500 mt-10 text-lg">
        Projet introuvable.
      </p>
    );

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">{project.title}</h1>

      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-64 object-cover rounded-2xl mb-6"
        />
      )}

      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Description</h2>
        <p className="text-gray-600">{project.description}</p>
      </div>

      {project.budget && (
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Budget</h2>
          <p className="text-gray-700 text-lg">{project.budget} TND</p>
        </div>
      )}

      {project.deadline && (
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Deadline</h2>
          <p className="text-gray-700 text-lg">
            {new Date(project.deadline).toLocaleDateString("fr-FR")}
          </p>
        </div>
      )}

      <div className="flex justify-between items-center">
        <button
          onClick={() => router.push("/freelancer/projets")}
          className="px-6 py-2 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition"
        >
          Retour
        </button>

        <button
          onClick={handleApply}
          disabled={applying}
          className={`px-6 py-2 text-white rounded-xl transition ${
            applying
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {applying ? "En cours..." : "Postuler"}
        </button>
      </div>
    </div>
  );
}