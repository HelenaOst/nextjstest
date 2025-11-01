'use client'

import type {IMovie} from "../../models/IMovie.ts";
import type {IGenre} from "../../models/IGenre.ts";
import "./MoviesList.css";
import MovieListCard from "@/components/MovieListCard/MovieListCard";
import {Pagination} from "@/components/Pagination/Pagination";

/**
 * MoviesList Component Props
 * @interface IMoviesListProps
 * @property {IMovie[]} movies - Array of movie objects to display
 * @property {number} totalPages - Total number of pages available for pagination
 * @property {number} totalResults - Total count of movies matching the current filter
 * @property {'all' | 'search' | 'genre'} currentFilter - Active filter type
 * @property {string} filterValue - Current filter value (search query or genre ID)
 * @property {number} currentPage - Current active page number (1-indexed)
 * @property {IGenre[]} genres - Array of all available genres (for name lookup)
 */
interface IMoviesListProps {
    movies: IMovie[];
    totalPages: number;
    totalResults: number;
    currentFilter: 'all' | 'search' | 'genre';
    filterValue: string;
    currentPage: number;
    genres: IGenre[];
}

/**
 * Movies List Component
 *
 * Main grid display for movies with pagination and filter information.
 * Adapts its header and messaging based on the active filter (all/search/genre).
 *
 * Display modes:
 * - All movies: Shows grid without filter header
 * - Search results: Displays search query and result count
 * - Genre filter: Shows genre name as header
 *
 * Features:
 * - Responsive grid layout (adjusts columns based on viewport)
 * - Empty state with contextual messaging
 * - Pagination for large result sets (hidden if only 1 page)
 * - Genre name resolution from ID
 *
 * @component
 * @param {IMoviesListProps} props - Component props
 * @returns {JSX.Element} Rendered movies grid with pagination
 *
 * @example
 * // All movies (no filter)
 * <MoviesList
 *   movies={allMovies}
 *   currentFilter="all"
 *   filterValue=""
 *   currentPage={1}
 *   totalPages={50}
 *   totalResults={1000}
 *   genres={genres}
 * />
 *
 * @example
 * // Search results
 * <MoviesList
 *   movies={searchResults}
 *   currentFilter="search"
 *   filterValue="inception"
 *   currentPage={1}
 *   totalPages={3}
 *   totalResults={52}
 *   genres={genres}
 * />
 *
 * @example
 * // Genre filtered
 * <MoviesList
 *   movies={actionMovies}
 *   currentFilter="genre"
 *   filterValue="28"
 *   currentPage={2}
 *   totalPages={15}
 *   totalResults={298}
 *   genres={genres}
 * />
 */
const MoviesList = ({
                        movies,
                        totalPages,
                        totalResults,
                        currentFilter,
                        filterValue,
                        currentPage,
                        genres
                    }: IMoviesListProps) => {
    /**
     * Resolves genre ID to human-readable name.
     *
     * Looks up the genre name from the genres array using the filterValue
     * (which contains genre ID when currentFilter === 'genre').
     *
     * @type {string | undefined}
     */
    const genreName = genres.find(g => g.id === Number(filterValue))?.name;

    return (
        <div className="movies-list-container">
            {/*
              Filter information header.
              Only displayed when a filter is active (not showing all movies).
            */}
            {currentFilter !== 'all' && (
                <div className="filter-info">
                    {/* Search mode: Show query and result count */}
                    {currentFilter === 'search' && (
                        <h3>
                            Found {totalResults} movies for <span>{filterValue}</span>
                        </h3>
                    )}

                    {/* Genre mode: Show genre name as title */}
                    {currentFilter === 'genre' && (
                        <h3>{genreName || "Unknown"}</h3>
                    )}
                </div>
            )}

            {/*
              Movies grid: Responsive layout with movie cards.
              Shows empty state if no results found.
            */}
            <div className="movies-grid">
                {movies.length === 0 ? (
                    /*
                      Empty state: No results found.
                      Provides contextual help for search queries.
                    */
                    <div className="no-results">
                        <h3>Nothing was found</h3>
                        {currentFilter === 'search' && (
                            <p>Try to change the search query!</p>
                        )}
                    </div>
                ) : (
                    /* Render movie cards in grid layout */
                    movies.map((movie) => (
                        <MovieListCard key={movie.id} movie={movie} />
                    ))
                )}
            </div>

            {/*
              Pagination controls.
              Only displayed when there are multiple pages (> 1).
              Allows navigation through large result sets.
            */}
            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                />
            )}
        </div>
    );
};

export default MoviesList;