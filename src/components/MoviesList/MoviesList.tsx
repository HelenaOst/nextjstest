'use client'

import type {IMovie} from "@/models/IMovie";
import type {IGenre} from "@/models/IGenre";
import "./MoviesList.css";
import MovieListCard from "@/components/MovieListCard/MovieListCard";
import {Pagination} from "@/components/Pagination/Pagination";

// MoviesList Component Props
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