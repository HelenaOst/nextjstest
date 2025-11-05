'use client'

import './PosterPreview.css'
import { getImageUrl } from "@/constants/apiUrls";
import Image from "next/image";

/**
 * PosterPreview component
 * -----------------------
 * A reusable component for displaying movie posters with adaptive image sizes.
 *
 * - Integrates with TMDB image URLs through a utility helper (`getImageUrl`).
 * - Supports configurable sizes and optional interactivity.
 * - Uses Next.js <Image> for optimized image loading.
 * - Fully accessible via keyboard (Enter / Space) when clickable.
 */
interface IPosterPreviewProps {
    /** Relative or absolute path to the poster image */
    posterPath: string | null;

    /** Image size preset (default: 'w500') */
    size?: 'w200' | 'w300' | 'w400' | 'w500' | 'original';

    /** Alternative text for accessibility (default: 'Movie poster') */
    alt?: string;

    /** Optional additional CSS classes for layout customization */
    className?: string;

    /** Callback executed when poster is clicked */
    onClick?: () => void;

    /** Enables click and keyboard interaction (default: false) */
    isClickable?: boolean;

    /** If true, image is prioritized for preloading (improves LCP) */
    priority?: boolean;
}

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
     * Predefined map of image dimensions corresponding to TMDB size presets.
     * Ensures consistent aspect ratios and prevents layout shift.
     */
    const sizeMap = {
        w200: { width: 200, height: 300 },
        w300: { width: 300, height: 450 },
        w400: { width: 400, height: 600 },
        w500: { width: 500, height: 750 },
        original: { width: 1000, height: 1500 }
    };

    /** Selected width/height pair based on the current `size` prop */
    const dimensions = sizeMap[size];

    /**
     * Handles click events if the component is interactive.
     * Calls the external onClick callback when defined.
     */
    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    /**
     * Adds keyboard accessibility support.
     * Allows users to trigger clicks with Enter or Space keys.
     */
    const handleKeyPress = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault(); // Prevent default page scroll on Space
            handleClick();
        }
    };

    return (
        /**
         * Wrapper container for the poster.
         * - Adds `poster-preview--clickable` class when interactive.
         * - Switches role and tabIndex for accessibility.
         */
        <div
            className={`poster-preview ${className} ${isClickable ? 'poster-preview--clickable' : ''}`}
            onClick={isClickable ? handleClick : undefined}
            onKeyPress={isClickable ? handleKeyPress : undefined}
            tabIndex={isClickable ? 0 : -1} // Focusable only if clickable
            role={isClickable ? "button" : "img"} // Semantics change based on interactivity
            aria-label={isClickable ? `${alt} - Click to view details` : alt}
        >
            {/**
             * Optimized Next.js Image component.
             * - Fetches from TMDB via `getImageUrl()`.
             * - Includes responsive size hints for better performance.
             */}
            <Image
                src={getImageUrl(posterPath, size)}
                alt={alt}
                className="poster-preview__image"
                width={dimensions.width}
                height={dimensions.height}
                sizes={`(max-width: 768px) 50vw, ${dimensions.width}px`} // Responsive image behavior
                priority={priority}
            />
        </div>
    );
};
