import { describe, expect, it } from "vitest";
import {
  type Board,
  type Cell,
  getOutcome,
  newGame,
  play,
  type Player,
  WINNING_LINES,
} from "./game";

const playAll = (moves: number[], starter?: Player) =>
  moves.reduce(play, newGame(starter));

describe("turns", () => {
  it("starts empty with the chosen player", () => {
    expect(newGame().turn).toBe("fairy");
    expect(newGame("butterfly").turn).toBe("butterfly");
    expect(newGame().board).toEqual(Array(9).fill(null));
  });

  it("alternates players", () => {
    const game = playAll([0, 4]);
    expect(game.board[0]).toBe("fairy");
    expect(game.board[4]).toBe("butterfly");
    expect(game.turn).toBe("fairy");
  });

  it("ignores taken and out-of-range squares", () => {
    const game = playAll([0]);
    expect(play(game, 0)).toBe(game);
    expect(play(game, 9)).toBe(game);
    expect(play(game, -1)).toBe(game);
  });

  it("ignores moves after a win", () => {
    const game = playAll([0, 3, 1, 4, 2]);
    expect(getOutcome(game.board).status).toBe("won");
    expect(play(game, 8)).toBe(game);
  });
});

describe("outcomes", () => {
  for (const player of ["fairy", "butterfly"] as const) {
    it.each(WINNING_LINES.map((line) => [line]))(
      `${player} wins on %j`,
      (line) => {
        const board: Board = Array.from({ length: 9 }, (_, i): Cell =>
          line.includes(i) ? player : null,
        );
        expect(getOutcome(board)).toEqual({
          status: "won",
          winner: player,
          line,
        });
      },
    );
  }

  it("is a draw when the board fills with no line", () => {
    const game = playAll([0, 1, 2, 4, 3, 5, 7, 6, 8]);
    expect(getOutcome(game.board)).toEqual({ status: "draw" });
  });

  it("counts a win on the ninth move as a win, not a draw", () => {
    const game = playAll([0, 1, 2, 3, 4, 5, 7, 6, 8]);
    expect(game.board.every(Boolean)).toBe(true);
    expect(getOutcome(game.board)).toMatchObject({
      status: "won",
      winner: "fairy",
    });
  });

  it("is still playing mid-game", () => {
    expect(getOutcome(playAll([0, 1]).board)).toEqual({ status: "playing" });
  });
});
