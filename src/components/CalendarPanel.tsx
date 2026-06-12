/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { gregorianToHijri } from "../utils/prayerTimes";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Sliders } from "lucide-react";
import { motion } from "motion/react";

interface CalendarPanelProps {
  hijriOffset: number;
  onOffsetChange: (val: number) => void;
  currentDate: Date;
}

function CalendarPanel({
  hijriOffset,
  onOffsetChange,
  currentDate,
}: CalendarPanelProps) {
  // Navigation for Gregorian calendar
  const [navDate, setNavDate] = useState(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1));

  const changeMonth = (direction: number) => {
    setNavDate(new Date(navDate.getFullYear(), navDate.getMonth() + direction, 1));
  };

  // Get the month's days
  const year = navDate.getFullYear();
  const month = navDate.getMonth(); // 0-based
  
  const tempDate = new Date(year, month, 1);
  const startDayOfWeek = tempDate.getDay(); // 0 is Sunday, 6 is Saturday
  
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

  // Create calendar cells array
  const cells: (Date | null)[] = [];
  
  // Empty slots before first day
  for (let i = 0; i < startDayOfWeek; i++) {
    cells.push(null);
  }
  
  // Actual days
  for (let d = 1; d <= totalDaysInMonth; d++) {
    cells.push(new Date(year, month, d));
  }

  const indonesianMonthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const hijriAtStart = gregorianToHijri(new Date(year, month, 1), hijriOffset);
  const hijriAtEnd = gregorianToHijri(new Date(year, month, totalDaysInMonth), hijriOffset);

  // Determine Hijri months active in this Gregorian month
  let hijriSpan = "";
  if (hijriAtStart.monthName === hijriAtEnd.monthName) {
    hijriSpan = `${hijriAtStart.monthName} - ${hijriAtStart.year} H`;
  } else {
    hijriSpan = `${hijriAtStart.monthName} / ${hijriAtEnd.monthName} - ${hijriAtEnd.year} H`;
  }

  const daysOfWeek = ["Ahad", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  return (
    <div className="bg-transparent flex flex-col" id="calendar-panel">
      {/* Month Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-505/10 bg-slate-950 border border-white/5 text-emerald-400 rounded-xl">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-sans">
              {indonesianMonthNames[month]} {year}
            </h3>
            <p className="text-xs text-amber-300/90 font-serif italic font-medium mt-0.5">
              {hijriSpan}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => changeMonth(-1)}
            className="p-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 rounded-xl border border-white/5 transition-all cursor-pointer"
            title="Bulan Sebelumnya"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={() => setNavDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1))}
            className="px-3.5 py-1.5 bg-slate-800 text-slate-200 text-xs font-semibold rounded-xl border border-white/5 hover:bg-slate-700 active:scale-95 transition-all cursor-pointer"
          >
            Hari Ini
          </button>
          <button 
            onClick={() => changeMonth(1)}
            className="p-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 rounded-xl border border-white/5 transition-all cursor-pointer"
            title="Bulan Berikutnya"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Hijri Adjustment Calibration Row */}
      <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-300" />
          <span className="text-xs text-slate-300 font-medium">Koreksi Kalender Hijriyah (Sighting Adjustment):</span>
        </div>
        <div className="flex items-center gap-1.5">
          {[-2, -1, 0, 1, 2].map((val) => (
            <button
              key={val}
              onClick={() => onOffsetChange(val)}
              className={`w-9 h-8 text-xs font-mono font-bold rounded-lg transition-all border ${
                hijriOffset === val
                  ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-500/10 cursor-pointer"
                  : "bg-slate-900/60 text-slate-400 border-white/5 hover:bg-slate-800 hover:text-white cursor-pointer"
              }`}
            >
              {val >= 0 ? `+${val}` : val}
            </button>
          ))}
          <span className="text-[10px] text-slate-500 ml-1.5 font-mono">hari</span>
        </div>
      </div>

      {/* Day Labels */}
      <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
        {daysOfWeek.map((day, idx) => (
          <div 
            key={day} 
            className={`text-[10px] font-bold uppercase tracking-wider py-1.5 rounded ${
              idx === 0 ? "text-rose-400/90" : idx === 5 ? "text-emerald-400" : "text-slate-400"
            }`}
          >
            {day.substring(0, 3)}
          </div>
        ))}
      </div>

      {/* Calendar Grid Cells */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cellDate, idx) => {
          if (!cellDate) {
            return <div key={`empty-${idx}`} className="bg-slate-950/20 h-14 rounded-xl"></div>;
          }

          const isCellToday = 
            cellDate.getDate() === currentDate.getDate() &&
            cellDate.getMonth() === currentDate.getMonth() &&
            cellDate.getFullYear() === currentDate.getFullYear();

          const hijri = gregorianToHijri(cellDate, hijriOffset);
          const isJumat = cellDate.getDay() === 5;
          const isAhad = cellDate.getDay() === 0;

          // Highlight special Islamic dates if any (e.g. Ramadhan, Syuwwal 1/Lebaran, etc.)
          const isSpecialHijriDate = (hijri.month === 9) || (hijri.month === 10 && hijri.day === 1) || (hijri.month === 12 && hijri.day === 10);

          return (
            <div
              key={cellDate.toISOString()}
              className={`h-14 p-1.5 rounded-xl flex flex-col justify-between border transition-all ${
                isCellToday
                  ? "bg-amber-500/10 border-amber-500/30 ring-1 ring-amber-500/15 shadow-[0_0_12px_rgba(245,158,11,0.15)]"
                  : "bg-slate-950/40 border-white/5 hover:border-white/10 hover:bg-slate-900/60"
              }`}
            >
              {/* Top Row: Gregorian Day */}
              <div className="flex justify-between items-center px-0.5">
                <span className={`text-xs font-bold leading-none ${
                  isCellToday ? "text-amber-300" : isAhad ? "text-rose-450 text-rose-400" : "text-slate-200"
                }`}>
                  {cellDate.getDate()}
                </span>
                {/* Visual marker if today */}
                {isCellToday && (
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse shadow-[0_0_6px_#f59e0b]"></span>
                )}
              </div>

              {/* Bottom Row: Hijri Day */}
              <div className="flex justify-between items-end px-0.5">
                <span 
                  className={`text-[9px] font-mono leading-none ${
                    isSpecialHijriDate 
                      ? "text-amber-300 font-bold bg-amber-500/20 px-1 rounded" 
                      : isCellToday 
                        ? "text-amber-200" 
                        : "text-slate-400"
                  }`}
                  title={`${hijri.day} ${hijri.monthName}`}
                >
                  {hijri.day}
                  {/* Miniature designation of month if it's the 1st day of month */}
                  {hijri.day === 1 && (
                    <span className="text-[7px] text-amber-400 uppercase font-sans font-medium block leading-tight mt-0.5">
                      {hijri.monthName.substring(0, 3)}
                    </span>
                  )}
                </span>
                
                {isJumat && (
                  <span className="text-[7px] text-emerald-400 font-extrabold" title="Hari Jumat">JM</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default React.memo(CalendarPanel, (prevProps, nextProps) => {
  return (
    prevProps.hijriOffset === nextProps.hijriOffset &&
    prevProps.currentDate.toDateString() === nextProps.currentDate.toDateString() &&
    prevProps.onOffsetChange === nextProps.onOffsetChange
  );
});

