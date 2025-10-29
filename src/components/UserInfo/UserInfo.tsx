'use client'

import {useRef, useState} from "react";
import {User} from "lucide-react";
import "./UserInfo.css";
import Link from "next/link";

// -----------------------------
// UserInfo component
// -----------------------------
/**
 * Responsibilities:
 * - Displays user icon and name
 * - Shows a dropdown menu on hover with profile, settings, and logout links
 * - Handles smooth open/close delay with timeout
 */
function UserInfo() {
    // State for dropdown menu visibility
    const [isOpen, setIsOpen] = useState(false);

    // Ref for timeout to handle delayed menu closing
    const timeoutRef = useRef<number | null>(null);

    // Show menu immediately when hovering
    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsOpen(true);
    };

    // Hide menu after 300ms delay when leaving
    const handleMouseLeave = () => {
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
            {/* User button with icon and name */}
            <button className="user-button">
                <User size={24} />
                <span className="username">User</span>
            </button>

            {/* Dropdown menu */}
            {isOpen && (
                <div className="menu">
                    <Link href='#' className="menu-item">Profile</Link>
                    <Link href='#' className="menu-item">Profile</Link>
                    <Link href='#' className="menu-item">Logout</Link>
                </div>
            )}
        </div>
    );
}

export default UserInfo;
