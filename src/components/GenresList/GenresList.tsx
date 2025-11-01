'use client'

import type {IGenre} from "@/models/IGenre";
import './GenresList.css';
import {useRouter, useSearchParams} from "next/navigation";

// -----------------------------
// GenresList Component
// -----------------------------

/**
 * Flexible genres filter panel with wrap layout
 *
 * Responsibilities:
 * - Displays "All Movies" button to clear filters
 * - Shows available genres as interactive filter chips
 * - Automatically wraps to multiple lines on small screens
 * - Provides intuitive genre-based filtering
 * - Maintains clean, modern appearance without scrolling
 *
 * Behavior:
 * - "All Movies" button clears genre filters
 * - Genre chips toggle filter state on click
 * - Active genre is visually highlighted
 * - Layout adapts gracefully to all screen sizes
 *
 * @component
 * @param {Object} props - Component properties
 * @param {IGenre[]} props.genres - Array of genre objects
 * @param {string} props.selectedGenreId - Currently active genre ID
 */
interface IGenrePanelProps {
    genres: IGenre[];
    selectedGenreId: string;
}

export default function GenresList({genres, selectedGenreId}: IGenrePanelProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleGenreClick = (genreId: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (genreId === selectedGenreId) {
            params.delete("genre");
        } else {
            params.set("genre", genreId);
            params.delete("search");
            params.set("page", "1");
        }

        router.push(`/?${params.toString()}`);
    };

    const handleAllClick = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("genre");
        params.delete("search");
        router.push(`/?${params.toString()}`);
    };

    const getGenreClassName = (genreName: string, genreId: string) => {
        const baseClass = `genre-chip ${selectedGenreId === genreId ? 'genre-chip-active' : ''}`;

        if (genreName.length > 12) {
            return `${baseClass} genre-chip-long`;
        }

        return baseClass;
    };

    return (
        <div className="genres-panel">
            <div className="genres-scroll-container">
                <div className="genres-list">
                    {/* Кнопка "All Movies" - завжди перша */}
                    <button
                        onClick={handleAllClick}
                        className={`genre-chip genre-chip-all ${
                            !selectedGenreId ? 'genre-chip-active' : ''
                        }`}
                        aria-pressed={!selectedGenreId}
                        aria-label="Show all movies"
                    >
                        All Movies
                    </button>

                    {/* Список жанрів з автоматичним переносом */}
                    {genres.map((genre) => (
                        <button
                            key={genre.id}
                            onClick={() => handleGenreClick(genre.id.toString())}
                            className={getGenreClassName(genre.name, genre.id.toString())}
                            data-genre={genre.name}
                            aria-pressed={selectedGenreId === genre.id.toString()}
                            aria-label={`Filter by ${genre.name} genre`}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}