import './GenresList.css';
import {getGenres} from "@/services/api.service";
import GenresDropdown from "@/components/GenresList/GenresDropdown";


// -----------------------------
// GenresList
// -----------------------------

/**
 * Responsibilities:
 *
 * Notes:
 */
export default async function GenresList  () {
    //  Серверний фетч
    const genres = await getGenres();

    return <GenresDropdown genres={genres}/>
};

