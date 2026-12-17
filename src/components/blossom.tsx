import { Fairy } from "@/components/fairy";
import { Sparkles } from "@/components/sparkles";
import { type Cell, type Player, PLAYERS } from "@/lib/game";

const PETAL_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

type BlossomProps = {
  index: number;
  mark: Cell;
  /** Who would land here next, or null once the game is over. */
  nextPlayer: Player | null;
  winning: boolean;
  faded: boolean;
  onPick: (index: number) => void;
};

export function Blossom({
  index,
  mark,
  nextPlayer,
  winning,
  faded,
  onPick,
}: BlossomProps) {
  const open = mark === null && nextPlayer !== null;
  const shown = mark ?? nextPlayer;
  const position = `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}`;
  const contents = mark ? PLAYERS[mark].name : "empty";

  return (
    <button
      type="button"
      // aria-disabled keeps keyboard focus in place after a move.
      aria-disabled={!open}
      aria-label={`${position}, ${contents}${winning ? ", winning row" : ""}`}
      data-mark={mark ?? undefined}
      data-open={open || undefined}
      data-winning={winning || undefined}
      data-faded={faded || undefined}
      onClick={() => onPick(index)}
      className="blossom relative grid aspect-square touch-manipulation place-items-center rounded-full outline-offset-2 transition-opacity select-none focus-visible:outline-4 focus-visible:outline-ring data-open:cursor-pointer"
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-visible"
      >
        <g className="petals">
          {PETAL_ANGLES.map((angle) => (
            <ellipse
              key={angle}
              cx="50"
              cy="22"
              rx="14"
              ry="21"
              transform={`rotate(${angle} 50 50)`}
            />
          ))}
        </g>
        <circle className="blossom-heart" cx="50" cy="50" r="28" />
      </svg>
      {winning && mark && <Sparkles player={mark} seed={index} />}
      <span
        aria-hidden="true"
        className="blossom-mark relative text-[length:13cqw] leading-none"
      >
        {shown === "fairy" ? (
          <Fairy className="size-[1.2em]" />
        ) : (
          shown && PLAYERS[shown].emoji
        )}
      </span>
    </button>
  );
}
