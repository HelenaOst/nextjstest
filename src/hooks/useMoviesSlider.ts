'use client'

import {useCallback, useState} from "react";
import {IMovie} from "@/models/IMovie";


// -----------------------------
// useMoviesSlider Hook
// -----------------------------

/**
 * Custom hook to manage the movies slider (carousel) data and navigation.
 *
 * Responsibilities:
 * - Fetches trending movies from the API.
 * - Limits the number of movies for the slider (here: first 6 movies).
 * - Tracks the current active slide.
 * - Provides functions to navigate next/previous slides cyclically.
 *
 * @returns Object containing:
 *   - movies: list of movies for the slider
 *   - isLoading / isError / error: React Query states
 *   - currentSlide: index of the active slide
 *   - totalSlides: total number of slides
 *   - nextSlide / prevSlide: navigation functions
 */
type UseMoviesSliderProps = {
    initialMovies: IMovie[]
}

export const useMoviesSlider = ({initialMovies}: UseMoviesSliderProps) => {

    // -----------------------------
    // Slider state
    // -----------------------------

    /** Index of the currently active slide in the slider */
    const [currentSlide, setCurrentSlide] = useState(0);
    /** Total number of slides based on fetched movies */
    const totalSlides = initialMovies.length;

    // -----------------------------
    // Slider navigation functions
    // -----------------------------

    /** Navigate to the next slide; cycles back to first slide if at the end */
    const nextSlide = useCallback(() => {
        setCurrentSlide((prev) =>
            prev >= totalSlides - 1 ? 0 : prev + 1
        );
    }, [totalSlides]);

    /** Navigate to the previous slide; cycles to last slide if at the beginning */
    const prevSlide = useCallback(() => {
        setCurrentSlide((prev) =>
            prev <= 0 ? totalSlides - 1 : prev - 1
        );
    }, [totalSlides]);

    // -----------------------------
    // Return state and functions
    // -----------------------------

    return {
        // API data
        movies: initialMovies,

        // Slider state
        currentSlide,
        totalSlides,

        // Navigation functions
        nextSlide,
        prevSlide,
    };
};
