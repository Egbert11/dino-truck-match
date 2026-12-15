import { describe, expect, it } from 'vitest';
import { LEVELS } from './levels';
import {
  TRAY_CAPACITY,
  applyMoveOut,
  applyRevive,
  applyShuffle,
  applyUndo,
  buildTripleKindsPool,
  createGameState,
  getBlockedTileIds,
  insertAndMatchTray,
  isTileOccluded,
  pickBoardTile,
  pickStagingTile,
  slotsOverlap,
  type BoardTile,
} from './engine';

function createSeededRng(seed = 42): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe('levels configuration', () => {
  it('ensures every level has slot count divisible by 3 and no same-layer overlap', () => {
    for (const level of LEVELS) {
      expect(level.slots.length).toBeGreaterThan(0);
      expect(level.slots.length % 3).toBe(0);

      for (let i = 0; i < level.slots.length; i += 1) {
        const a = level.slots[i];
        expect(a.x).toBeGreaterThanOrEqual(0);
        expect(a.y).toBeGreaterThanOrEqual(0);
        expect(a.x + 2).toBeLessThanOrEqual(level.boardWidth);
        expect(a.y + 2).toBeLessThanOrEqual(level.boardHeight);

        for (let j = i + 1; j < level.slots.length; j += 1) {
          const b = level.slots[j];
          if (a.layer === b.layer) {
            expect(slotsOverlap(a, b)).toBe(false);
          }
        }
      }
    }
  });
});

describe('triple generation', () => {
  it('generates every tile kind in exact multiples of 3', () => {
    const rng = createSeededRng(123);
    for (const level of LEVELS) {
      const pool = buildTripleKindsPool(level.slots.length, level.tileKinds, rng);
      expect(pool.length).toBe(level.slots.length);

      const counts = new Map<string, number>();
      for (const kind of pool) {
        counts.set(kind, (counts.get(kind) ?? 0) + 1);
      }
      for (const [, count] of counts.entries()) {
        expect(count % 3).toBe(0);
      }
    }
  });

  it('rejects invalid slot counts not divisible by 3', () => {
    expect(() => buildTripleKindsPool(10, ['trex'])).toThrow();
  });
});

describe('occlusion detection', () => {
  it('detects overlap from upper layer and unblocks when upper tile is removed', () => {
    const lower: BoardTile = { id: 'lower', kind: 'trex', x: 2, y: 2, layer: 0 };
    const upperOverlap: BoardTile = { id: 'upper', kind: 'excavator', x: 3, y: 3, layer: 1 };
    const upperFar: BoardTile = { id: 'far', kind: 'crane', x: 4, y: 2, layer: 1 };

    expect(isTileOccluded(lower, [lower, upperOverlap])).toBe(true);
    expect(isTileOccluded(upperOverlap, [lower, upperOverlap])).toBe(false);
    expect(isTileOccluded(lower, [lower, upperFar])).toBe(false);
  });

  it('prevents picking occluded tiles', () => {
    const state = createGameState(1, createSeededRng(7));
    const blocked = getBlockedTileIds(state.board);
    expect(blocked.size).toBeGreaterThan(0);

    const blockedId = [...blocked][0];
    const next = pickBoardTile(state, blockedId);
    expect(next).toBe(state);
  });
});

