import { NextResponse } from "next/server";

export async function GET() {
  const artworks = [
    {
      id: 1,
      title: "Couleurs de Montréal",
      artist: "Alpha Diallo",
      image: "https://picsum.photos/500/300?random=1",
      description: "Une œuvre inspirée par les couleurs de Montréal.",
    },
    {
      id: 2,
      title: "Mémoire Urbaine",
      artist: "A.B Diallo",
      image: "https://picsum.photos/500/300?random=2",
      description: "Une œuvre inspirée par la ville et l’architecture.",
    },
    {
      id: 3,
      title: "Lumière Culturelle",
      artist: "Studio Art",
      image: "https://picsum.photos/500/300?random=3",
      description: "Une œuvre inspirée par l’art et la culture.",
    },
  ];

  return NextResponse.json(artworks);
}

export async function POST(request: Request) {
  const newArtwork = await request.json();

  return NextResponse.json({
    message: "Œuvre reçue avec succès",
    artwork: newArtwork,
  });
}