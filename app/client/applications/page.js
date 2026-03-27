"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ClientApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null); // 🔥 important
  const router = useRouter();

  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    try {
      const res = await fetch("/api/clients/applications");
      const data = await res.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (error) {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  }

async function handleStatus(id, status) {
  try {
    const res = await fetch(`/api/clients/applications/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!res.ok) {
      const error = await res.json();
      alert(error.message || "Erreur");
      return;
    }

    const updated = await res.json();

    // ✅ mise à jour locale propre
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: updated.status } : app
      )
    );

  } catch (error) {
    console.error(error);
  }
}

  if (loading)
    return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        Candidatures reçues
      </h1>

      {applications.length === 0 ? (
        <p className="text-center text-gray-500">
          Aucune candidature pour vos projets.
        </p>
      ) : (
        <table className="w-full bg-white rounded-xl shadow-md overflow-hidden">
          <thead className="bg-purple-600 text-white">
            <tr>
              <th className="p-3 text-left">Projet</th>
              <th className="p-3 text-left">Freelancer</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Message</th>
              <th className="p-3 text-left">Statut</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="border-b hover:bg-gray-50 text-black">
                
                {/* 🔥 CLICK seulement sur email */}
                <td className="p-3">{app.project.title}</td>
                <td className="p-3">{app.user.name}</td>

                <td
                  className="p-3 text-blue-600 underline cursor-pointer"
                  onClick={() =>
                    router.push(`/client/freelancer/${app.user.id}`)
                  }
                >
                  {app.user.email}
                </td>

                <td className="p-3">{app.message}</td>

                <td className="p-3 font-bold">
                  <span
                    className={
                      app.status === "PENDING"
                        ? "text-yellow-500"
                        : app.status === "ACCEPTED"
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    {app.status}
                  </span>
                </td>

                <td className="p-3 text-center space-x-2">
                  
                  {/* 🔥 PENDING */}
                  {app.status === "PENDING" && (
                    <>
                      <button
                        disabled={updatingId === app.id}
                        onClick={() => handleStatus(app.id, "ACCEPTED")}
                        className={`px-3 py-1 rounded text-white ${
                          updatingId === app.id
                            ? "bg-gray-400"
                            : "bg-green-600 hover:bg-green-700"
                        }`}
                      >
                        Accepter
                      </button>

                      <button
                        disabled={updatingId === app.id}
                        onClick={() => handleStatus(app.id, "REJECTED")}
                        className={`px-3 py-1 rounded text-white ${
                          updatingId === app.id
                            ? "bg-gray-400"
                            : "bg-red-600 hover:bg-red-700"
                        }`}
                      >
                        Rejeter
                      </button>
                    </>
                  )}

                  {/* 🔥 ACCEPTED */}
                  {app.status === "ACCEPTED" && (
                    <button className="px-3 py-1 bg-gray-400 text-white rounded cursor-not-allowed">
                      Accepté
                    </button>
                  )}

                  {/* 🔥 REJECTED */}
                  {app.status === "REJECTED" && (
                    <button className="px-3 py-1 bg-gray-400 text-white rounded cursor-not-allowed">
                      Rejeté
                    </button>
                  )}

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}