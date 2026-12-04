
"use client";

/*
File: page.tsx
Author: Carl Ibarlin
Date: December 4, 2026

This page allows users to add a new movie.
It uses the MovieForm component to collect movie information.
The form validates the title, actors, and release year.
Valid movie information is inserted into the Supabase database.
After a successful insert, the user returns to the movie list.
*/

import MovieForm from "@/components/MovieForm";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Movie {
    title: string;
    actors: string;
    release_year: number;
}

const AddMoviePage = () => {
    const router = useRouter();

    // Insert a new movie into Supabase
    const handleAddMovie = async (movie: Movie) => {
        const { error } = await supabase
            .from("movies")
            .insert(movie);

        // Handle database errors
        if (error) {
            throw new Error(error.message);
        }

        // Return to the movie list
        router.push("/");
        router.refresh();
    };

    return (
        <main className="max-w-3xl mx-auto p-6">
            <Link
                href="/"
                className="text-blue-400 hover:underline"
            >
                ← Back to movies
            </Link>

            <h1 className="text-3xl font-bold mt-6 mb-6">
                Add Movie
            </h1>

            <MovieForm
                onSubmit={handleAddMovie}
                buttonText="Add Movie"
            />
        </main>
    );
};

export default AddMoviePage;
