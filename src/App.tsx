import { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRightFromLine,
  HelpCircle,
  HeartHandshake,
  RotateCcw,
  Shuffle,
  Undo2,
  Volume2,
  VolumeX,
  MessageSquareText,
} from 'lucide-react';
import { TILE_CATALOG_MAP } from './data/tileCatalog';
import {
  CARD_UNIT_SIZE,
  TRAY_CAPACITY,
  applyMoveOut,
  applyRevive,
  applyShuffle,
  applyUndo,
  createGameState,
  getBlockedTileIds,
  pickBoardTile,
  pickStagingTile,
  type GameState,
} from './game/engine';
import { LEVELS } from './game/levels';
import { audioEngine } from './lib/audio';
import { TileIllustration } from './components/TileIllustration';
import { HelpModal } from './components/HelpModal';
import { StatusModal } from './components/StatusModal';

export function App() {
  const [levelNumber, setLevelNumber] = useState(1);
  const [game, setGame] = useState<GameState>(() => createGameState(1));
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [bannerTip, setBannerTip] = useState<string>('点亮亮的恐龙或工程车卡片！');
  const [shakeTileId, setShakeTileId] = useState<string | null>(null);

  const blockedIds = useMemo(() => getBlockedTileIds(game.board), [game.board]);

  const remainingTiles = game.board.length + game.staging.length + game.tray.length;
  const progressPct =
    game.totalTiles > 0 ? Math.round(((game.totalTiles - remainingTiles) / game.totalTiles) * 100) : 100;

  useEffect(() => {
    if (game.status === 'won') {
      audioEngine.playVictory(soundEnabled);
      audioEngine.speakChinese('太棒啦，过关啦！', voiceEnabled);
      try {
        void confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.55 },
        });
      } catch {
        // Ignore confetti error in headless/non-canvas environments
      }
    }
  }, [game.status, soundEnabled, voiceEnabled]);

  const startLevel = (nextLevel: number) => {
    audioEngine.unlock();
    audioEngine.playTool(soundEnabled);
    setLevelNumber(nextLevel);
    setGame(createGameState(nextLevel));
    setBannerTip('点亮亮的恐龙或工程车卡片！');
  };

  const handleBoardTileTap = (tileId: string) => {
    audioEngine.unlock();
    const tile = game.board.find((t) => t.id === tileId);
    if (!tile) return;

    if (blockedIds.has(tileId)) {
      audioEngine.playBlockedTap(soundEnabled);
      setShakeTileId(tileId);
      setBannerTip('这张卡被上面压住啦，先点亮亮的卡片哦！');
      window.setTimeout(() => {
        setShakeTileId((prev) => (prev === tileId ? null : prev));
      }, 300);
      return;
    }

    const catalogItem = TILE_CATALOG_MAP[tile.kind];
    const next = pickBoardTile(game, tileId);
    if (next === game) return;

    setGame(next);
    if (next.lastMatchedKind) {
      const matchedName = TILE_CATALOG_MAP[next.lastMatchedKind].name;
      audioEngine.playMatch(soundEnabled);
      audioEngine.speakChinese(`太棒了，消除三个${matchedName}`, voiceEnabled);
      setBannerTip(`叮咚！3 个${matchedName}消除啦！`);
    } else {
      audioEngine.playTap(soundEnabled);
      audioEngine.speakChinese(catalogItem.speechText, voiceEnabled);
      setBannerTip(`选了「${catalogItem.name}」，再找一样的凑 3 个！`);
    }
  };

  const handleStagingTileTap = (tileId: string) => {
    audioEngine.unlock();
    const tile = game.staging.find((t) => t.id === tileId);
    if (!tile) return;

    const catalogItem = TILE_CATALOG_MAP[tile.kind];
    const next = pickStagingTile(game, tileId);
    if (next === game) return;

    setGame(next);
    if (next.lastMatchedKind) {
      const matchedName = TILE_CATALOG_MAP[next.lastMatchedKind].name;
      audioEngine.playMatch(soundEnabled);
      audioEngine.speakChinese(`太棒了，消除三个${matchedName}`, voiceEnabled);
      setBannerTip(`叮咚！3 个${matchedName}消除啦！`);
    } else {
      audioEngine.playTap(soundEnabled);
      audioEngine.speakChinese(catalogItem.speechText, voiceEnabled);
      setBannerTip(`放回「${catalogItem.name}」到槽位啦！`);
    }
  };

  const handleMoveOut = () => {
    audioEngine.unlock();
    const next = applyMoveOut(game);
    if (next === game) return;
    audioEngine.playTool(soundEnabled);
    setGame(next);
    setBannerTip('移出 3 张卡片到暂存区，随时可以点回来！');
  };

  const handleShuffle = () => {
    audioEngine.unlock();
    const next = applyShuffle(game);
    if (next === game) return;
    audioEngine.playTool(soundEnabled);
    setGame(next);
    setBannerTip('洗牌成功！看看新的图案在哪里~');
  };

  const handleUndo = () => {
    audioEngine.unlock();
    const next = applyUndo(game);
    if (next === game) return;
    audioEngine.playTool(soundEnabled);
    setGame(next);
    setBannerTip('退回上一步啦！');
  };

  const handleRevive = () => {
    audioEngine.unlock();
    const next = applyRevive(game);
    if (next === game) return;
    audioEngine.playMatch(soundEnabled);
    audioEngine.speakChinese('复活成功，加油！', voiceEnabled);
    setGame(next);
    setBannerTip('魔法复活成功！继续找相同的卡片吧！');
  };

  return (
    <div className="safe-pad flex h-full w-full max-w-full flex-col items-center justify-between overflow-hidden">
      {/* Top Header */}
      <header className="flex w-full max-w-3xl shrink-0 flex-col gap-1.5">
        <div className="flex w-full items-center justify-between gap-2 rounded-2xl border-2 border-amber-200 bg-white/85 px-2.5 py-2 shadow-sm backdrop-blur-xs sm:px-3">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div className="h-8 w-8 shrink-0 rounded-xl bg-amber-100 p-1 sm:h-9 sm:w-9">
              <TileIllustration kind="trex" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-sm font-black text-amber-950 sm:text-lg">
                {game.level.title}
              </h1>
              <p className="truncate text-[11px] font-bold text-amber-700 sm:text-xs">
                {bannerTip}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => {
                audioEngine.unlock();
                setSoundEnabled((v) => !v);
              }}
              className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 transition active:scale-95 sm:h-9 sm:w-9 ${
                soundEnabled
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-slate-100 text-slate-400'
              }`}
              title={soundEnabled ? '关闭音效' : '开启音效'}
              aria-label={soundEnabled ? '关闭音效' : '开启音效'}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.unlock();
                setVoiceEnabled((v) => {
                  const nextVal = !v;
                  if (!nextVal) audioEngine.stopSpeech();
                  return nextVal;
                });
              }}
              className={`flex h-8 w-8 items-center justify-center gap-1 rounded-xl border-2 text-xs font-extrabold transition active:scale-95 sm:h-9 sm:w-auto sm:px-2 ${
                voiceEnabled
                  ? 'border-sky-300 bg-sky-50 text-sky-700'
                  : 'border-slate-200 bg-slate-100 text-slate-400'
              }`}
              title={voiceEnabled ? '关闭语音读词' : '开启语音读词'}
              aria-label={voiceEnabled ? '关闭语音读词' : '开启语音读词'}
            >
              <MessageSquareText className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{voiceEnabled ? '读词开' : '读词关'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHelp(true)}
              className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-amber-300 bg-amber-50 text-amber-700 active:scale-95 sm:h-9 sm:w-9"
              title="玩法帮助"
              aria-label="玩法帮助"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => startLevel(levelNumber)}
              className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-orange-300 bg-orange-50 text-orange-700 active:scale-95 sm:h-9 sm:w-9"
              title="重玩本关"
              aria-label="重玩本关"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Level selector pills + progress bar */}
        <div className="flex w-full items-center justify-between gap-2 px-0.5">
          <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-0.5">
            {LEVELS.map((lvl) => {
              const active = lvl.id === game.level.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => startLevel(lvl.id)}
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold transition active:scale-95 sm:px-2.5 sm:text-xs ${
                    active
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'bg-white/75 text-amber-800 hover:bg-white'
                  }`}
                >
                  第{lvl.id}关
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 text-[11px] font-extrabold text-amber-900 sm:text-xs">
            <span>{progressPct}%</span>
            <div className="h-2.5 w-14 overflow-hidden rounded-full bg-white/80 ring-1 ring-amber-200 sm:w-24">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-lime-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Layered Board */}
      <main
        className="relative my-1.5 flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center"
        style={{ containerType: 'size' }}
      >
        <div
          className="relative flex items-center justify-center rounded-3xl border-4 border-amber-200/80 bg-amber-100/45 p-2 shadow-inner"
          style={{
            width: `min(100cqw, calc(100cqh * ${game.level.boardWidth} / ${game.level.boardHeight}), 640px)`,
            height: `min(100cqh, calc(100cqw * ${game.level.boardHeight} / ${game.level.boardWidth}), ${Math.round((640 * game.level.boardHeight) / game.level.boardWidth)}px)`,
          }}
        >
          <div className="relative h-full w-full">
            {game.board.map((tile) => {
              const occluded = blockedIds.has(tile.id);
              const catalog = TILE_CATALOG_MAP[tile.kind];
              const isShaking = shakeTileId === tile.id;

              const leftPct = (tile.x / game.level.boardWidth) * 100;
              const topPct = (tile.y / game.level.boardHeight) * 100;
              const widthPct = (CARD_UNIT_SIZE / game.level.boardWidth) * 100;
              const heightPct = (CARD_UNIT_SIZE / game.level.boardHeight) * 100;

              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleBoardTileTap(tile.id)}
                  aria-label={`${catalog.name}${occluded ? '（被遮挡）' : ''}`}
                  data-occluded={occluded ? 'true' : 'false'}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    width: `${widthPct}%`,
                    height: `${heightPct}%`,
                    zIndex: tile.layer * 20 + Math.round(tile.y),
                  }}
                  className={`absolute p-[3px] transition-transform duration-150 focus:outline-none ${
                    occluded ? 'cursor-not-allowed' : 'cursor-pointer active:scale-95 hover:scale-[1.03]'
                  } ${isShaking ? 'translate-x-1' : ''}`}
                >
                  <div
                    className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-2xl border-[3px] p-1 shadow-md transition-all ${
                      occluded ? 'brightness-65 saturate-50' : 'shadow-lg ring-2 ring-white/70'
                    }`}
                    style={{
                      backgroundColor: occluded ? '#cbd5e1' : catalog.bgTint,
                      borderColor: occluded ? '#64748b' : catalog.borderTint,
                      boxShadow: occluded
                        ? '0 3px 0 #475569'
                        : `0 5px 0 ${catalog.borderTint}, 0 8px 12px rgba(15,23,42,0.14)`,
                    }}
                  >
                    <div className="min-h-0 w-full flex-1 p-0.5">
                      <TileIllustration kind={tile.kind} />
                    </div>
                    <span
                      className="w-full truncate rounded-md bg-white/85 px-1 text-center text-[10px] leading-tight font-black sm:text-xs"
                      style={{ color: occluded ? '#475569' : catalog.badgeColor }}
                    >
                      {catalog.name}
                    </span>

                    {occluded && (
                      <div className="pointer-events-none absolute inset-0 bg-slate-900/20" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Bottom Staging + 7-Slot Holding Tray + Power-up Toolbar */}
      <footer className="flex w-full max-w-3xl shrink-0 flex-col items-center gap-2">
        {/* Staging Area (appears when tiles are moved out) */}
        {game.staging.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/90 px-3 py-1.5 shadow-xs">
            <span className="mr-1 text-xs font-extrabold text-sky-700">暂存区：</span>
            {game.staging.map((tile) => {
              const catalog = TILE_CATALOG_MAP[tile.kind];
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleStagingTileTap(tile.id)}
                  aria-label={`暂存区 ${catalog.name}`}
                  className="animate-tile-pop flex h-12 w-12 flex-col items-center justify-center rounded-xl border-2 p-0.5 shadow-sm transition active:scale-95 sm:h-14 sm:w-14"
                  style={{
                    backgroundColor: catalog.bgTint,
                    borderColor: catalog.borderTint,
                  }}
                >
                  <TileIllustration kind={tile.kind} className="h-9 w-9 sm:h-10 sm:w-10" />
                </button>
              );
            })}
          </div>
        )}

        {/* 7-Slot Holding Tray */}
        <div className="w-full max-w-xl rounded-3xl border-4 border-amber-400 bg-amber-900/15 p-2 shadow-inner">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {Array.from({ length: TRAY_CAPACITY }).map((_, idx) => {
              const tile = game.tray[idx];
              if (!tile) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-amber-300/80 bg-amber-50/65"
                  >
                    <span className="h-2 w-2 rounded-full bg-amber-300/70" />
                  </div>
                );
              }

              const catalog = TILE_CATALOG_MAP[tile.kind];
              return (
                <div
                  key={tile.id}
                  className="animate-tile-pop flex aspect-square flex-col items-center justify-between overflow-hidden rounded-2xl border-[3px] p-0.5 shadow-sm"
                  style={{
                    backgroundColor: catalog.bgTint,
                    borderColor: catalog.borderTint,
                  }}
                >
                  <div className="min-h-0 w-full flex-1">
                    <TileIllustration kind={tile.kind} />
                  </div>
                  <span
                    className="hidden w-full truncate text-center text-[9px] leading-none font-black sm:block"
                    style={{ color: catalog.badgeColor }}
                  >
                    {catalog.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Action Buttons */}
        <div className="grid w-full max-w-xl grid-cols-4 gap-2">
          <button
            type="button"
            onClick={handleMoveOut}
            disabled={game.tray.length === 0 || game.charges.moveOut <= 0 || game.status === 'won'}
            className="relative flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-sky-300 bg-white py-2 text-sky-800 shadow-sm transition active:scale-95 disabled:opacity-45"
          >
            <ArrowRightFromLine className="h-5 w-5 text-sky-600" />
            <span className="text-xs font-extrabold">移出 3 张</span>
            <span className="absolute -top-1.5 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-black text-white">
              {game.charges.moveOut}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            disabled={game.board.length <= 1 || game.charges.shuffle <= 0 || game.status === 'won'}
            className="relative flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-amber-300 bg-white py-2 text-amber-800 shadow-sm transition active:scale-95 disabled:opacity-45"
          >
            <Shuffle className="h-5 w-5 text-amber-600" />
            <span className="text-xs font-extrabold">洗牌</span>
            <span className="absolute -top-1.5 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-[11px] font-black text-white">
              {game.charges.shuffle}
            </span>
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={game.history.length === 0 || game.charges.undo <= 0 || game.status === 'won'}
            className="relative flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 border-emerald-300 bg-white py-2 text-emerald-800 shadow-sm transition active:scale-95 disabled:opacity-45"
          >
            <Undo2 className="h-5 w-5 text-emerald-600" />
            <span className="text-xs font-extrabold">撤回</span>
            <span className="absolute -top-1.5 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[11px] font-black text-white">
              {game.charges.undo}
            </span>
          </button>

          <button
            type="button"
            onClick={handleRevive}
            disabled={game.status !== 'tray_full'}
            className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 py-2 shadow-sm transition active:scale-95 disabled:opacity-45 ${
              game.status === 'tray_full'
                ? 'animate-pulse border-rose-400 bg-rose-500 text-white'
                : 'border-rose-200 bg-white text-rose-700'
            }`}
          >
            <HeartHandshake className="h-5 w-5" />
            <span className="text-xs font-extrabold">复活</span>
            <span className="absolute -top-1.5 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-black text-white ring-2 ring-white">
              {game.charges.revive}
            </span>
          </button>
        </div>
      </footer>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}

      <StatusModal
        status={game.status}
        level={game.level}
        canMoveOut={game.charges.moveOut > 0 && game.tray.length > 0}
        onRevive={handleRevive}
        onMoveOut={handleMoveOut}
        onReplay={() => startLevel(levelNumber)}
        onNextLevel={() => startLevel(levelNumber + 1)}
      />
    </div>
  );
}

export default App;
