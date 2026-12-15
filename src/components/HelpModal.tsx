import { X, Sparkles } from 'lucide-react';
import { TileIllustration } from './TileIllustration';

interface HelpModalProps {
  onClose: () => void;
}

export function HelpModal({ onClose }: HelpModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="玩法小提示"
    >
      <div
        className="animate-bounce-in relative w-full max-w-md rounded-3xl border-4 border-amber-300 bg-amber-50 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm active:scale-95"
          aria-label="关闭帮助"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-amber-500" />
          <h2 className="text-xl font-extrabold text-amber-900">怎么玩？超简单！</h2>
        </div>

        <div className="space-y-3 text-sm font-bold text-slate-700">
          <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xs">
            <div className="h-12 w-12 shrink-0 rounded-xl border-2 border-emerald-400 bg-emerald-50 p-1">
              <TileIllustration kind="trex" />
            </div>
            <div>
              <p className="text-base text-emerald-800">1. 点亮亮的卡片</p>
              <p className="text-xs font-medium text-slate-500">
                亮起来的卡片可以点，暗暗的卡片被压在下面，先把上面的点走哦！
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xs">
            <div className="flex shrink-0 items-center gap-1 rounded-xl bg-amber-100 px-2 py-1.5">
              <div className="h-8 w-8 rounded-lg bg-white p-0.5">
                <TileIllustration kind="excavator" />
              </div>
              <div className="h-8 w-8 rounded-lg bg-white p-0.5">
                <TileIllustration kind="excavator" />
              </div>
              <div className="h-8 w-8 rounded-lg bg-white p-0.5">
                <TileIllustration kind="excavator" />
              </div>
            </div>
            <div>
              <p className="text-base text-amber-800">2. 凑齐 3 个自动消除</p>
              <p className="text-xs font-medium text-slate-500">
                卡片会飞到下面的 7 个格子里，凑齐 3 个一样的就叮咚消除！
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-3 shadow-xs">
            <p className="mb-1 text-base text-sky-800">3. 魔法小道具来帮忙</p>
            <p className="text-xs font-medium text-slate-500 leading-relaxed">
              • <strong>移出</strong>：把底下前 3 张卡先放到旁边暂存区<br />
              • <strong>洗牌</strong>：把场上卡片重新变个位置<br />
              • <strong>撤回</strong>：点错啦？退回上一步<br />
              • <strong>复活</strong>：格子满啦也不怕，点一下继续玩！
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 py-3.5 text-lg font-extrabold text-white shadow-md active:scale-95"
        >
          我知道啦，开始玩！
        </button>
      </div>
    </div>
  );
}
