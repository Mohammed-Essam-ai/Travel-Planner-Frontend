import { Spinner, ErrorState } from "./Common";

// Renders the right state for a data section: spinner → error (with retry) → empty → content.
export default function AsyncContent({ loading, error, onRetry, isEmpty = false, empty = null, loadingLabel, children }) {
  if (loading) return <Spinner label={loadingLabel} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (isEmpty) return empty;
  return children;
}
