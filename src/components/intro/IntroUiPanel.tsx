import { forwardRef } from "react";

export const IntroUiPanel = forwardRef<HTMLDivElement>(
  function IntroUiPanel(_, ref) {
    return (
      <div
        ref={ref}
        className="p3-glass-panel pointer-events-none absolute bottom-[28%] left-1/2 w-[min(90vw,380px)] -translate-x-1/2 px-6 py-5 opacity-0"
        aria-hidden
      >
        <div className="mb-3 flex items-center justify-between border-b border-p3-cyan/30 pb-2">
          <span className="font-[family-name:var(--font-bebas)] text-2xl tracking-widest text-p3-cyan">
            EVOKER
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-p3-muted">
            SYS-01
          </span>
        </div>
        <p className="font-[family-name:var(--font-bebas)] text-4xl text-p3-text md:text-5xl">
          2006 / 04 / 27
        </p>
        <div className="mt-4 flex h-2 overflow-hidden rounded-sm">
          <div className="h-full flex-1 bg-p3-cyan" />
          <div className="h-full w-1/3 bg-p3-accent" />
        </div>
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-p3-muted">
          Midnight hour approaching
        </p>
      </div>
    );
  },
);
