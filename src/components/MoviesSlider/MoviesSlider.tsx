'use client'

import './MoviesSlider.css'
import {PosterPreview} from "@/components/PosterPreview/PosterPreview";
import {IMovie} from "@/models/IMovie";
import {useRouter} from "next/navigation";
import {useState} from "react";

/**
 * MoviesSlider Component Props
 * @interface IMoviesSliderProps
 * @property {IMovie[]} initialMovies - Array of movies to display in the slider (typically trending/featured)
 */
interface IMoviesSliderProps {
    initialMovies: IMovie[];
}

/**
 * Movies Slider Component
 *
 * A full-width hero carousel that showcases featured/trending movies.
 * Displays movie backdrops with overlaid information and navigation controls.
 *
 * Features:
 * - Infinite loop navigation (wraps from last to first and vice versa)
 * - Smooth CSS transitions between slides
 * - Large backdrop images for visual impact
 * - Overlay with movie title, overview, and CTA button
 * - Previous/Next navigation buttons
 * - Responsive design
 *
 * Navigation behavior:
 * - Next: Advances to next slide, loops to first after last
 * - Previous: Goes to previous slide, loops to last after first
 * - Click "Open": Navigates to movie details page
 *
 * @component
 * @param {IMoviesSliderProps} props - Component props
 * @returns {JSX.Element} Rendered movies carousel slider
 *
 * @example
 * // Display top 6 trending movies
 * <MoviesSlider initialMovies={trendingMovies.slice(0, 6)} />
 *
 * @example
 * // Empty state handling
 * <MoviesSlider initialMovies={[]} />
 * // Renders: "No movies available"
 */
export const MoviesSlider = ({initialMovies}: IMoviesSliderProps) => {
    const router = useRouter();

    /**
     * Current active slide index (0-based).
     * Controls which movie is displayed in the viewport.
     *
     * @type {number}
     */
    const [currentSlide, setCurrentSlide] = useState(0);

    /**
     * Total number of slides available.
     * Used for loop/wrap calculations in navigation.
     *
     * @type {number}
     */
    const totalSlides = initialMovies.length;

    /**
     * Advances to the next slide.
     *
     * Implements infinite loop behavior: when reaching the last slide,
     * wraps around to the first slide (index 0).
     *
     * @function
     * @returns {void}
     */
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev >= totalSlides - 1 ? 0 : prev + 1));
    };

    /**
     * Goes back to the previous slide.
     *
     * Implements infinite loop behavior: when at the first slide,
     * wraps around to the last slide.
     *
     * @function
     * @returns {void}
     */
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev <= 0 ? totalSlides - 1 : prev - 1));
    };

    /**
     * Navigates to the detailed movie page.
     *
     * Triggered when user clicks the "Open" button on a slide.
     * Uses Next.js router for client-side navigation.
     *
     * @function
     * @param {number} movieID - Unique identifier of the movie
     * @returns {void}
     */
    const handleOpenMovie = (movieID: number) => {
        router.push(`/movie/${movieID}`);
    };

    /**
     * Empty state: No movies provided.
     * Displays a placeholder message instead of rendering an empty slider.
     */
    if (!initialMovies.length) {
        return <div className="slider-empty">No movies available</div>;
    }

    return (
        <div className="slider-container">
            <div className="slider-wrapper">
                {/*
                  Slider track: Horizontal container for all slides.
                  translateX moves the entire track left/right to show different slides.
                  Each slide occupies 100% width, so -100% shows the next slide.
                */}
                <div
                    className="slider-track"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {initialMovies.map((movie) => (
                        <div key={movie.id} className="slide">
                            <div className="slide-content">
                                {/*
                                  Movie backdrop image (wide format).
                                  Uses 'original' size for maximum quality on hero display.
                                */}
                                <PosterPreview
                                    posterPath={movie.backdrop_path}
                                    size="original"
                                    alt={movie.title}
                                    className="slide-poster"
                                />

                                {/*
                                  Information overlay: Darkened gradient with text.
                                  Contains title, synopsis, and action button.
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

            {/*
              Navigation controls: Previous/Next buttons.
              Positioned absolutely on left/right edges of the slider.
            */}
            <button className="slider-btn prev" onClick={prevSlide} aria-label="Previous slide">
                ‹
            </button>
            <button className="slider-btn next" onClick={nextSlide} aria-label="Next slide">
                ›
            </button>
        </div>
    );
};