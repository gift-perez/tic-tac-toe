"use client";

import { useState } from "react";
import { Blossom } from "@/components/blossom";
import { PlayerIcon } from "@/components/player-icon";
import { ScoreBoard } from "@/components/score-board";
import { Button } from "@/components/ui/button";
import {
  type Game,
  getOutcome,
  newGame,
  otherPlayer,
  play,
  PLAYER_NAMES,
} from "@/lib/game";
import { addScore } from "@/lib/scores";

function Message({ game }: { game: Game }) {
  const outcome = getOutcome(game.board);
  if (outcome.status === "draw") return "It’s a draw!";

  const won = outcome.status === "won";
  const player = won ? outcome.winner : game.turn;
  return (
    <>
      {`${PLAYER_NAMES[player]}${won ? " wins!" : "’s turn"}`}
      <PlayerIcon player={player} />
    </>
  );
}

export function TicTacToe() {
  const [game, setGame] = useState(() => newGame());
  const outcome = getOutcome(game.board);
  const winningLine = outcome.status === "won" ? outcome.line : [];

  function handlePick(index: number) {
    const next = play(game, index);
    if (next === game) return;
    setGame(next);

    const result = getOutcome(next.board);
    if (result.status === "won") addScore(result.winner);
    if (result.status === "draw") addScore("draws");
  }

  return (
    // Clipping stops flying sparkles from adding scrollbars.
    <main className="overflow-clip">
      <div className="mx-auto grid min-h-dvh max-w-5xl content-center justify-items-center gap-x-16 gap-y-6 px-5 py-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:justify-items-stretch">
        <header className="text-center md:self-end md:text-left">
          <h1 className="text-5xl leading-none font-extrabold tracking-tight md:text-6xl">
            Tic-Tac-Toe
          </h1>
          <p className="mt-3 text-lg text-balance text-muted-foreground">
            Land on three blossoms in a row to win.
          </p>
        </header>

        <div className="w-full max-w-[min(34rem,62dvh)] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-[min(38rem,85dvh)] md:self-center md:justify-self-end">
          <p
            role="status"
            className="relative z-10 mb-4 flex items-center justify-center gap-2 text-3xl leading-tight font-bold"
          >
            <Message game={game} />
          </p>
          <div
            role="group"
            aria-label="Game board"
            className="@container grid grid-cols-3 gap-2 sm:gap-3"
          >
            {game.board.map((mark, index) => (
              <Blossom
                key={index}
                index={index}
                mark={mark}
                nextPlayer={outcome.status === "playing" ? game.turn : null}
                winning={winningLine.includes(index)}
                faded={outcome.status === "won" && !winningLine.includes(index)}
                onPick={handlePick}
              />
            ))}
          </div>
        </div>

        <div className="grid w-full max-w-sm gap-4 md:self-start">
          <Button
            className="h-14 w-full text-xl font-bold"
            onClick={() => setGame(newGame(otherPlayer(game.starter)))}
          >
            New Game
          </Button>
          <ScoreBoard />
        </div>
      </div>
    </main>
  );
}
