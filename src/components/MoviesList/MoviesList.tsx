'use client'

import type {IMovie} from "../../models/IMovie.ts";
import type {IGenre} from "../../models/IGenre.ts";
import "./MoviesList.css";
import MovieListCard from "@/components/MovieListCard/MovieListCard";
import {Pagination} from "@/components/Pagination/Pagination";

interface IMoviesListProps {
    movies: IMovie[];
    totalPages: number;
    totalResults: number;
    currentFilter: 'all' | 'search' | 'genre';
    filterValue: string;
    currentPage: number;
    genres: IGenre[];
}

// -----------------------------
// MoviesList
// -----------------------------

/**
 * Responsibilities:

 *
 * Technical Notes:

 *
 * UI Structure:

 */
const MoviesList = ({
    movies,
    totalPages,
    totalResults,
    currentFilter,
    filterValue,
    currentPage,
    genres
                    }:IMoviesListProps) => {

    // Map genre ID to its name
    const genreName = genres.find(g => g.id === Number(filterValue))?.name;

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
                            Found {totalResults} movies for <span>{filterValue}</span>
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
                        <MovieListCard key={movie.id} movie={movie} />
                    ))
                )}
            </div>

            {/* Pagination */}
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

