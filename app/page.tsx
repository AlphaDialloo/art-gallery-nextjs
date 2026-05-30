"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ArtworkCard from "./components/ArtworkCard";

type Artwork = {
  id: number;
  title: string;
  artist: string;
  image: string;
  description: string;
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/artworks")
      .then((response) => response.json())
      .then((data) => {
        setArtworks(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des œuvres :", error);
        setLoading(false);
      });
  }, []);

  const filteredArtworks = artworks.filter(
    (artwork) =>
      artwork.title.toLowerCase().includes(search.toLowerCase()) ||
      artwork.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 p-10 text-gray-900">
      <h1 className="text-4xl font-bold text-center mb-4">
        🎨 Art Gallery
      </h1>

      <p className="text-center mb-8">
        Mini application Next.js avec React, API Route, recherche et navigation dynamique.
      </p>

      <div className="flex justify-center mb-8">
        <Link
          href="/add-artwork"
          className="bg-green-600 text-white px-5 py-3 rounded-lg shadow hover:bg-green-700"
        >
          Ajouter une œuvre
        </Link>
      </div>

      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="Rechercher une œuvre ou un artiste..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 rounded-lg border border-gray-300 shadow-sm"
        />
      </div>

      {loading ? (
        <p className="text-center">Chargement des œuvres...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredArtworks.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              id={artwork.id}
              title={artwork.title}
              artist={artwork.artist}
              image={artwork.image}
            />
          ))}
        </div>
      )}
    </main>
  );
}