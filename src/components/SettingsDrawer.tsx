/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Settings, MapPin, Calendar as CalendarIcon, Sun, Moon, Cpu, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INDONESIAN_CITIES } from "../utils/prayerTimes";

export interface SettingsDrawerProps {
  showSettingsDrawer: boolean;
  onClose: () => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  activeTheme: {
    name: string;
    primary: string;
    text: string;
    border: string;
    bg: string;
    bgMuted: string;
    bgDoubleMuted: string;
    bgHighlight: string;
    borderMuted: string;
    borderHighlight: string;
    borderBadge: string;
    borderSlider: string;
    shadowDot: string;
    shadowPulse: string;
    glowPulse: string;
    hoverText: string;
    ring: string;
  };
  themes: Record<string, { name: string }>;
  isCustomLocation: boolean;
  setIsCustomLocation: (val: boolean) => void;
  customCityName: string;
  setCustomCityName: (val: string) => void;
  selectedCityName: string;
  handleCityChange: (cityName: string) => void;
  handleUseMyLocation: () => void;
  latitude: number;
  setLatitude: (val: number) => void;
  longitude: number;
  setLongitude: (val: number) => void;
  timezone: number;
  setTimezone: (val: number) => void;
  ihtiyti: number;
  setIhtiyti: (val: number) => void;
  alarms: Record<string, boolean>;
  handleToggleAlarm: (prayerKey: string) => void;
  handleDeactivateAllAlarms: () => void;
  handleActivateAllAlarms: () => void;
  notificationSounds: Record<string, string>;
  setNotificationSounds: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  setShowCalendarModal: (val: boolean) => void;
  playMbahSpeech: () => void;
  playPrayerChime: () => void;
  playTarhimSpeech: () => void;
  playAdzanSpeech: (title: string) => void;
  playJokowiSpeech: () => void;
  
