'use client'

import { useRef, useState } from "react";
import { User } from "lucide-react";
import "./UserInfo.css";
import Link from "next/link";

/**
 * UserInfo component
 * ------------------
 * A client-side component that displays a user icon with a hover-activated dropdown menu.
 *
 * The menu appears when the user hovers over the button and disappears with a small delay
 * when the mouse leaves the area. This prevents the menu from flickering when moving
 * between the button and the dropdown.
 */
function UserInfo() {
    /**
     * State that controls whether the user dropdown menu is visible.
     */
    const [isOpen, setIsOpen] = useState(false);

    /**
     * A ref to store a timeout ID used to delay menu closing.
     * Helps to provide a smoother UX by avoiding abrupt hide/show transitions.
     */
    const timeoutRef = useRef<number | null>(null);

    /**
     * Event handler for when the mouse enters the button or menu area.
     * Cancels any existing close timeout and ensures the menu stays open.
     */
    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsOpen(true);
    };

    /**
     * Event handler for when the mouse leaves the button or menu area.
     * Starts a short timeout to close the menu after 300ms,
     * allowing time for smooth hover transitions.
     */
    const handleMouseLeave = () => {
        timeoutRef.current = window.setTimeout(() => {
            setIsOpen(false);
        }, 300);
    };

    return (
        /**
         * Main container that wraps the user button and dropdown.
         * Mouse events on this wrapper handle menu visibility logic.
         */
        <div
            className="user-menu"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/*
                Button that displays the user icon and name.
                Acts as the trigger for the dropdown menu.
                ARIA attributes improve accessibility.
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
                Conditional rendering: the dropdown menu is shown only when isOpen === true.
                Contains navigation links related to the user account.
            */}
            {isOpen && (
                <div
                    className="menu"
                    role="menu"
                    aria-label="User menu options"
                >
                    <Link
                        href="#"
                        className="menu-item"
                        role="menuitem"
                    >
                        Profile
                    </Link>
                    <Link
                        href="#"
                        className="menu-item"
                        role="menuitem"
                    >
                        Settings
                    </Link>
                    <Link
                        href="#"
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
