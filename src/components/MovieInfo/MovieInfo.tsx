import {type FC, useMemo} from "react";
import { useNavigate, useParams } from "react-router";
import { useMovieDetails } from "../../app/hooks/useMovieDetails.ts";
import { useMovieTrailers } from "../../app/hooks/useMovieTrailers.ts";
import "./MovieInfo.css";
import { StarsRating } from "../StarsRating/StarsRating.tsx";
import { GenreBadge } from "../GenreBadge/GenreBadge.tsx";
import { PosterPreview } from "../PosterPreview/PosterPreview.tsx";

// -----------------------------
// MovieInfo
// -----------------------------

/**
 * Responsibilities:
 * - Fetches and displays detailed info for a single movie
 * - Displays movie poster, title, tagline, rating, metadata, genres, overview
 * - Fetches and embeds trailer from YouTube (if available)
 * - Handles navigation back and genre-based filtering
 *
 * Notes:
 * - Uses `useParams` to get movie ID from URL
 * - Redirects to home page if no ID is provided
 * - Uses react-query hooks for fetching movie details and trailers
 * - Implements retry and error handling with refetch
 * - Rating is visualized with StarsRating component
 * - Duration is formatted in hours + minutes
 * - Genres are clickable to navigate to filtered movie lists
 * - Trailer section shows loader, error, or iframe
 * - Uses PosterPreview for consistent poster display
 */
export const MovieInfo: FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // -----------------------------
    // Data fetching
    // -----------------------------
    const {
        data: movie,
        isLoading,
        isError,
        error,
        refetch
    } = useMovieDetails(id || '');

    const { data: trailerData, isLoading: trailerLoading, isError: trailersError } = useMovieTrailers(id || '');
    const youtubeTrailer = useMemo(() =>
            trailerData?.results.find(v => v.site === 'YouTube' && v.type === 'Trailer'),
        [trailerData]);


    // -----------------------------
    // Redirect if no movie ID
    // -----------------------------
    if (!id) {
        navigate('/');
        return <div>Redirecting...</div>;
    }

    // -----------------------------
    // Loading and error states
    // -----------------------------
    if (isLoading) return <div>🎬 Info is loading...</div>;

    if (isError || !movie) {
        return (
            <div>
                <h2>Something went wrong!</h2>
                <p>{error?.message || 'Failed to load movie info'}</p>
                <button onClick={() => refetch()}>🔄 Try again</button>
                <button onClick={() => navigate('/')}>← Go back</button>
            </div>
        );
    }

    // -----------------------------
    // Event Handlers
    // -----------------------------
    /**
     * Navigate to homepage with genre filter applied
     */
    const handleGenreClick = (genreId: number) => {
        navigate(`/?genre=${genreId}&page=1`);
    };

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <div className="movie-detail-container">
            {/* Movie poster and back button */}
            <div className="movie-poster">
                <PosterPreview
                    posterPath={movie.poster_path}
                    size="w500"
                    alt={movie.title}
                    className="movie-detail__poster"
                />
                <div className="actions">
                    <button onClick={() => navigate('/')}>← Go back</button>
                </div>
            </div>

            {/* Movie main info */}
            <div className="movie-info">
                <h1>{movie.title}</h1>
                {movie.tagline && <p className="tagline">"{movie.tagline}"</p>}

                {/* Rating using StarsRating component */}
                <StarsRating
                    rating={movie.vote_average}
                    voteCount={movie.vote_count}
                />

                {/* Metadata */}
                <div className="movie-meta">
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">📅</span>
                        <span>Release year: <span className="movie-meta-text">{new Date(movie.release_date).getFullYear()}</span></span>
                    </div>
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">⏱️</span>
                        <span>Duration: <span className="movie-meta-text">{Math.floor(movie.runtime / 60)}hrs {movie.runtime % 60} min</span></span>
                    </div>
                    <div className="movie-meta-item">
                        <span className="movie-meta-icon">🌍</span>
                        <span>Country: <span className="movie-meta-text">{movie.production_countries?.[0]?.name || 'N/A'}</span></span>
                    </div>
                </div>

                {/* Genres - Replaced with GenreBadge for consistent styling and behavior */}
                <div className="genres">
                    {movie.genres.map(genre => (
                        <GenreBadge
                            key={genre.id}
                            genre={genre}
                            onClick={handleGenreClick}
                            isClickable={true}
                        />
                    ))}
                </div>

                {/* Overview */}
                <div className="overview">
                    <h3>Overview</h3>
                    <p>{movie.overview}</p>
                </div>

                {/* Trailer section */}
                <div className="trailer-section">
                    <h3>🎬 Trailer</h3>
                    {trailerLoading && <p>Loading trailer...</p>}
                    {trailersError && <p>Failed to load trailer</p>}
                    {youtubeTrailer ? (
                        <iframe
                            width="560"
                            height="315"
                            src={`https://www.youtube.com/embed/${youtubeTrailer.key}`}
                            title={youtubeTrailer.name}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        !trailerLoading && <p>No trailer available</p>
                    )}
                </div>
            </div>
        </div>
    );
};