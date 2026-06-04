import { forwardRef } from "react";

export const IntroBackground = forwardRef<HTMLDivElement>(
  function IntroBackground(_, ref) {
    return (
      <div
        ref={ref}
        className="p3-ocean-bg p3-grain absolute inset-0 opacity-0"
        aria-hidden
      />
    );
  },
);
