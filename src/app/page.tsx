import styles from "./page.module.css";
import {MoviesSlider} from "@/components/MoviesSlider/MoviesSlider";
import MoviesList from "@/components/MoviesList/MoviesList";
import {getTrendingMovies} from "@/services/api.service";

/**
 * MoviesPage
 *
 * Responsibilities:
 * - Display the main movies page
 * - Renders a slider for trending movies at the top
 * - Renders the list of movies with filters and pagination
 */

export default async function Home() {

    //слайдер ---------------------------------
    const trendingMovies = await getTrendingMovies();
    // Обмежуємо до 6 фільмів на сервері для слайдеру
    const sliderMovies = trendingMovies.results?.slice(0, 6) || [];

    return (
        <div>
            {/* Trending movies slider */}
            <MoviesSlider initialMovies={sliderMovies}/>

            {/* Full movies list */}
            <MoviesList />
        </div>
    );
}
