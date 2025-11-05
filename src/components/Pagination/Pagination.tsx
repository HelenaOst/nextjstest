'use client'

import { useEffect, useState } from "react";
import './Pagination.css';
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/**
 * Pagination component
 * --------------------
 * A client-side pagination control that updates the page number in the URL query parameters.
 *
 * - Synchronizes the current page with the browser’s URL.
 * - Allows manual page input for direct navigation.
 * - Prevents full page reloads and preserves scroll position.
 * - Fully accessible and keyboard-friendly.
 */
interface IPaginationProps {
    /** Current page number (1-based) */
    currentPage: number;

    /** Total number of pages available */
    totalPages: number;
}

export const Pagination = ({ totalPages, currentPage }: IPaginationProps) => {
    /** Next.js routing utilities for navigation and query management */
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    /** Local state for editable page number input */
    const [inputValue, setInputValue] = useState(currentPage.toString());

    /**
     * Keeps the input field synchronized with `currentPage`
     * whenever it changes externally (e.g., via router updates).
     */
    useEffect(() => {
        setInputValue(currentPage.toString());
    }, [currentPage]);

    /**
     * Handles page navigation logic.
     * Clamps the page number to a valid range and updates URL query parameters.
     * Navigation is performed without triggering a scroll reset.
     */
    const goToPage = (page: number) => {
        // Ensure the page number stays within valid bounds
        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        // Copy existing query parameters and update only the page
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString());

        // Perform a client-side navigation without scrolling to top
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    };

    /**
     * Handles manual page input submission.
     * Validates user input and navigates to the desired page if valid.
     * Resets input to the current page on invalid entry.
     */
    const handleInputSubmit = () => {
        const page = parseInt(inputValue, 10);

        if (!isNaN(page)) {
            // Valid number → navigate (will auto-clamp in goToPage)
            goToPage(page);
        } else {
            // Invalid input → revert to the actual current page
            setInputValue(currentPage.toString());
        }
    };

    return (
        /**
         * Root pagination container.
         * Contains previous/next buttons and a page input field.
         */
        <div className="pagination-container">

            {/** Previous page button — disabled when on the first page */}
            <button
                className="pagination-button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
            >
                Previous
            </button>

            {/** Page input area: allows direct page navigation */}
            <div className="pagination-info">
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onBlur={handleInputSubmit} // Trigger navigation when focus leaves input
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleInputSubmit();
                    }}
                    className="pagination-input"
                    aria-label="Current page"
                    min={1}
                    max={totalPages}
                />
                <span className="pagination-total"> / {totalPages}</span>
            </div>

            {/** Next page button — disabled when on the last page */}
            <button
                className="pagination-button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
            >
                Next
            </button>
        </div>
    );
};
