import { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    typeof IntersectionObserver === 'undefined'
  ));

  useEffect(() => {
    if (shown) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, sub }) {
  return (
    <Reveal className="mb-10 md:mb-14 max-w-2xl">
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl md:text-4xl font-bold leading-tight">{title}</h2>
      {sub && <p className="mt-3 text-soft font-light leading-relaxed">{sub}</p>}
    </Reveal>
  );
}

export function LiveDot({ ok = true }) {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      {ok && <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${ok ? 'bg-accent' : 'bg-mute'}`} />
    </span>
  );
}
