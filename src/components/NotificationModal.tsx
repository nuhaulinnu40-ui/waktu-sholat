/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { Volume2, VolumeX, BellRing, Compass, Sun } from "lucide-react";
import { startAlarmLoop, stopAlarmLoop, playMbahSpeech, playPrayerChime, playTarhimSpeech, playAdzanSpeech, playJokowiSpeech, startJokowiAlarmLoop } from "../utils/audio";
import { motion, AnimatePresence } from "motion/react";

interface NotificationModalProps {
  isOpen: boolean;
  prayerName: string;
  isIstiwa: boolean;
  timeString: string;
  soundType?: string;
  onClose: () => void;
}

function NotificationModal({
  isOpen,
  prayerName,
  isIstiwa,
  timeString,
  soundType = "adzan",
  onClose,
}: NotificationModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Direct selected sound routing
      if (soundType === "tarhim") {
        playTarhimSpeech();
      } else if (soundType === "adzan") {
        playAdzanSpeech(prayerName);
      } else if (soundType === "mbah") {
        startAlarmLoop();
      } else if (soundType === "jokowi") {
        startJokowiAlarmLoop();
      } else if (soundType === "chime") {
        playPrayerChime();
      } else if (soundType === "mati") {
        // Silent notification
      } else {
        playPrayerChime(); // safe default
      }
    } else {
      stopAlarmLoop();
    }
    return () => {
      stopAlarmLoop();
    };
  }, [isOpen, soundType, prayerName]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-[#020617]/85 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 45, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 25, rotate: 1.5 }}
            transition={{ type: "spring", damping: 20, stiffness: 220, mass: 0.9 }}
            className="bg-slate-900/95 backdrop-blur-md border border-white/10 max-w-sm w-full rounded-[32px] p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden"
            id="alarm-modal"
          >
            {/* Ornamental Background Patterns */}
            <div className="absolute inset-0 opacity-[0.02] select-none pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,0 L100,100 M100,0 L0,100 M50,0 L50,100 M0,50 L100,50" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              {/* Animated Pulsing Sound Ring */}
              <div className="relative mb-6">
                <span className="absolute inset-0 rounded-full bg-emerald-500/10 animate-ping" style={{ animationDuration: "2s" }}></span>
                <span className="absolute -inset-4 rounded-full bg-emerald-500/5 animate-pulse" style={{ animationDuration: "1.5s" }}></span>
                <div className="relative w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <BellRing className="w-8 h-8 animate-bounce" />
                </div>
              </div>

              {/* Title / Header */}
              <h2 className="text-xl font-bold font-sans text-white tracking-wide">
                Waktu Sholat Telah Tiba!
              </h2>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">
                {isIstiwa ? "Kalkulasi Waktu Istiwa" : "Kalkulasi Waktu Standar"}
              </p>

              {/* Active Prayer Detail */}
              <div className="my-5 bg-slate-950/60 border border-white/5 px-6 py-4 rounded-2xl w-full shadow-inner">
                <h3 className="text-2xl font-extrabold text-white capitalize tracking-wide font-sans mb-1">
                  {prayerName}
                </h3>
                <p className="font-mono text-lg font-bold text-amber-300">
                  {timeString}
                </p>
              </div>

              {/* Devout Quote or Message */}
              <p className="text-xs text-slate-300 italic max-w-sm mb-6 leading-relaxed">
                "Sesungguhnya sholat itu memiliki waktu yang telah ditetapkan bagi orang-orang beriman."
                <span className="block text-[10px] text-slate-500 mt-1.5 not-italic font-sans">— QS. An-Nisa: 103</span>
              </p>

              {/* CTA Option Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 w-full">
                <button
                  onClick={() => {
                    stopAlarmLoop();
                    if (soundType === "jokowi") {
                      playJokowiSpeech();
                    } else if (soundType === "tarhim") {
                      playTarhimSpeech();
                    } else if (soundType === "adzan") {
                      playAdzanSpeech(prayerName);
                    } else if (soundType === "chime") {
                      playPrayerChime();
                    } else {
                      playMbahSpeech();
                    }
                  }}
                  className="flex-1 py-2.5 px-4 bg-slate-800 border border-white/5 text-slate-200 rounded-xl hover:bg-slate-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-slate-300" />
                  Ulangi Alarm
                </button>
                
                <button
                  onClick={() => {
                    stopAlarmLoop();
                    onClose();
                  }}
                  className="flex-1 py-2.5 px-4 bg-amber-400 text-slate-950 hover:bg-amber-300 font-bold rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-xs cursor-pointer"
                >
                  <VolumeX className="w-4 h-4" />
                  Heningkan & Tutup
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const NotificationModalMemo = React.memo(NotificationModal);
export default NotificationModalMemo;

// Re-expose playPrayerChime to external buttons
export { playPrayerChime };

