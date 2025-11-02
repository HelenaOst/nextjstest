'use client'

import './PosterPreview.css'
import {getImageUrl} from "@/constants/apiUrls";
import Image from "next/image";

// PosterPreview Component Props
interface IPosterPreviewProps {
    posterPath: string | null;
    size?: 'w200' | 'w300' | 'w400' | 'w500' | 'original';
    alt?: string;
    className?: string;
    onClick?: () => void;
    isClickable?: boolean;
    priority?: boolean;
}

/**
 * Poster Preview Component
 *
 * Optimized image component for displaying movie posters using Next.js Image.
 * Supports multiple resolution sizes, interactive states, and full accessibility.
 *
 * Features:
 * - Automatic image optimization via Next.js Image
 * - Multiple size variants (200px to original quality)
 * - Responsive sizing with srcset generation
 * - Click and keyboard interaction support
 * - ARIA attributes for accessibility
 * - Hover effects for clickable posters
 * - Priority loading for above-fold images
 * - Fallback handling for missing posters
 *
 * Size recommendations:
 * - w200: Thumbnails, mobile cards
 * - w300: Small cards, sidebar items
 * - w400: Default grid cards
 * - w500: Detail pages, featured items
 * - original: Hero sections, full-screen displays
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
    /**
     * Dimension mapping for Next.js Image component.
     *
     * Maps TMDB size strings to actual pixel dimensions.
     * Maintains standard poster aspect ratio (2:3).
     */
    const sizeMap = {
        w200: {width: 200, height: 300},
        w300: {width: 300, height: 450},
        w400: {width: 400, height: 600},
        w500: {width: 500, height: 750},
        original: {width: 1000, height: 1500}
    };

    /**
     * Selected dimensions based on requested size.
     * Used for Next.js Image width/height props.
     */
    const dimensions = sizeMap[size];

    /**
     * Handles poster click events.
     *
     * Only executes if onClick handler is provided.
     * Used for navigation to movie details or modal opens.
     */
    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    /**
     * Handles keyboard interaction for accessibility.
     *
     * Enables keyboard users to interact with clickable posters using
     * Enter or Space keys (standard button behavior).
     */
    const handleKeyPress = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault(); // Prevent page scroll on Space
            handleClick();
        }
    };

    return (
        <div
            className={`poster-preview ${className} ${isClickable ? 'poster-preview--clickable' : ''}`}
            onClick={isClickable ? handleClick : undefined}
            onKeyPress={isClickable ? handleKeyPress : undefined}
            tabIndex={isClickable ? 0 : -1} // Focusable only if interactive
            role={isClickable ? "button" : "img"} // Semantic role based on interactivity
            aria-label={isClickable ? `${alt} - Click to view details` : alt}
        >
            {/*
              Next.js optimized image component.
              - Lazy loading by default (unless priority=true)
              - Responsive srcset generation
              - Automatic blur placeholder
            */}
            <Image
                src={getImageUrl(posterPath, size)}
                alt={alt}
                className="poster-preview__image"
                width={dimensions.width}
                height={dimensions.height}
                sizes={`(max-width: 768px) 50vw, ${dimensions.width}px`} // Responsive sizing hints
                priority={priority}
            />
        </div>
    );
};