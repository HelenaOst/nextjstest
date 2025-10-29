
import { MoviesSlider } from "@/components/MoviesSlider/MoviesSlider";
import MoviesList from "@/components/MoviesList/MoviesList";
import { getTrendingMovies, getMovies, getMoviesByGenre, searchMovie, getGenres } from "@/services/api.service";

export default async function Home({ searchParams }: { searchParams: Record<string, string> }) {
    const currentPage = Number(searchParams.page) || 1;
    const search = searchParams.search || '';
    const genre = searchParams.genre || '';

    // Отримуємо всі дані паралельно
    const [trendingMovies, moviesResponse, genres] = await Promise.all([
        getTrendingMovies(),
        (async () => {
            if (search && search.length >= 3) {
                return await searchMovie(search, currentPage);
            } else if (genre) {
                return await getMoviesByGenre(genre, currentPage);
            } else {
                return await getMovies(currentPage);
            }
        })(),
        getGenres()
    ]);

    const sliderMovies = trendingMovies.results?.slice(0, 6) || [];

    return (
        <div>
            {/* Слайдер тільки на головній */}
            <MoviesSlider initialMovies={sliderMovies} />

            {/* Основний список фільмів */}
            <MoviesList
                movies={moviesResponse.results}
                totalPages={Math.min(moviesResponse.total_pages, 500)}
                totalResults={moviesResponse.total_results}
                currentFilter={search ? 'search' : genre ? 'genre' : 'all'}
                filterValue={search || genre}
                currentPage={currentPage}
                genres={genres}
            />
        </div>
    );
}

export const revalidate = 300;