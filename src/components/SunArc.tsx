import React from "react";
import { motion } from "motion/react";
import { Sun, Moon, Sparkles, Navigation } from "lucide-react";

interface SunArcProps {
  standardDate: Date;
  syuruqTimeStr: string;   // "HH:MM"
  maghribTimeStr: string;  // "HH:MM"
  zuhurTimeStr: string;    // "HH:MM"
}

function SunArc({
  standardDate,
  syuruqTimeStr,
  maghribTimeStr,
  zuhurTimeStr,
}: SunArcProps) {
  // Convert "HH:MM" to minutes from midnight
  const parseTimeToMin = (timeStr: string): number => {
    if (!timeStr) return 720;
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  };

  const currentMin = standardDate.getHours() * 60 + standardDate.getMinutes();
  const syuruqMin = parseTimeToMin(syuruqTimeStr);
  const maghribMin = parseTimeToMin(maghribTimeStr);
  const zuhurMin = parseTimeToMin(zuhurTimeStr);

  const isDaylight = currentMin >= syuruqMin && currentMin < maghribMin;

  // Calculate Bezier path coordinates at progress t (0 to 1)
  // P0 = (20, 110), P1 = (160, 20), P2 = (300, 110)
  // Quad Bezier equation: B(t) = (1-t)^2 * P0 + 2 * (1-t) * t * P1 + t^2 * P2
  const getBezierPoint = (t: number) => {
    const p0 = { x: 20, y: 110 };
    const p1 = { x: 160, y: 20 };
    const p2 = { x: 300, y: 110 };

    const x = Math.pow(1 - t, 2) * p0.x + 2 * (1 - t) * t * p1.x + Math.pow(t, 2) * p2.x;
    const y = Math.pow(1 - t, 2) * p0.y + 2 * (1 - t) * t * p1.y + Math.pow(t, 2) * p2.y;

    return { x, y };
  };

  let progress = 0;
  let trackerPos = { x: 160, y: 20 };

  if (isDaylight) {
    // scale from syuruq to maghrib
    const totalDaylightMin = maghribMin - syuruqMin;
    progress = Math.max(0, Math.min(1, (currentMin - syuruqMin) / (totalDaylightMin || 1)));
    trackerPos = getBezierPoint(progress);
  } else {
    // Night progress: from maghrib through midnight to syuruq next morning.
    // Total night minutes
    let nightElapsed = 0;
    let totalNightMin = 0;

    if (currentMin >= maghribMin) {
      nightElapsed = currentMin - maghribMin;
      totalNightMin = (1440 - maghribMin) + syuruqMin;
    } else {
      nightElapsed = (1440 - maghribMin) + currentMin;
      totalNightMin = (1440 - maghribMin) + syuruqMin;
    }

    progress = Math.max(0, Math.min(1, nightElapsed / (totalNightMin || 1)));
    trackerPos = getBezierPoint(progress);
  }

  return (
    <div 
      className="bg-slate-950/40 p-5 rounded-3xl border border-white/5 flex flex-col gap-4 relative overflow-hidden backdrop-blur-md"
      id="astronomical-sun-arc"
    >
      {/* Visual Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Navigation className="w-3.5 h-3.5 text-emerald-400 rotate-45" />
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lintasan Astronomis Angkasa</span>
        </div>
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-900 border border-white/5 text-slate-450 rounded-full">
          {isDaylight ? "Fase Siang (Matahari)" : "Fase Malam (Rembulan)"}
        </span>
      </div>

      {/* SVG Canvas Dome Arc */}
      <div className="relative flex justify-center items-center py-2">
        
        {/* Subtle background stars/particles if nighttime */}
        {!isDaylight && (
          <div className="absolute inset-0 opacity-40 pointer-events-none">
            <Sparkles className="w-4 h-4 text-indigo-400 absolute top-2 left-10 animate-pulse text-[8px]" />
            <Sparkles className="w-3 h-3 text-slate-400 absolute top-12 right-12 animate-pulse" />
          </div>
        )}

        <svg className="w-full max-w-[320px] aspect-[320/130]" viewBox="0 0 320 130">
          <defs>
            {/* Sunrise Gradient */}
            <linearGradient id="sun-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#ef4444" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
            </linearGradient>
            
            {/* Ambient arc strokes */}
            <linearGradient id="arc-gradient-day" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#10b981" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.15" />
            </linearGradient>

            <linearGradient id="arc-gradient-night" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#a5b4fc" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#312e81" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Golden background shading during day */}
          {isDaylight && (
            <path
              d="M 20 110 Q 160 20 300 110 Z"
              fill="url(#sun-gradient)"
              className="opacity-40"
            />
          )}

          {/* Dotted Arch Trail path */}
          <path
            d="M 20 110 Q 160 20 300 110"
            fill="transparent"
            stroke={isDaylight ? "url(#arc-gradient-day)" : "url(#arc-gradient-night)"}
            strokeWidth="2.5"
            strokeDasharray={isDaylight ? "6 4" : "4 6"}
            className="transition-all duration-700"
          />

          {/* Horizon Line Ground Base */}
          <line
            x1="10"
            y1="110"
            x2="310"
            y2="110"
            stroke="#1e293b"
            strokeWidth="2"
          />

          {/* East / West indicators */}
          <text x="20" y="125" fontSize="8" fill="#64748b" fontWeight="bold" textAnchor="middle">WETAN (TIMUR)</text>
          <text x="300" y="125" fontSize="8" fill="#64748b" fontWeight="bold" textAnchor="middle">KULON (BARAT)</text>
          <text x="160" y="15" fontSize="8" fill="#f59e0b" fontWeight="bold" textAnchor="middle" className="tracking-widest">ZENITH (ZUHUR)</text>

          {/* Dynamic Active Asteroid Tracker (Sun or Moon) */}
          <motion.g
            animate={{ x: trackerPos.x, y: trackerPos.y }}
            transition={{ tension: 100, friction: 15, type: "spring" }}
          >
            {isDaylight ? (
              // Solar Tracker with glowing circle ring
              <g id="daytime-sun-node">
                <circle r="14" fill="#f59e0b" className="opacity-20 animate-ping" />
                <circle r="10" fill="#f59e0b" className="opacity-40 animate-pulse" />
                <circle r="6" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
              </g>
            ) : (
              // Lunar Tracker with glowing crescent
              <g id="nighttime-moon-node">
                <circle r="12" fill="#818cf8" className="opacity-20 animate-pulse" />
                <circle r="8" fill="#c7d2fe" className="opacity-40" />
                <circle r="5" fill="#e0e7ff" />
              </g>
            )}
          </motion.g>

          {/* Key Marker pins on Horizon */}
          <circle cx="20" cy="110" r="3" fill="#ef4444" />
          <circle cx="300" cy="110" r="3" fill="#3b82f6" />
        </svg>
      </div>

      {/* Astro Metadata textual values */}
      <div className="grid grid-cols-3 text-center text-[10px] font-semibold border-t border-white/5 pt-3">
        <div id="astro-syuruq">
          <span className="text-slate-500 block uppercase tracking-wider text-[9px]">Syuruq</span>
          <span className="text-amber-300 font-bold font-mono">{syuruqTimeStr}</span>
        </div>
        <div id="astro-zuhur" className="border-x border-white/5">
          <span className="text-slate-500 block uppercase tracking-wider text-[9px]">Transit</span>
          <span className="text-emerald-400 font-bold font-mono">{zuhurTimeStr}</span>
        </div>
        <div id="astro-maghrib">
          <span className="text-slate-500 block uppercase tracking-wider text-[9px]">Ghurub</span>
          <span className="text-rose-450 text-rose-400 font-bold font-mono">{maghribTimeStr}</span>
        </div>
      </div>
    </div>
  );
}

export default React.memo(SunArc, (prevProps, nextProps) => {
  const prevMin = prevProps.standardDate.getHours() * 60 + prevProps.standardDate.getMinutes();
  const nextMin = nextProps.standardDate.getHours() * 60 + nextProps.standardDate.getMinutes();
  
  return (
    prevMin === nextMin &&
    prevProps.syuruqTimeStr === nextProps.syuruqTimeStr &&
    prevProps.maghribTimeStr === nextProps.maghribTimeStr &&
    prevProps.zuhurTimeStr === nextProps.zuhurTimeStr
  );
});

