'use client'

import {useRef, useState} from "react";
import {User} from "lucide-react";
import "./UserInfo.css";
import Link from "next/link";

/**
 * User Info Component
 *
 * Displays user profile button with a hover-activated dropdown menu.
 * Provides navigation links for user-related actions (profile, settings, logout).
 *
 * Features:
 * - Hover-triggered dropdown menu
 * - Delayed closing (300ms) for better UX
 * - User icon with username display
 * - Smooth open/close animations (via CSS)
 * - Prevents accidental menu closure during mouse movement
 *
 * Menu behavior:
 * - Opens immediately on hover (no delay)
 * - Stays open while mouse is over button or menu
 * - Closes after 300ms delay when mouse leaves entire area
 * - Delay allows users to move cursor between button and menu without closing
 *
 * @component
 * @returns {JSX.Element} Rendered user menu with dropdown
 *
 * @example
 * // Basic usage in header
 * <UserInfo />
 *
 * @example
 * // User interaction flow:
 * // 1. Mouse enters → Menu opens immediately
 * // 2. Mouse leaves → 300ms timer starts
 * // 3. Mouse re-enters within 300ms → Timer cancelled, menu stays open
 * // 4. 300ms elapses → Menu closes
 */
function UserInfo() {
    /**
     * Controls dropdown menu visibility.
     *
     * @type {boolean}
     */
    const [isOpen, setIsOpen] = useState(false);

    /**
     * Reference to the delayed close timeout.
     *
     * Stores the timer ID to allow cancellation if user re-enters
     * the menu area before the delay completes. Prevents jarring
     * close-reopen behavior during rapid mouse movements.
     *
     * @type {React.MutableRefObject<number | null>}
     */
    const timeoutRef = useRef<number | null>(null);

    /**
     * Handles mouse entering the user menu area.
     *
     * Opens the dropdown menu immediately and cancels any pending
     * close timer to prevent the menu from closing if the user
     * quickly moves their cursor back.
     *
     * @function
     * @returns {void}
     */
    const handleMouseEnter = () => {
        // Cancel pending close timeout if user re-enters quickly
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        // Open menu immediately (no delay on open for better responsiveness)
        setIsOpen(true);
    };

    /**
     * Handles mouse leaving the user menu area.
     *
     * Starts a 300ms delay before closing the menu. This delay prevents
     * accidental closure when users move their cursor between the button
     * and dropdown menu items.
     *
     * The delay is user-friendly because:
     * - Allows natural mouse movement patterns
     * - Prevents frustration from menu disappearing too quickly
     * - Common UX pattern in desktop applications
     *
     * @function
     * @returns {void}
     */
    const handleMouseLeave = () => {
        // Schedule menu closure after 300ms delay
        timeoutRef.current = window.setTimeout(() => {
            setIsOpen(false);
        }, 300);
    };

    return (
        <div
            className="user-menu"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/*
              User button: Displays user icon and username.
              Acts as the trigger for the dropdown menu.
            */}
            <button
                className="user-button"
                aria-expanded={isOpen}
                aria-haspopup="true"
                aria-label="User menu"
            >
                <User size={24} aria-hidden="true" />
                <span className="username">User</span>
            </button>

            {/*
              Dropdown menu: Contains user-related navigation links.
              Only rendered when isOpen is true for better performance.
            */}
            {isOpen && (
                <div
                    className="menu"
                    role="menu"
                    aria-label="User menu options"
                >
                    <Link
                        href='#'
                        className="menu-item"
                        role="menuitem"
                    >
                        Profile
                    </Link>
                    <Link
                        href='#'
                        className="menu-item"
                        role="menuitem"
                    >
                        Settings
                    </Link>
                    <Link
                        href='#'
                        className="menu-item"
                        role="menuitem"
                    >
                        Logout
                    </Link>
                </div>
            )}
        </div>
    );
}

export default UserInfo;