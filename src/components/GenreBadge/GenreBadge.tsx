'use client'

import "./GenreBadge.css";
import {useRouter, useSearchParams} from "next/navigation";

interface IGenreBadgeProps {
    genre: {
        id: number;
        name: string;
    };
    onClick?: (genreId: number) => void;
    isClickable?: boolean;
}

export const GenreBadge = ({
                                                     genre,
                                                     onClick,
                                                     isClickable = true
                                                 }:IGenreBadgeProps) => {
    const router = useRouter()
    const searchParams = useSearchParams()

    // -----------------------------
    // Event Handlers
    // -----------------------------
    const handleClick = () => {
        if (!isClickable) return;

        if (onClick) {
            onClick(genre.id);
        } else {
           const params = new URLSearchParams(searchParams.toString())
            params.set('genre', genre.id.toString())
            params.set('page', '1')
            //скидаємо пошук при виборі жанру
            params.delete('search')

            // Навігація з оновленими параметрами
            router.push(`/?${params.toString()}`)
        }
    };

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <button
            type="button"
            className={`genre-badge ${isClickable ? "genre-badge--clickable" : ""}`}
            onClick={handleClick}
            disabled={!isClickable}
            aria-label={`Filter movies by ${genre.name} genre`}
        >
            {genre.name}
        </button>
    );
};