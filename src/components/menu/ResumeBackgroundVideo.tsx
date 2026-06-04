"use client";

/**
 * Fondo de ResumePage: vídeo en loop + máscara circular de entrada (mismo src).
 */
type ResumeBackgroundVideoProps = {
  src: string;
};

export function ResumeBackgroundVideo({ src }: ResumeBackgroundVideoProps) {
  return (
    <>
      <video src={src} autoPlay loop muted playsInline aria-hidden />
      <div className="resume-entry-mask" aria-hidden>
        <video
          className="resume-entry-video"
          src={src}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>
    </>
  );
}
