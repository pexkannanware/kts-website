/**
 * Re-mounts on every navigation, so each new page glides in from the top
 * instead of the window visibly scrolling up from where the visitor was.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
