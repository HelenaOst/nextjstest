'use client'

import './Header.css';
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import SearchBar from "@/components/SearchBar/SearchBar";
import {ThemeToggle} from "@/components/ThemeToggle/ThemeToggle";
import UserInfo from "@/components/UserInfo/UserInfo";
import Link from "next/link";

/**
 * Header Component
 *
 * Main navigation header that persists across all pages. Provides core
 * application functionality including branding, search, and user controls.
 *
 * Features:
 * - Responsive logo with home navigation
 * - Integrated search functionality
 * - Theme switcher (light/dark mode)
 * - User profile/info display
 * - Scroll-aware styling (adds shadow/background on scroll)
 *
 * Layout structure:
 * - Logo (left) → Search bar (center) → Controls (right)
 * - Sticky positioning for persistent visibility
 *
 * @component
 * @returns {JSX.Element} Rendered header navigation
 *
 * @example
 * // Used in RootLayout - automatically wraps all pages
 * <Header />
 */
const Header = () => {
    const router = useRouter();

    /**
     * Tracks whether user has scrolled down the page.
     * Used to apply visual changes to header (shadow, background opacity).
     *
     * @type {boolean}
     */
    const [isScrolled, setIsScrolled] = useState(false);

    /**
     * Handles logo click event.
     *
     * Navigates to homepage and clears all URL query parameters
     * (search, genre filters, pagination) for a fresh start.
     *
     * Prevents default anchor behavior to use Next.js router
     * for client-side navigation without full page reload.
     *
     * @function
     * @param {React.MouseEvent<HTMLAnchorElement>} e - Click event
     * @returns {void}
     */
    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        router.push('/'); // Navigate to clean homepage (no query params)
    };

    /**
     * Effect: Tracks window scroll position.
     *
     * Monitors scroll events and updates state when user scrolls
     * beyond 10px threshold. Enables scroll-aware styling effects
     * like header shadow or background changes.
     *
     * Cleanup: Removes event listener on component unmount to
     * prevent memory leaks.
     *
     * @effect
     */
    useEffect(() => {
        /**
         * Scroll event handler.
         * Updates isScrolled state based on vertical scroll position.
         *
         * @function
         * @returns {void}
         */
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        // Attach scroll listener
        window.addEventListener('scroll', handleScroll);

        // Cleanup on unmount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            {/*
              Logo - Brand identity and home navigation.
              Clicking clears all filters and returns to default view.
            */}
            <Link href="/" className="header-logo" onClick={handleLogoClick}>
                Okten Movies
            </Link>

            {/* Search bar - Movie search functionality */}
            <SearchBar/>

            {/* User controls section - Theme toggle and user profile */}
            <div className="header-controls">
                {/* Theme switcher (light/dark mode) */}
                <ThemeToggle />

                {/* User profile/authentication info */}
                <UserInfo />
            </div>
        </header>
    );
};

export default Header;