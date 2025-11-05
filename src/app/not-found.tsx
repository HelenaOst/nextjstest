// -----------------------------
// Not Found Page
// -----------------------------

/**
 * Fallback UI for cases when a movie page or resource
 * cannot be found (Next.js 404 boundary).
 *
 * Automatically used by Next.js when a route returns `notFound()`.
 */
export default function NotFound() {
    return <h1>❌ Movie not found</h1>;
}
