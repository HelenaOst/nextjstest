import { type FC, useEffect, useState } from "react";
import './Pagination.css';

/**
 * Props for Pagination
 * @property currentPage - Current active page
 * @property totalPages - Total number of pages
 * @property onPageChange - Callback to handle page change
 */
type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

// -----------------------------
// Pagination
// -----------------------------
/**
 * Responsibilities:
 * - Displays "Previous" and "Next" buttons for page navigation
 * - Displays an input for quick page number entry
 * - Validates the entered page value and clamps it within [1, totalPages]
 * - Uses local state to control the input value and keeps it synchronized with currentPage
 *
 * Accessibility:
 * - Input has aria-label="Current Page" for screen readers
 * - Buttons are disabled when at the first or last page
 */
export const Pagination: FC<PaginationProps> = ({ totalPages, currentPage, onPageChange }) => {

    // Local state to control input
    const [inputValue, setInputValue] = useState(currentPage.toString());

    // Sync input value when currentPage changes externally
    useEffect(() => {
        setInputValue(currentPage.toString());
    }, [currentPage]);

    /**
     * goToPage
     * - Converts string to number
     * - Clamps the page number to the range [1, totalPages]
     * - Calls the onPageChange callback
     */
    const goToPage = (pageStr: string) => {
        let page = parseInt(pageStr, 10);

        if (isNaN(page) || page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        onPageChange(page);
    }

    return (
        <div className="pagination-container">
            {/* Previous page button */}
            <button
                className="pagination-button"
                onClick={() => goToPage((currentPage - 1).toString())}
                disabled={currentPage === 1}
            >
                Previous
            </button>

            {/* Container for input and total pages */}
            <div className="pagination-info">
                {/* Input for entering page number */}
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onBlur={() => goToPage(inputValue)} // apply on blur
                    onKeyDown={(e) => {
                        if (e.key === "Enter") goToPage(inputValue) // apply on Enter key
                    }}
                    className="pagination-input"
                    aria-label="Current Page"
                />
                <span className="pagination-total"> / {totalPages}</span>
            </div>

            {/* Next page button */}
            <button
                className="pagination-button"
                onClick={() => goToPage((currentPage + 1).toString())}
                disabled={currentPage === totalPages}
            >
                Next
            </button>
        </div>
    )
}
