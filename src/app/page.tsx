import { MoviesSlider } from "@/components/MoviesSlider/MoviesSlider";
import MoviesList from "@/components/MoviesList/MoviesList";
import { getTrendingMovies, getMovies, getMoviesByGenre, searchMovie, getGenres } from "@/services/api.service";
import GenresList from "@/components/GenresList/GenresList";


// -----------------------------
// Home Page (Server Component)
// -----------------------------

/**
 * Main home page of the application.
 *
 * Handles multiple modes:
 *  - Default (discover movies)
 *  - Genre filter
 *  - Search results
 *
 * Uses async server component pattern introduced in Next.js 15+
 * with `searchParams` resolved as a Promise.
 */
export default async function Home({
                                       searchParams,
                                   }: {
    searchParams: Promise<{ page?: string; search?: string; genre?: string }>;
}) {
    // Await and destructure query parameters
    const { page, search, genre } = await searchParams;

    // Normalize URL params with fallback values
    const currentPage = Number(page) || 1;
    const searchQuery = search || '';
    const genreId = genre || '';

    // -----------------------------
    // Data fetching
    // -----------------------------
    // Execute all requests in parallel for performance
    const [trendingMovies, moviesResponse, genres] = await Promise.all([
        getTrendingMovies(),
        (async () => {
            // Select endpoint dynamically based on active filters
            if (searchQuery && searchQuery.length >= 3) {
                // Search mode: only trigger when query has ≥3 chars
                return await searchMovie(searchQuery, currentPage);
            } else if (genreId) {
                // Genre filter mode
                return await getMoviesByGenre(genreId, currentPage);
            } else {
                // Default mode (no filters)
                return await getMovies(currentPage);
            }
        })(),
        getGenres(),
    ]);

    // Take first 6 trending movies for hero slider
    const sliderMovies = trendingMovies.results?.slice(0, 6) || [];

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <div>
            {/* Hero slider with trending movies */}
            <MoviesSlider initialMovies={sliderMovies} />

            {/* Genre filter list */}
            <GenresList genres={genres} selectedGenreId={genreId} />

            {/* Movies grid with pagination */}
            <MoviesList
                movies={moviesResponse.results}
                totalPages={Math.min(moviesResponse.total_pages, 500)} // TMDB API hard limit
                totalResults={moviesResponse.total_results}
                currentFilter={searchQuery ? 'search' : genreId ? 'genre' : 'all'}
                filterValue={searchQuery || genreId}
                currentPage={currentPage}
                genres={genres}
            />
        </div>
    );
}


// -----------------------------
// Incremental Static Regeneration
// -----------------------------

/**
 * Revalidate home page every 5 minutes (300 seconds)
 * to keep content relatively fresh without rebuilding on each request.
 */
export const revalidate = 300;