describe('tray matching and state machine', () => {
  it('groups identical tiles together and eliminates triples', () => {
    const t1 = insertAndMatchTray([], { id: '1', kind: 'trex' });
    expect(t1.matchedKind).toBeNull();
    expect(t1.nextTray.map((t) => t.kind)).toEqual(['trex']);

    const t2 = insertAndMatchTray(t1.nextTray, { id: '2', kind: 'excavator' });
    const t3 = insertAndMatchTray(t2.nextTray, { id: '3', kind: 'trex' });
    expect(t3.nextTray.map((t) => t.kind)).toEqual(['trex', 'trex', 'excavator']);

    const t4 = insertAndMatchTray(t3.nextTray, { id: '4', kind: 'trex' });
    expect(t4.matchedKind).toBe('trex');
    expect(t4.nextTray.map((t) => t.kind)).toEqual(['excavator']);
  });

  it('supports undo, move-out, staging pick, shuffle, and revive when tray is full', () => {
    const rng = createSeededRng(99);
    const base = createGameState(1, rng);

    // Construct a controlled deterministic board with 9 unoccluded tiles on layer 0
    const controlledBoard: BoardTile[] = [
      { id: 'a1', kind: 'trex', x: 0, y: 0, layer: 0 },
      { id: 'b1', kind: 'excavator', x: 2, y: 0, layer: 0 },
      { id: 'c1', kind: 'triceratops', x: 4, y: 0, layer: 0 },
      { id: 'd1', kind: 'firetruck', x: 6, y: 0, layer: 0 },
      { id: 'e1', kind: 'stegosaurus', x: 0, y: 2, layer: 0 },
      { id: 'f1', kind: 'bulldozer', x: 2, y: 2, layer: 0 },
      { id: 'g1', kind: 'brachiosaurus', x: 4, y: 2, layer: 0 },
      { id: 'a2', kind: 'trex', x: 6, y: 2, layer: 0 },
      { id: 'a3', kind: 'trex', x: 0, y: 4, layer: 0 },
    ];

    let s = { ...base, board: controlledBoard, totalTiles: controlledBoard.length };

    // Pick first tile & undo
    s = pickBoardTile(s, 'a1');
    expect(s.tray).toHaveLength(1);
    expect(s.board).toHaveLength(8);

    s = applyUndo(s);
    expect(s.tray).toHaveLength(0);
    expect(s.board).toHaveLength(9);
    expect(s.charges.undo).toBe(base.charges.undo - 1);

    // Shuffle keeps exact same count & tile kinds
    const beforeKinds = s.board.map((t) => t.kind).sort();
    s = applyShuffle(s, createSeededRng(5));
    const afterKinds = s.board.map((t) => t.kind).sort();
    expect(afterKinds).toEqual(beforeKinds);
    expect(s.charges.shuffle).toBe(base.charges.shuffle - 1);

    // Fill tray to TRAY_CAPACITY (7) with distinct kinds
    s = { ...base, board: controlledBoard, totalTiles: controlledBoard.length };
    for (const id of ['a1', 'b1', 'c1', 'd1', 'e1', 'f1', 'g1']) {
      s = pickBoardTile(s, id);
    }
    expect(s.tray).toHaveLength(TRAY_CAPACITY);
    expect(s.status).toBe('tray_full');

    // Revive moves 3 tiles from tray to staging and resumes playing
    s = applyRevive(s);
    expect(s.status).toBe('playing');
    expect(s.tray).toHaveLength(4);
    expect(s.staging).toHaveLength(3);

    // Move out works during play too
    s = applyMoveOut(s);
    expect(s.tray).toHaveLength(1);
    expect(s.staging).toHaveLength(6);

    // Picking from staging moves tile back to tray and can trigger triple match
    const stagingIds = s.staging.map((t) => t.id);
    for (const id of stagingIds) {
      s = pickStagingTile(s, id);
    }
    expect(s.staging).toHaveLength(0);
    expect(s.tray).toHaveLength(7);
  });

  it('transitions to won when all tiles are eliminated', () => {
    const base = createGameState(1, createSeededRng(1));
    const miniBoard: BoardTile[] = [
      { id: 't1', kind: 'trex', x: 0, y: 0, layer: 0 },
      { id: 't2', kind: 'trex', x: 2, y: 0, layer: 0 },
      { id: 't3', kind: 'trex', x: 4, y: 0, layer: 0 },
    ];
    let s = { ...base, board: miniBoard, totalTiles: 3 };
    s = pickBoardTile(s, 't1');
    s = pickBoardTile(s, 't2');
    expect(s.status).toBe('playing');
    s = pickBoardTile(s, 't3');
    expect(s.status).toBe('won');
    expect(s.matchedTriples).toBe(1);
    expect(s.board).toHaveLength(0);
    expect(s.tray).toHaveLength(0);
  });
});
