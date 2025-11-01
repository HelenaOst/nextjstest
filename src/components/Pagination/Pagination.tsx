'use client'

import {useEffect, useState} from "react";
import './Pagination.css';
import {usePathname, useRouter, useSearchParams} from "next/navigation";

/**
 * Props for Pagination
 * @property currentPage - Current active page
 * @property totalPages - Total number of pages
 * @property onPageChange - Callback to handle page change
 */
interface IPaginationProps {
    currentPage: number;
    totalPages: number;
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
export const Pagination = ({ totalPages, currentPage }: IPaginationProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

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
    const goToPage = (page: number) => {

        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        // Create new URL params
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString())

        // Navigate with updated params
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }

    /**
     * Handle input submission
     */
    const handleInputSubmit = () => {
        const page = parseInt(inputValue, 10);
        if(!isNaN(page)) {
            goToPage(page);
        }else {
            // Reset invalid input
            setInputValue(currentPage.toString());
        }
    }

    return (
        <div className="pagination-container">
            {/* Previous page button */}
            <button
                className="pagination-button"
                onClick={() => goToPage((currentPage - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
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
                    onBlur={handleInputSubmit} // apply on blur
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleInputSubmit()
                    }}
                    className="pagination-input"
                    aria-label="Current Page"
                />
                <span className="pagination-total"> / {totalPages}</span>
            </div>

            {/* Next page button */}
            <button
                className="pagination-button"
                onClick={() => goToPage((currentPage + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
            >
                Next
            </button>
        </div>
    )
}
