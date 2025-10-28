import {MovieInfo} from "@/components/MovieInfo/MovieInfo";
import {getMovieDetails, getTrailers} from "@/services/api.service";
import {notFound} from "next/navigation";


/**
 * MovieDetailPage
 *
 * Responsibilities:
 * - Page wrapper for displaying a single movie's details
 * - Renders the MovieDetailComponent
 */
const MovieInfoPage = async ({params}:{params: {id: string}}) => {
    try {
        // -----------------------------
        // Data fetching
        // -----------------------------
        const [movie, trailerData] = await Promise.all([
            getMovieDetails(params.id),
            getTrailers(params.id)
        ])

        const youtubeTrailer = trailerData?.results.find(
            v => v.site === 'YouTube' && v.type === 'Trailer'
        )

        return

                {/* Render the main movie detail component */}
                <MovieInfo movie={movie} trailer={youtubeTrailer}/>
    } catch (error) {
        // тут можна рендерити помилковий блок або використовувати next's notFound/redirect
       notFound();
    }
};

export default MovieInfoPage;
