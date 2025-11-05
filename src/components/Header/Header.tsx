'use client'

import './Header.css';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SearchBar from "@/components/SearchBar/SearchBar";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import UserInfo from "@/components/UserInfo/UserInfo";
import Link from "next/link";

/**
 * Header Component
 *
 * Global navigation header that appears on every page.
 * Provides access to main app features:
 *  - Logo with navigation to the homepage
 *  - Global search bar
 *  - Theme switcher (light/dark mode)
 *  - User info section (authentication, avatar, etc.)
 *
 * The header changes its visual style when the user scrolls down
 * to improve visibility and maintain focus on content.
 */
export default function Header() {
    const router = useRouter();

    // Tracks whether the page has been scrolled from the top.
    const [isScrolled, setIsScrolled] = useState(false);

    /**
     * Handles clicks on the logo.
     * Prevents default link behavior and uses Next.js router
     * to navigate to the homepage without refreshing the page.
     */
    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        router.push('/'); // Navigate to a clean homepage (without query params)
    };

    useEffect(() => {
        /**
         * Scroll handler.
         * Updates the "isScrolled" state depending on the vertical scroll position.
         * This triggers a CSS class change for dynamic styling.
         */
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        // Add scroll listener on mount
        window.addEventListener('scroll', handleScroll);

        // Remove scroll listener on unmount to avoid memory leaks
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        /**
         * Main header layout:
         *  - Sticky at the top of the viewport
         *  - Applies 'scrolled' CSS modifier when user scrolls down
         */
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>

            {/* Application logo (clickable, navigates home) */}
            <Link href="/" className="header-logo" onClick={handleLogoClick}>
                Okten Movies
            </Link>

            {/* Central search bar for finding movies */}
            <SearchBar />

            {/* Right-side controls: theme toggle and user info */}
            <div className="header-controls">

                {/* Switch between light and dark UI themes */}
                <ThemeToggle />

                {/* Displays user profile info or login/signup options */}
                <UserInfo />
            </div>
        </header>
    );
};
