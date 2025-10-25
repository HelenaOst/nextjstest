// -----------------------------
// Base API URLs configuration
// -----------------------------
export const API_URLS = {
    /** Root endpoint for all TMDB API requests */
    BASE: 'https://api.themoviedb.org/3',

    /** Base path for fetching movie images and posters */
    IMAGES: 'https://image.tmdb.org/t/p',
} as const;


// -----------------------------
// API Endpoints
// -----------------------------
export const ENDPOINTS = {
    /** Get a list of movies with various filtering options */
    DISCOVER_MOVIES: '/discover/movie',

    /** Search for movies by keyword */
    SEARCH_MOVIES: '/search/movie',

    /** Fetch the full list of movie genres */
    GENRES: '/genre/movie/list',

    /** Get detailed information about a specific movie */
    MOVIE_DETAILS: (movieId: string | number) => `/movie/${movieId}`,

    /** Retrieve trending movies of the day */
    TRENDING_MOVIES: '/trending/movie/day',

    /** Get available video trailers for a specific movie */
    MOVIE_TRAILERS: (movieId: string | number) => `/movie/${movieId}/videos`,
} as const;


// -----------------------------
// Image URL builder
// -----------------------------
/**
 * Returns a full image URL for a movie poster or backdrop.
 *
 * @param path - Image path returned by TMDB API (e.g. `/abc123.jpg`)
 * @param size - Desired image width (e.g. `w200`, `w500`, `original`)
 * @returns Full URL to the image or a local fallback if not available
 */
export const getImageUrl = (path: string | null, size = 'w500') => {
    if (!path) return '/posterNotFound.jpg';
    return `${API_URLS.IMAGES}/${size}${path}`;
};