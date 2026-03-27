"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function FreelancerProfilePage() {
  const [freelancer, setFreelancer] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const router = useRouter();

  useEffect(() => {
    async function fetchFreelancer() {
      try {
        const res = await fetch(`/api/clients/freelancer/${id}`);
        const data = await res.json();
        setFreelancer(data);
      } catch (err) {
        setFreelancer(null);
      } finally {
        setLoading(false);
      }
    }
    fetchFreelancer();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Chargement...</p>;
  if (!freelancer) return <p className="text-center mt-10 text-red-500">Freelancer introuvable</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-4xl font-bold text-gray-800">{freelancer.name}</h1>
      {freelancer.image && <img src={freelancer.image} alt={freelancer.name} className="w-48 h-48 object-cover rounded-full" />}
      <p><strong>Email:</strong> {freelancer.email}</p>
      <p><strong>Github:</strong> {freelancer.githubUrl || "Non renseigné"}</p>
      <p><strong>LinkedIn:</strong> {freelancer.linkedinUrl || "Non renseigné"}</p>
      <p><strong>Portfolio:</strong> {freelancer.portfolioUrl || "Non renseigné"}</p>
      <button onClick={() => router.back()} className="px-6 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition">Retour</button>
    </div>
  );
}