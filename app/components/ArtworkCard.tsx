
import Link from "next/link";

type ArtworkProps = {
  id: number;
  title: string;
  artist: string;
  image: string;
};

export default function ArtworkCard({
  id,
  title,
  artist,
  image,
}: ArtworkProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <img
        src={image}
        alt={title}
        className="w-full rounded"
      />

      <h2 className="text-xl font-semibold mt-3">
        {title}
      </h2>

      <p>Artiste : {artist}</p>

      <Link
        href={`/artworks/${id}`}
        className="inline-block mt-3 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Voir détails
      </Link>
    </div>
  );
}