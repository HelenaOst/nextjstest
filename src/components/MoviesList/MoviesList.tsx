'use client'

import type { IMovie } from "@/models/IMovie";
import type { IGenre } from "@/models/IGenre";
import "./MoviesList.css";
import MovieListCard from "@/components/MovieListCard/MovieListCard";
import { Pagination } from "@/components/Pagination/Pagination";

interface IMoviesListProps {
    /** Array of movies to be displayed */
    movies: IMovie[];
    /** Total number of pages available for pagination */
    totalPages: number;
    /** Total number of movies found according to the current filter */
    totalResults: number;
    /** Current filter type: all movies, search results, or genre filter */
    currentFilter: 'all' | 'search' | 'genre';
    /** Value used in filtering (search query or genre ID) */
    filterValue: string;
    /** Currently active page number */
    currentPage: number;
    /** List of all genres for lookup and display */
    genres: IGenre[];
}

/**
 * MoviesList Component
 *
 * Renders a list of movie cards with optional filter information
 * and pagination controls. Supports three display modes:
 * - all movies
 * - search results
 * - genre-based filtering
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
     * Retrieve the genre name by its ID.
     * Used when displaying movies filtered by genre.
     */
    const genreName = genres.find(g => g.id === Number(filterValue))?.name;

    return (
        <div className="movies-list-container">

            {/**
             * Header section displaying active filter information.
             * Shown only in "search" or "genre" filter modes.
             */}
            {currentFilter !== 'all' && (
                <div className="filter-info">

                    {/** Search mode: shows total found movies and the query term */}
                    {currentFilter === 'search' && (
                        <h3>
                            Found {totalResults} movies for <span>{filterValue}</span>
                        </h3>
                    )}

                    {/** Genre mode: shows current genre name */}
                    {currentFilter === 'genre' && (
                        <h3>{genreName || "Unknown"}</h3>
                    )}
                </div>
            )}

            {/**
             * Main grid layout displaying movie cards.
             * If no movies are found — shows a friendly message.
             */}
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
                        <MovieListCard key={movie.id} movie={movie} />
                    ))
                )}
            </div>

            {/**
             * Pagination section.
             * Displayed only if multiple pages of results are available.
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
