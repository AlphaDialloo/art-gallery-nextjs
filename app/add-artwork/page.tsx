"use client";

import { useState } from "react";

export default function AddArtwork() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newArtwork = {
      title: title,
      artist: artist,
      image: "https://picsum.photos/500/300?random=10",
      description: "Nouvelle œuvre ajoutée depuis le formulaire.",
    };

    const response = await fetch("/api/artworks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newArtwork),
    });

    if (response.ok) {
      setMessage("Œuvre envoyée avec succès à l’API.");
      setTitle("");
      setArtist("");
    } else {
      setMessage("Erreur lors de l’envoi de l’œuvre.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10 text-gray-900">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6">
          Ajouter une œuvre
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Titre de l'œuvre"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded mb-4"
            required
          />

          <input
            type="text"
            placeholder="Nom de l'artiste"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="w-full border p-3 rounded mb-4"
            required
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Envoyer à l’API
          </button>
        </form>

        {message && (
          <p className="mt-4 font-semibold text-blue-600">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}