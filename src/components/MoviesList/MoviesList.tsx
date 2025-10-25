import MovieCardComponent from "../MovieListCard/MovieListCard.tsx";
import { useMoviesFilter } from "../../app/hooks/useMoviesFilter.ts";
import { useQuery } from "@tanstack/react-query";
import { getGenres } from "../../services/api.service.ts";
import type { IMovie } from "../../models/IMovie.ts";
import type { IGenre } from "../../models/IGenre.ts";
import "./MoviesList.css";
import { Pagination } from "../Pagination/Pagination.tsx";

// -----------------------------
// MoviesList
// -----------------------------

/**
 * Responsibilities:
 * - Displays a grid of movies according to the active filter (all, search, or genre)
 * - Fetches genre data to display the current genre name
 * - Handles loading, error, and empty states for better UX
 * - Provides pagination for long result lists
 *
 * Technical Notes:
 * - Uses `useMoviesFilter` custom hook to handle movie fetching, pagination, and filters
 * - Uses React Query (`useQuery`) to cache genre data for performance
 * - Gracefully handles empty search results and API errors
 * - Automatically updates when filters or pages change
 *
 * UI Structure:
 * - Header section showing filter info (search term or genre)
 * - Movies grid (uses MovieCardComponent for each movie)
 * - Pagination (uses Pagination)
 */
const MoviesList = () => {
    // -----------------------------
    // Filtered movies data from hook
    // -----------------------------
    const {
        data,
        totalPages,
        totalResults,
        isLoading,
        error,
        isError,
        refetch,
        currentFilter,
        filterValue,
        currentPage,
        handlePageChange,
    } = useMoviesFilter();

    // -----------------------------
    // Genres data (cached with React Query)
    // -----------------------------
    const { data: genresData } = useQuery<IGenre[]>({
        queryKey: ['genres'],
        queryFn: getGenres,
        staleTime: 5 * 60 * 1000, // cache for 5 minutes
    });

    // Map genre ID to its name
    const genreName = genresData?.find(g => g.id === Number(filterValue))?.name;

    // -----------------------------
    // Loading state
    // -----------------------------
    if (isLoading) {
        return <div>Info is loading...</div>;
    }

    // -----------------------------
    // Error state
    // -----------------------------
    if (isError || !data) {
        return (
            <div className="error-state">
                <h2>Something went wrong!</h2>
                <p>{error?.message || 'Failed to load movies'}</p>
                <button onClick={() => refetch()}>🔄 Try again</button>
            </div>
        );
    }

    // -----------------------------
    // Movie data
    // -----------------------------
    const movies: IMovie[] = data;

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <div className="movies-list-container">
            {/* Filter info section */}
            {currentFilter !== 'all' && (
                <div className="filter-info">
                    {currentFilter === 'search' && (
                        <h3>
                            Found {totalResults} movies for <span>"{filterValue}"</span>
                        </h3>
                    )}
                    {currentFilter === 'genre' && (
                        <h3>{genreName || "Unknown"}</h3>
                    )}
                </div>
            )}

            {/* Movies grid */}
            <div className="movies-grid">
                {movies.length === 0 ? (
                    <div className="no-results">
                        <h3>Nothing was found</h3>
                        {currentFilter === 'search' && (
                            <p>Try to change the search query!</p>
                        )}
                    </div>
                ) : (
                    movies.map((movie) => (
                        <MovieCardComponent key={movie.id} movie={movie} />
                    ))
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    );
};

export default MoviesList;
