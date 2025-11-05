import { API_URLS, ENDPOINTS } from "@/constants/apiUrls";
import { IMovieListResponse } from "@/models/IMovieListResponse";
import { IGenreListResponse } from "@/models/IGenreListResponse";
import { IMovieDetails } from "@/models/IMovieDetails";
import { ITrailersListResponse } from "@/models/ITrailersListResponse";


// -----------------------------
// Environment configuration
// -----------------------------

const API_KEY = process.env.TMDB_API_KEY;

// Warn developer if key is missing in local environment
if (process.env.NODE_ENV === 'development' && !API_KEY) {
    console.error('❌ TMDB API Key is missing!\n');
}


// -----------------------------
// Generic TMDB Fetch Wrapper
// -----------------------------

/**
 * Unified fetch helper for TMDB API requests.
 *
 * Handles:
 *  - API key injection
 *  - Query parameter serialization
 *  - Basic error handling
 *  - Next.js ISR caching
 */
const tmdbFetch = async <T>(
    endpoint: string,
    params?: Record<string, string | number>
): Promise<T> => {

    // Guard: Ensure API key is defined
    if (!API_KEY) {
        throw new Error('TMDB API Key is not configured');
    }

    // 1. Construct full API URL
    const url = new URL(`${API_URLS.BASE}${endpoint}`);

    // 2. Append API key to query string
    url.searchParams.append('api_key', API_KEY);

    // 3. Append additional query parameters (page, genre, etc.)
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            url.searchParams.append(key, String(value));
        });
    }

    // 4. Perform fetch with Next.js caching (revalidate every hour)
    const response = await fetch(url.toString(), {
        headers: {
            accept: 'application/json',
        },
        next: { revalidate: 3600 },
    });

    // 5. Check response status
    if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.status}`);
    }

    // 6. Return parsed JSON response
    return response.json();
};


// -----------------------------
// Movie & Genre API Services
// -----------------------------

/** Fetch a paginated list of movies (Discover endpoint). */
export const getMovies = (page: number = 1) =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.DISCOVER_MOVIES, { page });

/** Fetch all available movie genres. */
export const getGenres = () =>
    tmdbFetch<IGenreListResponse>(ENDPOINTS.GENRES)
        .then(value => value.genres);

/** Fetch movies filtered by specific genre ID. */
export const getMoviesByGenre = (genreId: string, page: number = 1) =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.DISCOVER_MOVIES, { with_genres: genreId, page });

/** Fetch detailed information for a specific movie by its ID. */
export const getMovieDetails = (movieId: string) =>
    tmdbFetch<IMovieDetails>(ENDPOINTS.MOVIE_DETAILS(movieId));

/** Search movies by text query. */
export const searchMovie = (query: string, page: number = 1) =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.SEARCH_MOVIES, { query, page });

/** Fetch trending or popular movies (used for home slider). */
export const getTrendingMovies = () =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.TRENDING_MOVIES);

/** Fetch official trailers for a specific movie by its ID. */
export const getTrailers = (movieId: string) =>
    tmdbFetch<ITrailersListResponse>(ENDPOINTS.MOVIE_TRAILERS(movieId));
