export type Player = "fairy" | "butterfly";
export type Cell = Player | null;
export type Board = readonly Cell[];

export type Outcome =
  | { status: "playing" }
  | { status: "won"; winner: Player; line: readonly number[] }
  | { status: "draw" };

export type Game = {
  board: Board;
  starter: Player;
  turn: Player;
};

export const PLAYERS: Record<Player, { name: string; emoji: string }> = {
  fairy: { name: "Fairy", emoji: "🧚" },
  butterfly: { name: "Butterfly", emoji: "🦋" },
};

export const WINNING_LINES: readonly (readonly number[])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function otherPlayer(player: Player): Player {
  return player === "fairy" ? "butterfly" : "fairy";
}

export function newGame(starter: Player = "fairy"): Game {
  return { board: Array<Cell>(9).fill(null), starter, turn: starter };
}

export function getOutcome(board: Board): Outcome {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return { status: "won", winner: mark, line };
    }
  }
  return board.every(Boolean) ? { status: "draw" } : { status: "playing" };
}

/** Returns the same game object when the move isn't allowed. */
export function play(game: Game, index: number): Game {
  if (
    game.board[index] !== null ||
    getOutcome(game.board).status !== "playing"
  ) {
    return game;
  }
  return {
    ...game,
    board: game.board.map((cell, i) => (i === index ? game.turn : cell)),
    turn: otherPlayer(game.turn),
  };
}
