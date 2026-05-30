import Link from "next/link";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ArtworkDetails({ params }: PageProps) {
  const { id } = await params;

  const artworks = [
    {
      id: 1,
      title: "Couleurs de Montréal",
      artist: "Alpha Diallo",
      image: "https://picsum.photos/700/400?random=1",
      description:
        "Une œuvre inspirée par les couleurs, les rues et l’énergie culturelle de Montréal.",
    },
    {
      id: 2,
      title: "Mémoire Urbaine",
      artist: "A.B Diallo",
      image: "https://picsum.photos/700/400?random=2",
      description:
        "Une création qui représente la mémoire des villes modernes et leur évolution.",
    },
    {
      id: 3,
      title: "Lumière Culturelle",
      artist: "Studio Art",
      image: "https://picsum.photos/700/400?random=3",
      description:
        "Une œuvre numérique qui met en valeur la diversité culturelle et artistique.",
    },
  ];

  const artwork = artworks.find((item) => item.id === Number(id));

  if (!artwork) {
    return (
      <main className="min-h-screen bg-slate-900 p-10 text-white">
        <h1 className="text-3xl font-bold mb-4">
          Œuvre introuvable
        </h1>

        <Link href="/" className="text-blue-400">
          Retour à la galerie
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-900 p-10 text-white">
      <div className="max-w-3xl mx-auto bg-slate-800 rounded-lg shadow-md p-6">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full rounded"
        />

        <h1 className="text-3xl font-bold mt-6">
          {artwork.title}
        </h1>

        <p className="mt-2">
          <strong>Artiste :</strong> {artwork.artist}
        </p>

        <p className="mt-4">
          {artwork.description}
        </p>

        <Link
          href="/"
          className="inline-block mt-6 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Retour à la galerie
        </Link>
      </div>
    </main>
  );
}