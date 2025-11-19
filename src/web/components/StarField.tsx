import { IconStarFilled } from "@tabler/icons-react";
import { type CSSProperties, useMemo } from "react";
import { cn } from "../utils/cn.ts";

// AI DECLARATION: This file was originally written by ChatGPT then edited by us.

const STAR_COUNT = 18;
const FEWER_STAR_COUNT = 6;

interface StarFieldProps {
  className?: string;
  reducedStarCount?: boolean;
}

export function StarField({ className, reducedStarCount }: StarFieldProps) {
  const stars = useMemo(() => {
    return createStars(reducedStarCount ? FEWER_STAR_COUNT : STAR_COUNT);
  }, [reducedStarCount]);

  return (
    <div aria-hidden="true" className={cn("star-layer", className)}>
      {stars.map((star) => {
        return (
          <IconStarFilled
            aria-hidden="true"
            className="star-fall"
            key={star.id}
            style={
              {
                "--star-delay": `${star.delay}s`,
                "--star-drift": `${star.drift}vw`,
                "--star-duration": `${star.duration}s`,
                "--star-rotation": `${star.rotation}deg`,
                "fontSize": `${star.size}rem`,
                "left": `${star.left}%`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

function createStars(starCount: number) {
  return Array.from({ length: starCount }, (_, i) => {
    const leftPercentage = Math.random() * 100; // 0-100 %
    const delaySeconds = Math.random() * -48; // -48s..0s, negative = already mid-animation
    const durationSeconds = 24 + Math.random() * 36; // 24s..60s
    const driftVw = (Math.random() - 0.5) * 24; // -12vw..12vw
    const rotationDegrees = (Math.random() - 0.5) * 40; // -20..20deg
    const sizeRem = 0.6 + Math.random() * 0.8; // rem

    return {
      delay: delaySeconds,
      drift: driftVw,
      duration: durationSeconds,
      id: i,
      left: leftPercentage,
      rotation: rotationDegrees,
      size: sizeRem,
    };
  });
}
