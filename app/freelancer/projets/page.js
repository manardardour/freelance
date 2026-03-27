"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const res = await fetch("/api/projets");
      if (!res.ok) {
        setProjects([]);
        return;
      }
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (error) {
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) 
    return (
      <p className="text-center text-gray-500 mt-10 text-lg">
        Chargement...
      </p>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Liste des projets
      </h1>

      {projects.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Pas encore de projets.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {project.imageUrl && (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm mb-3">
                  {project.description.slice(0, 100)}...
                </p>

                {project.budget && (
                  <p className="text-gray-700 font-medium mb-4">
                    Budget : <span className="text-purple-600">{project.budget} TND</span>
                  </p>
                )}

                <button
                  onClick={() => router.push(`/freelancer/projets/${project.id}`)}
                  className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300"
                >
                  Afficher détails
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}