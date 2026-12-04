
"use client";

/*
File: page.tsx
Updated by: Carl Ibarlin
Date: December 4, 2026

This page displays all movies stored in Supabase.
It retrieves the movie records when the page loads.
It checks whether the logged-in user is an administrator.
Administrators can access the add, edit, and delete buttons.
Regular visitors can only view the movie catalog.
*/

import { useContext, useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import { supabase } from "@/lib/supabase";
import { AuthContext } from "@/components/AuthProvider";
import Link from "next/link";
  
interface Movie {
  id: string;
  title: string;
  release_year: number;
  actors: string;
}

export default function Home() {
  const { isAdmin } = useContext(AuthContext);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Retrieve movies from Supabase
  useEffect(() => {
    const fetchMovies = async () => {
      const { data, error } = await supabase
        .from("movies")
        .select("id, title, release_year, actors")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setMovies(data ?? []);
      }

      setLoading(false);
    };

    fetchMovies();
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Movies</h1>

        {/* Only administrators can add movies */}
        {isAdmin && (
          <Link
            href="/movies/new"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            + Add Movie
          </Link>
        )}
      </div>

      {loading ? (
        <p>Loading movies...</p>
      ) : error ? (
        <p role="alert">
          Could not load movies. Please try again later.
        </p>
      ) : movies.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              releaseYear={movie.release_year}
              actors={movie.actors
                .split(",")
                .map((actor) => actor.trim())}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      ) : (
        <p>No movies have been added yet.</p>
      )}
    </main>
  );
}
