'use client'

/**
 * Client Layout Component
 *
 * A minimal client-side boundary component that wraps page content.
 * This component serves as a bridge between server-side rendered layout
 * and client-side components, enabling client-only features (like hooks,
 * event handlers, and browser APIs) in child components.
 *
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components that require client-side rendering
 * @returns {JSX.Element} Transparent wrapper that passes through children
 *
 * @remarks
 * - Uses 'use client' directive to create a client boundary in Next.js App Router
 * - Acts as a pass-through wrapper with no visual rendering of its own
 * - Allows parent RootLayout to remain server-side while enabling client features in children
 * - Useful for isolating client-side interactivity without converting entire layout to client component
 */
export default function ClientLayout({children}: {children: React.ReactNode}) {
    return <>{children}</>;
}