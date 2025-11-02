'use client'

/**
 * Client Layout Component
 *
 * A minimal client-side boundary component that wraps page content.
 * This component serves as a bridge between server-side rendered layout
 * and client-side components, enabling client-only features (like hooks,
 * event handlers, and browser APIs) in child components.
 */
export default function ClientLayout({children}: {children: React.ReactNode}) {
    return <>{children}</>;
}