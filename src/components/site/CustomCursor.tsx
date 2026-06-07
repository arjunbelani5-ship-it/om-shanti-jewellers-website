import { useEffect, useRef, useState, type ReactElement } from "react";

// Section themes — each picks a small SVG cursor.
// Activate by adding data-cursor="gold" (etc.) to any wrapper element.
export type CursorTheme = "gold" | "silver" | "crystal" | "astrology" | "numerology";

const THEMES: Record<CursorTheme, { glow: string; render: () => ReactElement }> = {
  gold: {
    glow: "rgba(212,175,55,0.55)",
    render: () => (
      // Premium gold coin
      <svg viewBox="0 0 32 32" width={32} height={32} aria-hidden="true">
        <defs>
          <radialGradient id="c-gold" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#fff3c4" />
            <stop offset="55%" stopColor="#e7c469" />
            <stop offset="100%" stopColor="#8a6a1f" />
          </radialGradient>
        </defs>
        <circle cx="16" cy="16" r="13" fill="url(#c-gold)" stroke="#7a5a18" strokeWidth="0.8" />
        <circle cx="16" cy="16" r="9.5" fill="none" stroke="#fff5cc" strokeOpacity="0.6" strokeWidth="0.6" />
        <text x="16" y="20.5" textAnchor="middle" fontFamily="serif" fontSize="11" fontWeight="700" fill="#5a4112">ॐ</text>
      </svg>
    ),
  },
  silver: {
    glow: "rgba(200,210,220,0.55)",
    render: () => (
      <svg viewBox="0 0 32 32" width={32} height={32} aria-hidden="true">
        <defs>
          <radialGradient id="c-silver" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#cdd4dc" />
            <stop offset="100%" stopColor="#6b7480" />
          </radialGradient>
        </defs>
        <circle cx="16" cy="16" r="13" fill="url(#c-silver)" stroke="#5b6470" strokeWidth="0.8" />
        <circle cx="16" cy="16" r="9.5" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.6" />
        <text x="16" y="20.5" textAnchor="middle" fontFamily="serif" fontSize="11" fontWeight="700" fill="#3c424c">ॐ</text>
      </svg>
    ),
  },
  crystal: {
    glow: "rgba(170,140,230,0.55)",
    render: () => (
      // Crystal point / wand tip
      <svg viewBox="0 0 28 36" width={28} height={36} aria-hidden="true">
        <defs>
          <linearGradient id="c-crys" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6e9ff" />
            <stop offset="55%" stopColor="#c9a6f5" />
            <stop offset="100%" stopColor="#6e4aa3" />
          </linearGradient>
        </defs>
        <polygon
          points="14,2 24,12 20,32 8,32 4,12"
          fill="url(#c-crys)"
          stroke="#4a2f7a"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <polyline points="14,2 14,32" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.6" fill="none" />
        <polyline points="4,12 24,12" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.6" fill="none" />
      </svg>
    ),
  },
  astrology: {
    glow: "rgba(230,200,120,0.6)",
    render: () => (
      // Elegant golden wand with star tip
      <svg viewBox="0 0 36 36" width={36} height={36} aria-hidden="true">
        <defs>
          <linearGradient id="c-wand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff2b0" />
            <stop offset="100%" stopColor="#b88a2a" />
          </linearGradient>
        </defs>
        <line x1="6" y1="30" x2="20" y2="16" stroke="url(#c-wand)" strokeWidth="2.2" strokeLinecap="round" />
        <polygon
          points="24,4 26.4,11.6 34,12 27.8,16.6 30,24 24,19.6 18,24 20.2,16.6 14,12 21.6,11.6"
          fill="url(#c-wand)"
          stroke="#6a4a10"
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  numerology: {
    glow: "rgba(255,180,80,0.65)",
    render: () => (
      // Traditional diya with flame
      <svg viewBox="0 0 32 36" width={32} height={36} aria-hidden="true">
        <defs>
          <linearGradient id="c-diya" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5d27a" />
            <stop offset="100%" stopColor="#7a4a12" />
          </linearGradient>
          <linearGradient id="c-flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="60%" stopColor="#ffb24a" />
            <stop offset="100%" stopColor="#d35400" />
          </linearGradient>
        </defs>
        <path d="M14 8 Q16 4 18 8 Q19 12 16 16 Q13 12 14 8 Z" fill="url(#c-flame)" />
        <path
          d="M3 22 Q16 16 29 22 Q26 30 16 30 Q6 30 3 22 Z"
          fill="url(#c-diya)"
          stroke="#5a3a10"
          strokeWidth="0.6"
        />
      </svg>
    ),
  },
};

function isPointerFine() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [theme, setTheme] = useState<CursorTheme | null>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isPointerFine()) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      const el = e.target as Element | null;
      const themed = el?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = (themed?.dataset.cursor as CursorTheme | undefined) ?? null;
      setTheme((prev) => (prev === next ? prev : next));
    };

    const handleLeave = () => setTheme(null);

    const tick = () => {
      // smooth follow
      current.current.x += (target.current.x - current.current.x) * 0.25;
      current.current.y += (target.current.y - current.current.y) * 0.25;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseleave", handleLeave);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!enabled) return null;

  const active = theme ? THEMES[theme] : null;

  return (
    <>
      {/* Hide system cursor only while a theme is active */}
      {active && (
        <style>{`[data-cursor] , [data-cursor] * { cursor: none !important; }`}</style>
      )}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          pointerEvents: "none",
          zIndex: 9999,
          opacity: active ? 1 : 0,
          transition: "opacity 200ms ease",
          willChange: "transform",
        }}
      >
        {active && (
          <div
            style={{
              position: "relative",
              filter: `drop-shadow(0 0 6px ${active.glow}) drop-shadow(0 0 14px ${active.glow})`,
              animation: "cursor-fade 240ms ease-out",
            }}
          >
            {active.render()}
          </div>
        )}
      </div>
      <style>{`
        @keyframes cursor-fade {
          from { opacity: 0; transform: scale(0.85); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
