import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PLAYERS } from "@/lib/game";
import { resetScores, useScores } from "@/lib/scores";

export function ScoreBoard() {
  const scores = useScores();
  const hasScores = scores.fairy + scores.butterfly + scores.draws > 0;

  return (
    <Card className="ring-0">
      <CardHeader className="items-center">
        <CardTitle className="self-center text-lg font-bold">
          <h2>Scoreboard</h2>
        </CardTitle>
        <CardAction className="row-span-1 self-center">
          <Button
            variant="outline"
            className="h-10 bg-transparent px-3"
            disabled={!hasScores}
            onClick={resetScores}
          >
            Reset scores
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-3 text-center">
          <Score
            label={`${PLAYERS.fairy.emoji} Fairy`}
            value={scores.fairy}
            className="text-petal-fairy"
          />
          <Score label="Draws" value={scores.draws} />
          <Score
            label={`${PLAYERS.butterfly.emoji} Butterfly`}
            value={scores.butterfly}
            className="text-petal-butterfly"
          />
        </dl>
      </CardContent>
    </Card>
  );
}

function Score({
  label,
  value,
  className = "",
}: {
  label: string;
  value: number;
  className?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-base">{label}</dt>
      <dd className={`text-4xl font-extrabold tabular-nums ${className}`}>
        {value}
      </dd>
    </div>
  );
}
