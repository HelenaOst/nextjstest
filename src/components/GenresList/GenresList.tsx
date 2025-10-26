'use client'

import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router";
import { getGenres } from "../../services/api.service.ts";
import type { IGenre } from "../../models/IGenre.ts";
import './GenresList.css';


// -----------------------------
// GenresList
// -----------------------------

/**
 * Responsibilities:
 * - Fetches movie genres from TMDB API
 * - Displays a dropdown menu of genres
 * - Highlights currently selected genre from URL params
 * - Handles hover open/close with a small delay
 * - Updates URL query params when a genre is clicked
 *
 * Notes:
 * - Uses react-query for fetching genres with caching (staleTime 5min)
 * - Uses mouse events with timeout for smoother UX
 * - Dropdown visibility is controlled by `isOpen` state
 */
const GenresList = () => {
    const [isOpen, setIsOpen] = useState(false); // Dropdown visibility
    const timeoutRef = useRef<number | null>(null); // Ref for delayed closing
    const navigate = useNavigate(); // Router navigation
    const [searchParams] = useSearchParams(); // Read URL query params

    // Fetch genres from API
    const { data: genres, isLoading, isError } = useQuery({
        queryKey: ['genres'],
        queryFn: getGenres,
        staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    });

    // Get currently selected genre from URL
    const selectedGenreId = searchParams.get('genre') || '';

    // Show loading or error states
    if (isLoading) return <div className="genres-loading">Loading genres...</div>;
    if (isError) return <div className="genres-error">Error loading genres</div>;

    // -----------------------------
    // Event Handlers
    // -----------------------------

    /** Open dropdown immediately on hover */
    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsOpen(true);
    };

    /** Close dropdown with a small delay for smoother UX */
    const handleMouseLeave = () => {
        timeoutRef.current = window.setTimeout(() => {
            setIsOpen(false);
        }, 100);
    };

    /** Handle click on genre: close dropdown and update URL */
    const handleGenreClick = (genreId: string) => {
        setIsOpen(false);
        navigate(`/?genre=${genreId}`);
    };

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <div
            className="genres-menu"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button className="genres-button">Genres</button>

            {isOpen && (
                <div className="genres-dropdown">
                    {genres?.map((genre: IGenre) => (
                        <button
                            key={genre.id}
                            onClick={() => handleGenreClick(genre.id.toString())}
                            className={`genres-item ${selectedGenreId === genre.id.toString() ? 'genres-item-active' : ''}`}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default GenresList;
