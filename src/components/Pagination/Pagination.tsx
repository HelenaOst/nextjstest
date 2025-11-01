'use client'

import {useEffect, useState} from "react";
import './Pagination.css';
import {usePathname, useRouter, useSearchParams} from "next/navigation";

/**
 * Pagination Component Props
 * @interface IPaginationProps
 * @property {number} currentPage - Current active page number (1-indexed)
 * @property {number} totalPages - Total number of pages available
 */
interface IPaginationProps {
    currentPage: number;
    totalPages: number;
}

/**
 * Pagination Component
 *
 * Provides navigation controls for paginated content with Previous/Next buttons
 * and a direct page input field. Automatically updates URL query parameters
 * when navigating between pages.
 *
 * Features:
 * - Previous/Next button navigation
 * - Direct page number input with validation
 * - Automatic input synchronization with URL
 * - Range clamping (prevents out-of-bounds navigation)
 * - Submit on Enter key or blur event
 * - Disabled states for boundary pages
 * - Preserves other URL parameters (search, genre, etc.)
 * - No scroll on navigation (maintains viewport position)
 *
 * @component
 * @param {IPaginationProps} props - Component props
 * @returns {JSX.Element} Rendered pagination controls
 *
 * @example
 * // Basic usage with 50 total pages, currently on page 5
 * <Pagination currentPage={5} totalPages={50} />
 *
 * @example
 * // First page (Previous button disabled)
 * <Pagination currentPage={1} totalPages={100} />
 *
 * @example
 * // Last page (Next button disabled)
 * <Pagination currentPage={20} totalPages={20} />
 */
export const Pagination = ({ totalPages, currentPage }: IPaginationProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    /**
     * Local state for controlled input field.
     *
     * Maintains the input value independently from currentPage to allow
     * users to type without immediate navigation. Syncs back on submit.
     *
     * @type {string}
     */
    const [inputValue, setInputValue] = useState(currentPage.toString());

    /**
     * Effect: Synchronizes input value with external page changes.
     *
     * When currentPage changes (e.g., from Previous/Next buttons or
     * external navigation), updates the input field to match.
     *
     * @effect
     */
    useEffect(() => {
        setInputValue(currentPage.toString());
    }, [currentPage]);

    /**
     * Navigates to a specific page with bounds checking.
     *
     * Validates and clamps the page number to the valid range [1, totalPages],
     * then updates the URL query parameter and performs client-side navigation.
     *
     * URL handling:
     * - Preserves all existing query parameters (search, genre, etc.)
     * - Updates only the 'page' parameter
     * - Uses scroll: false to maintain viewport position
     *
     * @function
     * @param {number} page - Target page number (will be clamped to valid range)
     * @returns {void}
     */
    const goToPage = (page: number) => {
        // Clamp page number to valid range
        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        // Preserve existing query parameters and update page
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', page.toString());

        // Navigate without scrolling to top (maintains user's scroll position)
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    };

    /**
     * Handles page input submission.
     *
     * Validates the user's input and navigates to the entered page.
     * If input is invalid (not a number), resets to current page.
     *
     * Triggered by:
     * - Enter key press
     * - Input blur (clicking outside)
     *
     * @function
     * @returns {void}
     */
    const handleInputSubmit = () => {
        const page = parseInt(inputValue, 10);

        if (!isNaN(page)) {
            // Valid number: navigate to page (will be clamped in goToPage)
            goToPage(page);
        } else {
            // Invalid input: reset to current page
            setInputValue(currentPage.toString());
        }
    };

    return (
        <div className="pagination-container">
            {/*
              Previous page button.
              Disabled when on first page to prevent invalid navigation.
            */}
            <button
                className="pagination-button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
            >
                Previous
            </button>

            {/*
              Page input and total display.
              Shows "X / Y" format where X is editable.
            */}
            <div className="pagination-info">
                {/*
                  Direct page number input.
                  - Controlled component (value tied to inputValue state)
                  - Submits on Enter key or blur event
                  - Validates input before navigation
                */}
                <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onBlur={handleInputSubmit} // Submit when clicking outside
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleInputSubmit();
                    }}
                    className="pagination-input"
                    aria-label="Current Page"
                    min={1}
                    max={totalPages}
                />
                <span className="pagination-total"> / {totalPages}</span>
            </div>

            {/*
              Next page button.
              Disabled when on last page to prevent invalid navigation.
            */}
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