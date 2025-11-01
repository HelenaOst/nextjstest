import { MoviesSlider } from "@/components/MoviesSlider/MoviesSlider";
import MoviesList from "@/components/MoviesList/MoviesList";
import { getTrendingMovies, getMovies, getMoviesByGenre, searchMovie, getGenres } from "@/services/api.service";
import GenresList from "@/components/GenresList/GenresList";

export default async function Home({
                                       searchParams
                                   }: {
    searchParams: Promise<{ page?: string; search?: string; genre?: string }>
}) {
    // Чекаємо на searchParams і одразу деструктуризуємо
    const { page, search, genre } = await searchParams;
    const currentPage = Number(page) || 1;
    const searchQuery = search || '';
    const genreId = genre || '';

    // Отримуємо всі дані паралельно
    const [trendingMovies, moviesResponse, genres] = await Promise.all([
        getTrendingMovies(),
        (async () => {
            if (searchQuery && searchQuery.length >= 3) {
                return await searchMovie(searchQuery, currentPage);
            } else if (genreId) {
                return await getMoviesByGenre(genreId, currentPage);
            } else {
                return await getMovies(currentPage);
            }
        })(),
        getGenres()
    ]);

    const sliderMovies = trendingMovies.results?.slice(0, 6) || [];

    return (
        <div>
            <MoviesSlider initialMovies={sliderMovies} />
            <GenresList genres={genres} selectedGenreId={genreId} />
            <MoviesList
                movies={moviesResponse.results}
                totalPages={Math.min(moviesResponse.total_pages, 500)}
                totalResults={moviesResponse.total_results}
                currentFilter={searchQuery ? 'search' : genreId ? 'genre' : 'all'}
                filterValue={searchQuery || genreId}
                currentPage={currentPage}
                genres={genres}
            />
        </div>
    );
}

export const revalidate = 300;