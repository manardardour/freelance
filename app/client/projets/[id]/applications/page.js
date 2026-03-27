"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function ProjectApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  useEffect(() => {
    fetchApplications();
  }, [id]);

  async function fetchApplications() {
    try {
      const res = await fetch(`/api/client/projects/${id}/applications`);
      const data = await res.json();
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatus(appId, status) {
    try {
      await fetch(`/api/client/applications/${appId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      fetchApplications(); // rafraîchir le tableau
    } catch (err) {
      console.error(err);
    }
  }

  if (loading)
    return <p className="text-center mt-10">Chargement...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-10">Candidatures</h1>

      {applications.length === 0 ? (
        <p className="text-center text-gray-500">Aucune candidature pour ce projet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-2xl shadow-md overflow-hidden">
            <thead className="bg-purple-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Freelancer</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Message</th>
                <th className="px-6 py-3 text-left">Statut</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr
                  key={app.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => router.push(`/client/freelancer/${app.user.id}`)}
                >
                  <td className="px-6 py-4 font-semibold">{app.user.name}</td>
                  <td className="px-6 py-4 text-blue-600 underline">{app.user.email}</td>
                  <td className="px-6 py-4">{app.message.slice(0, 50)}...</td>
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
                  <td className="px-6 py-4 text-center space-x-2">
                    {app.status === "PENDING" && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatus(app.id, "ACCEPTED");
                          }}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          Accepter
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStatus(app.id, "REJECTED");
                          }}
                          className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                        >
                          Rejeter
                        </button>
                      </>
                    )}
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