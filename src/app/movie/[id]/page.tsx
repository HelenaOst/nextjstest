import {MovieInfo} from "@/components/MovieInfo/MovieInfo";
import {getMovieDetails, getTrailers} from "@/services/api.service";
import {notFound} from "next/navigation";

/**
 * Movie Details Page Component
 *
 * Server-side page component that fetches and displays detailed information
 * about a specific movie, including its metadata and trailer.
 *
 * Data fetching strategy:
 * - Fetches movie details and trailers in parallel using Promise.all
 * - Filters trailers to find official YouTube trailer
 * - Handles errors gracefully by triggering Next.js 404 page
 *
 * @component
 * @async
 * @param {Object} props - Component props
 * @param {Promise<Object>} props.params - Dynamic route parameters (Next.js 15+ async params)
 * @param {string} props.params.id - Movie ID from URL path (e.g., /movie/[id])
 * @returns {Promise<JSX.Element>} Rendered movie details page
 * @throws {Error} Triggers Next.js notFound() on fetch failure or invalid movie ID
 *
 * @example
 * // Route: /movie/550 (Fight Club)
 * // Automatically receives params.id = "550"
 * <MovieInfoPage params={Promise.resolve({ id: "550" })} />
 *
 * @remarks
 * - Server component (no 'use client') - renders on server for SEO
 * - Uses Next.js notFound() for automatic 404 error pages
 * - Parallel data fetching optimizes load time
 * - Filters for YouTube trailers specifically to ensure compatibility
 */
const MovieInfoPage = async ({params}:{params: Promise<{id: string}>}) => {
    // Await and extract movie ID from dynamic route parameters
    const {id} = await params;

    try {
        /**
         * Parallel data fetching for optimal performance.
         *
         * Fetches:
         * 1. Movie details (title, overview, rating, release date, etc.)
         * 2. Available trailers (videos) for the movie
         *
         * @type {[MovieDetails, TrailersResponse]}
         */
        const [movie, trailerData] = await Promise.all([
            getMovieDetails(id),
            getTrailers(id)
        ]);

        /**
         * Extract the official YouTube trailer from available videos.
         *
         * Filtering criteria:
         * - Platform: YouTube (most widely supported)
         * - Type: Trailer (not teaser, clip, featurette, etc.)
         *
         * @type {Trailer | undefined}
         */
        const youtubeTrailer = trailerData?.results.find(
            v => v.site === 'YouTube' && v.type === 'Trailer'
        );

        return <MovieInfo movie={movie} trailer={youtubeTrailer}/>;
    } catch (error) {
        /**
         * Error handling for failed data fetching.
         *
         * Possible causes:
         * - Invalid movie ID (non-existent movie)
         * - API request failure (network issues, rate limits)
         * - Malformed response data
         *
         * Triggers Next.js built-in 404 page for better UX.
         */
        console.error('Error fetching movie details:', error);
        notFound();
    }
};

export default MovieInfoPage;