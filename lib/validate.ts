/*
FIle: validate.ts
Author: Carl Ibarlin
Date: December 4, 2026

This file validates movie information before it is saved.
It receives the movie title, actors, and release year.
It checks that the title and actors are not empty.
It also checks that the release year is a valid whole number.
It returns an error message if any input is invalid.
*/

export const validateMovie = (
    title: string,
    actors: string,
    releaseYear: number
): string => {

    // validate movie title
    if (title.trim() == "") {
        return "Movie titile is required.";
    }

    // validate actors 
    if (!actors.split(",").some(actor => actor.trim() !=="")) {
        return "At least one actor is required.";
    }

    // validate release year
    if (
        !Number.isInteger(releaseYear) ||
        releaseYear < 1888 ||
        releaseYear > new Date().getFullYear()
    ) {
        return "Please enter a valid release year";
    }

    // no validation errors
    return "";
};