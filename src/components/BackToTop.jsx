import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let visible = false;
    const onScroll = () => {
      const next = window.scrollY > 600;
      if (next !== visible) {
        visible = next;
        setShowTop(next);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-5 z-50">
      {showTop && (
        <button
          onClick={() => {
            const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
            window.scrollTo({ top: 0, behavior });
          }}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-card border border-line text-accent grid place-items-center shadow-xl hover:border-accent/50 transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
