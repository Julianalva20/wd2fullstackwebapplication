
/*
 * Julian Knight-Alvarez | December 3, 2026
 * This component displays one movie from the catalog.
 * It receives a title, release year, and array of actor names.
 * It formats the actor names as a comma-separated list.
 * It renders the movie information inside a card.
 *
 * Updated by Carl Ibarlin | December 4, 2026
 * Added Edit and Delete buttons for admin users.
 */

import Link from "next/link";
import DeleteMovieButton from "@/components/DeleteMovieButton";

type MovieCardProps = {
  id: string;
  title: string;
  releaseYear: number;
  actors: string[];
  isAdmin?: boolean;
};

export default function MovieCard({
  id,
  title,
  releaseYear,
  actors,
  isAdmin = false,
}: MovieCardProps) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm text-zinc-300">Release year: {releaseYear}</p>
      <p className="mt-1 text-sm text-zinc-300">Actors: {actors.join(", ")}</p>

      {/* Movie management buttons for admins */}
      {isAdmin && (
        <div className="mt-4 flex gap-2">
          <Link
            href={`/movies/${id}/edit`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </Link>

          <DeleteMovieButton id={id} />
        </div>
      )}
    </article>
  );
}
