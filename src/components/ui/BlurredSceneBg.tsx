export function BlurredSceneBg() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-40 blur-md"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(30, 110, 184, 0.5) 0%, transparent 50%),
            repeating-linear-gradient(
              90deg,
              rgba(255,255,255,0.03) 0px,
              rgba(255,255,255,0.03) 2px,
              transparent 2px,
              transparent 48px
            ),
            radial-gradient(ellipse at 70% 40%, rgba(94, 200, 242, 0.25) 0%, transparent 55%)
          `,
        }}
      />
      <div className="p3-caustics absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-br from-p3-electric/80 via-p3-mid/70 to-p3-deep/90 mix-blend-multiply" />
    </div>
  );
}
