import { MoviesSlider } from "@/components/MoviesSlider/MoviesSlider";
import MoviesList from "@/components/MoviesList/MoviesList";
import { getTrendingMovies, getMovies, getMoviesByGenre, searchMovie, getGenres } from "@/services/api.service";
import GenresList from "@/components/GenresList/GenresList";

/**
 * Home Page Component
 *
 * Main landing page that displays trending movies in a slider, genre filters,
 * and a paginated list of movies. Supports three data-fetching modes:
 * - Search: When user provides a search query (minimum 3 characters)
 * - Genre filter: When user selects a specific genre
 * - Default: Shows all movies when no filters are applied
 *
 * @component
 * @async
 * @param {Object} props - Component props
 * @param {Promise<Object>} props.searchParams - URL search parameters (Next.js 15+ async params)
 * @param {string} [props.searchParams.page] - Current page number for pagination
 * @param {string} [props.searchParams.search] - Search query string (min 3 characters to trigger search)
 * @param {string} [props.searchParams.genre] - Selected genre ID for filtering
 * @returns {Promise<JSX.Element>} Rendered home page with slider, genres, and movies list
 *
 * @example
 * // Default view (all movies, page 1)
 * <Home searchParams={Promise.resolve({})} />
 *
 * @example
 * // Search mode
 * <Home searchParams={Promise.resolve({ search: 'inception', page: '2' })} />
 *
 * @example
 * // Genre filter mode
 * <Home searchParams={Promise.resolve({ genre: '28', page: '1' })} />
 */
export default async function Home({
                                       searchParams
                                   }: {
    searchParams: Promise<{ page?: string; search?: string; genre?: string }>
}) {
    // Await and destructure searchParams (Next.js 15+ async pattern)
    const { page, search, genre } = await searchParams;

    // Parse and normalize URL parameters with fallback values
    const currentPage = Number(page) || 1;
    const searchQuery = search || '';
    const genreId = genre || '';

    /**
     * Fetch all required data in parallel for optimal performance.
     * Uses Promise.all to execute requests simultaneously rather than sequentially.
     *
     * Data fetched:
     * 1. Trending movies (for slider display)
     * 2. Main movies list (conditional based on active filter)
     * 3. Available genres (for filter UI)
     */
    const [trendingMovies, moviesResponse, genres] = await Promise.all([
        getTrendingMovies(),
        (async () => {
            // Determine which API endpoint to call based on active filters
            if (searchQuery && searchQuery.length >= 3) {
                // Search mode: requires minimum 3 characters to prevent excessive API calls
                return await searchMovie(searchQuery, currentPage);
            } else if (genreId) {
                // Genre filter mode: fetch movies belonging to selected genre
                return await getMoviesByGenre(genreId, currentPage);
            } else {
                // Default mode: fetch all movies without filters
                return await getMovies(currentPage);
            }
        })(),
        getGenres()
    ]);

    // Extract first 6 trending movies for slider display
    const sliderMovies = trendingMovies.results?.slice(0, 6) || [];

    return (
        <div>
            {/* Hero slider with trending movies */}
            <MoviesSlider initialMovies={sliderMovies} />

            {/* Genre filter chips/buttons */}
            <GenresList genres={genres} selectedGenreId={genreId} />

            {/* Main movies grid with pagination */}
            <MoviesList
                movies={moviesResponse.results}
                totalPages={Math.min(moviesResponse.total_pages, 500)} // API limit: max 500 pages
                totalResults={moviesResponse.total_results}
                currentFilter={searchQuery ? 'search' : genreId ? 'genre' : 'all'}
                filterValue={searchQuery || genreId}
                currentPage={currentPage}
                genres={genres}
            />
        </div>
    );
}

/**
 * Incremental Static Regeneration (ISR) configuration.
 *
 * Revalidates the page every 300 seconds (5 minutes) to keep content fresh
 * while maintaining the performance benefits of static generation.
 *
 * @constant {number}
 */
export const revalidate = 300;