  // Theme automation additions
  themeAutomation: boolean;
  setThemeAutomation: (val: boolean) => void;
  manualDarkMode: boolean;
  setManualDarkMode: (val: boolean) => void;
  isDarkMode: boolean;
  handleReplayIntro: () => void;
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

export default function SettingsDrawer({
  showSettingsDrawer,
  onClose,
  accentColor,
  setAccentColor,
  activeTheme,
  themes,
  isCustomLocation,
  setIsCustomLocation,
  customCityName,
  setCustomCityName,
  selectedCityName,
  handleCityChange,
  handleUseMyLocation,
  latitude,
  setLatitude,
  longitude,
  setLongitude,
  timezone,
  setTimezone,
  ihtiyti,
  setIhtiyti,
  alarms,
  handleToggleAlarm,
  handleDeactivateAllAlarms,
  handleActivateAllAlarms,
  notificationSounds,
  setNotificationSounds,
  setShowCalendarModal,
  playMbahSpeech,
  playPrayerChime,
  playTarhimSpeech,
  playAdzanSpeech,
  playJokowiSpeech,
  themeAutomation,
  setThemeAutomation,
  manualDarkMode,
  setManualDarkMode,
  isDarkMode,
  handleReplayIntro,
}: SettingsDrawerProps) {
  if (!showSettingsDrawer) return null;

  // Responsive styling mappings based on Dark or Light mode
  const bgDrawer = isDarkMode 
    ? "bg-slate-900/95 border-white/10 text-slate-100" 
    : "bg-[#fcfbf9]/95 border-slate-200 text-slate-800 shadow-[0_10px_50px_rgba(0,0,0,0.15)]";
    
  const bgHeader = isDarkMode 
    ? "bg-slate-950/40 border-white/5 text-white" 
    : "bg-[#f5f3ef]/90 border-slate-200/50 text-slate-900";

  const bgSectionCard = isDarkMode 
    ? "bg-slate-950/40 border-white/5" 
    : "bg-white/85 border-slate-200/80 shadow-sm";

  const textLabel = isDarkMode ? "text-slate-400" : "text-slate-500";
  const textTitle = isDarkMode ? "text-slate-200" : "text-slate-900";
  const selectBg = isDarkMode 
    ? "bg-slate-950/60 border-white/10 text-white" 
    : "bg-white border-slate-200 text-slate-800";

  const inputBg = isDarkMode
    ? "bg-slate-950/60 border-white/10 text-white"
    : "bg-white border-slate-200/80 text-slate-800 focus:border-emerald-500";

  const badgeBg = isDarkMode
    ? "bg-slate-900 text-slate-400 border-white/5"
    : "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 z-50 overflow-hidden"
      >
        {/* Drawer Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
          onClick={onClose}
          className={`absolute inset-0 cursor-pointer backdrop-blur-sm ${
            isDarkMode ? "bg-[#020617]/75" : "bg-[#1e293b]/40"
          }`}
        />
        
        {/* Drawer Content Body */}
        <div className="absolute inset-y-0 right-0 max-w-full flex">
          <motion.div
            initial={{ x: "100%", opacity: 0.95 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.95 }}
            transition={{ type: "spring", damping: 30, stiffness: 320, mass: 0.85 }}
            className={`w-screen max-w-md border-l relative flex flex-col h-full overflow-y-auto ${bgDrawer}`}
            id="settings-drawer-body"
          >
            {/* Drawer Header */}
            <div className={`flex items-center justify-between px-6 py-5 border-b backdrop-blur-md sticky top-0 z-10 ${bgHeader}`}>
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl border ${
                  isDarkMode ? "bg-slate-800 border-white/5" : "bg-white border-slate-200"
                }`}>
                  <Settings className={`w-5 h-5 ${activeTheme.text} animate-spin-slow`} />
                </div>
                <div className="text-left">
                  <h2 className="text-md font-bold font-sans leading-none">Kalibrasi & Pengaturan</h2>
                  <span className="text-[10px] opacity-75 mt-1.5 block">Atur lokasi dan pengaman waktu shalat</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className={`p-2 font-bold rounded-xl text-xs transition-all active:scale-95 border cursor-pointer flex items-center justify-center ${
                  isDarkMode 
                    ? "bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-white/5" 
                    : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
                title="Tutup Menu"
              >
                <span className="px-1">Tutup</span>
              </button>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 p-6 space-y-6">

              {/* AUTOMATISASI TEMA SECTION */}
              <div className={`p-5 rounded-3xl border flex flex-col gap-3.5 backdrop-blur-md ${bgSectionCard}`}>
                <div>
                  <h4 className={`text-xs font-black tracking-wider uppercase mb-2 ${activeTheme.text}`}>
                    🌓 Otomatisasi & Mode Tampilan
                  </h4>
                  <p className="text-[10px] text-slate-500 leading-normal mb-3">
                    Berpindah otomatis antara mode terang (siang) dan gelap (malam) secara halus agar lebih ramah mata.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Auto mode button */}
                    <button
                      type="button"
                      onClick={() => setThemeAutomation(true)}
                      className={`py-3 px-3.5 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        themeAutomation 
                          ? `${activeTheme.bgMuted} border-${activeTheme.primary}-500/40 ${activeTheme.text} shadow-sm font-extrabold` 
                          : isDarkMode 
                            ? "bg-slate-900 border-white/5 text-slate-400 hover:bg-slate-850" 
                            : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      <Cpu className="w-4.5 h-4.5" />
                      <span>Otomatis (Jam)</span>
                    </button>

                    {/* Manual mode button */}
                    <button
                      type="button"
                      onClick={() => setThemeAutomation(false)}
                      className={`py-3 px-3.5 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        !themeAutomation 
                          ? `bg-amber-500/10 border-amber-500/40 text-amber-500 shadow-sm font-extrabold` 
                          : isDarkMode 
                            ? "bg-slate-900 border-white/5 text-slate-400 hover:bg-slate-850" 
                            : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      <Sun className="w-4.5 h-4.5" />
                      <span>Atur Manual</span>
                    </button>
                  </div>
                </div>

                {/* Sub-options for manual dark-light toggle when automation is deactivated */}
                <AnimatePresence>
                  {!themeAutomation && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-t border-slate-200/10 pt-3 mt-1 overflow-hidden"
                    >
                      <span className={`text-[10px] font-bold uppercase block mb-2 ${textLabel}`}>
                        Pilih Mode Tampilan Manual:
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setManualDarkMode(false)}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1 px-3 ${
                            !manualDarkMode
                              ? "bg-amber-400 text-slate-950 font-bold border-amber-300 shadow-sm"
                              : isDarkMode 
                                ? "bg-slate-900 border-white/5 text-slate-400" 
                                : "bg-slate-50 border-slate-200 text-slate-500"
                          }`}
                        >
                          <Sun className="w-3.5 h-3.5" />
                          <span>Mode Terang</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setManualDarkMode(true)}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1 px-3 ${
                            manualDarkMode
                              ? "bg-slate-800 text-white font-bold border-slate-600 shadow-sm"
                              : isDarkMode 
                                ? "bg-slate-900 border-white/5 text-slate-400" 
                                : "bg-slate-50 border-slate-200 text-slate-500"
                          }`}
                        >
                          <Moon className="w-3.5 h-3.5" />
                          <span>Mode Gelap</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Status indicator badge */}
                <div className={`mt-1.5 flex items-center justify-between text-[10px] font-mono p-2 py-2.5 rounded-xl border ${badgeBg}`}>
                  <span>Status Aktif Saat Ini:</span>
                  <span className="font-bold flex items-center gap-1.5 uppercase">
                    <span className={`w-1.5 h-1.5 rounded-full animate-ping ${isDarkMode ? "bg-amber-400" : "bg-emerald-500"}`} />
                    {isDarkMode ? "🌙 MODE GELAP (GELAP/MALAM)" : "☀️ MODE TERANG (TERANG/SIANG)"}
                  </span>
                </div>
              </div>
              
