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
    // Додайте перевірку валідності ID
    if (!params.id || isNaN(Number(params.id))) {
        console.log('Invalid movie ID:', params.id);
        notFound();
    }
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

        return <MovieInfo movie={movie} trailer={youtubeTrailer}/>
    } catch (error) {
        // тут можна рендерити помилковий блок або використовувати next's notFound/redirect
        console.error('Error fetching movie details:', error);
        notFound();
    }
};

export default MovieInfoPage;
