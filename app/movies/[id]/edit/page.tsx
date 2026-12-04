"use client";

/*
File: page.tsx
Author: Carl Ibarlin
Date: December 4, 2026

This page allows users to edit an existing movie.
It receives the movie ID from the URL.
It retrieves the movie information from Supabase.
The MovieForm component displays and validates the information.
After updating the movie, the user returns to the movie list.
*/

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import MovieForm from "@/components/MovieForm";
import Link from "next/link";

interface Movie {
    title: string;
    actors: string;
    release_year: number;
}

const EditMoviePage = () => {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Retrieve the existing movie
    useEffect(() => {
        const fetchMovie = async () => {
            setLoading(true);
            setError("");

            const { data, error } = await supabase
                .from("movies")
                .select("*")
                .eq("id", id)
                .single();

            if (error) {
                setError(error.message);
            } else {
                setMovie(data);
            }

            setLoading(false);
        };

        fetchMovie();
    }, [id]);

    // Update the movie in Supabase
    const handleEditMovie = async (updatedMovie: Movie) => {
        const { error } = await supabase
            .from("movies")
            .update(updatedMovie)
            .eq("id", id)
            .select("id")
            .single();

        if (error) {
            throw new Error(error.message);
        }

        router.push("/");
        router.refresh();
    };

    // Display loading and error messages
    if (loading) {
        return <p className="p-6">Loading movie...</p>;
    }

    if (error || !movie) {
        return (
            <p className="p-6 text-red-500">
                {error || "Movie not found."}
            </p>
        );
    }

    return (
        <main className="max-w-3xl mx-auto p-6">
            <Link
                href="/"
                className="text-blue-400 hover:underline"
            >
                ← Back to movies
            </Link>

            <h1 className="text-3xl font-bold mt-6 mb-6">
                Edit Movie
            </h1>

            <MovieForm
                initialData={movie}
                onSubmit={handleEditMovie}
                buttonText="Update Movie"
            />
        </main>
    );
};

export default EditMoviePage;
