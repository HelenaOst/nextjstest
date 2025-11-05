import { MovieInfo } from "@/components/MovieInfo/MovieInfo";
import { getMovieDetails, getTrailers } from "@/services/api.service";
import { notFound } from "next/navigation";


// Async page component for displaying movie details
const MovieInfoPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    // Extract movie ID from dynamic route parameters
    const { id } = await params;

    try {
        // Fetch movie details and trailers in parallel
        const [movie, trailerData] = await Promise.all([
            getMovieDetails(id),
            getTrailers(id)
        ]);

        // Find the YouTube trailer if available
        const youtubeTrailer = trailerData?.results.find(
            v => v.site === "YouTube" && v.type === "Trailer"
        );

        // Render movie info with trailer
        return <MovieInfo movie={movie} trailer={youtubeTrailer} />;
    } catch (error) {
        // Log error and show 404 page if something goes wrong
        console.error("Error fetching movie details:", error);
        notFound();
    }
};

export default MovieInfoPage;
