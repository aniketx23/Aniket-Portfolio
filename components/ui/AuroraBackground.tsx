/**
 * Fixed, drifting aurora backdrop that sits behind all content.
 * Pure CSS animation (see globals.css) — no client JS, honours reduced motion.
 */
export default function AuroraBackground() {
  return (
    <>
      <div className="aurora-field" aria-hidden>
        <div className="aurora-blob aurora-blob--violet" />
        <div className="aurora-blob aurora-blob--cyan" />
        <div className="aurora-blob aurora-blob--pink" />
      </div>
      <div className="grain-overlay" aria-hidden />
    </>
  );
}
