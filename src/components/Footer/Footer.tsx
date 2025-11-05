import Link from 'next/link';
import './Footer.css';

/**
 * Footer Component
 *
 * Global footer displayed on all pages of the Okten Movies app.
 * Provides brand information, navigation links, and social media icons.
 *
 * Features:
 *  - Static layout with clear sectioning (Brand, Links, Social)
 *  - Accessible navigation (ARIA labels, semantic HTML)
 *  - Responsive design handled via external CSS
 */
export const Footer = () => {
    return (
        /**
         * Main footer wrapper.
         * Positioned at the bottom of the page and styled via "Footer.css".
         */
        <footer className="footer">
            <div className="footer-content">

                {/* === Brand Section === */}
                {/* Displays project name and tagline */}
                <div className="footer-brand">
                    <h4 className="footer-title">Okten Movies</h4>
                    <p>Your gateway to cinema</p>
                </div>

                {/* === Navigation Links === */}
                {/* Internal informational links (static content pages) */}
                <nav className="footer-links" aria-label="Footer navigation">
                    <ul>
                        <li>
                            <Link href="#" className="footer-link">About us</Link>
                        </li>
                        <li>
                            <Link href="#" className="footer-link">Write For Us</Link>
                        </li>
                        <li>
                            <Link href="#" className="footer-link">Privacy Policy</Link>
                        </li>
                    </ul>
                </nav>

                {/* === Social Media Icons === */}
                {/* External links to social profiles. Icons rendered as inline SVG for accessibility. */}
                <div className="footer-social">

                    {/* Telegram Icon */}
                    <a href="#" className="social-link" aria-label="Telegram">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.14.14-.26.26-.534.26l.213-3.05 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.136-.954l11.57-4.461c.538-.196 1.006.128.832.941z" />
                        </svg>
                    </a>

                    {/* Twitter Icon */}
                    <a href="#" className="social-link" aria-label="Twitter">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>

                    {/* Facebook Icon */}
                    <a href="#" className="social-link" aria-label="Facebook">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* === Footer Bottom === */}
            {/* Copyright section */}
            <div className="footer-bottom">
                <p>© 2025 Okten Movies. All rights reserved.</p>
            </div>
        </footer>
    );
};
