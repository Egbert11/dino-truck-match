import type { TileKindId } from '../data/tileCatalog';
import { getLevelConfig, type LevelConfig, type SlotSpec } from './levels';

export const CARD_UNIT_SIZE = 2;
export const TRAY_CAPACITY = 7;
export const MOVE_OUT_COUNT = 3;

export interface BoardTile {
  id: string;
  kind: TileKindId;
  x: number;
  y: number;
  layer: number;
}

export interface TrayTile {
  id: string;
  kind: TileKindId;
}

export interface GameSnapshot {
  board: BoardTile[];
  tray: TrayTile[];
  staging: TrayTile[];
  matchedTriples: number;
  comboCount: number;
}

export type GameStatus = 'playing' | 'tray_full' | 'won';

export interface ToolCharges {
  moveOut: number;
  shuffle: number;
  undo: number;
  revive: number;
}

export interface GameState {
  level: LevelConfig;
  board: BoardTile[];
  tray: TrayTile[];
  staging: TrayTile[];
  history: GameSnapshot[];
  status: GameStatus;
  totalTiles: number;
  matchedTriples: number;
  comboCount: number;
  lastMatchedKind: TileKindId | null;
  toolsUsed: {
    moveOut: number;
    shuffle: number;
    undo: number;
    revive: number;
  };
  charges: ToolCharges;
}

export type RandomFn = () => number;

