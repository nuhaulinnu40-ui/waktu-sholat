import React from "react";
import { motion } from "motion/react";
import { Bell, BellOff, Info } from "lucide-react";

interface PrayerScheduleSectionProps {
  currentTimes: Record<string, string>;
  currentActivePrayerKey: string;
  alarms: Record<string, boolean>;
  timezone: number;
  onToggleAlarm: (key: string) => void;
  formattedDate: string;
  ihtiyti: number;
}

const prayersKeys = ["imsak", "subuh", "syuruq", "zuhur", "ashar", "maghrib", "isya"];

const prayersLabelMap: Record<string, string> = {
  imsak: "Imsak (Tarhim & Bersiap)",
  subuh: "Subuh (Fajar Shadiq)",
  syuruq: "Isyraq (Matahari Terbit)",
  zuhur: "Zuhur (Istiwa/Zawal)",
  ashar: "Ashar (Benda = Bayang)",
  maghrib: "Maghrib (Tergelincir)",
  isya: "Isya' (Syafaq Merah Hilang)"
};

function PrayerScheduleSection({
  currentTimes,
  currentActivePrayerKey,
  alarms,
  timezone,
  onToggleAlarm,
  formattedDate,
  ihtiyti,
}: PrayerScheduleSectionProps) {
  return (
    <section className="lg:col-span-2 bg-slate-900/40 backdrop-blur-md rounded-[40px] p-6 md:p-8 border border-white/5 shadow-2xl" id="prayer-schedule-section">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-sans flex items-center gap-2 flex-wrap">
            <span>Jadwal Waktu Sholat Hari Ini</span>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 font-sans font-medium">
              {formattedDate}
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Perbandingan waktu perhitungan astronomi standar sipil dengan waktu matahari (Istiwa).
          </p>
        </div>

        {/* Adjusters Display */}
        <div className="bg-slate-800/60 px-3 py-1.5 rounded-xl border border-white/5 text-[10px] text-slate-300 font-mono font-medium">
          Pengaman: +{ihtiyti}m
        </div>
      </div>

      {/* Prayers Schedule Table */}
      <div className="space-y-3">
        {/* Table Column Headers */}
        <div className="grid grid-cols-12 gap-2 text-slate-400 text-[10px] uppercase font-bold tracking-widest px-4 py-2 bg-slate-950/40 rounded-xl border border-white/15">
          <div className="col-span-12 sm:col-span-4 text-left">Nama Shalat & Deskripsi</div>
          <div className="col-span-6 sm:col-span-3 text-center">Standard lokal</div>
          <div className="col-span-6 sm:col-span-3 text-center text-amber-300 bg-amber-500/5 rounded">Waktu Istiwa</div>
          <div className="hidden sm:block sm:col-span-2 text-right">notifikasi</div>
        </div>

        {/* Prayer Rows */}
        {prayersKeys.map((key) => {
          const isCurrentActive = currentActivePrayerKey === key;
          const standardTime = currentTimes[key] || "00:00";
          const istiwaTime = currentTimes[`${key}Istiwa`] || "00:00";
          const isAlarmOn = alarms[key] || false;

          const label = prayersLabelMap[key];
          const partsName = label.split(" ");
          const title = partsName[0];
          const subtitle = partsName.slice(1).join(" ");

          return (
            <motion.div
              key={key}
              whileHover={{ scale: 1.005, x: 2 }}
              className={`grid grid-cols-12 gap-2 items-center p-4 sm:p-5 rounded-3xl border transition-all ${
                isCurrentActive
                  ? "bg-emerald-500/10 border-emerald-500/30 ring-1 ring-emerald-500/20 shadow-[0_0_25px_rgba(16,185,129,0.15)]"
                  : "bg-slate-800/30 border-white/5 hover:border-white/10 hover:bg-slate-800/50"
              }`}
            >
              {/* Column 1: Metadata Name */}
              <div className="col-span-12 sm:col-span-4 flex items-center gap-3 text-left">
                <div className="flex items-center justify-center">
                  {isCurrentActive ? (
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"></div>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className={`text-base font-bold font-sans capitalize ${isCurrentActive ? "text-emerald-50" : "text-slate-200"}`}>{title}</h4>
                    {isCurrentActive && (
                      <span className="text-[8.5px] bg-emerald-500 text-slate-950 font-black px-1.5 py-0.5 rounded-md leading-none uppercase animate-pulse">
                        AKTIF
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-tight mt-0.5">{subtitle}</p>
                </div>
              </div>

              {/* Column 2: Standard Civil clock time */}
              <div className="col-span-6 sm:col-span-3 text-center">
                <span className={`text-base font-semibold tracking-wide font-mono ${isCurrentActive ? "text-emerald-400 font-extrabold" : "text-slate-300"}`}>
                  {standardTime}
                </span>
                <span className="text-[9px] text-slate-500 font-sans block leading-none mt-1">
                  {timezone === 7 ? "WIB" : timezone === 8 ? "WITA" : "WIT"}
                </span>
              </div>

              {/* Column 3: Solar Apparent clock time (Istiwa!) */}
              <div className="col-span-6 sm:col-span-3 text-center bg-amber-500/5 py-2 rounded-2xl border border-amber-500/10">
                <span className={`text-base font-bold tracking-wide font-mono ${isCurrentActive ? "text-amber-300" : "text-amber-200/85"}`}>
                  {istiwaTime}
                </span>
                <span className="text-[9px] text-amber-500/70 font-sans block leading-none mt-1 font-medium select-none">
                  ISTIWA
                </span>
              </div>

              {/* Column 4: Alarm Toggle Bell Button */}
              <div className="col-span-12 sm:col-span-2 flex justify-between sm:justify-end items-center sm:block pt-3 sm:pt-0 border-t border-white/5 sm:border-0 mt-3 sm:mt-0">
                <span className="text-[10px] text-slate-400 font-sans block sm:hidden">Alarm {title}:</span>
                <button
                  type="button"
                  onClick={() => onToggleAlarm(key)}
                  className={`p-2 rounded-xl border transition-all active:scale-95 flex items-center justify-center gap-1.5 sm:float-right cursor-pointer ${
                    isAlarmOn 
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/30 hover:bg-amber-500/30" 
                      : "bg-slate-800/40 text-slate-500 border-white/5 hover:bg-slate-800/80"
                  }`}
                  title={isAlarmOn ? "Matikan Alarm untuk waktu ini" : "Aktifkan Alarm untuk waktu ini"}
                >
                  {isAlarmOn ? (
                    <>
                      <Bell className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[10px] font-bold block sm:hidden">Aktif</span>
                    </>
                  ) : (
                    <>
                      <BellOff className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[10px] font-bold block sm:hidden">Nonaktif</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Note info block */}
      <div className="mt-6 bg-amber-200/5 backdrop-blur-sm rounded-[24px] border border-amber-200/10 p-5 flex gap-4 text-xs text-left">
        <div className="w-10 h-10 rounded-full bg-amber-400/20 flex items-center justify-center text-amber-200 shrink-0 select-none">
          <Info className="w-5 h-5" />
        </div>
        <div>
          <p className="font-semibold text-amber-200/80 uppercase tracking-wider text-[11px] leading-none">Formula Perhitungan Astronomis Istiwa</p>
          <p className="mt-1.5 leading-relaxed text-slate-300">
            Waktu Sholat Istiwa menggunakan kedudukan matahari yang disinkronkan sehingga saat matahari tepat melintasi garis meridian (transit), Jam Istiwa menunjukkan pukul 12:00 IST. Waktu standar lokal diperoleh bergantung pada derajat bujur wilayah Anda.
          </p>
        </div>
      </div>
    </section>
  );
}

export default React.memo(PrayerScheduleSection);
