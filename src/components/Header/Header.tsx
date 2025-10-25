import './Header.css';
import SearchBar from "../SearchBar/SearchBar.tsx";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle.tsx";
import UserInfo from "../UserInfo/UserInfo.tsx";
import { Link, useNavigate } from "react-router";
import GenresList from "../GenresList/GenresList.tsx";
import { useEffect, useState } from "react";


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
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false); // Tracks if user has scrolled

    // -----------------------------
    // Event Handlers
    // -----------------------------

    /**
     * Handle logo click: navigates to homepage and clears all URL parameters
     */
    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        navigate('/', { replace: true });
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
            <Link to="/" className="header-logo" onClick={handleLogoClick}>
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
