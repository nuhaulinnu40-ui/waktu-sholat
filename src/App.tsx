/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  calculatePrayerTimes, 
  gregorianToHijri, 
  INDONESIAN_CITIES, 
  City,
  getIstiwaTimeFromStandard
} from "./utils/prayerTimes";
import IstiwaClock from "./components/IstiwaClock";
import NotificationModal from "./components/NotificationModal";

const CalendarPanel = React.lazy(() => import("./components/CalendarPanel"));
const SettingsDrawer = React.lazy(() => import("./components/SettingsDrawer"));
import PrayerScheduleSection from "./components/PrayerScheduleSection";
import { playMbahSpeech, playPrayerChime, playTarhimSpeech, playAdzanSpeech, playJokowiSpeech } from "./utils/audio";
import TasbihWidget from "./components/TasbihWidget";
import AestheticQuotes from "./components/AestheticQuotes";
import SunArc from "./components/SunArc";
import { 
  MapPin, 
  Bell, 
  BellOff, 
  Calendar as CalendarIcon, 
  Info, 
  Settings, 
  Map, 
  Volume2, 
  HelpCircle,
  Cpu,
  Compass,
  ArrowRight,
  User,
  ExternalLink,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const THEMES: Record<string, {
  name: string;
  primary: string;
  lightDot: string;
  iconBg: string;
  text: string;
  textMuted: string;
  textDim: string;
  bg: string;
  bgMuted: string;
  bgDoubleMuted: string;
  bgHighlight: string;
  border: string;
  borderMuted: string;
  borderHighlight: string;
  borderBadge: string;
  borderSlider: string;
  shadowDot: string;
  shadowPulse: string;
  glowPulse: string;
  hoverText: string;
  hoverBg: string;
  hoverBorder: string;
  ring: string;
  cardActiveBg: string;
  innerTextActive: string;
  radialBgGlow: string;
  bgGradient: string;
  bgImage?: string;
}> = {
  emerald: {
    name: "Emerald Glow (Hijau)",
    primary: "emerald",
    lightDot: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    iconBg: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]",
    text: "text-emerald-400",
    textMuted: "text-emerald-300",
    textDim: "text-emerald-350",
    bg: "bg-emerald-500",
    bgMuted: "bg-emerald-500/10",
    bgDoubleMuted: "bg-emerald-500/15",
    bgHighlight: "bg-emerald-500/20",
    border: "border-emerald-500/30",
    borderMuted: "border-emerald-500/20",
    borderHighlight: "border-emerald-500/25",
    borderBadge: "border-emerald-500/50",
    borderSlider: "accent-emerald-400",
    shadowDot: "shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#34d399]",
    glowPulse: "shadow-[0_0_8px_#10b981]",
    hoverText: "hover:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/20",
    ring: "focus:ring-emerald-500",
    cardActiveBg: "bg-emerald-500/10 border-emerald-500/30 ring-1 ring-emerald-500/20 shadow-[0_0_25px_rgba(16,185,129,0.15)]",
    innerTextActive: "text-emerald-50",
    radialBgGlow: "#10b981",
    bgGradient: "from-teal-950/20 via-[#020617] to-slate-950"
  },
  blue: {
    name: "Sapphire Ocean (Biru)",
    primary: "blue",
    lightDot: "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]",
    iconBg: "bg-blue-500/15 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]",
    text: "text-blue-400",
    textMuted: "text-blue-300",
    textDim: "text-blue-300",
    bg: "bg-blue-500",
    bgMuted: "bg-blue-500/10",
    bgDoubleMuted: "bg-blue-500/15",
    bgHighlight: "bg-blue-500/25",
    border: "border-blue-500/30",
    borderMuted: "border-blue-500/20",
    borderHighlight: "border-blue-500/25",
    borderBadge: "border-blue-500/50",
    borderSlider: "accent-blue-400",
    shadowDot: "shadow-[0_0_10px_rgba(59,130,246,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#60a5fa]",
    glowPulse: "shadow-[0_0_8px_#3b82f6]",
    hoverText: "hover:text-blue-400",
    hoverBg: "hover:bg-blue-500/20",
    hoverBorder: "hover:border-blue-500/20",
    ring: "focus:ring-blue-500",
    cardActiveBg: "bg-blue-500/10 border-blue-500/30 ring-1 ring-blue-500/20 shadow-[0_0_25px_rgba(59,130,246,0.15)]",
    innerTextActive: "text-blue-50",
    radialBgGlow: "#2563eb",
    bgGradient: "from-sky-950/20 via-[#020617] to-slate-950"
  },
  purple: {
    name: "Neon Cosmic (Ungu)",
    primary: "fuchsia",
    lightDot: "bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]",
    iconBg: "bg-fuchsia-500/15 text-fuchsia-400 border border-fuchsia-500/30 shadow-[0_0_15px_rgba(217,70,239,0.15)]",
    text: "text-fuchsia-400",
    textMuted: "text-fuchsia-300",
    textDim: "text-fuchsia-300",
    bg: "bg-fuchsia-500",
    bgMuted: "bg-fuchsia-500/10",
    bgDoubleMuted: "bg-fuchsia-500/15",
    bgHighlight: "bg-fuchsia-500/20",
    border: "border-fuchsia-500/30",
    borderMuted: "border-fuchsia-500/20",
    borderHighlight: "border-fuchsia-500/25",
    borderBadge: "border-fuchsia-500/50",
    borderSlider: "accent-fuchsia-400",
    shadowDot: "shadow-[0_0_10px_rgba(217,70,239,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#e879f9]",
    glowPulse: "shadow-[0_0_8px_#d946ef]",
    hoverText: "hover:text-fuchsia-400",
    hoverBg: "hover:bg-fuchsia-500/20",
    hoverBorder: "hover:border-fuchsia-500/20",
    ring: "focus:ring-fuchsia-500",
    cardActiveBg: "bg-fuchsia-500/10 border-fuchsia-500/30 ring-1 ring-fuchsia-500/20 shadow-[0_0_25px_rgba(217,70,239,0.15)]",
    innerTextActive: "text-fuchsia-50",
    radialBgGlow: "#c084fc",
    bgGradient: "from-fuchsia-950/20 via-[#020617] to-slate-950"
  },
  orange: {
    name: "Sunset Ember (Orange)",
    primary: "orange",
    lightDot: "bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]",
    iconBg: "bg-orange-500/15 text-orange-400 border border-orange-500/30 shadow-[0_0_15px_rgba(249,115,22,0.15)]",
    text: "text-orange-400",
    textMuted: "text-orange-300",
    textDim: "text-orange-300",
    bg: "bg-orange-500",
    bgMuted: "bg-orange-500/10",
    bgDoubleMuted: "bg-orange-500/15",
    bgHighlight: "bg-orange-500/20",
    border: "border-orange-500/30",
    borderMuted: "border-orange-500/20",
    borderHighlight: "border-orange-500/25",
    borderBadge: "border-orange-500/50",
    borderSlider: "accent-orange-400",
    shadowDot: "shadow-[0_0_10px_rgba(249,115,22,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#fb923c]",
    glowPulse: "shadow-[0_0_8px_#f97316]",
    hoverText: "hover:text-orange-400",
    hoverBg: "hover:bg-orange-500/20",
    hoverBorder: "hover:border-orange-500/20",
    ring: "focus:ring-orange-500",
    cardActiveBg: "bg-orange-500/10 border-orange-500/30 ring-1 ring-orange-500/20 shadow-[0_0_25px_rgba(249,115,22,0.15)]",
    innerTextActive: "text-orange-50",
    radialBgGlow: "#ea580c",
    bgGradient: "from-orange-950/15 via-[#020617] to-slate-950"
  },
  masjid: {
    name: "Masjid Nabawi (Medina)",
    primary: "emerald",
    lightDot: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    iconBg: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]",
    text: "text-emerald-400",
    textMuted: "text-emerald-300",
    textDim: "text-emerald-350",
    bg: "bg-emerald-500",
    bgMuted: "bg-emerald-500/10",
    bgDoubleMuted: "bg-emerald-500/15",
    bgHighlight: "bg-emerald-500/20",
    border: "border-emerald-500/30",
    borderMuted: "border-emerald-500/20",
    borderHighlight: "border-emerald-500/25",
    borderBadge: "border-emerald-500/50",
    borderSlider: "accent-emerald-400",
    shadowDot: "shadow-[0_0_10px_rgba(16,185,129,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#34d399]",
    glowPulse: "shadow-[0_0_8px_#10b981]",
    hoverText: "hover:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/20",
    ring: "focus:ring-emerald-500",
    cardActiveBg: "bg-emerald-500/10 border-emerald-500/30 ring-1 ring-emerald-500/20 shadow-[0_0_25px_rgba(16,185,129,0.15)]",
    innerTextActive: "text-emerald-50",
    radialBgGlow: "#10b981",
    bgGradient: "from-emerald-950/20 via-slate-950 to-[#020617]",
    bgImage: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=1200"
  },
  kabah: {
    name: "Baitullah Ka'bah (Makkah)",
    primary: "amber",
    lightDot: "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]",
    iconBg: "bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]",
    text: "text-amber-400",
    textMuted: "text-amber-300",
    textDim: "text-amber-350",
    bg: "bg-amber-500",
    bgMuted: "bg-amber-500/10",
    bgDoubleMuted: "bg-amber-500/15",
    bgHighlight: "bg-amber-500/20",
    border: "border-amber-500/30",
    borderMuted: "border-amber-500/20",
    borderHighlight: "border-amber-500/25",
    borderBadge: "border-amber-500/50",
    borderSlider: "accent-amber-400",
    shadowDot: "shadow-[0_0_10px_rgba(245,158,11,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#fbbf24]",
    glowPulse: "shadow-[0_0_8px_#f59e0b]",
    hoverText: "hover:text-amber-400",
    hoverBg: "hover:bg-amber-500/20",
    hoverBorder: "hover:border-amber-500/20",
    ring: "focus:ring-amber-500",
    cardActiveBg: "bg-amber-500/10 border-amber-500/30 ring-1 ring-amber-500/20 shadow-[0_0_25px_rgba(245,158,11,0.15)]",
    innerTextActive: "text-amber-50",
    radialBgGlow: "#d97706",
    bgGradient: "from-amber-950/20 via-[#020617] to-slate-950",
    bgImage: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1200"
  },
  istiklal: {
    name: "Masjid Istiqlal (Jakarta)",
    primary: "sky",
    lightDot: "bg-sky-500 shadow-[0_0_10px_rgba(56,189,248,0.5)]",
    iconBg: "bg-sky-500/15 text-sky-400 border border-sky-500/30 shadow-[0_0_15px_rgba(56,189,248,0.15)]",
    text: "text-sky-400",
    textMuted: "text-sky-300",
    textDim: "text-sky-350",
    bg: "bg-sky-500",
    bgMuted: "bg-sky-500/10",
    bgDoubleMuted: "bg-sky-500/15",
    bgHighlight: "bg-sky-500/20",
    border: "border-sky-500/30",
    borderMuted: "border-sky-500/20",
    borderHighlight: "border-sky-500/25",
    borderBadge: "border-sky-500/50",
    borderSlider: "accent-sky-400",
    shadowDot: "shadow-[0_0_10px_rgba(56,189,248,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#38bdf8]",
    glowPulse: "shadow-[0_0_8px_#0ea5e9]",
    hoverText: "hover:text-sky-400",
    hoverBg: "hover:bg-sky-500/20",
    hoverBorder: "hover:border-sky-500/20",
    ring: "focus:ring-sky-500",
    cardActiveBg: "bg-sky-500/10 border-sky-500/30 ring-1 ring-sky-500/20 shadow-[0_0_25px_rgba(56,189,248,0.15)]",
    innerTextActive: "text-sky-50",
    radialBgGlow: "#0ea5e9",
    bgGradient: "from-[#082f49]/20 via-[#020617] to-slate-950",
    bgImage: "https://images.unsplash.com/photo-1627914757302-3c1dbeace10f?auto=format&fit=crop&q=80&w=1200"
  },
  makkah: {
    name: "Golden Dusk Makkah",
    primary: "violet",
    lightDot: "bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]",
    iconBg: "bg-violet-500/15 text-violet-400 border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.15)]",
    text: "text-violet-400",
    textMuted: "text-violet-300",
    textDim: "text-violet-350",
    bg: "bg-violet-500",
    bgMuted: "bg-violet-500/10",
    bgDoubleMuted: "bg-violet-500/15",
    bgHighlight: "bg-violet-500/20",
    border: "border-violet-500/30",
    borderMuted: "border-violet-500/20",
    borderHighlight: "border-violet-500/25",
    borderBadge: "border-violet-500/50",
    borderSlider: "accent-violet-400",
    shadowDot: "shadow-[0_0_10px_rgba(139,92,246,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#a78bfa]",
    glowPulse: "shadow-[0_0_8px_#8b5cf6]",
    hoverText: "hover:text-violet-400",
    hoverBg: "hover:bg-violet-500/20",
    hoverBorder: "hover:border-violet-500/20",
    ring: "focus:ring-violet-500",
    cardActiveBg: "bg-violet-500/10 border-violet-500/30 ring-1 ring-violet-500/20 shadow-[0_0_25px_rgba(139,92,246,0.15)]",
    innerTextActive: "text-violet-50",
    radialBgGlow: "#6d28d9",
    bgGradient: "from-violet-950/20 via-[#020617] to-slate-950",
    bgImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200"
  },
  cyberpop: {
    name: "Cyber Pop (Gen-Z Neon)",
    primary: "pink",
    lightDot: "bg-pink-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]",
    iconBg: "bg-pink-500/15 text-pink-400 border border-pink-500/30 shadow-[0_0_15px_rgba(244,63,94,0.15)]",
    text: "text-pink-400",
    textMuted: "text-pink-350",
    textDim: "text-pink-300",
    bg: "bg-pink-500",
    bgMuted: "bg-pink-500/10",
    bgDoubleMuted: "bg-pink-500/15",
    bgHighlight: "bg-pink-500/20",
    border: "border-pink-500/30",
    borderMuted: "border-pink-500/20",
    borderHighlight: "border-pink-500/25",
    borderBadge: "border-pink-500/50",
    borderSlider: "accent-pink-400",
    shadowDot: "shadow-[0_0_10px_rgba(244,63,94,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#fb7185]",
    glowPulse: "shadow-[0_0_8px_#f43f5e]",
    hoverText: "hover:text-pink-400",
    hoverBg: "hover:bg-pink-500/20",
    hoverBorder: "hover:border-pink-500/20",
    ring: "focus:ring-pink-500",
    cardActiveBg: "bg-pink-500/10 border-pink-500/30 ring-1 ring-pink-500/20 shadow-[0_0_25px_rgba(244,63,94,0.15)]",
    innerTextActive: "text-pink-50",
    radialBgGlow: "#f43f5e",
    bgGradient: "from-rose-950/20 via-[#010617] to-slate-950",
    bgImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200"
  },
  matcha: {
    name: "Lemon Matcha (Gen-Z)",
    primary: "lime",
    lightDot: "bg-lime-500 shadow-[0_0_10px_rgba(132,204,22,0.5)]",
    iconBg: "bg-lime-500/15 text-lime-400 border border-lime-500/30 shadow-[0_0_15px_rgba(132,204,22,0.15)]",
    text: "text-lime-400",
    textMuted: "text-lime-300",
    textDim: "text-lime-350",
    bg: "bg-lime-500",
    bgMuted: "bg-lime-500/10",
    bgDoubleMuted: "bg-lime-500/15",
    bgHighlight: "bg-lime-500/20",
    border: "border-lime-500/30",
    borderMuted: "border-lime-500/20",
    borderHighlight: "border-lime-500/25",
    borderBadge: "border-lime-500/50",
    borderSlider: "accent-lime-400",
    shadowDot: "shadow-[0_0_10px_rgba(132,204,22,0.5)]",
    shadowPulse: "shadow-[0_0_8px_#a3e635]",
    glowPulse: "shadow-[0_0_8px_#84cc16]",
    hoverText: "hover:text-lime-400",
    hoverBg: "hover:bg-lime-500/20",
    hoverBorder: "hover:border-lime-500/20",
    ring: "focus:ring-lime-500",
    cardActiveBg: "bg-lime-500/10 border-lime-500/30 ring-1 ring-lime-500/20 shadow-[0_0_25px_rgba(132,204,22,0.15)]",
    innerTextActive: "text-lime-50",
    radialBgGlow: "#84cc16",
    bgGradient: "from-[#0d1e05]/20 via-[#010617] to-slate-950",
    bgImage: "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=1200"
  }
};

