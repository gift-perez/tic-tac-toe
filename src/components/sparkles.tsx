import type { CSSProperties } from "react";
import type { Player } from "@/lib/game";

const COLORS: Record<Player, readonly string[]> = {
  fairy: ["#ff5fae", "#ffffff", "#ffc2e0", "#d9b3ff", "#fff2a8"],
  butterfly: ["#3d9bff", "#ffffff", "#a9dcff", "#b8a4ff", "#ffae63"],
};

// The lists have different lengths, so colour, distance, size and delay fall
// out of step around the ring and look scattered without random values.
const COUNT = 18;
const DISTANCES = [15, 23, 18, 25];
const SIZES = [2.4, 4.6, 3.2];
const DELAYS = [200, 480, 320, 600, 240, 540, 400];

function getSparkle(i: number, seed: number) {
  const angle = ((i * 360) / COUNT + seed * 47) * (Math.PI / 180);
  const distance = DISTANCES[(i + seed) % DISTANCES.length];
  const size = `${SIZES[(i + seed) % SIZES.length]}cqw`;
  return {
    "--x": `${(Math.cos(angle) * distance).toFixed(2)}cqw`,
    "--y": `${(Math.sin(angle) * distance).toFixed(2)}cqw`,
    width: size,
    height: size,
    animationDelay: `${DELAYS[(i + seed) % DELAYS.length]}ms`,
  };
}

/**
 * A burst of glitter in the winner's colours. Purely decorative.
 * A different seed gives a different-looking burst.
 */
export function Sparkles({ player, seed }: { player: Player; seed: number }) {
  const colors = COLORS[player];
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: COUNT }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="sparkle"
          style={
            {
              ...getSparkle(i, seed),
              color: colors[i % colors.length],
            } as CSSProperties
          }
        >
          <path
            fill="currentColor"
            d="M10 0C10.8 6.2 13.8 9.2 20 10C13.8 10.8 10.8 13.8 10 20C9.2 13.8 6.2 10.8 0 10C6.2 9.2 9.2 6.2 10 0Z"
          />
        </svg>
      ))}
    </span>
  );
}
