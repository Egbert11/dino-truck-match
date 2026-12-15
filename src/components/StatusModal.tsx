import { RotateCcw, ArrowRight, HeartHandshake, Sparkles } from 'lucide-react';
import type { GameStatus } from '../game/engine';
import type { LevelConfig } from '../game/levels';

interface StatusModalProps {
  status: GameStatus;
  level: LevelConfig;
  canMoveOut: boolean;
  onRevive: () => void;
  onMoveOut: () => void;
  onReplay: () => void;
  onNextLevel: () => void;
}

export function StatusModal({
  status,
  level,
  canMoveOut,
  onRevive,
  onMoveOut,
  onReplay,
  onNextLevel,
}: StatusModalProps) {
  if (status === 'playing') return null;

  if (status === 'won') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label="过关庆祝"
      >
        <div className="animate-bounce-in w-full max-w-sm rounded-3xl border-4 border-yellow-300 bg-gradient-to-b from-amber-50 to-white p-6 text-center shadow-2xl">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400 text-white shadow-lg">
            <Sparkles className="h-9 w-9" />
          </div>
          <h2 className="text-2xl font-black text-amber-900">太棒啦！过关啦！</h2>
          <p className="mt-2 text-sm font-bold text-amber-700">{level.encouragement}</p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={onNextLevel}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 py-3.5 text-lg font-extrabold text-white shadow-md active:scale-95"
            >
              <span>玩下一关</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onReplay}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-white py-3 text-base font-bold text-amber-800 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>再玩一次这关</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="格子排满提醒"
    >
      <div className="animate-bounce-in w-full max-w-sm rounded-3xl border-4 border-sky-300 bg-gradient-to-b from-sky-50 to-white p-6 text-center shadow-2xl">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-sky-400 text-white shadow-lg">
          <HeartHandshake className="h-9 w-9" />
        </div>
        <h2 className="text-2xl font-black text-sky-950">小格子排满啦！</h2>
        <p className="mt-2 text-sm font-bold text-sky-700">
          没关系哦！用一下魔法「复活」把 3 张卡移出去，马上就能继续消啦！
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onRevive}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-pink-400 to-rose-500 py-3.5 text-lg font-extrabold text-white shadow-md active:scale-95"
          >
            <HeartHandshake className="h-5 w-5" />
            <span>魔法复活（移出3张）</span>
          </button>

          {canMoveOut && (
            <button
              type="button"
              onClick={onMoveOut}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 py-3 text-base font-extrabold text-white shadow-md active:scale-95"
            >
              <span>使用「移出」道具</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReplay}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-sky-200 bg-white py-2.5 text-sm font-bold text-sky-700 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            <span>重新开始这一关</span>
          </button>
        </div>
      </div>
    </div>
  );
}
