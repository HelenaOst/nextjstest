// -----------------------------
// Base API URLs configuration
// -----------------------------

/**
 * Centralized configuration of TMDB base URLs.
 *
 * Contains root API endpoint and image CDN path used
 * throughout the application.
 */
export const API_URLS = {
    /** Root endpoint for all TMDB API requests */
    BASE: 'https://api.themoviedb.org/3',

    /** Base path for fetching movie images and posters */
    IMAGES: 'https://image.tmdb.org/t/p',
} as const;


// -----------------------------
// TMDB API Endpoints
// -----------------------------

/**
 * Predefined TMDB API endpoint paths.
 *
 * Functions are used for dynamic endpoints requiring parameters
 * (e.g., movie ID).
 */
export const ENDPOINTS = {
    /** Fetch a list of movies with optional filters (genre, sort, etc.) */
    DISCOVER_MOVIES: '/discover/movie',

    /** Search movies by keyword or phrase */
    SEARCH_MOVIES: '/search/movie',

    /** Fetch all available movie genres */
    GENRES: '/genre/movie/list',

    /** Get detailed information for a specific movie */
    MOVIE_DETAILS: (movieId: string | number) => `/movie/${movieId}`,

    /** Retrieve trending movies of the current day */
    TRENDING_MOVIES: '/trending/movie/day',

    /** Fetch available trailers or videos for a given movie */
    MOVIE_TRAILERS: (movieId: string | number) => `/movie/${movieId}/videos`,
} as const;


// -----------------------------
// Image URL builder helper
// -----------------------------

/**
 * Builds a full image URL from TMDB image path.
 *
 * Automatically falls back to a local placeholder image if path is missing.
 *
 */
export const getImageUrl = (path: string | null, size = 'w500') => {
    if (!path) return '/posterNotFound.jpg';
    return `${API_URLS.IMAGES}/${size}${path}`;
};
