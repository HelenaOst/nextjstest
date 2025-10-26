import styles from "./page.module.css";
import {MoviesSlider} from "@/components/MoviesSlider/MoviesSlider";
import MoviesList from "@/components/MoviesList/MoviesList";

/**
 * MoviesPage
 *
 * Responsibilities:
 * - Display the main movies page
 * - Renders a slider for trending movies at the top
 * - Renders the list of movies with filters and pagination
 */

export default function Home() {
    return (
        <div>
            {/* Trending movies slider */}
            <MoviesSlider />

            {/* Full movies list */}
            <MoviesList />
        </div>
    );
}
