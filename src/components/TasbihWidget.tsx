import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, Volume2, VolumeX, Flame } from "lucide-react";

function TasbihWidget({ accentColor = "emerald" }: { accentColor?: string }) {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem("tasbih_count");
    return saved ? parseInt(saved, 10) : 0;
  });

  const [target, setTarget] = useState<number>(() => {
    const saved = localStorage.getItem("tasbih_target");
    return saved ? parseInt(saved, 10) : 33;
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem("tasbih_sound") !== "false";
  });

  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem("tasbih_streak");
    return saved ? parseInt(saved, 10) : 0;
  });

  const colorMap: Record<string, {
    text: string;
    circleStroke: string;
    presetActive: string;
    glowDot: string;
  }> = {
    emerald: {
      text: "text-emerald-400",
      circleStroke: "#10b981",
      presetActive: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300",
      glowDot: "bg-emerald-500 shadow-[0_0_8px_#10b981]"
    },
    blue: {
      text: "text-blue-400",
      circleStroke: "#3b82f6",
      presetActive: "bg-blue-500/20 border-blue-500/40 text-blue-300",
      glowDot: "bg-blue-500 shadow-[0_0_8px_#3b82f6]"
    },
    purple: {
      text: "text-fuchsia-400",
      circleStroke: "#d946ef",
      presetActive: "bg-fuchsia-500/20 border-fuchsia-500/40 text-fuchsia-300",
      glowDot: "bg-fuchsia-500 shadow-[0_0_8px_#d946ef]"
    },
    orange: {
      text: "text-orange-400",
      circleStroke: "#f97316",
      presetActive: "bg-orange-500/20 border-orange-500/40 text-orange-300",
      glowDot: "bg-orange-500 shadow-[0_0_8px_#f97316]"
    }
  };

  const activeColor = colorMap[accentColor] || colorMap.emerald;

  useEffect(() => {
    localStorage.setItem("tasbih_count", count.toString());
  }, [count]);

  useEffect(() => {
    localStorage.setItem("tasbih_target", target.toString());
  }, [target]);

  useEffect(() => {
    localStorage.setItem("tasbih_sound", soundEnabled.toString());
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem("tasbih_streak", streak.toString());
  }, [streak]);

  // Web Audio API pure crystal-ding sound synthesizer to ensure offline compatibility
  const playClickSound = (isReset = false) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (isReset) {
        // elegant swoosh/reset frequency sweep
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else {
        // High-end tactical click sound
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      }
    } catch (e) {
      // safe fallback if audio context blocked/unsupported
    }
  };

  const handleInteract = () => {
    let nextCount = count + 1;
    let limitReached = false;

    if (target > 0 && nextCount >= target) {
      // reached goal boundary
      nextCount = 0;
      limitReached = true;
      setStreak(prev => prev + 1);
      playClickSound(true);
      
      // Haptic vibrate feedback (150ms gentle pulse)
      if (navigator.vibrate) {
        navigator.vibrate([150, 100, 150]);
      }
    } else {
      playClickSound(false);
      if (navigator.vibrate) {
        navigator.vibrate(40);
      }
    }

    setCount(nextCount);
  };

  const handleReset = () => {
    setCount(0);
    setStreak(0);
    playClickSound(true);
  };

  // Target ratios
  const progressRatio = target > 0 ? (count / target) * 100 : 0;
  const strokeDashoffset = 220 - (220 * progressRatio) / 100;

  return (
    <div 
      className="bg-slate-950/50 backdrop-blur-md rounded-3xl p-5 border border-white/5 shadow-xl flex flex-col justify-between h-full"
      id="tasbih-interactive-widget"
    >
      <div className="flex justify-between items-center border-b border-white/5 pb-3.5 mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${activeColor.glowDot}`}></div>
          <span className="text-xs font-extrabold tracking-widest text-slate-350 uppercase">Widget Tasbih Digital</span>
        </div>
        
        <div className="flex items-center gap-1.5">
          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-1.5 rounded-lg border transition-all text-xs ${
              soundEnabled 
                ? `bg-slate-800 border-white/15 ${activeColor.text}` 
                : "bg-slate-900 border-white/5 text-slate-500 hover:text-slate-400"
            }`}
            title="Toggle Sound"
            id="tasbih-sound-toggle"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Reset button */}
          <button
            onClick={handleReset}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-400 hover:text-slate-200 rounded-lg text-xs transition-all active:scale-95"
            title="Reset Counter"
            id="tasbih-reset-button"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Primary Tasbih Interaction Area */}
      <div className="flex flex-col items-center justify-center my-2 gap-4">
        
        {/* Satisfying Dial Dial */}
        <div className="relative flex items-center justify-center">
          
          {/* Progress circle SVG background */}
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="40"
              className="stroke-slate-900 fill-transparent"
              strokeWidth="6"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="40"
              className="fill-transparent shadow-lg"
              stroke={activeColor.circleStroke}
              strokeWidth="6"
              strokeDasharray="251"
              animate={{ strokeDashoffset: 251 - (251 * progressRatio) / 100 }}
              transition={{ tension: 150, friction: 12, type: "spring" }}
            />
          </svg>

          {/* Center Click Target */}
          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={handleInteract}
            className="absolute w-24 h-24 rounded-full bg-gradient-to-tr from-slate-900 to-slate-850 hover:to-slate-800 border border-white/10 flex flex-col items-center justify-center shadow-lg cursor-pointer focus:outline-none"
            id="tasbih-tap-action"
          >
            <div className="text-3xl font-extrabold font-mono text-white tracking-tighter">
              {count}
            </div>
            <div className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold mt-1">
              TAP ME
            </div>
          </motion.button>
        </div>

        {/* Target Presets Picker */}
        <div className="flex justify-center gap-1.5 w-full">
          {[33, 99, 100, 1000].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTarget(t);
                setCount(0);
                playClickSound(true);
              }}
              className={`flex-1 py-1.5 px-1 rounded-xl text-[10px] font-bold border transition-all ${
                target === t 
                  ? activeColor.presetActive 
                  : "bg-slate-900 border-white/5 text-slate-400 hover:text-slate-350"
              }`}
              id={`tasbih-preset-${t}`}
            >
              {t}x
            </button>
          ))}
        </div>

      </div>

      {/* Target Progress Metas */}
      <div className="border-t border-white/5 pt-3.5 mt-2 flex justify-between items-center text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Target</span>
          <span className="text-slate-200 font-semibold">{target > 0 ? `${target} x` : "Unlimit"}</span>
        </div>
        
        {/* Streak Flame Tracker */}
        {streak > 0 && (
          <div className={`flex items-center gap-1.5 bg-slate-900 border border-white/5 px-2.5 py-1 rounded-xl ${activeColor.text}`}>
            <Flame className="w-3.5 h-3.5 fill-current animate-bounce" />
            <span className="font-bold text-[10px] leading-none">{streak} Streak</span>
          </div>
        )}

        <div className="text-right">
          <span className="text-slate-500 block text-[9px] uppercase tracking-wider">Selesai</span>
          <span className={`font-bold ${activeColor.text}`}>{Math.round(progressRatio)}%</span>
        </div>
      </div>
    </div>
  );
}

export default React.memo(TasbihWidget);

