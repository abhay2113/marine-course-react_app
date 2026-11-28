import React from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToHomeSection } from "../lib/scrollToHomeSection.js";

export default function HomeSectionLink({
  sectionId,
  onClick,
  ...linkProps
}) {
  const location = useLocation();

  function handleClick(event) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    const isSameSection =
      location.pathname === "/" && location.hash === `#${sectionId}`;
    if (isSameSection) {
      event.preventDefault();
      scrollToHomeSection(sectionId, "instant");
    }
  }

  return (
    <Link
      {...linkProps}
      to={`/#${sectionId}`}
      onClick={handleClick}
    />
  );
}
