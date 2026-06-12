/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { getIstiwaTimeFromStandard, gregorianToHijri } from "../utils/prayerTimes";
import { Clock, Sun, Sunrise } from "lucide-react";
import { motion } from "motion/react";

interface IstiwaClockProps {
  standardDate: Date;
  longitude: number;
  timezone: number;
  nextPrayerName: string | null;
  nextPrayerCountdown: string;
  hijriOffset?: number;
}

// Highly stylized moon phase details with Indonesian terminology and SVG custom shapes
function getMoonPhase(day: number) {
  // Normalize day to 1-30 range
  let d = Math.max(1, Math.min(30, Math.round(day)));
  
  if (d === 1 || d === 30) {
    return {
      name: "Hilal / Bulan Baru (New Moon)",
      icon: "🌑",
      description: "Siklus baru dimulai. Cahaya bulan sangat tipis dan mendekati matahari.",
      path: "" // Dark or minimal crescent
    };
  }
  if (d >= 2 && d <= 6) {
    return {
      name: "Sabit Muda (Waxing Crescent)",
      icon: "🌒",
      description: "Lebar lengkungan bulan sabit tipis di ufuk barat selepas terbenamnya matahari.",
      path: "M 0,-12 A 12,12 0 0,1 12,0 A 12,12 0 0,1 0,12 A 9,12 0 0,0 0,-12 Z"
    };
  }
  if (d >= 7 && d <= 10) {
    return {
      name: "Perbani Awal (First Quarter)",
      icon: "🌓",
      description: "Tepat setengah bagian kanan Bulan memantulkan cahaya matahari secara tegak.",
      path: "M 0,-12 A 12,12 0 0,1 12,0 A 12,12 0 0,1 0,12 Z"
    };
  }
  if (d >= 11 && d <= 13) {
    return {
      name: "Cembung Awal (Waxing Gibbous)",
      icon: "🌔",
      description: "Hampir seluruh bagian piringan Bulan menderang menjelang fase puncak.",
      path: "M 0,-12 A 12,12 0 0,1 12,0 A 12,12 0 0,1 0,12 A 6,12 0 0,1 0,-12 Z"
    };
  }
  if (d >= 14 && d <= 16) {
    return {
      name: "Purnama (Badr / Full Moon)",
      icon: "🌕",
      description: "Fase oposisi penuh, di mana seluruh piringan memantulkan cahaya ke bumi.",
      path: "M 0,-12 A 12,12 0 1,1 0,12 A 12,12 0 1,1 0,-12 Z"
    };
  }
  if (d >= 17 && d <= 20) {
    return {
      name: "Cembung Akhir (Waning Gibbous)",
      icon: "🌖",
      description: "Derajat iluminasi Bulan mulai menyusut dari sisi kanan perlahan.",
      path: "M 0,-12 A 12,12 0 0,0 -12,0 A 12,12 0 0,0 0,12 A 6,12 0 0,0 0,-12 Z"
    };
  }
  if (d >= 21 && d <= 24) {
    return {
      name: "Perbani Akhir (Third Quarter)",
      icon: "🌗",
      description: "Setengah bagian kiri Bulan mencerahi malam hari akhir menjelang fajar.",
      path: "M 0,-12 A 12,12 0 0,0 -12,0 A 12,12 0 0,0 0,12 Z"
    };
  }
  if (d >= 25 && d <= 29) {
    return {
      name: "Sabit Tua (Waning Crescent)",
      icon: "🌘",
      description: "Bulan sabit tipis di ufuk Timur tampak indah sesaat sebelum subuh tiba.",
      path: "M 0,-12 A 12,12 0 0,0 -12,0 A 12,12 0 0,0 0,12 A 9,12 0 0,1 0,-12 Z"
    };
  }
  return {
    name: "Ijtima' (New Moon / Muhasab)",
    icon: "🌑",
    description: "Bulan sejajar bumi dan matahari, gelap seutuhnya di langit malam.",
    path: ""
  };
}

