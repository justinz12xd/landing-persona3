import { AnimatedCharacterPortrait } from "@/components/ui/AnimatedCharacterPortrait";
import { IntroVideoPlayer } from "@/components/intro/IntroVideoPlayer";
import type { IntroCutAsset } from "@/lib/intro-sequence";

type IntroMediaCutProps = {
  asset: IntroCutAsset;
  slideRef: React.Ref<HTMLDivElement>;
  arcanaRef: React.Ref<HTMLParagraphElement>;
  mediaRef: React.Ref<HTMLDivElement>;
  videoRef?: React.Ref<HTMLVideoElement>;
};

export function IntroMediaCut({
  asset,
  slideRef,
  arcanaRef,
  mediaRef,
  videoRef,
}: IntroMediaCutProps) {
  return (
    <div
      ref={slideRef}
      className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
      aria-hidden
    >
      <p
        ref={arcanaRef}
        className="p3-menu-item p3-menu-item--active absolute left-4 top-[18%] z-20 text-4xl md:left-10 md:text-6xl"
        style={{ marginLeft: 0 }}
      >
        <span className="p3-menu-highlight" style={{ transform: "scaleX(1)" }} />
        <span className="relative z-10">{asset.label}</span>
      </p>
      <div ref={mediaRef} className="relative z-10 flex items-center justify-center">
        {asset.type === "video" ? (
          <IntroVideoPlayer ref={videoRef} asset={asset} />
        ) : (
          <AnimatedCharacterPortrait
            src={asset.src}
            size="intro"
            idleFloat={false}
            className="drop-shadow-[0_0_60px_rgba(94,200,242,0.5)]"
          />
        )}
      </div>
    </div>
  );
}
