
import {API_URLS, ENDPOINTS} from "@/constants/apiUrls";
import {IMovieListResponse} from "@/models/IMovieListResponse";
import {IGenreListResponse} from "@/models/IGenreListResponse";
import {IMovieDetails} from "@/models/IMovieDetails";
import {ITrailersListResponse} from "@/models/ITrailersListResponse";


const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
// --- ДОДАТИ ЦІ РЯДКИ ---
if (process.env.NODE_ENV === 'development') {
    console.log('TMDB API Key (Debug):', API_KEY ? 'Loaded' : 'NOT Loaded');
    console.log('Full ENV object (Debug):', process.env); // Увага: покаже всі змінні!
}

// -----------------------------
// Fetch wrapper
// -----------------------------

const tmdbFetch = async <T>(endpoint: string, params?: Record<string, string | number>): Promise<T> => {
    // Перевірка ключів
    if (!API_KEY) {
        throw new Error('TMDB API Key is not configured');
    }

    // 1. Create full URL
    const url = new URL(`${API_URLS.BASE}${endpoint}`)

    // 2. Add API-key
    url.searchParams.append('api_key', API_KEY!)

    // 3. Add params (page, genre, query)
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            url.searchParams.append(key, String(value))
        })
    }

    // 4. Робимо запит з кешуванням Next.js
    const response = await fetch(url.toString(), {
        headers: {
            accept: 'application/json',
        },
        next: {revalidate: 3600} // кеш на 1 годину
    })
    // 5. Перевіряємо чи успішний запит
    if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.status}`)
    }
    // 6. Повертаємо JSON
    return response.json()
}

// -----------------------------
// Movie & Genre API Services
// -----------------------------

/** Fetch a list of movies (discover) */
export const getMovies = (page: number = 1) =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.DISCOVER_MOVIES, {page});

/** Fetch all movie genres */
export const getGenres = () =>
    tmdbFetch<IGenreListResponse>(ENDPOINTS.GENRES)
        .then(value => value.genres);

/** Fetch movies by genre ID */
export const getMoviesByGenre = (genreId: string, page: number = 1)=>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.DISCOVER_MOVIES, { with_genres: genreId, page });

/** Fetch detailed information for a specific movie by ID */
export const getMovieDetails = (movieId: string) =>
    tmdbFetch<IMovieDetails>(ENDPOINTS.MOVIE_DETAILS(movieId));

/** Search movies by text query */
export const searchMovie = (query: string, page: number = 1) =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.SEARCH_MOVIES, { query, page });

/** Fetch trending/popular movies (for slider) */
export const getTrendingMovies = () =>
    tmdbFetch<IMovieListResponse>(ENDPOINTS.TRENDING_MOVIES);

/** Fetch trailers for a specific movie */
export const getTrailers = (movieId: string) =>
    tmdbFetch<ITrailersListResponse>(ENDPOINTS.MOVIE_TRAILERS(movieId));