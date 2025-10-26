import {MovieInfo} from "@/components/MovieInfo/MovieInfo";


/**
 * MovieDetailPage
 *
 * Responsibilities:
 * - Page wrapper for displaying a single movie's details
 * - Renders the MovieDetailComponent
 */
const MovieInfoPage = () => {
    return (
        <div>
            {/* Render the main movie detail component */}
            <MovieInfo />
        </div>
    );
};

export default MovieInfoPage;
