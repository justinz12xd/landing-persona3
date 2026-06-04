import { ui } from "@/lib/ui-es";

type SkipButtonProps = {
  onClick: () => void;
};

export function SkipButton({ onClick }: SkipButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed top-4 right-4 z-[60] border border-p3-cyan/50 bg-p3-deep/80 px-4 py-2 font-[family-name:var(--font-rajdhani)] text-sm font-semibold uppercase tracking-widest text-p3-cyan transition-colors hover:border-p3-accent hover:text-p3-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-p3-cyan"
      aria-label={ui.intro.skipAria}
    >
      {ui.intro.skip}
    </button>
  );
}
