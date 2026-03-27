"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    try {
      const res = await fetch("/api/freelancer/applications");
      if (!res.ok) {
        setApplications([]);
        return;
      }
      const data = await res.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (error) {
      setApplications([]);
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
        Mes candidatures
      </h1>

      {applications.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Vous n'avez encore postulé à aucun projet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-2xl shadow-md overflow-hidden">
            <thead className="bg-purple-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Projet</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Message</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Statut</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Posté le</th>
                <th className="px-6 py-3 text-center text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-gray-800 font-semibold">
                    {app.project.title}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {app.message.length > 50
                      ? app.message.slice(0, 50) + "..."
                      : app.message}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-bold ${
                        app.status === "PENDING"
                          ? "text-yellow-500"
                          : app.status === "ACCEPTED"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(app.createdAt).toLocaleDateString("fr-FR")}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => router.push(`/freelancer/projets/${app.project.id}`)}
                      className="px-4 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                    >
                      Voir projet
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}