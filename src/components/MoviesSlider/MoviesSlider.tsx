import { useMoviesSlider } from "../../app/hooks/useMoviesSlider.ts";
import { ENDPOINTS } from "../../constants/apiUrls.ts";
import './MoviesSlider.css'
import { useNavigate } from "react-router";
import { PosterPreview } from "../PosterPreview/PosterPreview.tsx";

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
export const MoviesSlider = () => {
    // -----------------------------
    // Fetch slider data and navigation state
    // -----------------------------
    const { movies, isLoading, isError, currentSlide, nextSlide, prevSlide } = useMoviesSlider();
    const navigate = useNavigate();

    // -----------------------------
    // Loading and error states
    // -----------------------------
    if (isLoading) return <div>Loading slider...</div>;
    if (isError) return <div>Error slider...</div>;

    // -----------------------------
    // Render slider
    // -----------------------------
    return (
        <div className="slider-container">
            <div className="slider-wrapper">
                {/* Slider track moves horizontally based on currentSlide */}
                <div className="slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                    {movies.map((movie) => (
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
                                        onClick={() => navigate(ENDPOINTS.MOVIE_DETAILS(movie.id))}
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