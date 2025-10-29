'use client'

import './MoviesSlider.css'
import {PosterPreview} from "@/components/PosterPreview/PosterPreview";
import {IMovie} from "@/models/IMovie";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";

// -----------------------------
// MoviesSlider
// -----------------------------

/**
 * Responsibilities:
 * - Displays a horizontal slider of trending movies (max 6 from API)
 * - Uses `useMoviesSlider` hook to fetch movies and handle slider state
 * - Supports navigation between slides
 * - Allows opening the movie detail page via "Open" button
 *
 * Notes:
 * - Slider works with a transform-based carousel
 * - Handles loading and error states gracefully
 * - Uses backdrop image of movie for visual impact via PosterPreview
 */
interface IMoviesSliderProps {
    initialMovies: IMovie[];
}

// -----------------------------
// MoviesSlider Component
// -----------------------------

export const MoviesSlider = ({initialMovies}: IMoviesSliderProps) => {
    const router = useRouter();
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = initialMovies.length;

    // -----------------------------
    // Navigation functions
    // -----------------------------
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev >= totalSlides - 1? 0: prev + 1))
    }
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev <= 0 ? totalSlides - 1 : prev - 1))
    }

    const handleOpenMovie = (movieID: number) => {
        router.push(`/movie/${movieID}`);
    }

    //Автоматично перемикає слайди кожні 5 секунд
    useEffect(() => {
        const interval = setInterval(
            nextSlide,
            5000
        )
        // Спрацює коли компонент демонтується або totalSlides зміниться
        return () => clearInterval(interval)
    }, [totalSlides])

    // -----------------------------
    // Edge cases
    // -----------------------------
    if (!initialMovies.length) {
        return <div className="slider-empty">No movies available</div>
    }



    // -----------------------------
    // Render slider
    // -----------------------------

    return (
        <div className="slider-container">
            <div className="slider-wrapper">
                {/* Slider track moves horizontally based on currentSlide */}
                <div className="slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                    {initialMovies.map((movie) => (
                        <div key={movie.id} className="slide">
                            <div className="slide-content">
                                {/* Movie backdrop using PosterPreview */}
                                <PosterPreview
                                    posterPath={movie.backdrop_path}
                                    size="original"
                                    alt={movie.title}
                                    className="slide-poster"
                                />
                                {/* Movie info overlay */}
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

            {/* Slider navigation buttons */}
            <button className="slider-btn prev" onClick={prevSlide}>‹</button>
            <button className="slider-btn next" onClick={nextSlide}>›</button>
        </div>
    );
};