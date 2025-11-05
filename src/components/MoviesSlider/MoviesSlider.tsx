'use client'

import './MoviesSlider.css'
import { PosterPreview } from "@/components/PosterPreview/PosterPreview";
import { IMovie } from "@/models/IMovie";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface IMoviesSliderProps {
    /** Initial list of movies to display inside the slider */
    initialMovies: IMovie[];
}

/**
 * MoviesSlider Component
 *
 * Displays a horizontal slider with movie backdrops, titles, and descriptions.
 * Allows manual navigation through slides and redirection to the movie details page.
 */
export const MoviesSlider = ({ initialMovies }: IMoviesSliderProps) => {
    const router = useRouter();

    /** Index of the currently active slide */
    const [currentSlide, setCurrentSlide] = useState(0);

    /** Total number of available slides (equal to the number of movies) */
    const totalSlides = initialMovies.length;

    /**
     * Move to the next slide in the slider.
     * When reaching the last slide, wraps back to the first one.
     */
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev >= totalSlides - 1 ? 0 : prev + 1));
    };

    /**
     * Move to the previous slide in the slider.
     * When at the first slide, wraps back to the last one.
     */
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev <= 0 ? totalSlides - 1 : prev - 1));
    };

    /**
     * Handle navigation to the selected movie’s detail page.
     * Invoked when the user clicks the “Open” button.
     */
    const handleOpenMovie = (movieID: number) => {
        router.push(`/movie/${movieID}`);
    };

    /** Render a placeholder if the movie list is empty */
    if (!initialMovies.length) {
        return <div className="slider-empty">No movies available</div>;
    }

    return (
        <div className="slider-container">
            <div className="slider-wrapper">
                {/**
                 * Main slider track.
                 * Translates horizontally depending on the current slide index.
                 */}
                <div
                    className="slider-track"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {initialMovies.map((movie) => (
                        <div key={movie.id} className="slide">
                            <div className="slide-content">

                                {/**
                                 * Movie backdrop image (wide horizontal format).
                                 * Uses “original” TMDB size for best visual quality.
                                 */}
                                <PosterPreview
                                    posterPath={movie.backdrop_path}
                                    size="original"
                                    alt={movie.title}
                                    className="slide-poster"
                                />

                                {/**
                                 * Text block overlay placed above the backdrop.
                                 * Displays movie title, short description, and navigation button.
                                 */}
                                <div className="slide-info">
                                    <h3 className="slide-title">{movie.title}</h3>
                                    <p className="slide-overview">{movie.overview}</p>
                                    <button
                                        className="slide-open-btn"
                                        onClick={() => handleOpenMovie(movie.id)}
                                    >
                                        Open
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/**
             * Navigation buttons.
             * Positioned on the sides of the slider for manual control.
             */}
            <button
                className="slider-btn prev"
                onClick={prevSlide}
                aria-label="Previous slide"
            >
                ‹
            </button>

            <button
                className="slider-btn next"
                onClick={nextSlide}
                aria-label="Next slide"
            >
                ›
            </button>
        </div>
    );
};
