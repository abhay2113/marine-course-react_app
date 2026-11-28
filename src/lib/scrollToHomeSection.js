export function scrollToHomeSection(sectionId, behavior = "smooth") {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const navbarOffset = sectionId === "home" ? 0 : 75;
  const top = target.getBoundingClientRect().top + window.scrollY - navbarOffset;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  window.scrollTo({
    top,
    behavior: prefersReducedMotion ? "instant" : behavior,
  });
}
