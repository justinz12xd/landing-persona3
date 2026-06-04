import gsap from "gsap";

export function buildMenuEntranceTimeline(root: HTMLElement): gsap.core.Timeline {
  const portrait = root.querySelector("[data-menu-portrait]");
  const menuItems = root.querySelectorAll("[data-menu-item]");
  const statusBox = root.querySelector("[data-status-box]");
  const content = root.querySelector("[data-menu-content]");
  const verticalLabel = root.querySelector("[data-vertical-label]");

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  gsap.set(portrait, { x: -100, opacity: 0, scale: 0.85 });
  gsap.set(menuItems, { x: 60, opacity: 0, skewX: -12 });
  root.querySelectorAll(".p3-menu-highlight").forEach((el) => {
    const highlight = el as HTMLElement;
    if (!highlight.closest(".p3-menu-item--active")) {
      gsap.set(highlight, { scaleX: 0, opacity: 0 });
    }
  });
  gsap.set(statusBox, { y: -20, opacity: 0 });
  gsap.set(content, { opacity: 0, y: 24 });
  gsap.set(verticalLabel, { opacity: 0, x: -30 });

  tl.to(portrait, {
    x: 0,
    opacity: 1,
    scale: 1,
    duration: 0.75,
    ease: "back.out(1.5)",
  })
    .to(
      statusBox,
      { y: 0, opacity: 1, duration: 0.35 },
      0.25,
    )
    .to(
      menuItems,
      {
        x: 0,
        opacity: 1,
        skewX: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: "back.out(1.6)",
      },
      0.35,
    )
    .to(verticalLabel, { opacity: 0.35, x: 0, duration: 0.5 }, 0.4)
    .to(content, { opacity: 1, y: 0, duration: 0.45 }, 0.55);

  return tl;
}

export function animateMenuItemSelect(
  item: HTMLElement,
  highlight: HTMLElement,
): gsap.core.Timeline {
  const tl = gsap.timeline();
  tl.to(highlight, {
    scaleX: 1,
    opacity: 1,
    duration: 0.22,
    ease: "power3.out",
  }).to(
    item,
    { scale: 1.08, duration: 0.18, ease: "back.out(2)" },
    0,
  );
  return tl;
}
