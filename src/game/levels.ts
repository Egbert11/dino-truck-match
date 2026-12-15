import type { TileKindId } from '../data/tileCatalog';

export interface SlotSpec {
  x: number;
  y: number;
  layer: number;
}

export interface LevelConfig {
  id: number;
  title: string;
  subtitle: string;
  boardWidth: number;
  boardHeight: number;
  tileKinds: TileKindId[];
  slots: SlotSpec[];
  encouragement: string;
}

const gridSlots = (xs: number[], ys: number[], layer: number): SlotSpec[] => {
  const result: SlotSpec[] = [];
  for (const y of ys) {
    for (const x of xs) {
      result.push({ x, y, layer });
    }
  }
  return result;
};

export const LEVELS: readonly LevelConfig[] = [
  {
    id: 1,
    title: '第 1 关 · 恐龙小乐园',
    subtitle: '热身关：点亮亮的卡片，凑齐 3 个一样的！',
    boardWidth: 8,
    boardHeight: 6,
    tileKinds: ['trex', 'excavator', 'triceratops', 'firetruck'],
    slots: [
      ...gridSlots([0, 2, 4, 6], [1, 3], 0), // 8
      { x: 1, y: 2, layer: 1 },
      { x: 3, y: 1, layer: 1 },
      { x: 3, y: 3, layer: 1 },
      { x: 5, y: 2, layer: 1 }, // 4 -> total 12 (4 triples)
    ],
    encouragement: '哇！宝宝真聪明，恐龙和工程车排好队啦！',
  },
  {
    id: 2,
    title: '第 2 关 · 工程车出动',
    subtitle: '嘀嘀嘀！把工程车和恐龙朋友找出来吧',
    boardWidth: 10,
    boardHeight: 8,
    tileKinds: ['excavator', 'bulldozer', 'firetruck', 'dumptruck', 'trex', 'triceratops'],
    slots: [
      ...gridSlots([2, 4, 6], [1, 3, 5], 0), // 9
      ...gridSlots([3, 5], [2, 4], 1), // 4
      { x: 1, y: 3, layer: 1 },
      { x: 7, y: 3, layer: 1 }, // +2 = 6
      { x: 4, y: 1, layer: 2 },
      { x: 4, y: 3, layer: 2 },
      { x: 4, y: 5, layer: 2 }, // 3 -> total 18 (6 triples)
    ],
    encouragement: '太棒啦！工程车队全部出发成功！',
  },
  {
    id: 3,
    title: '第 3 关 · 恐龙山谷',
    subtitle: '层数多一点点，先点最上面的亮卡片哦',
    boardWidth: 10,
    boardHeight: 8,
    tileKinds: [
      'trex',
      'triceratops',
      'stegosaurus',
      'brachiosaurus',
      'pterosaur',
      'excavator',
      'firetruck',
      'crane',
    ],
    slots: [
      ...gridSlots([1, 3, 5, 7], [1, 3, 5], 0), // 12
      ...gridSlots([2, 4, 6], [2, 4], 1), // 6
      { x: 0, y: 3, layer: 1 },
      { x: 8, y: 3, layer: 1 }, // +2 = 8
      ...gridSlots([3, 5], [2, 4], 2), // 4 -> total 24 (8 triples)
    ],
    encouragement: '好厉害呀！恐龙山谷的小动物都开心极了！',
  },
  {
    id: 4,
    title: '第 4 关 · 欢乐工地派对',
    subtitle: '10 位好朋友齐聚一堂，慢慢找不着急',
    boardWidth: 12,
    boardHeight: 10,
    tileKinds: [
      'trex',
      'triceratops',
      'stegosaurus',
      'brachiosaurus',
      'pterosaur',
      'excavator',
      'bulldozer',
      'firetruck',
      'dumptruck',
      'crane',
    ],
    slots: [
      ...gridSlots([2, 4, 6, 8], [2, 4, 6], 0), // 12
      ...gridSlots([3, 5, 7], [3, 5], 1), // 6
      { x: 1, y: 4, layer: 1 },
      { x: 9, y: 4, layer: 1 },
      { x: 5, y: 1, layer: 1 }, // +3 = 9
      ...gridSlots([4, 6], [2, 4, 6], 2), // 6
      { x: 5, y: 3, layer: 3 },
      { x: 5, y: 5, layer: 3 },
      { x: 3, y: 4, layer: 3 }, // 3 -> total 30 (10 triples)
    ],
    encouragement: '耶！宝宝已经认识全部 10 位好朋友啦！',
  },
  {
    id: 5,
    title: '第 5 关 · 超级挖掘挑战',
    subtitle: '好多挖掘机和恐龙，试试用小道具帮忙吧',
    boardWidth: 12,
    boardHeight: 10,
    tileKinds: ['trex', 'excavator', 'triceratops', 'bulldozer', 'firetruck', 'brachiosaurus'],
    slots: [
      ...gridSlots([2, 4, 6, 8], [1, 3, 5, 7], 0), // 16
      ...gridSlots([3, 5, 7], [2, 4, 6], 1), // 9
      { x: 1, y: 4, layer: 1 }, // +1 = 10
      ...gridSlots([4, 6], [3, 5], 2), // 4
      { x: 2, y: 4, layer: 2 },
      { x: 8, y: 4, layer: 2 }, // +2 = 6
      { x: 3, y: 2, layer: 3 },
      { x: 7, y: 2, layer: 3 },
      { x: 5, y: 4, layer: 3 },
      { x: 5, y: 6, layer: 3 }, // 4 -> total 36 (12 triples)
    ],
    encouragement: '哇塞！超级挖掘大挑战都被你通关了！',
  },
  {
    id: 6,
    title: '第 6 关 · 恐龙车队大冒险',
    subtitle: '终极冒险关！小宝宝是最棒的指挥官',
    boardWidth: 12,
    boardHeight: 10,
    tileKinds: [
      'trex',
      'triceratops',
      'stegosaurus',
      'brachiosaurus',
      'pterosaur',
      'excavator',
      'bulldozer',
      'firetruck',
      'dumptruck',
      'crane',
    ],
    slots: [
      ...gridSlots([1, 3, 5, 7, 9], [1, 3, 5], 0), // 15
      { x: 3, y: 7, layer: 0 },
      { x: 5, y: 7, layer: 0 },
      { x: 7, y: 7, layer: 0 }, // +3 = 18
      ...gridSlots([2, 4, 6, 8], [2, 4, 6], 1), // 12
      ...gridSlots([3, 5, 7], [1, 3, 5], 2), // 9
      ...gridSlots([4, 6], [2, 4], 3), // 4
      { x: 2, y: 3, layer: 3 },
      { x: 8, y: 3, layer: 3 }, // +2 = 6 -> total 45 (15 triples)
    ],
    encouragement: '全关制霸！宝宝是超级无敌小达人！',
  },
];

export function getLevelConfig(levelNumber: number): LevelConfig {
  const index = ((Math.max(1, levelNumber) - 1) % LEVELS.length);
  return LEVELS[index];
}