export default function App() {
  // System local time ticker
  const [standardDate, setStandardDate] = useState(() => new Date());

  // Intro splash animation state
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    const shown = sessionStorage.getItem("intro_shown_v5");
    return !shown;
  });

  useEffect(() => {
    if (showIntro) {
      const timer = setTimeout(() => {
        setShowIntro(false);
        sessionStorage.setItem("intro_shown_v5", "true");
      }, 4800); // 4.8 seconds auto dismiss (prolonged slightly)
      return () => clearTimeout(timer);
    }
  }, [showIntro]);

  // Accent theme color
  const [accentColor, setAccentColor] = useState<string>(() => {
    return localStorage.getItem("theme_accent_color") || "emerald";
  });

  // Theme automation states
  const [themeAutomation, setThemeAutomationState] = useState<boolean>(() => {
    const saved = localStorage.getItem("theme_automation");
    return saved !== "false"; // Default to true
  });

  const setThemeAutomation = (val: boolean) => {
    setThemeAutomationState(val);
    localStorage.setItem("theme_automation", val.toString());
  };

  const [manualDarkMode, setManualDarkModeState] = useState<boolean>(() => {
    const saved = localStorage.getItem("manual_dark_mode");
    return saved !== "false"; // Default to true
  });

  const setManualDarkMode = (val: boolean) => {
    setManualDarkModeState(val);
    localStorage.setItem("manual_dark_mode", val.toString());
  };

  // Determine current ambient mode
  const isNightTime = React.useMemo(() => {
    const currentHour = standardDate.getHours();
    return currentHour >= 18 || currentHour < 6;
  }, [standardDate]);

  const isDarkMode = themeAutomation ? isNightTime : manualDarkMode;

  const baseTheme = THEMES[accentColor] || THEMES.emerald;

  // Reactively compute the active theme properties
  const activeTheme = React.useMemo(() => {
    if (isDarkMode) {
      return baseTheme;
    }
    const primaryColor = baseTheme.primary || "emerald";
    
    // Dynamic premium background blends for Gen-Z light mode
    let customGradient = "from-amber-50/15 via-[#faf9f6]/95 to-[#f4f1ea]";
    if (primaryColor === "pink") {
      customGradient = "from-rose-50/70 via-[#fdfbfc]/98 to-pink-50/40";
    } else if (primaryColor === "lime") {
      customGradient = "from-lime-50/60 via-[#fafbf8]/98 to-emerald-50/40";
    } else if (primaryColor === "emerald") {
      customGradient = "from-emerald-50/60 via-[#fafbf9]/98 to-teal-50/40";
    } else if (primaryColor === "blue") {
      customGradient = "from-blue-50/50 via-[#fafbff]/98 to-sky-50/40";
    } else if (primaryColor === "fuchsia") {
      customGradient = "from-fuchsia-50/60 via-[#fdfafc]/98 to-purple-50/40";
    } else if (primaryColor === "orange") {
      customGradient = "from-orange-50/60 via-[#fffcf9]/98 to-yellow-50/40";
    } else if (primaryColor === "sky") {
      customGradient = "from-sky-50/60 via-[#fafcfd]/98 to-blue-50/40";
    } else if (primaryColor === "amber") {
      customGradient = "from-amber-50/70 via-[#fefbf6]/98 to-yellow-50/50";
    } else if (primaryColor === "violet") {
      customGradient = "from-violet-50/60 via-[#fafafd]/98 to-purple-50/45";
    }

    return {
      ...baseTheme,
      lightDot: `bg-${primaryColor}-600 shadow-[0_0_10px_rgba(16,185,129,0.3)]`,
      iconBg: `bg-${primaryColor}-50 text-${primaryColor}-700 border border-${primaryColor}-200 shadow-[0_0_15px_rgba(16,185,129,0.05)]`,
      text: `text-${primaryColor}-600`,
      textMuted: `text-${primaryColor}-700`,
      textDim: `text-${primaryColor}-800`,
      bg: `bg-${primaryColor}-600`,
      bgMuted: `bg-${primaryColor}-50`,
      bgDoubleMuted: `bg-${primaryColor}-100`,
      bgHighlight: `bg-${primaryColor}-110/70`,
      border: `border-${primaryColor}-200`,
      borderMuted: `border-${primaryColor}-100`,
      borderHighlight: `border-${primaryColor}-200/50`,
      borderBadge: `border-${primaryColor}-300`,
      borderSlider: `accent-${primaryColor}-600`,
      shadowDot: `shadow-[0_0_10px_rgba(16,185,129,0.2)]`,
      shadowPulse: `shadow-[0_0_8px_rgba(16,185,129,0.4)]`,
      glowPulse: `shadow-[0_0_8px_rgba(16,185,129,0.3)]`,
      hoverText: `hover:text-${primaryColor}-700`,
      hoverBg: `hover:bg-${primaryColor}-50`,
      hoverBorder: `hover:border-${primaryColor}-300`,
      ring: `focus:ring-${primaryColor}-500`,
      cardActiveBg: `bg-${primaryColor}-50 border-${primaryColor}-300 ring-1 ring-${primaryColor}-200 shadow-[0_0_20px_rgba(16,185,129,0.08)]`,
      innerTextActive: `text-${primaryColor}-900`,
      bgGradient: customGradient
    };
  }, [baseTheme, isDarkMode]);

  // Adjust body background smoothly
  React.useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove("light-theme");
      document.body.style.backgroundColor = ""; // let css handle it
      document.body.style.color = "";
    } else {
      document.body.classList.add("light-theme");
      document.body.style.backgroundColor = ""; // let css handle it
      document.body.style.color = "";
    }
  }, [isDarkMode]);

  // Location configuration states (default: Jakarta)
  const [selectedCityName, setSelectedCityName] = useState<string>(() => {
    return localStorage.getItem("selected_city") || "Jakarta";
  });
  
  const [latitude, setLatitude] = useState<number>(() => {
    const saved = localStorage.getItem("latitude");
    return saved ? parseFloat(saved) : -6.2088;
  });

  const [longitude, setLongitude] = useState<number>(() => {
    const saved = localStorage.getItem("longitude");
    return saved ? parseFloat(saved) : 106.8456;
  });

  const [timezone, setTimezone] = useState<number>(() => {
    const saved = localStorage.getItem("timezone");
    return saved ? parseInt(saved, 10) : 7;
  });

  const [customCityName, setCustomCityName] = useState<string>(() => {
    return localStorage.getItem("custom_city_name") || "Lokasi Kustom";
  });

  const [isCustomLocation, setIsCustomLocation] = useState<boolean>(() => {
    return localStorage.getItem("is_custom_location") === "true";
  });

  // Hijri adjustment offset states
  const [hijriOffset, setHijriOffset] = useState<number>(() => {
    const saved = localStorage.getItem("hijri_offset");
    return saved ? parseInt(saved, 10) : 0;
  });

  // Ihtiyti (Safety Time Minutes Offset) state
  const [ihtiyti, setIhtiyti] = useState<number>(() => {
    const saved = localStorage.getItem("ihtiyti_minutes");
    return saved ? parseInt(saved, 10) : 2;
  });

  // Alarms per prayer states
  const [alarms, setAlarms] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("prayer_alarms");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      imsak: false,
      subuh: false,
      syuruq: false,
      zuhur: false,
      ashar: false,
      maghrib: false,
      isya: false
    };
  });

  // Sound type per prayer states (adzan, tarhim, mbah, chime, mati)
  const [notificationSounds, setNotificationSounds] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("prayer_notification_sounds");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      imsak: "tarhim",
      subuh: "adzan",
      syuruq: "chime",
      zuhur: "adzan",
      ashar: "adzan",
      maghrib: "adzan",
      isya: "adzan"
    };
  });

  // Navigation and UI state overlays
  const [showCalendarModal, setShowCalendarModal] = useState<boolean>(false);
  const [showExplanationModal, setShowExplanationModal] = useState<boolean>(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState<boolean>(false);
  
  // Sliding carousel navigation states
  const [activeTab, setActiveTab] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);

  const handleTabChange = React.useCallback((targetIdx: number) => {
    if (targetIdx === activeTab) return;
    setSlideDirection(targetIdx > activeTab ? 1 : -1);
    setActiveTab(targetIdx);
    if (navigator.vibrate) navigator.vibrate(20);
  }, [activeTab]);
  
  // Active Alarm Status
  const [activeAlarm, setActiveAlarm] = useState<{
    isOpen: boolean;
    prayerName: string;
    isIstiwa: boolean;
    timeString: string;
    soundType?: string;
  } | null>(null);

  // Trigger cache to prevent multiple sound rings in the same minute
  const [lastTriggeredTimeKey, setLastTriggeredTimeKey] = useState<string>("");

  // Sticky header visibility on mobile scroll
  const [isStickyHeaderVisible, setIsStickyHeaderVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsStickyHeaderVisible(true);
      } else {
        setIsStickyHeaderVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Performance Specialist Optimization: Preload lazy components during idle time to eliminate modal opening stutter
  useEffect(() => {
    if (typeof window !== "undefined") {
      const idleCallback = (window as any).requestIdleCallback || ((cb: any) => setTimeout(cb, 1000));
      idleCallback(() => {
        import("./components/CalendarPanel").catch(() => {});
        import("./components/SettingsDrawer").catch(() => {});
      });
    }
  }, []);

  // Start continuous clock ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setStandardDate(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync state to local storage when configurations change
  useEffect(() => {
    localStorage.setItem("selected_city", selectedCityName);
    localStorage.setItem("latitude", latitude.toString());
    localStorage.setItem("longitude", longitude.toString());
    localStorage.setItem("timezone", timezone.toString());
    localStorage.setItem("custom_city_name", customCityName);
    localStorage.setItem("is_custom_location", isCustomLocation.toString());
    localStorage.setItem("hijri_offset", hijriOffset.toString());
    localStorage.setItem("ihtiyti_minutes", ihtiyti.toString());
    localStorage.setItem("theme_accent_color", accentColor);
    localStorage.setItem("prayer_alarms", JSON.stringify(alarms));
    localStorage.setItem("prayer_notification_sounds", JSON.stringify(notificationSounds));
  }, [selectedCityName, latitude, longitude, timezone, customCityName, isCustomLocation, hijriOffset, ihtiyti, accentColor, alarms, notificationSounds]);

  // Calculate current prayer times only when date changes, or when location or offsets shift
  const dateKey = `${standardDate.getFullYear()}-${standardDate.getMonth() + 1}-${standardDate.getDate()}`;
  const currentTimes = React.useMemo(() => {
    return calculatePrayerTimes(standardDate, latitude, longitude, timezone, ihtiyti);
  }, [dateKey, latitude, longitude, timezone, ihtiyti]);

  const formattedTodayDateStr = React.useMemo(() => {
    return standardDate.toLocaleDateString("id-ID", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }, [dateKey]);

  // Parse time string of HH:MM to actual Date of today
  const parseTimeToDate = (timeStr: string, baseDate: Date): Date => {
    const [hrs, mins] = timeStr.split(":").map(Number);
    const d = new Date(baseDate);
    d.setHours(hrs, mins, 0, 0);
    return d;
  };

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

  // Determine active/previous and upcoming prayer time (Memoized to prevent loops on every state interval tick)
  const prayerState = React.useMemo(() => {
    // Sort prayers of today chronologically
    const parsed = prayersKeys.map(key => {
      const timeStr = currentTimes[key as keyof typeof currentTimes] as string;
      return {
        key,
        date: parseTimeToDate(timeStr, standardDate),
        timeStr
      };
    });

    const nowMs = standardDate.getTime();

    // Find the next upcoming prayer time
    const upcoming = parsed.find(p => p.date.getTime() > nowMs);

    let nextName: string | null = null;
    let nextDate: Date | null = null;
    let nextStr = "";

    if (upcoming) {
      nextName = upcoming.key;
      nextDate = upcoming.date;
      nextStr = upcoming.timeStr;
    } else {
      // If all prayers of today have passed, the next prayer is Subuh of tomorrow
      const tomorrow = new Date(standardDate);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowTimes = calculatePrayerTimes(tomorrow, latitude, longitude, timezone, ihtiyti);
      nextName = "subuh";
      nextDate = parseTimeToDate(tomorrowTimes.subuh, tomorrow);
      nextStr = tomorrowTimes.subuh;
    }

    // Find which prayer segment is active currently (the last one that was passed)
    let activeKey = "";
    const passedPrayers = [...parsed].reverse().filter(p => p.date.getTime() <= nowMs);
    if (passedPrayers.length > 0) {
      activeKey = passedPrayers[0].key;
    } else {
      // Before Subuh of today, so Isya' is still "active"
      activeKey = "isya";
    }

    return {
      parsedPrayers: parsed,
      nextPrayerName: nextName,
      nextPrayerTimeDate: nextDate,
      nextPrayerTimeStr: nextStr,
      currentActivePrayerKey: activeKey
    };
  }, [dateKey, currentTimes, standardDate.getHours(), latitude, longitude, timezone, ihtiyti]);

  const { parsedPrayers, nextPrayerName, nextPrayerTimeDate, nextPrayerTimeStr, currentActivePrayerKey } = prayerState;

  // Calculate live countdown string using simple arithmetic instead of costly date generation of sub-items
  let nextPrayerCountdown = "00:00:00";
  if (nextPrayerTimeDate) {
    const diffMs = nextPrayerTimeDate.getTime() - standardDate.getTime();
    const totalSecs = Math.max(0, Math.floor(diffMs / 1000));
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    nextPrayerCountdown = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  // Live checker to trigger alarms
  const currentMinutesFormatted = `${standardDate.getHours().toString().padStart(2, "0")}:${standardDate.getMinutes().toString().padStart(2, "0")}`;
  useEffect(() => {
    // Check standard prayers
    prayersKeys.forEach((key) => {
      const scheduledTimeStr = currentTimes[key as keyof typeof currentTimes] as string;
      if (scheduledTimeStr === currentMinutesFormatted && alarms[key]) {
        // Build a unique trigger key for this specific minute to prevent recurrences
        const triggerKey = `${key}-${currentMinutesFormatted}-${standardDate.getDate()}`;
        if (lastTriggeredTimeKey !== triggerKey) {
          setLastTriggeredTimeKey(triggerKey);
          setActiveAlarm({
            isOpen: true,
            prayerName: prayersLabelMap[key],
            isIstiwa: false,
            timeString: scheduledTimeStr,
            soundType: notificationSounds[key] || "adzan"
          });
        }
      }
    });
  }, [currentMinutesFormatted, currentTimes, alarms, lastTriggeredTimeKey, notificationSounds]);

  // Convert Gregorian to Hijri (Memoized: updates only when date or offset changes)
  const hijriDate = React.useMemo(() => {
    return gregorianToHijri(standardDate, hijriOffset);
  }, [dateKey, hijriOffset]);

  // Helper to retrieve beautiful Istiwa time format for the header
  const getIstiwaTimeStrForHeader = () => {
    return getIstiwaTimeFromStandard(standardDate, longitude, timezone).timeString.substring(0, 5);
  };

  // Handle Preset City Selection
  const handleCityChange = React.useCallback((cityName: string) => {
    if (cityName === "custom") {
      setIsCustomLocation(true);
      return;
    }

    const city = INDONESIAN_CITIES.find(c => c.name === cityName);
    if (city) {
      setSelectedCityName(city.name);
      setLatitude(city.latitude);
      setLongitude(city.longitude);
      setTimezone(city.timezone);
      setIsCustomLocation(false);
    }
  }, []);

  // Location search using browser geolocation API
  const handleUseMyLocation = React.useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = parseFloat(position.coords.latitude.toFixed(4));
          const lon = parseFloat(position.coords.longitude.toFixed(4));
          
          // Estimate Indonesian Timezone from longitude boundaries
          let estimatedTz = 7;
          if (lon >= 110 && lon < 127) {
            estimatedTz = 8;
          } else if (lon >= 127) {
            estimatedTz = 9;
          }

          setLatitude(lat);
          setLongitude(lon);
          setTimezone(estimatedTz);
          setIsCustomLocation(true);
          setSelectedCityName("custom");
          setCustomCityName("Lokasi GPS Anda");
        },
        (error) => {
          alert(`Gagal memperoleh koordinat GPS: ${error.message}. Masukkan koordinat secara manual.`);
        }
      );
    } else {
      alert("Browser/perangkat Anda tidak mendukung fitur Geolocation.");
    }
  }, []);

  const handleToggleAlarm = React.useCallback((prayerKey: string) => {
    setAlarms(prev => ({
      ...prev,
      [prayerKey]: !prev[prayerKey]
    }));
  }, []);

  const handleDeactivateAllAlarms = React.useCallback(() => {
    setAlarms({
      imsak: false,
      subuh: false,
      syuruq: false,
      zuhur: false,
      ashar: false,
      maghrib: false,
      isya: false
    });
  }, []);

  const handleActivateAllAlarms = React.useCallback(() => {
    setAlarms({
      imsak: true,
      subuh: true,
      syuruq: false,
      zuhur: true,
      ashar: true,
      maghrib: true,
      isya: true
    });
  }, []);

  return (
    <div className={`min-h-screen text-slate-200 font-sans relative overflow-x-hidden select-none pb-12 transition-all duration-700 bg-gradient-to-b ${activeTheme.bgGradient || 'from-[#020617] to-slate-950'}`}>
      
      {/* INTRO SPLASH ANIMATION (NU ONLINE STYLE) */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -45, filter: "blur(12px)" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-[#01241c] via-[#01140f] to-[#010906] text-white"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {/* Ambient Background Glows */}
            <div className="absolute inset-x-0 top-1/4 h-[350px] pointer-events-none opacity-40 bg-[radial-gradient(circle_at_center,#10b981_0%,transparent_65%)] blur-2xl" />
            <div className="absolute inset-x-0 bottom-1/4 h-[350px] pointer-events-none opacity-30 bg-[radial-gradient(circle_at_center,#d97706_0%,transparent_65%)] blur-2xl" />

            {/* Glowing Stars Background Particle Simulation */}
            <div className="absolute inset-0 opacity-[0.12] pointer-events-none mix-blend-screen bg-[radial-gradient(ellipse_at_center,#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

            {/* Content Container */}
            <div className="relative z-10 max-w-sm px-8 flex flex-col items-center text-center gap-7">
              
              {/* Islamic Pattern Mandala Outer Ring */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0, rotate: -45 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-28 h-28 flex items-center justify-center animate-pulse"
              >
                {/* Mandala Background Spinner */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-full h-full text-emerald-500/10"
                >
                  <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                    <path d="M50 0 C45 15, 35 15, 30 30 C15 35, 15 45, 0 50 C15 55, 15 65, 30 70 C35 85, 45 85, 50 100 C55 85, 65 85, 70 70 C85 65, 85 55, 100 50 C85 45, 85 35, 70 30 C65 15, 55 15, 50 0 Z" opacity="0.3"/>
                    <path d="M50 8 C46 20, 38 20, 34 34 C20 38, 20 46, 8 50 C20 54, 20 62, 34 66 C38 80, 46 80, 50 92 C54 80, 62 80, 66 66 C80 62, 80 54, 92 50 C80 46, 80 38, 66 34 C62 20, 54 20, 50 8 Z" opacity="0.5"/>
                  </svg>
                </motion.div>

                {/* Subtext Background Badge */}
                <div className="absolute inset-3.5 bg-emerald-950/70 rounded-full border border-emerald-500/30 backdrop-blur-md shadow-2xl flex items-center justify-center shadow-emerald-950/50" />

                {/* Brand Compass Icon */}
                <motion.div
                  animate={{ scale: [0.95, 1.05, 0.95] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-12 h-12 flex items-center justify-center text-amber-400"
                >
                  <Compass className="w-10 h-10 animate-spin-slow filter drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]" />
                </motion.div>
                
                {/* Sparkles particles */}
                <div className="absolute -top-1 -right-1 text-emerald-400">
                  <Sparkles className="w-5 h-5 filter drop-shadow-[0_0_5px_rgba(52,211,153,0.6)] animate-pulse" />
                </div>
              </motion.div>

              {/* Core Titles */}
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5 items-center">
                  <span className="text-[9px] font-black tracking-[0.3em] text-emerald-400 uppercase leading-none">aplikasi ngelengne waktu sholat</span>
                  <h2 className="text-3xl font-black tracking-tight flex flex-wrap justify-center gap-x-2">
                    {["NGELENGNE", "WEKTU", "SHOLAT"].map((word, wIdx) => (
                      <motion.span
                        key={wIdx}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          delay: 0.35 + wIdx * 0.22, 
                          duration: 0.8, 
                          type: "spring", 
                          stiffness: 90, 
                          damping: 15 
                        }}
                        className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-400 bg-clip-text text-transparent inline-block font-extrabold"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </h2>
                </div>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{ delay: 1.15, duration: 1 }}
                  className="text-slate-400 text-[11px] font-medium leading-relaxed max-w-[280px] mx-auto italic"
                >
                  "Melingne manah, nuhoni wektu sholat kanthi tliti & istikomah"
                </motion.p>
              </div>

              {/* Svelte Loading Bar */}
              <div className="w-[180px] h-1.5 bg-slate-950/60 rounded-full relative overflow-hidden border border-white/5">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 4.2, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-emerald-500 to-amber-400 filter shadow-lg"
                />
              </div>

              {/* Skip Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                whileHover={{ opacity: 1, scale: 1.02 }}
                onClick={() => {
                  setShowIntro(false);
                  sessionStorage.setItem("intro_shown_v5", "true");
                }}
                className="mt-2 text-[10px] text-slate-300 hover:text-white font-black tracking-widest uppercase border border-white/10 px-4.5 py-2.5 rounded-full cursor-pointer bg-slate-900/40 hover:bg-emerald-950/30 transition-all active:scale-95"
              >
                Lewati Animasi
              </motion.button>
            </div>
            

          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Theme Background Landmark Image Overlay */}
      {activeTheme.bgImage && (
        <div 
          className="fixed inset-0 z-0 bg-cover bg-center pointer-events-none opacity-[0.14] transition-all duration-1000 select-none scale-105"
          style={{ 
            backgroundImage: `url(${activeTheme.bgImage})`,
            filter: "brightness(75%)"
          }}
        />
      )}
      
      {/* STICKY TOP MINI HEADER ON SCROLL (NU ONLINE VIBE) */}
      <AnimatePresence>
        {isStickyHeaderVisible && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 180 }}
            className="md:hidden fixed top-0 inset-x-0 z-40 bg-gradient-to-r from-[#032f25]/95 to-[#022c22]/95 backdrop-blur-md border-b border-emerald-500/20 py-2.5 px-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm">🌙</span>
              <div className="text-left">
                <span className="text-[9px] font-black tracking-wide text-emerald-400 block leading-none">WAYAHE SHOLAT KANG</span>
                <span className="text-[11px] font-bold text-white truncate max-w-[150px] block mt-0.5">
                  {isCustomLocation ? customCityName : selectedCityName}
                </span>
              </div>
            </div>

            {/* Render current active or next prayer and countdown */}
            <div className="text-right bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-1 rounded-xl">
              <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest leading-none block">
                {currentActivePrayerKey ? `Aktif: ${prayersLabelMap[currentActivePrayerKey]?.split(" ")[0]}` : "Aktivitas"}
              </span>
              <span className="font-mono text-[11px] font-bold text-amber-300 block mt-0.5 leading-none">
                {nextPrayerName ? `${prayersLabelMap[nextPrayerName]?.split(" ")[0]} -${nextPrayerCountdown}` : "00:00:00"}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Theme Glowing Background Blobs */}
      <div 
        className="absolute inset-x-0 top-0 h-[600px] pointer-events-none glow-ambient-radial transition-all duration-750 opacity-40"
        style={{ backgroundImage: `radial-gradient(circle at 50% -20%, ${activeTheme.radialBgGlow}45 0%, transparent 60%)` }}
      ></div>
      <div 
        className="absolute bottom-0 left-0 right-0 h-[500px] pointer-events-none glow-ambient-radial transition-all duration-750 opacity-30"
        style={{ backgroundImage: `radial-gradient(circle at 50% 120%, ${activeTheme.radialBgGlow}40 0%, transparent 70%)` }}
      ></div>
      
      {/* LAPTOP/DESKTOP HEADER - Hidden on Phone mode */}
      <header className="hidden md:block relative z-10 border-b border-white/5 bg-slate-950/40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          {/* Logo & Main Title Area */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/15 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <Compass className="w-5 h-5 animate-spin-slow text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                <h1 className="text-[10px] font-bold tracking-[0.2em] text-emerald-400 uppercase">NGELENGNE WEKTU SHOLAT</h1>
              </div>
              <p className="text-2xl font-light tracking-tight text-white">
                {isCustomLocation ? customCityName : selectedCityName}, <span className="text-slate-400 font-mono text-sm uppercase">ID</span>
              </p>
            </div>
          </div>

          {/* Quick Hijri Date & Navigation Buttons */}
          <div className="flex items-center gap-3">
            {/* Live Hijri Quick Badge */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => setShowCalendarModal(true)}
              className="bg-slate-900/60 border border-white/5 hover:border-emerald-500/20 px-3.5 py-1.5 rounded-2xl text-left cursor-pointer transition-all flex items-center gap-2.5 backdrop-blur-md shadow-lg"
              title="Tampilkan Kalender Bulanan"
            >
              <CalendarIcon className="w-4 h-4 text-emerald-400" />
              <div className="leading-tight">
                <p className="text-[9px] text-slate-400 uppercase tracking-widest leading-none">Hijriyah</p>
                <p className="text-xs text-amber-200/90 font-bold mt-0.5 font-serif italic">
                  {hijriDate.day} {hijriDate.monthName} {hijriDate.year} H
                </p>
              </div>
            </motion.div>

             {/* Help / Guide button */}
            <button
               onClick={() => setShowExplanationModal(true)}
              className="p-2.5 bg-slate-900/60 border border-white/5 hover:border-emerald-500/20 text-slate-300 rounded-2xl hover:bg-slate-800 active:scale-95 transition-all backdrop-blur-md shadow-lg"
              title="Apa itu Waktu Istiwa?"
            >
              <HelpCircle className="w-4.5 h-4.5" />
            </button>

            {/* Quick settings gear slideout trigger */}
            <button
              onClick={() => setShowSettingsDrawer(true)}
              className={`p-2.5 bg-slate-900/60 border border-white/5 hover:border-${activeTheme.primary}-500/20 text-slate-300 rounded-2xl hover:bg-slate-800 active:scale-95 transition-all backdrop-blur-md shadow-lg flex items-center gap-1.5 text-xs font-semibold`}
              title="Kalibrasi & Pengaturan"
            >
              <Settings className={`w-4 h-4 ${activeTheme.text} animate-spin-slow`} />
              <span className="hidden sm:inline">Pengaturan</span>
            </button>
            
            {/* Quick voice alarm test */}
            <button
              onClick={playMbahSpeech}
              className={`p-2.5 bg-amber-500/10 text-amber-300 border border-amber-500/30 rounded-2xl hover:bg-amber-500/20 active:scale-95 transition-all flex items-center gap-1.5 text-xs font-semibold backdrop-blur-md`}
              title="Uji Suara Alarm Mbah"
            >
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline">Uji Alarm Mbah</span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE HEADER (NU ONLINE VIBES) - Visible only on Phone mode */}
      <header className="block md:hidden relative z-30 bg-gradient-to-b from-[#064e3b] via-[#022c22] to-slate-950 border-b border-emerald-500/10 rounded-b-[40px] shadow-2xl overflow-hidden px-5 pt-6 pb-6">
        {/* Subtle decorative vector circles or Islamic geometric line backdrop for high-performance feel */}
        <div className="absolute inset-x-0 top-0 h-full opacity-[0.04] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 100% 150%, #fcd34d 1px, transparent 0), radial-gradient(circle at 0px 0px, #34d399 2px, transparent 0)", backgroundSize: "24px 24px" }}></div>
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-12 left-12 w-28 h-28 bg-amber-400/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex flex-col gap-4 relative z-10">
          {/* Top Brand Info with NU Crescent Badge and Quick Icons */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center border border-emerald-300/30 shadow-[0_4px_14px_rgba(16,185,129,0.35)] active:scale-95 transition-transform">
                <span className="text-lg select-none">🌙</span>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-[12px] font-black tracking-wide text-emerald-400">WAYAHE SHOLAT KANG</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                </div>
                <h2 className="text-lg font-extrabold text-white tracking-tight mt-0.5 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate max-w-[150px]">{isCustomLocation ? customCityName : selectedCityName}</span>
                </h2>
              </div>
            </div>

            {/* Quick Actions at Top Right */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleUseMyLocation}
                className="p-2.5 bg-slate-900/90 border border-white/5 text-emerald-400 rounded-xl active:scale-90 transition-all backdrop-blur-md"
                title="Gunakan lokasi GPS saya"
              >
                <Compass className="w-4.5 h-4.5 animate-spin-slow" />
              </button>
              <button
                onClick={() => setShowSettingsDrawer(true)}
                className="p-2.5 bg-slate-900/90 border border-white/5 text-slate-300 rounded-xl active:scale-90 transition-all backdrop-blur-md"
                title="Buka Pengaturan"
              >
                <Settings className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Golden Islamic Date card */}
          <div 
            onClick={() => setShowCalendarModal(true)}
            className="bg-[#052e16]/60 border border-emerald-500/20 hover:border-emerald-500/40 px-4 py-3 rounded-2xl flex justify-between items-center cursor-pointer transition-all active:scale-[0.98] shadow-lg text-left"
          >
            <div className="space-y-0.5">
              <p className="text-[8.5px] uppercase font-bold tracking-widest text-emerald-400 leading-none">Kalender Hijriyah</p>
              <h3 className="text-[14px] font-black text-amber-200 font-serif italic tracking-wide mt-1">
                {hijriDate.day} {hijriDate.monthName} {hijriDate.year} H
              </h3>
            </div>
            <div className="text-right">
              <p className="text-[8.5px] text-slate-400 uppercase tracking-wider leading-none">Masehi</p>
              <p className="text-xs font-bold text-slate-200 mt-1">
                {standardDate.toLocaleDateString("id-ID", { weekday: 'short', day: 'numeric', month: 'short' })}
              </p>
            </div>
          </div>

          {/* Current Active Prayer or Next Prayer Box Display on mobile */}
          <div className="bg-slate-950/60 border border-white/5 rounded-2xl p-4.5 flex flex-col gap-3 backdrop-blur-md shadow-inner text-left relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 text-emerald-400/[0.03] select-none text-[64px] font-bold font-serif italic pointer-events-none">
              {nextPrayerName?.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex justify-between items-center relative z-10">
              <div>
                <span className="text-[8.5px] font-bold uppercase tracking-widest text-slate-500 font-mono">SELANJUTNYA</span>
                <h4 className="text-md font-black text-emerald-100 capitalize tracking-wide mt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-ping"></span>
                  {nextPrayerName} <span className="font-mono text-xs text-slate-400">({nextPrayerTimeStr})</span>
                </h4>
              </div>
              <div className="text-right">
                <span className="text-[8.5px] font-bold uppercase tracking-widest text-amber-400 font-mono">COUNTDOWN</span>
                <p className="font-mono text-lg font-black text-amber-300 tracking-wider mt-1">{nextPrayerCountdown}</p>
              </div>
            </div>

            {/* Quick mini clocks side-by-side inside mobile header */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5 mt-1 relative z-10 font-mono">
              <div className="bg-slate-900/50 border border-white/5 rounded-xl px-3 py-1.5 text-center">
                <span className="text-[8px] text-slate-500 block leading-none uppercase">Waktu Lokal</span>
                <span className="text-xs font-bold text-slate-200 mt-1 block">
                  {standardDate.toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
              <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl px-3 py-1.5 text-center">
                <span className="text-[8px] text-amber-500/60 block leading-none uppercase">Waktu Istiwa</span>
                <span className="text-xs font-bold text-amber-300 mt-1 block">
                  {getIstiwaTimeStrForHeader()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-4 md:py-6 flex flex-col gap-5 relative z-10">
        
        {/* Premium Sliding Segment Navigation Tabs */}
        <div className="max-w-xl mx-auto w-full px-2 mb-2">
          <div className="flex p-1 bg-slate-950/60 backdrop-blur-md rounded-[28px] border border-white/5 shadow-2xl relative select-none">
            {[
              { id: 0, label: "Jam Istiwa", icon: "⏰" },
              { id: 1, label: "Jadwal", icon: "🕌" },
              { id: 2, label: "Zikir & Doa", icon: "📿" }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              
              // Custom matching gradient color for sliding background based on active theme color
              let activeGrad = "from-emerald-600 to-teal-500 shadow-emerald-500/10";
              if (accentColor === "blue" || accentColor === "istiklal") {
                activeGrad = "from-blue-600 to-sky-500 shadow-blue-500/10";
              } else if (accentColor === "purple" || accentColor === "makkah") {
                activeGrad = "from-fuchsia-600 to-indigo-500 shadow-fuchsia-500/10";
              } else if (accentColor === "orange" || accentColor === "kabah") {
                activeGrad = "from-amber-600 to-yellow-500 shadow-amber-500/10";
              } else if (accentColor === "masjid") {
                activeGrad = "from-teal-600 to-emerald-550 shadow-teal-500/10";
              }

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative flex-1 py-3 px-1.5 text-[10.5px] sm:text-xs font-extrabold tracking-wider transition-all duration-300 z-10 flex items-center justify-center gap-1.5 sm:gap-2 rounded-2xl cursor-pointer ${
                    isActive ? "text-slate-950" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabSelectionGlow"
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${activeGrad} shadow-lg`}
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    />
                  )}
                  <span className="text-sm relative z-10">{tab.icon}</span>
                  <span className="relative z-10 font-bold uppercase tracking-widest">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sliding Tabs Panel Wrapper */}
        <div className="relative overflow-hidden w-full px-0.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              custom={slideDirection}
              initial={{ opacity: 0, x: slideDirection * 25, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: slideDirection * -25, scale: 0.985 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 24,
                mass: 0.82,
                opacity: { duration: 0.22 }
              }}
              className="w-full flex flex-col gap-6"
            >
              {/* Tab 0: Utama & Jam Istiwa */}
              {activeTab === 0 && (
                <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
                  
                  {/* MOBILE BENTO QUICK LINKS SHORTCUT MENU INSTEAD OF SCROLLING */}
                  <div className="block md:hidden bg-gradient-to-tr from-[#052e16]/20 via-slate-900/80 to-slate-900/20 backdrop-blur-md rounded-[36px] p-5 border border-emerald-500/10 shadow-2xl">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-[#34d399] mb-3.5 text-left flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse"></span>
                      Layanan Cepat Istiwa
                    </p>

                    <div className="grid grid-cols-3 gap-3">
                      {/* 1. Jadwal Sholat */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleTabChange(1)}
                        className="flex flex-col items-center justify-center py-3 px-1 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-white/5 hover:border-emerald-500/30 rounded-2xl transition-colors group cursor-pointer text-center relative overflow-hidden shadow-lg"
                      >
                        <div className="absolute inset-0 bg-emerald-500/[0.01]"></div>
                        <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/15 mb-2 group-hover:scale-105 transition-transform">
                          <Compass className="w-5 h-5 text-emerald-400 animate-spin-slow" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 tracking-tight">Jadwal</span>
                      </motion.button>

                      {/* 2. Tasbih Digital */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleTabChange(2)}
                        className="flex flex-col items-center justify-center py-3 px-1 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-white/5 hover:border-amber-500/30 rounded-2xl transition-colors group cursor-pointer text-center relative overflow-hidden shadow-lg"
                      >
                        <div className="absolute inset-0 bg-amber-500/[0.01]"></div>
                        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 border border-amber-500/15 mb-2 group-hover:scale-105 transition-transform">
                          <span className="text-md font-serif font-black leading-none text-amber-350">📿</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 tracking-tight">Tasbih</span>
                      </motion.button>

                      {/* 3. Kalender Hijriah */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setShowCalendarModal(true);
                          if (navigator.vibrate) navigator.vibrate(25);
                        }}
                        className="flex flex-col items-center justify-center py-3 px-1 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-white/5 hover:border-emerald-500/30 rounded-2xl transition-colors group cursor-pointer text-center relative overflow-hidden shadow-lg"
                      >
                        <div className="absolute inset-0 bg-emerald-500/[0.01]"></div>
                        <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/15 mb-2 group-hover:scale-105 transition-transform">
                          <CalendarIcon className="w-4.5 h-4.5 text-emerald-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 tracking-tight">Kalender</span>
                      </motion.button>

                      {/* 4. Buku Panduan */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setShowExplanationModal(true);
                          if (navigator.vibrate) navigator.vibrate(25);
                        }}
                        className="flex flex-col items-center justify-center py-3 px-1 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-white/5 hover:border-purple-500/30 rounded-2xl transition-colors group cursor-pointer text-center relative overflow-hidden shadow-lg"
                      >
                        <div className="absolute inset-0 bg-purple-500/[0.01]"></div>
                        <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/25 mb-2 group-hover:scale-105 transition-transform">
                          <HelpCircle className="w-4.5 h-4.5 text-purple-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 tracking-tight">Panduan</span>
                      </motion.button>

                      {/* 5. Setel GPS */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          handleUseMyLocation();
                          if (navigator.vibrate) navigator.vibrate(25);
                        }}
                        className="flex flex-col items-center justify-center py-3 px-1 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-white/5 hover:border-teal-500/30 rounded-2xl transition-colors group cursor-pointer text-center relative overflow-hidden shadow-lg"
                      >
                        <div className="absolute inset-0 bg-teal-500/[0.01]"></div>
                        <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center text-teal-400 border border-teal-500/15 mb-2 group-hover:scale-105 transition-transform">
                          <MapPin className="w-4.5 h-4.5 text-teal-400" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 tracking-tight">Cari GPS</span>
                      </motion.button>

                      {/* 6. Uji Suara */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          playMbahSpeech();
                          if (navigator.vibrate) navigator.vibrate(25);
                        }}
                        className="flex flex-col items-center justify-center py-3 px-1 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-white/5 hover:border-amber-500/30 rounded-2xl transition-colors group cursor-pointer text-center relative overflow-hidden shadow-lg"
                      >
                        <div className="absolute inset-0 bg-amber-500/[0.01]"></div>
                        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-300 border border-amber-500/15 mb-2 group-hover:scale-105 transition-transform">
                          <Volume2 className="w-4.5 h-4.5 text-amber-300" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-200 tracking-tight">Test Sound</span>
                      </motion.button>
                    </div>
                  </div>

                  {/* Dual Clocks */}
                  <div className="bg-slate-900/30 backdrop-blur-md rounded-[40px] p-5 md:p-6 border border-white/5 shadow-2xl relative w-full">
                    <IstiwaClock 
                      standardDate={standardDate}
                      longitude={longitude}
                      timezone={timezone}
                      nextPrayerName={prayersLabelMap[nextPrayerName || ""] || nextPrayerName}
                      nextPrayerCountdown={nextPrayerCountdown}
                      hijriOffset={hijriOffset}
                    />
                  </div>

                  {/* Dynamic Sun Arc */}
                  <SunArc 
                    standardDate={standardDate}
                    syuruqTimeStr={currentTimes.syuruq}
                    maghribTimeStr={currentTimes.maghrib}
                    zuhurTimeStr={currentTimes.zuhur}
                  />
                </div>
              )}

              {/* Tab 1: Jadwal Sholat */}
              {activeTab === 1 && (
                <div className="max-w-4xl mx-auto w-full">
                  <PrayerScheduleSection
                    currentTimes={currentTimes}
                    currentActivePrayerKey={currentActivePrayerKey}
                    alarms={alarms}
                    timezone={timezone}
                    onToggleAlarm={handleToggleAlarm}
                    formattedDate={formattedTodayDateStr}
                    ihtiyti={ihtiyti}
                  />
                </div>
              )}

              {/* Tab 2: Zikir & Hikmah */}
              {activeTab === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full items-start">
                  {/* Interactive digital Tasbih widget */}
                  <TasbihWidget accentColor={accentColor} />

                  <div className="flex flex-col gap-6">
                    {/* Inspiring Daily Quotes */}
                    <AestheticQuotes accentColor={accentColor} />

                    {/* Quick Settings Drawer trigger button */}
                    <button
                      onClick={() => setShowSettingsDrawer(true)}
                      className="w-full p-4 bg-slate-900/20 hover:bg-slate-900/40 border border-white/5 rounded-[32px] transition-all flex items-center justify-between group active:scale-[0.99] cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-2xl ${activeTheme.bgMuted} border ${activeTheme.borderMuted} group-hover:scale-105 transition-transform`}>
                          <Settings className={`w-4 h-4 ${activeTheme.text} animate-spin-slow`} />
                        </div>
                        <div className="text-left">
                          <h4 className="text-xs font-bold text-slate-200">Kalibrasi & Koordinat</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">Semua pengaturan kini di panel slide-out digital.</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* FOOTER */}
      <footer className="relative z-10 p-6 md:p-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center bg-slate-950/80 backdrop-blur-xl max-w-6xl w-full mx-auto rounded-[32px] mb-8 gap-4" id="app-footer">
        <div className="flex items-center gap-3 animate-pulse">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${activeTheme.bgMuted} ${activeTheme.glowPulse}`}>
            🌙
          </div>
          <div className="text-left">
            <p className={`text-xs font-bold tracking-[0.2em] uppercase ${activeTheme.text}`}>NGELENGNE WEKTU SHOLAT</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Sistem Hisab Astronomis Kontemporer — @ 2026</p>
          </div>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 md:gap-10">
          <button onClick={() => handleTabChange(1)} className={`text-slate-400 ${activeTheme.hoverText} text-xs font-semibold tracking-wider transition-colors cursor-pointer`}>Schedule</button>
          <button onClick={() => setShowCalendarModal(true)} className="text-slate-400 hover:text-slate-200 text-xs font-semibold tracking-wider transition-colors cursor-pointer">Calendar</button>
          <button onClick={() => setShowExplanationModal(true)} className="text-slate-400 hover:text-slate-200 text-xs font-semibold tracking-wider transition-colors cursor-pointer">Guide</button>
          <button onClick={() => setShowSettingsDrawer(true)} className={`text-slate-400 ${activeTheme.hoverText} text-xs font-semibold tracking-wider transition-colors cursor-pointer`}>Settings</button>
        </nav>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Sync Status</span>
          <div className={`w-2 h-2 rounded-full animate-pulse ${activeTheme.bg} ${activeTheme.shadowPulse}`}></div>
        </div>
      </footer>

      {/* SLIDEOUT DRAWER: Custom Settings Panel (Lazily Loaded) */}
      <React.Suspense fallback={null}>
        <SettingsDrawer
          showSettingsDrawer={showSettingsDrawer}
          onClose={() => setShowSettingsDrawer(false)}
          accentColor={accentColor}
          setAccentColor={setAccentColor}
          activeTheme={activeTheme}
          themes={THEMES}
          isCustomLocation={isCustomLocation}
          setIsCustomLocation={setIsCustomLocation}
          customCityName={customCityName}
          setCustomCityName={setCustomCityName}
          selectedCityName={selectedCityName}
          handleCityChange={handleCityChange}
          handleUseMyLocation={handleUseMyLocation}
          latitude={latitude}
          setLatitude={setLatitude}
          longitude={longitude}
          setLongitude={setLongitude}
          timezone={timezone}
          setTimezone={setTimezone}
          ihtiyti={ihtiyti}
          setIhtiyti={setIhtiyti}
          alarms={alarms}
          handleToggleAlarm={handleToggleAlarm}
          handleDeactivateAllAlarms={handleDeactivateAllAlarms}
          handleActivateAllAlarms={handleActivateAllAlarms}
          notificationSounds={notificationSounds}
          setNotificationSounds={setNotificationSounds}
          setShowCalendarModal={setShowCalendarModal}
          playMbahSpeech={playMbahSpeech}
          playPrayerChime={playPrayerChime}
          playTarhimSpeech={playTarhimSpeech}
          playAdzanSpeech={playAdzanSpeech}
          playJokowiSpeech={playJokowiSpeech}
          themeAutomation={themeAutomation}
          setThemeAutomation={setThemeAutomation}
          manualDarkMode={manualDarkMode}
          setManualDarkMode={setManualDarkMode}
          isDarkMode={isDarkMode}
          handleReplayIntro={() => setShowIntro(true)}
        />
      </React.Suspense>

      {/* SLIDEOUT MODAL / DRAWER: Monthly Hijri Gregorian Calendar */}
      <AnimatePresence>
        {showCalendarModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowCalendarModal(false)}
            className="fixed inset-0 bg-[#020617]/90 backdrop-blur-xl flex items-center justify-center z-50 md:p-4 overflow-y-auto cursor-pointer no-scrollbar"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 35, rotate: -0.5 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20, rotate: 0.5 }}
              transition={{ type: "spring", damping: 22, stiffness: 240, mass: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 text-slate-100 max-w-lg w-full min-h-screen md:min-h-0 md:rounded-[32px] p-6 md:p-7 shadow-2xl relative md:border border-white/10 flex flex-col gap-5 cursor-default no-scrollbar"
              id="calendar-modal"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="font-bold text-md font-sans text-white tracking-wide">Kalender Bulanan Hisab</span>
                <button
                  onClick={() => setShowCalendarModal(false)}
                  className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold rounded-xl text-xs transition-all active:scale-95 border border-white/5 cursor-pointer"
                >
                  Tutup
                </button>
              </div>

              {/* Reusable Calendar Slider Panel */}
              <React.Suspense fallback={
                <div className="h-48 flex flex-col items-center justify-center gap-2 text-slate-400 font-sans text-xs">
                  <div className="w-5 h-5 rounded-full border-t-2 border-amber-400 animate-spin"></div>
                  <span>Memuat Kalender...</span>
                </div>
              }>
                <CalendarPanel 
                  hijriOffset={hijriOffset}
                  onOffsetChange={setHijriOffset}
                  currentDate={standardDate}
                />
              </React.Suspense>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPLANATION / GENERAL USER HELP MODAL CHIP */}
      <AnimatePresence>
        {showExplanationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowExplanationModal(false)}
            className="fixed inset-0 bg-[#020617]/90 backdrop-blur-xl flex items-center justify-center z-50 md:p-4 overflow-y-auto cursor-pointer no-scrollbar"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 35, rotate: 0.5 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20, rotate: -0.5 }}
              transition={{ type: "spring", damping: 22, stiffness: 240, mass: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 text-slate-100 max-w-lg w-full min-h-screen md:min-h-0 md:rounded-[32px] p-6 md:p-7 shadow-2xl relative md:border border-white/10 flex flex-col gap-5 cursor-default no-scrollbar"
              id="explanation-modal"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <span className="font-bold text-md text-white font-sans flex items-center gap-2 tracking-wide">
                  <Info className="w-5 h-5 text-emerald-400 animate-pulse" />
                  Mengenal Waktu Istiwa & Jam Surya
                </span>
                <button
                  onClick={() => setShowExplanationModal(false)}
                  className="text-xs bg-slate-800 border border-white/5 text-slate-200 px-3.5 py-1.5 rounded-xl hover:bg-slate-700 hover:text-white font-bold transition-all cursor-pointer"
                >
                  Dimengerti
                </button>
              </div>

              <div className="space-y-4 text-xs text-slate-300 leading-relaxed max-h-[70vh] overflow-y-auto pr-1 font-sans">
                <div>
                  <h4 className="font-bold text-emerald-400 text-sm mb-1">1. Apa itu Waktu Istiwa (Local Apparent Time)?</h4>
                  <p>
                    Waktu Istiwa adalah patokan waktu yang berpedoman lurus pada pergerakan harian matahari. Istilah ini sering diasosiasikan dengan "Jam Suryaniyah" atau "Matahari Hakiki".
                  </p>
                  <p className="mt-1.5">
                    Pada waktu Istiwa, <strong>tengah hari (Matahari melintasi Meridian/Zenith wilayah) tepat bernilai pukul 12:00:00 IST</strong>. Ini berbeda dengan jam standar sipil yang konstan diatur serentak dalam pembagian zona waktu (seperti WIB, WITA, WIT).
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-emerald-400 text-sm mb-1">2. Mengapa berbeda dengan Waktu Standar?</h4>
                  <p>
                    Waktu Sipil (WIB misalnya) dipatok rata pada garis bujur acuan 105° BT. Jika wilayah Anda terletak di luar 105° BT (misalnya Jakarta di 106.8° atau Bandung di 107.6°), maka transitnya matahari aslinya tidak pas jam 12:00 WIB, melainkan bisa jam 11:45 atau 12:15 WIB bergantung musim (karena kemiringan poros bumi dan orbit elips — Equation of Time).
                  </p>
                  <p className="mt-1.5">
                    Kalkulator ini dengan cermat mengkonversi pergerakan astronomis sehingga Anda mendapat perbandingan presisi antara Jam Standar dan Jam Istiwa di lokasi Anda berada.
                  </p>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-2xl border border-white/5">
                  <h5 className="font-bold text-amber-200 mb-1">Rumus Transisi Istiwak:</h5>
                  <p className="font-mono text-[10px] text-emerald-300">
                    Jam Istiwa = Jam Standar + (12 - Jam Transit Matahari Standard)
                  </p>
                  <p className="mt-1.5">
                    Sehingga kapan pun matahari tepat berada di puncaknya, jam Istiwa setempat tepat berbunyi 12:02 ISTIWA (setelah ihtiyti pengaman).
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-emerald-400 text-sm mb-1">3. Cara Menyetel Jam Istiwa Rumah / Masjid:</h4>
                  <ol className="list-decimal pl-4 space-y-1.5 mt-1">
                    <li>Pilih preset kota Anda atau aktifkan GPS ("Gunakan Lokasi Saya").</li>
                    <li>Lihat nilai waktu <strong>Pukul 12:00 ISTIWA</strong>, catat nilai jam Standar setempat di kolom Zuhur.</li>
                    <li>Pada saat jam standar tersebut tiba, kalibrasikan/putar jarum jam fisik Istiwa di rumah Anda ke posisi pukul 12:00.</li>
                  </ol>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TRIGGRED LIVE ALARM PRAYER POPUP MODAL */}
      <NotificationModal
        isOpen={activeAlarm !== null && activeAlarm.isOpen}
        prayerName={activeAlarm?.prayerName || ""}
        isIstiwa={activeAlarm?.isIstiwa || false}
        timeString={activeAlarm?.timeString || ""}
        soundType={activeAlarm?.soundType}
        onClose={() => setActiveAlarm(null)}
      />

      {/* APP STICKY FLOATING BOTTOM BAR (NU ONLINE STYLE MOBILE DOCK) */}
      <div className="md:hidden fixed bottom-5 left-4 right-4 z-40 bg-slate-950/90 backdrop-blur-xl border border-white/10 rounded-[28px] px-3.5 py-2.5 shadow-[0_15px_35px_rgba(0,0,0,0.65)] flex justify-between items-center text-[10px]">
        {/* 1. Beranda / Utama */}
        <button
          onClick={() => handleTabChange(0)}
          className={`flex-1 flex flex-col items-center justify-center cursor-pointer transition-all active:scale-90 ${activeTab === 0 ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"}`}
        >
          <span className={`text-sm leading-none ${activeTab === 0 ? "bg-emerald-500/15 border-emerald-500/25" : "bg-slate-905 border-transparent"} w-8 h-8 rounded-full flex items-center justify-center border mb-1 transition-all`}>🏠</span>
          <span className="font-bold tracking-tight text-[8px]">Utama</span>
        </button>
 
        {/* 2. Jadwal */}
        <button
          onClick={() => handleTabChange(1)}
          className={`flex-1 flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${activeTab === 1 ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"}`}
        >
          <span className={`text-sm leading-none ${activeTab === 1 ? "bg-emerald-500/15 border-emerald-500/25" : "bg-slate-905 border-transparent"} w-8 h-8 rounded-full flex items-center justify-center border mb-1 transition-all`}>🕌</span>
          <span className="font-bold tracking-tight text-[8px]">Jadwal</span>
        </button>
 
        {/* 3. Tasbih */}
        <button
          onClick={() => handleTabChange(2)}
          className={`flex-1 flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${activeTab === 2 ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"}`}
        >
          <span className={`text-sm leading-none ${activeTab === 2 ? "bg-emerald-500/15 border-emerald-500/25" : "bg-slate-905 border-transparent"} w-8 h-8 rounded-full flex items-center justify-center border mb-1 transition-all`}>📿</span>
          <span className="font-bold tracking-tight text-[8px]">Tasbih</span>
        </button>
 
        {/* 4. Kalender */}
        <button
          onClick={() => {
            setShowCalendarModal(true);
            if (navigator.vibrate) navigator.vibrate(25);
          }}
          className="flex-1 flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 text-slate-500 hover:text-slate-300"
        >
          <span className="text-sm leading-none bg-slate-905 border border-transparent w-8 h-8 rounded-full flex items-center justify-center mb-1">📅</span>
          <span className="font-bold tracking-tight text-[8px]">Kalender</span>
        </button>
 
        {/* 5. Setelan */}
        <button
          onClick={() => {
            setShowSettingsDrawer(true);
            if (navigator.vibrate) navigator.vibrate(25);
          }}
          className="flex-1 flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 text-slate-500 hover:text-slate-300"
        >
          <span className="text-sm leading-none bg-slate-905 border border-transparent w-8 h-8 rounded-full flex items-center justify-center mb-1">⚙️</span>
          <span className="font-bold tracking-tight text-[8px]">Setelan</span>
        </button>
      </div>

    </div>
  );
}
