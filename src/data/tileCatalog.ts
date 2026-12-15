export type TileCategory = 'dino' | 'truck';

export type TileKindId =
  | 'trex'
  | 'triceratops'
  | 'stegosaurus'
  | 'brachiosaurus'
  | 'pterosaur'
  | 'excavator'
  | 'bulldozer'
  | 'firetruck'
  | 'dumptruck'
  | 'crane';

export interface TileCatalogItem {
  id: TileKindId;
  name: string;
  category: TileCategory;
  bgTint: string;
  borderTint: string;
  badgeColor: string;
  speechText: string;
}

export const TILE_CATALOG: readonly TileCatalogItem[] = [
  {
    id: 'trex',
    name: '霸王龙',
    category: 'dino',
    bgTint: '#dcfce7',
    borderTint: '#22c55e',
    badgeColor: '#15803d',
    speechText: '霸王龙',
  },
  {
    id: 'excavator',
    name: '挖掘机',
    category: 'truck',
    bgTint: '#fef9c3',
    borderTint: '#eab308',
    badgeColor: '#a16207',
    speechText: '挖掘机',
  },
  {
    id: 'triceratops',
    name: '三角龙',
    category: 'dino',
    bgTint: '#e0f2fe',
    borderTint: '#0ea5e9',
    badgeColor: '#0369a1',
    speechText: '三角龙',
  },
  {
    id: 'firetruck',
    name: '消防车',
    category: 'truck',
    bgTint: '#fee2e2',
    borderTint: '#ef4444',
    badgeColor: '#b91c1c',
    speechText: '消防车',
  },
  {
    id: 'stegosaurus',
    name: '剑龙',
    category: 'dino',
    bgTint: '#f3e8ff',
    borderTint: '#a855f7',
    badgeColor: '#7e22ce',
    speechText: '剑龙',
  },
  {
    id: 'bulldozer',
    name: '推土机',
    category: 'truck',
    bgTint: '#ffedd5',
    borderTint: '#f97316',
    badgeColor: '#c2410c',
    speechText: '推土机',
  },
  {
    id: 'brachiosaurus',
    name: '腕龙',
    category: 'dino',
    bgTint: '#ccfbf1',
    borderTint: '#14b8a6',
    badgeColor: '#0f766e',
    speechText: '腕龙',
  },
  {
    id: 'dumptruck',
    name: '自卸卡车',
    category: 'truck',
    bgTint: '#dbeafe',
    borderTint: '#3b82f6',
    badgeColor: '#1d4ed8',
    speechText: '自卸卡车',
  },
  {
    id: 'pterosaur',
    name: '翼龙',
    category: 'dino',
    bgTint: '#fce7f3',
    borderTint: '#ec4899',
    badgeColor: '#be185d',
    speechText: '翼龙',
  },
  {
    id: 'crane',
    name: '吊车',
    category: 'truck',
    bgTint: '#ecfccb',
    borderTint: '#84cc16',
    badgeColor: '#4d7c0f',
    speechText: '吊车',
  },
] as const;

export const TILE_CATALOG_MAP: Record<TileKindId, TileCatalogItem> = Object.fromEntries(
  TILE_CATALOG.map((item) => [item.id, item]),
) as Record<TileKindId, TileCatalogItem>;