              {/* Theme Premium Personalization Picker */}
              <div className={`p-5 rounded-3xl border flex flex-col gap-3 backdrop-blur-md ${bgSectionCard}`}>
                <div>
                  <h4 className="text-xs font-bold font-sans uppercase tracking-wider mb-2.5 flex items-center justify-between">
                    <span className={textLabel}>Aksen Warna Tema:</span>
                    <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded ${activeTheme.bgMuted} ${activeTheme.text} border ${activeTheme.borderMuted}`}>
                      {activeTheme.name}
                    </span>
                  </h4>
                  <div className="flex flex-wrap gap-2.5 mt-2">
                    {Object.entries(themes).map(([colorKey, themeObj]) => {
                      const isSelected = accentColor === colorKey;
                      let colorCircleBg = "";
                      let ringOutlineColor = "";
                      if (colorKey === "emerald") {
                        colorCircleBg = "from-emerald-400 to-green-600";
                        ringOutlineColor = "ring-emerald-500/50";
                      } else if (colorKey === "blue") {
                        colorCircleBg = "from-blue-400 to-blue-600";
                        ringOutlineColor = "ring-blue-500/50";
                      } else if (colorKey === "purple") {
                        colorCircleBg = "from-fuchsia-400 to-indigo-600";
                        ringOutlineColor = "ring-fuchsia-500/50";
                      } else if (colorKey === "orange") {
                        colorCircleBg = "from-orange-400 to-red-600";
                        ringOutlineColor = "ring-orange-500/50";
                      } else if (colorKey === "masjid") {
                        colorCircleBg = "from-teal-400 to-emerald-600";
                        ringOutlineColor = "ring-teal-500/50";
                      } else if (colorKey === "kabah") {
                        colorCircleBg = "from-amber-400 to-yellow-600";
                        ringOutlineColor = "ring-amber-500/50";
                      } else if (colorKey === "istiklal") {
                        colorCircleBg = "from-sky-400 to-blue-600";
                        ringOutlineColor = "ring-sky-500/50";
                      } else if (colorKey === "makkah") {
                        colorCircleBg = "from-purple-400 to-indigo-600";
                        ringOutlineColor = "ring-purple-500/50";
                      } else if (colorKey === "cyberpop") {
                        colorCircleBg = "from-pink-400 via-rose-500 to-fuchsia-600";
                        ringOutlineColor = "ring-pink-500/50";
                      } else if (colorKey === "matcha") {
                        colorCircleBg = "from-lime-400 via-emerald-400 to-green-600";
                        ringOutlineColor = "ring-lime-500/50";
                      }
                      return (
                        <button
                          key={colorKey}
                          type="button"
                          onClick={() => setAccentColor(colorKey)}
                          className={`relative w-8 h-8 rounded-full bg-gradient-to-tr ${colorCircleBg} cursor-pointer transition-all hover:scale-110 active:scale-95 ${
                            isSelected 
                              ? `scale-105 ring-2 ring-offset-2 ${
                                  isDarkMode ? "ring-offset-slate-950" : "ring-offset-white"
                                } ${ringOutlineColor} shadow-[0_0_15px_rgba(255,255,255,0.25)]` 
                              : "opacity-60 hover:opacity-100"
                          }`}
                          title={themeObj.name}
                          id={`theme-accent-btn-${colorKey}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* City Preset Selection Card */}
              <div className="space-y-2">
                <label className={`text-[11px] font-bold uppercase tracking-widest block ${textLabel}`}>Wilayah / Kota Indonesia:</label>
                <select
                  value={isCustomLocation ? "custom" : selectedCityName}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className={`w-full border text-sm font-semibold rounded-2xl px-4 py-3.5 focus:outline-none focus:ring-1 ${activeTheme.ring} transition-all cursor-pointer backdrop-blur-md ${selectBg}`}
                  id="city-select-drawer"
                >
                  {INDONESIAN_CITIES.map((city) => (
                    <option key={city.name} value={city.name} className={isDarkMode ? "bg-slate-950 text-white" : "bg-white text-slate-800"}>{city.name}</option>
                  ))}
                  <option value="custom" className={isDarkMode ? "bg-slate-950 text-white" : "bg-white text-slate-800"}>-- Koordinat Kustom (Manual / GPS) --</option>
                </select>
              </div>

              {/* Coordinate Details Display */}
              <div className={`p-5 rounded-3xl border flex flex-col gap-3.5 backdrop-blur-md ${bgSectionCard}`}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Metode Posisi:</span>
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-1 ${activeTheme.bgMuted} ${activeTheme.text} ${activeTheme.borderMuted} border rounded-full`}>
                    {isCustomLocation ? "Manual / GPS" : "Presensi Kota"}
                  </span>
                </div>

                {/* Quick GPS Geolocation Button */}
                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  className={`w-full py-3 ${activeTheme.bgDoubleMuted} ${activeTheme.text} hover:${activeTheme.bgHighlight} active:scale-95 transition-all text-xs font-bold flex items-center justify-center gap-2 border ${activeTheme.border} shadow-md rounded-xl`}
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  Dapatkan Koordinat GPS Saya
                </button>

                <div className={`grid grid-cols-2 gap-3 mt-1 pt-3.5 border-t ${
                  isDarkMode ? "border-white/5" : "border-slate-200/60"
                }`}>
                  <div>
                    <span className="text-[9px] text-slate-500 font-bold block uppercase leading-none">Garis Lintang:</span>
                    <span className={`font-mono text-xs font-bold block mt-1.5 ${textTitle}`}>{latitude.toFixed(4)}°</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 font-bold block uppercase leading-none">Garis Bujur:</span>
                    <span className={`font-mono text-xs font-bold block mt-1.5 ${textTitle}`}>{longitude.toFixed(4)}°</span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-slate-500 font-bold block uppercase leading-none">Zona Waktu:</span>
                  <span className={`font-mono text-xs font-bold block mt-1.5 ${textTitle}`}>
                    UTC+{timezone} ({timezone === 7 ? "WIB - Bag. Barat" : timezone === 8 ? "WITA - Bag. Tengah" : "WIT - Bag. Timur"})
                  </span>
                </div>
              </div>

              {/* Custom Location Input Block (Only visible if isCustomLocation is true) */}
              <AnimatePresence>
                {isCustomLocation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`space-y-3.5 p-5 rounded-3xl border overflow-hidden ${bgSectionCard}`}
                    id="custom-location-form-drawer"
                  >
                    <h4 className={`text-xs font-bold font-sans ${activeTheme.text}`}>Setel Koordinat Kustom Anda:</h4>
                    
                    <div>
                      <label className={`text-[10px] font-bold uppercase block mb-1 ${textLabel}`}>Nama Tempat:</label>
                      <input
                        type="text"
                        value={customCityName}
                        onChange={(e) => setCustomCityName(e.target.value)}
                        className={`w-full rounded-xl px-3 py-2.5 font-sans text-xs focus:outline-none focus:ring-1 ${activeTheme.ring} ${inputBg}`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className={`text-[10px] font-bold uppercase block mb-1 ${textLabel}`}>Garis Lintang (Lat):</label>
                        <input
                          type="number"
                          step="0.0001"
                          min="-90"
                          max="90"
                          value={latitude}
                          onChange={(e) => setLatitude(parseFloat(e.target.value) || 0)}
                          className={`w-full rounded-xl px-3 py-2.5 font-mono text-xs focus:outline-none focus:ring-1 ${activeTheme.ring} ${inputBg}`}
                        />
                      </div>
                      <div>
                        <label className={`text-[10px] font-bold uppercase block mb-1 ${textLabel}`}>Garis Bujur (Lon):</label>
                        <input
                          type="number"
                          step="0.0001"
                          min="-180"
                          max="180"
                          value={longitude}
                          onChange={(e) => setLongitude(parseFloat(e.target.value) || 0)}
                          className={`w-full rounded-xl px-3 py-2.5 font-mono text-xs focus:outline-none focus:ring-1 ${activeTheme.ring} ${inputBg}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={`text-[10px] font-bold uppercase block mb-1.5 ${textLabel}`}>Pilih Zona Waktu:</label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[7, 8, 9].map((offset) => (
                          <button
                            key={offset}
                            type="button"
                            onClick={() => setTimezone(offset)}
                            className={`py-2 rounded-xl text-[10px] font-bold border transition-all ${
                              timezone === offset 
                                ? `bg-slate-800 text-white shadow-md border ${activeTheme.borderBadge}` 
                                : isDarkMode 
                                  ? "bg-slate-900/60 border-white/5 text-slate-400 hover:bg-slate-850" 
                                  : "bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-150"
                            }`}
                          >
                            UTC+{offset} {offset === 7 ? "WIB" : offset === 8 ? "WITA" : "WIT"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Calibration details sliders (Ihtiyti) */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center mb-1">
                  <label className={`text-[11px] font-bold uppercase tracking-wider ${textLabel}`}>Menit Pengaman (Ihtiyti):</label>
                  <span className="font-mono text-xs font-bold text-amber-500 bg-amber-500/15 px-2.5 py-0.5 rounded border border-amber-500/20">
                    +{ihtiyti} menit
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="1"
                  value={ihtiyti}
                  onChange={(e) => setIhtiyti(parseInt(e.target.value, 10))}
                  className={`w-full ${activeTheme.borderSlider} cursor-pointer h-1.5 bg-slate-300 rounded-lg appearance-none dark:bg-slate-950`}
                />
                <p className="text-[10px] text-slate-500 leading-normal">
                  Koreksi ihtiyti ditambah ke perhitungan murni untuk pengamanan waktu masuk subuh/zuhur/ashar/maghrib/isya, dan dikurangi untuk syuruq.
                </p>
              </div>

              {/* Detailed Notification Sound Settings (NU ONLINE STYLED) */}
              <div className={`space-y-4 pt-4 pb-2 border-t ${
                isDarkMode ? "border-white/5" : "border-slate-200/80"
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">🔔</span>
                  <h4 className="text-xs font-black tracking-wider text-emerald-500 uppercase">SETELAN NOTIFIKASI WAKTU SHOLAT</h4>
                </div>

                {/* Bulk controls for turning all alarms off/on immediately */}
                <div className="flex gap-2 mb-3">
                  <button
                    type="button"
                    onClick={handleDeactivateAllAlarms}
                    className="flex-1 py-2 px-3 bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 text-red-500 hover:text-red-600 text-[10px] font-black tracking-wider uppercase rounded-xl transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    📴 OFF-KAN SEMUA
                  </button>
                  <button
                    type="button"
                    onClick={handleActivateAllAlarms}
                    className="flex-1 py-2 px-3 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/20 text-emerald-500 hover:text-emerald-600 text-[10px] font-black tracking-wider uppercase rounded-xl transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    🔔 ON-KAN SEMUA
                  </button>
                </div>

                <div className="space-y-3">
                  {prayersKeys.map((key) => {
                    const title = prayersLabelMap[key]?.split(" ")[0];
                    const icon = key === "imsak" ? "⏳" : key === "subuh" ? "🌅" : key === "syuruq" ? "☀️" : key === "zuhur" ? "🕛" : key === "ashar" ? "🕒" : key === "maghrib" ? "🌇" : "🌌";
                    const isAlarmOn = alarms[key];
                    return (
                      <div key={key} className={`p-3 rounded-2xl space-y-2.5 border ${bgSectionCard}`}>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{icon}</span>
                            <span className={`text-xs font-bold capitalize ${textTitle}`}>{title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleAlarm(key)}
                            className={`text-[9px] font-black px-2.5 py-1 rounded-lg border transition-all ${
                              isAlarmOn 
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500" 
                                : isDarkMode 
                                  ? "bg-slate-900 text-slate-500 border-white/5" 
                                  : "bg-slate-100 text-slate-400 border-slate-200"
                            }`}
                          >
                            {isAlarmOn ? "ALARM ON" : "ALARM OFF"}
                          </button>
                        </div>

                        {isAlarmOn && (
                          <div className="grid grid-cols-3 gap-1 pt-1 animate-fadeIn">
                            {[
                              { value: "adzan", label: "Adzan" },
                              { value: "tarhim", label: "Tarhim" },
                              { value: "jokowi", label: "Jokowi" },
                              { value: "mbah", label: "Mbah" },
                              { value: "chime", label: "Chime" },
                              { value: "mati", label: "Hening" }
                            ].map((opt) => {
                              const isSelected = notificationSounds[key] === opt.value;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => {
                                    setNotificationSounds(prev => ({
                                      ...prev,
                                      [key]: opt.value
                                    }));
                                    // Briefly test/play sound
                                    if (opt.value === "tarhim") {
                                      playTarhimSpeech();
                                    } else if (opt.value === "adzan") {
                                      playAdzanSpeech(title);
                                    } else if (opt.value === "mbah") {
                                      playMbahSpeech();
                                    } else if (opt.value === "jokowi") {
                                      playJokowiSpeech();
                                    } else if (opt.value === "chime") {
                                      playPrayerChime();
                                    }
                                  }}
                                  className={`py-1.5 rounded-xl text-[10px] font-bold border transition-all ${
                                    isSelected 
                                      ? "bg-amber-400 text-slate-950 font-extrabold border-amber-300 shadow" 
                                      : isDarkMode 
                                        ? "bg-slate-900/80 border-white/5 text-slate-450 hover:bg-slate-850" 
                                        : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Button trigger monthly calendar */}
              <button
                onClick={() => {
                  onClose();
                  setShowCalendarModal(true);
                }}
                className={`w-full mt-2 border font-bold py-3.5 px-4 rounded-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm backdrop-blur-md ${activeTheme.borderMuted} ${activeTheme.bgMuted} ${activeTheme.text} hover:${activeTheme.bgHighlight}`}
              >
                <CalendarIcon className={`w-4 h-4 ${activeTheme.text}`} />
                Tampilkan Kalender Bulanan Hijriyah
              </button>

              {/* Replay Intro Animation Button */}
              <button
                onClick={() => {
                  onClose();
                  handleReplayIntro();
                }}
                className={`w-full mt-2.5 border font-bold py-3.5 px-4 rounded-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm backdrop-blur-md ${
                  isDarkMode 
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/15" 
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Sparkles className="w-4 h-4 animate-pulse" />
                Putar Animasi Pembuka (Intro)
              </button>

            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
