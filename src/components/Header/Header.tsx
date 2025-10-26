'use client'

import './Header.css';
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import GenresList from "@/components/GenresList/GenresList";
import SearchBar from "@/components/SearchBar/SearchBar";
import {ThemeToggle} from "@/components/ThemeToggle/ThemeToggle";
import UserInfo from "@/components/UserInfo/UserInfo";
import Link from "next/link";


// -----------------------------
// Header Component
// -----------------------------

/**
 * Responsibilities:
 * - Displays the site logo and clears URL params when clicked
 * - Contains SearchBar for movie search
 * - Displays GenresList dropdown
 * - Provides user controls: ThemeToggle and UserInfo
 * - Tracks window scroll to add 'scrolled' class for sticky/visual effects
 *
 * Notes:
 * - Uses react-router `useNavigate` for logo click navigation
 * - `isScrolled` state toggles class based on scroll position (>10px)
 * - Components are modular and separated for clarity
 */
const Header = () => {
    const router = useRouter();
    const [isScrolled, setIsScrolled] = useState(false); // Tracks if user has scrolled

    // -----------------------------
    // Event Handlers
    // -----------------------------

    /**
     * Handle logo click: navigates to homepage and clears all URL parameters
     */
    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        router.push('/');
    };

    // -----------------------------
    // Effects
    // -----------------------------

    /**
     * Track window scroll to apply 'scrolled' class
     * Adds subtle shadow or background change for UX
     */
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // -----------------------------
    // Render
    // -----------------------------
    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            {/* Logo */}
            <Link href="/" className="header-logo" onClick={handleLogoClick}>
                Okten Movies
            </Link>

            {/* Search Bar */}
            <SearchBar/>

            {/* Genres Dropdown */}
            <GenresList />

            {/* User Controls */}
            <div className="header-controls">
                <ThemeToggle />
                <UserInfo />
            </div>
        </header>
    );
};

export default Header;
