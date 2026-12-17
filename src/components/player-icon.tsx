import { Butterfly } from "@/components/butterfly";
import { Fairy } from "@/components/fairy";
import type { Player } from "@/lib/game";

const ICONS = { fairy: Fairy, butterfly: Butterfly };

/** Drawn rather than typed as emoji, so it looks the same on every device. */
export function PlayerIcon({ player }: { player: Player }) {
  const Icon = ICONS[player];
  return <Icon className="size-[1.2em] shrink-0" />;
}
