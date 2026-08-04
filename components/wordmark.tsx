/**
 * The O in 1O1 is drawn as an open circle — the same symbol a mechanism
 * diagram uses for a revolute joint, and the same one the arm uses for its
 * joints. The wordmark and the drawing share one vocabulary.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`t-display ${className}`}>
      Robotics 1
      <span
        className="text-transparent"
        style={{ WebkitTextStroke: "0.055em var(--color-signal)" }}
      >
        O
      </span>
      1
    </span>
  );
}
