
"use client";

/*
File: DeleteMovieButton.tsx
Author: Carl Ibarlin
Date: December 4, 2026

This component allows a user to delete a movie.
It receives the movie ID through props.
It asks for confirmation before deleting the movie.
The movie is removed from the Supabase database.
The page is refreshed to display the updated movie list.
*/

import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface DeleteMovieButtonProps {
    id: string;
}

const DeleteMovieButton = ({ id }: DeleteMovieButtonProps) => {
    const [loading, setLoading] = useState(false);

    // Confirm and delete the selected movie
    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this movie?"
        );

        if (!confirmed) {
            return;
        }

        setLoading(true);

        // Delete the movie from Supabase
        const { error } = await supabase
            .from("movies")
            .delete()
            .eq("id", id)
            .select("id")
            .single();

        // Handle database errors
        if (error) {
            alert(error.message);
            setLoading(false);
            return;
        }

        // Reload the page to display the updated movie list
        window.location.reload();
    };

    return (
        <button
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
        >
            {loading ? "Deleting..." : "Delete"}
        </button>
    );
};

export default DeleteMovieButton;