// Sub-component representing Celestial tracking dome
function SkyDome({ 
  hour, 
  minute, 
  second, 
  isIstiwa, 
  hijriDay,
  activeTheme 
}: { 
  hour: number; 
  minute: number; 
  second: number; 
  isIstiwa: boolean;
  hijriDay: number;
  activeTheme?: string;
}) {
  const decimalHour = hour + minute / 60 + second / 3600;
  const isDay = decimalHour >= 6 && decimalHour < 18;
  
  // Calculate trajectory progress (0 to 1)
  let progress = 0;
  if (isDay) {
    progress = (decimalHour - 6) / 12; // 6:00 is 0 (East), 12:00 is 0.5 (Zenith), 18:00 is 1.0 (West)
  } else {
    if (decimalHour >= 18) {
      progress = (decimalHour - 18) / 12;
    } else {
      progress = (decimalHour + 6) / 12;
    }
  }

  progress = Math.max(0, Math.min(1, progress));

  // Determine standard coordinates along the arc (Left to Right path)
  const angle = Math.PI - progress * Math.PI;
  const x = 120 - 82 * Math.cos(angle);
  const y = 70 - 45 * Math.sin(angle);

  const moonPhase = getMoonPhase(hijriDay);
  const gradId = isIstiwa ? "istiwa" : "standard";

  return (
    <div className="w-full max-w-[260px] mx-auto mt-5 px-3 py-3 bg-slate-950/80 rounded-2xl border border-white/5 shadow-inner relative overflow-hidden group">
      <div className="text-[9px] font-bold text-slate-50 relative z-10 font-mono uppercase tracking-widest text-center mb-1 bg-slate-900/40 py-1.5 rounded-lg border border-white/[0.02]">
        {isIstiwa ? "☀ KOORD_ISTIWA" : "☾ SISTIM_STANDARD"}
      </div>

      <svg width="220" height="85" viewBox="0 0 220 85" className="mx-auto block overflow-visible relative">
        <defs>
          <linearGradient id={`daySky-${gradId}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#020617" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#b45309" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.25" />
          </linearGradient>
          
          <linearGradient id={`nightSky-${gradId}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#020617" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#312e81" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4338ca" stopOpacity="0.3" />
          </linearGradient>

          <radialGradient id={`sunGlow-${gradId}`}>
            <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`moonGlow-${gradId}`}>
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="45%" stopColor="#cbd5e1" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky Dome Background with safe color transition */}
        <path 
          d="M 20,70 A 80,45 0 0,1 200,70 Z" 
          fill={isDay ? `url(#daySky-${gradId})` : `url(#nightSky-${gradId})`}
          className="transition-all duration-1000"
        />

        {/* Ground and horizon line */}
        <line x1="10" y1="70" x2="210" y2="70" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="3,3" />
        
        {/* Sky Arc Track */}
        <path 
          id={`path-${gradId}`}
          d="M 38,70 A 82,45 0 0,1 182,70" 
          fill="none" 
          stroke={isDay ? "rgba(245, 158, 11, 0.25)" : "rgba(147, 197, 253, 0.2)"}
          strokeWidth="1" 
          strokeDasharray="4,4"
        />

        {/* Local Horizon Indicators */}
        <text x="25" y="78" fill="#475569" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Timur</text>
        <text x="195" y="78" fill="#475569" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">Barat</text>

        {/* Twinkling Stellar System */}
        {!isDay && (
          <g>
            {[
              { cx: 50, cy: 30, r: 0.9 },
              { cx: 80, cy: 22, r: 1.1 },
              { cx: 110, cy: 16, r: 0.7 },
              { cx: 145, cy: 25, r: 1.3 },
              { cx: 170, cy: 38, r: 0.9 },
            ].map((star, i) => (
              <motion.circle 
                key={i}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#fef08a"
                animate={{ opacity: [0.15, 0.85, 0.15] }}
                transition={{ duration: 2 + i * 0.4, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </g>
        )}

        {/* Dynamic Sun */}
        {isDay && (
          <g>
            <motion.circle 
              cx={x} 
              cy={y} 
              r="13" 
              fill={`url(#sunGlow-${gradId})`}
              animate={{ scale: [0.95, 1.1, 0.95] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />
            <motion.circle 
              cx={x} 
              cy={y} 
              r="5.5" 
              fill="#fbbf24"
              layout
              transition={{ type: "spring", stiffness: 85, damping: 14 }}
            />
          </g>
        )}

        {/* Dynamic Moon */}
        {!isDay && (
          <g>
            <motion.circle 
              cx={x} 
              cy={y} 
              r="12" 
              fill={`url(#moonGlow-${gradId})`}
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <g transform={`translate(${x}, ${y})`}>
              <circle cx="0" cy="0" r="5" fill="#f8fafc" />
              {moonPhase.path ? (
                <path d={moonPhase.path} fill="#0f172a" opacity="0.68" transform="scale(0.42)" />
              ) : (
                <circle cx="0" cy="0" r="5.2" fill="#020617" opacity="0.88" />
              )}
            </g>
          </g>
        )}

        {/* Culmination marker at 12:00 */}
        <circle cx="120" cy="25" r="1.5" fill={isDay ? "rgba(251, 191, 36, 0.5)" : "rgba(147, 197, 253, 0.3)"} />
        <line x1="120" y1="25" x2="120" y2="30" stroke={isDay ? "rgba(251, 191, 36, 0.3)" : "rgba(147, 197, 253, 0.2)"} strokeWidth="1" />
        <text 
          x="120" 
          y="20" 
          fill={isDay ? "#fbbf24" : "#93c5fd"} 
          fontSize="6" 
          fontFamily="monospace" 
          textAnchor="middle" 
          fontWeight="bold"
          className="opacity-65"
        >
          {isIstiwa ? "KULMINASI (12:00)" : "Zenit"}
        </text>
      </svg>

      {/* Astro Metadata description block */}
      <div className="mt-1 pb-1 flex flex-col items-center justify-center text-center">
        <span className={`text-[9.5px] font-bold font-mono tracking-tight flex items-center gap-1.5 ${isDay ? "text-amber-400" : "text-sky-300"}`}>
          {isDay ? (
            <>
              <Sun className="w-3 h-3 text-amber-500 animate-spin-slow" />
              <span>SIANG: Kulminasi Utama</span>
            </>
          ) : (
            <>
              <span className="text-[11px] leading-none">{moonPhase.icon}</span>
              <span>{moonPhase.name} (H-{hijriDay})</span>
            </>
          )}
        </span>
        <p className="text-[8px] text-slate-400 font-sans leading-normal px-2 mt-0.5 text-center truncate w-full">
          {isDay 
            ? "Matahari memuncak pada pukul 12:00 Waktu Istiwa." 
            : moonPhase.description
          }
        </p>
      </div>
    </div>
  );
}

function IstiwaClock({
  standardDate,
  longitude,
  timezone,
  nextPrayerName,
  nextPrayerCountdown,
  hijriOffset = 0,
}: IstiwaClockProps) {
  const [istiwa, setIstiwa] = useState({ hour: 12, minute: 0, second: 0, timeString: "12:00:00" });

  useEffect(() => {
    const data = getIstiwaTimeFromStandard(standardDate, longitude, timezone);
    setIstiwa(data);
  }, [standardDate, longitude, timezone]);

  const offsetMinutes = Math.round(((istiwa.hour + istiwa.minute / 60 + istiwa.second / 3600) - 
    (standardDate.getHours() + standardDate.getMinutes() / 60 + standardDate.getSeconds() / 3600)) * 60);

  const formattedOffset = (): string => {
    let normalized = offsetMinutes;
    while (normalized > 720) normalized -= 1440;
    while (normalized < -720) normalized += 1440;

    if (normalized === 0) return "Sama dengan waktu standar setempat.";
    if (normalized > 0) return `Lebih CEPAT ${normalized} menit dari waktu standar.`;
    return `Lebih LAMBAT ${Math.abs(normalized)} menit dari waktu standar.`;
  };

  const stdHrDeg = ((standardDate.getHours() % 12) * 30) + (standardDate.getMinutes() * 0.5);
  const stdMinDeg = (standardDate.getMinutes() * 6) + (standardDate.getSeconds() * 0.1);
  const stdSecDeg = standardDate.getSeconds() * 6;

  const istHrDeg = ((istiwa.hour % 12) * 30) + (istiwa.minute * 0.5);
  const istMinDeg = (istiwa.minute * 6) + (istiwa.second * 0.1);
  const istSecDeg = istiwa.second * 6;

  const hijri = gregorianToHijri(standardDate, hijriOffset);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-transparent" id="clock-container">
      {/* Standard Time Panel */}
      <motion.div
        whileHover={{ y: -2 }}
        className="relative bg-slate-950/45 backdrop-blur-md p-6 rounded-[32px] border border-white/5 shadow-2xl overflow-hidden flex flex-col items-center justify-center text-center"
        id="std-clock-card"
      >
        <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/90 text-slate-400 font-mono text-[9px] uppercase tracking-widest rounded-full border border-white/5">
          Waktu Standar Lokal
        </div>
        
        {/* Analog Clock dial */}
        <div className="w-36 h-36 rounded-full border border-white/5 bg-slate-950/85 relative flex items-center justify-center mb-4 mt-5 shadow-2xl">
          <div className="absolute w-1.5 h-1.5 bg-emerald-400 rounded-full z-10 shadow-[0_0_8px_#34d399]"></div>
          {/* Hour Hand */}
          <div 
            className="absolute origin-bottom bg-slate-200 rounded-full"
            style={{ 
              width: "4px", 
              height: "32px", 
              transform: `translateY(-16px) rotate(${stdHrDeg}deg)`,
              transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          ></div>
          {/* Minute Hand */}
          <div 
            className="absolute origin-bottom bg-slate-400 rounded-full"
            style={{ 
              width: "2.5px", 
              height: "44px", 
              transform: `translateY(-22px) rotate(${stdMinDeg}deg)`,
              transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          ></div>
          {/* Second Hand */}
          <div 
            className="absolute origin-bottom bg-emerald-500"
            style={{ 
              width: "1px", 
              height: "48px", 
              transform: `translateY(-24px) rotate(${stdSecDeg}deg)`
            }}
          ></div>
          {/* Ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <div 
              key={deg} 
              className={`absolute top-1 w-0.5 h-1.5 ${deg % 90 === 0 ? 'bg-slate-500 h-2' : 'bg-slate-800'}`}
              style={{ transform: `rotate(${deg}deg)`, transformOrigin: "50% 68px" }}
            ></div>
          ))}
        </div>

        {/* Dynamic Sky trajectory animation for Standard local clock */}
        <SkyDome 
          hour={standardDate.getHours()} 
          minute={standardDate.getMinutes()} 
          second={standardDate.getSeconds()} 
          isIstiwa={false}
          hijriDay={hijri.day}
        />

        <div className="font-mono text-3xl font-semibold text-white tracking-widest mt-4">
          {standardDate.toLocaleTimeString("id-ID", { hour12: false })}
        </div>
        <div className="text-xs text-slate-400 mt-2 flex items-center gap-1.5 justify-center">
          <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>{timezone === 7 ? "WIB (UTC+7)" : timezone === 8 ? "WITA (UTC+8)" : "WIT (UTC+9)"}</span>
        </div>
      </motion.div>

      {/* Istiwa Time Panel */}
      <motion.div
        whileHover={{ y: -2 }}
        className="relative bg-slate-950/45 backdrop-blur-md p-6 rounded-[32px] border border-white/5 shadow-2xl overflow-hidden flex flex-col items-center justify-center text-center"
        id="ist-clock-card"
      >
        <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/90 text-amber-300 font-mono text-[9px] uppercase tracking-widest rounded-full border border-amber-500/10">
          Waktu Istiwa
        </div>

        {/* Analog clock representation */}
        <div className="w-36 h-36 rounded-full border border-amber-500/10 bg-slate-950/85 relative flex items-center justify-center mb-4 mt-5 shadow-2xl">
          <div className="absolute w-2 h-2 bg-amber-400 rounded-full z-10 shadow-[0_0_8px_rgba(251,191,36,0.6)]"></div>
          {/* Hour Hand */}
          <div 
            className="absolute origin-bottom bg-amber-300 rounded-full shadow"
            style={{ 
              width: "4px", 
              height: "32px", 
              transform: `translateY(-16px) rotate(${istHrDeg}deg)`,
              transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          ></div>
          {/* Minute Hand */}
          <div 
            className="absolute origin-bottom bg-amber-400/80 rounded-full shadow"
            style={{ 
              width: "2.5px", 
              height: "44px", 
              transform: `translateY(-22px) rotate(${istMinDeg}deg)`,
              transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
            }}
          ></div>
          {/* Second Hand */}
          <div 
            className="absolute origin-bottom bg-emerald-400"
            style={{ 
              width: "1px", 
              height: "48px", 
              transform: `translateY(-24px) rotate(${istSecDeg}deg)`
            }}
          ></div>
          {/* Arabic Clock Ticks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <div 
              key={deg} 
              className={`absolute top-1 w-0.5 h-1.5 ${deg % 90 === 0 ? 'bg-amber-400 h-2' : 'bg-amber-500/20'}`}
              style={{ transform: `rotate(${deg}deg)`, transformOrigin: "50% 68px" }}
            ></div>
          ))}
          <Sun className="w-5 h-5 text-amber-500/10 absolute animate-spin" style={{ animationDuration: "120s" }} />
        </div>

        {/* Dynamic Sky trajectory animation based strictly on Istiwa true solar time */}
        <SkyDome 
          hour={istiwa.hour} 
          minute={istiwa.minute} 
          second={istiwa.second} 
          isIstiwa={true}
          hijriDay={hijri.day}
        />

        <div className="font-serif text-3xl font-extrabold text-amber-200 tracking-widest italic mt-4">
          {istiwa.timeString}
        </div>
        <div className="text-xs text-amber-400/95 mt-2 flex items-center gap-1.5 justify-center max-w-full">
          <Sun className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="truncate leading-none">{formattedOffset()}</span>
        </div>
      </motion.div>

      {/* Countdown Card */}
      {nextPrayerName && (
        <div className="md:col-span-2 bg-slate-950/60 border border-white/5 p-5 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-4 mt-2 shadow-2xl backdrop-blur-md" id="countdown-card">
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400 border border-amber-500/20 shadow-md">
              <Sunrise className="w-6 h-6 animate-pulse" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Waktu Sholat Berikutnya</p>
              <h4 className="text-lg font-bold text-white font-sans tracking-wide capitalize mt-0.5">
                {nextPrayerName}
              </h4>
            </div>
          </div>
          
          <div className="bg-slate-900/80 px-6 py-3 rounded-2xl border border-white/5 text-center min-w-[160px] shadow-inner">
            <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Hitung Mundur</p>
            <p className="font-mono text-2xl font-bold text-amber-300 tracking-widest mt-0.5">
              {nextPrayerCountdown}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(IstiwaClock);
