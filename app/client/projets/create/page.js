"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateProjectPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/projets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          budget: budget ? parseFloat(budget) : undefined,
          deadline: deadline ? new Date(deadline).toISOString() : undefined,
          imageUrl: imageUrl || null,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        setMessage(errorData.message || "Erreur lors de la création du projet");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setMessage("Projet créé avec succès !");
      // Rediriger vers la page des projets
      router.push("/client/projets");
    } catch (error) {
      setMessage("Erreur serveur lors de la création du projet");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Ajouter un projet</h1>

      {message && (
        <p style={{ textAlign: "center", marginBottom: "15px", color: message.includes("Erreur") ? "red" : "green" }}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          name="title"
          placeholder="Titre du projet"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <textarea
          placeholder="Description du projet"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          name="description"
          rows={5}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <input
          type="number"
          placeholder="Budget (TND)"
          value={budget}
          name="budget"
          onChange={(e) => setBudget(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <input
          type="date"
          placeholder="Deadline"
          name="deadline"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <input
          type="text"
          name="imageUrl"
          placeholder="URL de l'image"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#6c63ff",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {loading ? "Création..." : "Créer le projet"}
        </button>
      </form>
    </div>
  );
}