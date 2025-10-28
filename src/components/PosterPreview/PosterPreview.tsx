'use client'

import './PosterPreview.css'
import {getImageUrl} from "@/constants/apiUrls";
import Image from "next/image";

// -----------------------------
// Props Interface
// -----------------------------
interface IPosterPreviewProps {
    /** TMDB image path (e.g., "/abc123.jpg") */
    posterPath: string | null;
    /** Image size from TMDB (default: 'w500') */
    size?: 'w200' | 'w300' | 'w400' | 'w500' | 'original';
    /** Alt text for accessibility */
    alt?: string;
    /** Additional CSS classes */
    className?: string;
    /** Click handler */
    onClick?: () => void;
    /** Whether poster is clickable */
    isClickable?: boolean;
    priority?: boolean
}

// -----------------------------
// PosterPreview
// -----------------------------

/**
 * Responsibilities:
 * - Displays movie poster with proper sizing and fallback
 * - Handles missing poster paths with default image
 * - Provides consistent poster styling across the app
 * - Supports different sizes for various contexts
 *
 * Props:
 * - posterPath: TMDB image path or null
 * - size: image resolution (w200-w500, original)
 * - alt: accessible alt text
 * - className: additional styling
 * - onClick: click handler for interactive posters
 * - isClickable: visual feedback for clickable posters
 */
export const PosterPreview = ({
                                  posterPath,
                                  size = 'w500',
                                  alt = "Movie poster",
                                  className = '',
                                  onClick,
                                  isClickable = false,
                                  priority = false
                              }: IPosterPreviewProps) => {

    // Size mapping для Next.js Image
    const sizeMap = {
        w200: {width: 200, height: 300},
        w300: {width: 300, height: 450},
        w400: {width: 400, height: 600},
        w500: {width: 500, height: 750},
        original: {width: 1000, height: 1500}
    }

    const dimensions = sizeMap[size]

    // -----------------------------
    // Event Handlers
    // -----------------------------

    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    const handleKeyPress = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleClick();
        }
    };

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <div
            className={`poster-preview ${className} ${isClickable ? 'poster-preview--clickable' : ''}`}
            onClick={isClickable ? handleClick : undefined}
            onKeyPress={isClickable ? handleKeyPress : undefined}
            tabIndex={isClickable ? 0 : -1}
            role={isClickable ? "button" : "img"}
            aria-label={isClickable ? `${alt} - Click to view details` : alt}
        >
            <Image
                src={getImageUrl(posterPath, size)}
                alt={alt}
                className="poster-preview__image"
                width={dimensions.width}
                height={dimensions.height}
                sizes={`(max-width: 768px) 50vw, ${dimensions.width}px`}
                priority={priority}
            />
        </div>
    );
};