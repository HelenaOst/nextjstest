'use client'

import { useRef, useState, useEffect } from "react";
import type { IGenre } from "@/models/IGenre";
import './GenresList.css';
import { useRouter, useSearchParams } from "next/navigation";
import { getGenres } from "@/services/api.service";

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
 * - Uses client-side fetching with useEffect
 * - Uses mouse events with timeout for smoother UX
 * - Dropdown visibility is controlled by `isOpen` state
 */
export default function GenresList() {
    const [isOpen, setIsOpen] = useState(false);
    const [genres, setGenres] = useState<IGenre[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const timeoutRef = useRef<number | null>(null);
    const router = useRouter();
    const searchParams = useSearchParams();
    const selectedGenreId = searchParams.get('genre') || '';

    // Client-side data fetching
    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const genresData = await getGenres();
                setGenres(genresData);
            } catch (error) {
                console.error('Failed to fetch genres:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchGenres();
    }, []);

    // -----------------------------
    // Event Handlers
    // -----------------------------

    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = window.setTimeout(() => {
            setIsOpen(false);
        }, 100);
    };

    const handleGenreClick = (genreId: string) => {
        setIsOpen(false);
        const params = new URLSearchParams(searchParams.toString());
        params.set("genre", genreId);
        router.push(`/?${params.toString()}`);
    };

    // -----------------------------
    // Render
    // -----------------------------

    if (isLoading) {
        return <div className="genres-loading">Loading genres...</div>;
    }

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
                            className={`genres-item ${
                                selectedGenreId === genre.id.toString()
                                    ? 'genres-item-active'
                                    : ''
                            }`}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}