export function shuffleArray<T>(items: readonly T[], rng: RandomFn = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Two slots overlap horizontally & vertically if their 2x2 unit rectangles intersect.
 */
export function slotsOverlap(a: Pick<SlotSpec, 'x' | 'y'>, b: Pick<SlotSpec, 'x' | 'y'>): boolean {
  return Math.abs(a.x - b.x) < CARD_UNIT_SIZE && Math.abs(a.y - b.y) < CARD_UNIT_SIZE;
}

/**
 * A board tile is occluded if any other remaining tile on a higher layer overlaps it.
 */
export function isTileOccluded(tile: BoardTile, board: readonly BoardTile[]): boolean {
  for (const other of board) {
    if (other.id !== tile.id && other.layer > tile.layer && slotsOverlap(tile, other)) {
      return true;
    }
  }
  return false;
}

export function getBlockedTileIds(board: readonly BoardTile[]): Set<string> {
  const blocked = new Set<string>();
  for (const tile of board) {
    if (isTileOccluded(tile, board)) {
      blocked.add(tile.id);
    }
  }
  return blocked;
}

/**
 * Generates a tile kind list whose length equals `slotCount` (must be divisible by 3),
 * guaranteeing every kind appears a multiple of 3 times.
 */
export function buildTripleKindsPool(
  slotCount: number,
  tileKinds: readonly TileKindId[],
  rng: RandomFn = Math.random,
): TileKindId[] {
  if (slotCount <= 0 || slotCount % 3 !== 0) {
    throw new Error(`Slot count must be a positive multiple of 3, got ${slotCount}`);
  }
  if (tileKinds.length === 0) {
    throw new Error('At least one tile kind is required');
  }

  const tripleCount = slotCount / 3;
  const shuffledKinds = shuffleArray(tileKinds, rng);
  const pool: TileKindId[] = [];

  for (let i = 0; i < tripleCount; i += 1) {
    const kind = shuffledKinds[i % shuffledKinds.length];
    pool.push(kind, kind, kind);
  }

  return shuffleArray(pool, rng);
}

export function createGameState(levelNumber: number, rng: RandomFn = Math.random): GameState {
  const level = getLevelConfig(levelNumber);
  const kindsPool = buildTripleKindsPool(level.slots.length, level.tileKinds, rng);

  const board: BoardTile[] = level.slots.map((slot, index) => ({
    id: `L${level.id}-T${index + 1}`,
    kind: kindsPool[index],
    x: slot.x,
    y: slot.y,
    layer: slot.layer,
  }));

  return {
    level,
    board,
    tray: [],
    staging: [],
    history: [],
    status: 'playing',
    totalTiles: board.length,
    matchedTriples: 0,
    comboCount: 0,
    lastMatchedKind: null,
    toolsUsed: {
      moveOut: 0,
      shuffle: 0,
      undo: 0,
      revive: 0,
    },
    charges: {
      moveOut: 2,
      shuffle: 2,
      undo: 3,
      revive: 2,
    },
  };
}

function cloneSnapshot(state: GameState): GameSnapshot {
  return {
    board: state.board.map((t) => ({ ...t })),
    tray: state.tray.map((t) => ({ ...t })),
    staging: state.staging.map((t) => ({ ...t })),
    matchedTriples: state.matchedTriples,
    comboCount: state.comboCount,
  };
}

/**
 * Inserts a tile into the tray next to existing tiles of the same kind,
 * then resolves any 3-of-a-kind elimination.
 */
export function insertAndMatchTray(
  tray: readonly TrayTile[],
  incoming: TrayTile,
): { nextTray: TrayTile[]; matchedKind: TileKindId | null } {
  const next = tray.map((t) => ({ ...t }));
  let insertIdx = -1;
  for (let i = next.length - 1; i >= 0; i -= 1) {
    if (next[i].kind === incoming.kind) {
      insertIdx = i + 1;
      break;
    }
  }
  if (insertIdx === -1) {
    next.push({ ...incoming });
  } else {
    next.splice(insertIdx, 0, { ...incoming });
  }

  const counts = new Map<TileKindId, number>();
  for (const t of next) {
    counts.set(t.kind, (counts.get(t.kind) ?? 0) + 1);
  }

  let matchedKind: TileKindId | null = null;
  for (const [kind, count] of counts.entries()) {
    if (count >= 3) {
      matchedKind = kind;
      break;
    }
  }

  if (!matchedKind) {
    return { nextTray: next, matchedKind: null };
  }

  let toRemove = 3;
  const filtered: TrayTile[] = [];
  for (const t of next) {
    if (t.kind === matchedKind && toRemove > 0) {
      toRemove -= 1;
      continue;
    }
    filtered.push(t);
  }

  return { nextTray: filtered, matchedKind };
}

function computeStatus(board: readonly BoardTile[], tray: readonly TrayTile[], staging: readonly TrayTile[]): GameStatus {
  if (board.length === 0 && tray.length === 0 && staging.length === 0) {
    return 'won';
  }
  if (tray.length >= TRAY_CAPACITY) {
    return 'tray_full';
  }
  return 'playing';
}

export function pickBoardTile(state: GameState, tileId: string): GameState {
  if (state.status !== 'playing') return state;

  const target = state.board.find((t) => t.id === tileId);
  if (!target) return state;
  if (isTileOccluded(target, state.board)) return state;
  if (state.tray.length >= TRAY_CAPACITY) return state;

  const snapshot = cloneSnapshot(state);
  const nextBoard = state.board.filter((t) => t.id !== tileId);
  const { nextTray, matchedKind } = insertAndMatchTray(state.tray, {
    id: target.id,
    kind: target.kind,
  });

  const nextMatchedTriples = state.matchedTriples + (matchedKind ? 1 : 0);
  const nextCombo = matchedKind ? state.comboCount + 1 : 0;
  const nextStatus = computeStatus(nextBoard, nextTray, state.staging);

  return {
    ...state,
    board: nextBoard,
    tray: nextTray,
    history: [...state.history.slice(-49), snapshot],
    status: nextStatus,
    matchedTriples: nextMatchedTriples,
    comboCount: nextCombo,
    lastMatchedKind: matchedKind,
  };
}

export function pickStagingTile(state: GameState, tileId: string): GameState {
  if (state.status !== 'playing') return state;

  const target = state.staging.find((t) => t.id === tileId);
  if (!target) return state;
  if (state.tray.length >= TRAY_CAPACITY) return state;

  const snapshot = cloneSnapshot(state);
  const nextStaging = state.staging.filter((t) => t.id !== tileId);
  const { nextTray, matchedKind } = insertAndMatchTray(state.tray, {
    id: target.id,
    kind: target.kind,
  });

  const nextMatchedTriples = state.matchedTriples + (matchedKind ? 1 : 0);
  const nextCombo = matchedKind ? state.comboCount + 1 : 0;
  const nextStatus = computeStatus(state.board, nextTray, nextStaging);

  return {
    ...state,
    tray: nextTray,
    staging: nextStaging,
    history: [...state.history.slice(-49), snapshot],
    status: nextStatus,
    matchedTriples: nextMatchedTriples,
    comboCount: nextCombo,
    lastMatchedKind: matchedKind,
  };
}

export function applyUndo(state: GameState): GameState {
  if (state.history.length === 0 || state.charges.undo <= 0) return state;
  if (state.status === 'won') return state;

  const prev = state.history[state.history.length - 1];
  const nextHistory = state.history.slice(0, -1);

  return {
    ...state,
    board: prev.board.map((t) => ({ ...t })),
    tray: prev.tray.map((t) => ({ ...t })),
    staging: prev.staging.map((t) => ({ ...t })),
    matchedTriples: prev.matchedTriples,
    comboCount: prev.comboCount,
    lastMatchedKind: null,
    history: nextHistory,
    status: computeStatus(prev.board, prev.tray, prev.staging),
    toolsUsed: {
      ...state.toolsUsed,
      undo: state.toolsUsed.undo + 1,
    },
    charges: {
      ...state.charges,
      undo: state.charges.undo - 1,
    },
  };
}

export function applyMoveOut(state: GameState): GameState {
  if (state.tray.length === 0 || state.charges.moveOut <= 0) return state;
  if (state.status === 'won') return state;

  const snapshot = cloneSnapshot(state);
  const count = Math.min(MOVE_OUT_COUNT, state.tray.length);
  const moved = state.tray.slice(0, count);
  const remainingTray = state.tray.slice(count);
  const nextStaging = [...state.staging, ...moved];

  return {
    ...state,
    tray: remainingTray,
    staging: nextStaging,
    history: [...state.history.slice(-49), snapshot],
    lastMatchedKind: null,
    status: computeStatus(state.board, remainingTray, nextStaging),
    toolsUsed: {
      ...state.toolsUsed,
      moveOut: state.toolsUsed.moveOut + 1,
    },
    charges: {
      ...state.charges,
      moveOut: state.charges.moveOut - 1,
    },
  };
}

export function applyShuffle(state: GameState, rng: RandomFn = Math.random): GameState {
  if (state.board.length <= 1 || state.charges.shuffle <= 0) return state;
  if (state.status === 'won') return state;

  const snapshot = cloneSnapshot(state);
  const kinds = shuffleArray(
    state.board.map((t) => t.kind),
    rng,
  );
  const nextBoard = state.board.map((tile, idx) => ({
    ...tile,
    kind: kinds[idx],
  }));

  return {
    ...state,
    board: nextBoard,
    history: [...state.history.slice(-49), snapshot],
    lastMatchedKind: null,
    toolsUsed: {
      ...state.toolsUsed,
      shuffle: state.toolsUsed.shuffle + 1,
    },
    charges: {
      ...state.charges,
      shuffle: state.charges.shuffle - 1,
    },
  };
}

/**
 * Revives from a full tray by moving up to 3 tiles from the tray to the staging area,
 * or replenishing charges in kid-friendly mode so a 3-year-old never gets stuck.
 */
export function applyRevive(state: GameState): GameState {
  if (state.status !== 'tray_full') return state;

  const snapshot = cloneSnapshot(state);
  const count = Math.min(MOVE_OUT_COUNT, state.tray.length);
  const moved = state.tray.slice(0, count);
  const remainingTray = state.tray.slice(count);
  const nextStaging = [...state.staging, ...moved];

  return {
    ...state,
    tray: remainingTray,
    staging: nextStaging,
    history: [...state.history.slice(-49), snapshot],
    lastMatchedKind: null,
    status: computeStatus(state.board, remainingTray, nextStaging),
    toolsUsed: {
      ...state.toolsUsed,
      revive: state.toolsUsed.revive + 1,
    },
    charges: {
      ...state.charges,
      revive: Math.max(0, state.charges.revive - 1),
      moveOut: Math.max(state.charges.moveOut, 1),
      shuffle: Math.max(state.charges.shuffle, 1),
      undo: Math.max(state.charges.undo, 1),
    },
  };
}
