"use client";

/*
File: MovieForm.tsx
Author: Carl Ibarlin
Date: December 4, 2026

This component displays a form for adding and editing movies.
It receives optional existing movie information through props.
The user enters a title, actors, and release year.
The component validates the inputs before submitting them.
Valid movie information is passed to the parent page.
*/

import { useState } from "react";
import { validateMovie } from "@/lib/validate";

interface Movie {
    title: string;
    actors: string;
    release_year: number;
}

interface MovieFormProps {
    initialData?: Movie;
    onSubmit: (movie: Movie) => Promise<void>;
    buttonText: string;
}

const MovieForm = ({
    initialData,
    onSubmit,
    buttonText
}: MovieFormProps) => {

    // Form state
    const [title, setTitle] = useState(initialData?.title ?? "");
    const [actors, setActors] = useState(initialData?.actors ?? "");
    const [releaseYear, setReleaseYear] = useState(
        initialData?.release_year.toString() ?? ""
    );

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Validate and submit movie information
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        const year = Number(releaseYear);

        const validationError = validateMovie(title, actors, year);

        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            await onSubmit({
                title: title.trim(),
                actors: actors.trim(),
                release_year: year
            });
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to save movie."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto space-y-4"
        >
            {/* Movie title */}
            <div>
                <label htmlFor="title" className="block mb-2 font-semibold">
                    Movie Title
                </label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-3 rounded-lg border border-zinc-700 bg-zinc-900 text-white"
                    placeholder="Enter movie title"
                />
            </div>

            {/* Movie actors */}
            <div>
                <label htmlFor="actors" className="block mb-2 font-semibold">
                    Actors
                </label>
                <textarea
                    id="actors"
                    value={actors}
                    onChange={(e) => setActors(e.target.value)}
                    className="w-full p-3 rounded-lg border border-zinc-700 bg-zinc-900 text-white"
                    placeholder="Enter actors separated by commas"
                />
            </div>

            {/* Release year */}
            <div>
                <label htmlFor="year" className="block mb-2 font-semibold">
                    Release Year
                </label>
                <input
                    id="year"
                    type="number"
                    value={releaseYear}
                    onChange={(e) => setReleaseYear(e.target.value)}
                    className="w-full p-3 rounded-lg border border-zinc-700 bg-zinc-900 text-white"
                    placeholder="Enter release year"
                />
            </div>

            {/* Validation error */}
            {error && (
                <p className="text-red-500 text-sm">{error}</p>
            )}

            {/* Submit button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg disabled:opacity-50"
            >
                {loading ? "Saving..." : buttonText}
            </button>
        </form>
    );
};

export default MovieForm;
