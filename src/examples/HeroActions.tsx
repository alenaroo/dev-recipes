import { Hero } from "compositions";
import { TextContentTitle } from "primitives";
import React from "react";
import imgHero from "./assets/hero.png";

export function HeroActions() {
  return (
    <Hero
      variant="subtle"
      padding="4000"
      style={{
        backgroundImage: `url(${imgHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        "--sds-color-text-default-default":
          "var(--sds-color-text-neutral-on-neutral, #f3f3f3)",
        "--sds-color-text-default-secondary": "rgba(243, 243, 243, 0.75)",
      } as React.CSSProperties}
    >
      <TextContentTitle
        align="center"
        title="Discover"
        subtitle="Sustaining developers through the longest of hackathons"
      />
    </Hero>
  );
}
