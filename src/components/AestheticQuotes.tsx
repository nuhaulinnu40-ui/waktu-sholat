import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Copy, Check, Instagram, Share2, Compass, Heart, RefreshCw } from "lucide-react";

interface Quote {
  text: string;
  translation: string;
  source: string;
  category: "Peace" | "Patience" | "Hope" | "Wisdom";
}

const EXPERIMENTAL_QUOTES: Quote[] = [
  {
    text: "لا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    translation: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.",
    source: "QS. Al-Baqarah: 286",
    category: "Patience"
  },
  {
    text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا • إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translation: "Maka sesungguhnya beserta kesulitan ada kemudahan, sesungguhnya beserta kesulitan ada kemudahan.",
    source: "QS. Al-Insyirah: 5-6",
    category: "Hope"
  },
  {
    text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    translation: "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.",
    source: "QS. Ar-Ra'd: 28",
    category: "Peace"
  },
  {
    text: "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا",
    translation: "Dan bersabarlah menunggu ketetapan Tuhanmu, karena sesungguhnya kamu berada dalam pengawasan Kami.",
    source: "QS. At-Thur: 48",
    category: "Patience"
  },
  {
    text: "إِنَّ رَبِّي قَرِيبٌ مُجِيبٌ",
    translation: "Sesungguhnya Tuhanku sangat dekat lagi memperkenankan (doa hamba-Nya).",
    source: "QS. Hud: 61",
    category: "Hope"
  },
  {
    text: "الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",
    translation: "Dunia adalah penjara bagi orang beriman dan surga bagi orang kafir.",
    source: "Hadits Riwayat Muslim",
    category: "Wisdom"
  },
  {
    text: "وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
    translation: "Dan barangsiapa bertawakal kepada Allah, niscaya Allah akan mencukupkan (keperluan)nya.",
    source: "QS. At-Thalaq: 3",
    category: "Peace"
  },
  {
    text: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنْفُسِهِمْ لَا تَقْنَطُوا مِنْ رَحْمَةِ اللَّهِ",
    translation: "Katakanlah: 'Wahai hamba-hamba-Ku yang melampaui batas terhadap diri mereka sendiri, janganlah kamu berputus asa dari rahmat Allah.'",
    source: "QS. Az-Zumar: 53",
    category: "Hope"
  },
  {
    text: "SANTRI LEK MULEH KUDU NGEDEP DAMPAR",
    translation: "Santri ketika pulang (ke masyarakat) harus mengajar (menghadap meja kitab/dampar) dan berjuang dengan ikhlas menyebarkan ilmu.",
    source: "Dawuh KH. Abdul Karim (Pendiri Pon. Pes. Lirboyo)",
    category: "Wisdom"
  },
  {
    text: "Lek bapak'e mangan opo anak'e melu wareg?",
    translation: "(Kalau ayahmu makan, apakah kamu ikut kenyang? Maka, berusahalah sendiri, karena nasibmu tidak tergantung pada keturunanmu).",
    source: "Dawuh KH. M. Anwar Manshur (Pengasuh Pon. Pes. Lirboyo)",
    category: "Wisdom"
  }
];

const BG_THEMES = [
  {
    id: "mystic-emerald",
    name: "Emerald Glow",
    css: "bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950 text-white",
    accent: "text-emerald-400"
  },
  {
    id: "warm-sunset",
    name: "Golden Hour",
    css: "bg-gradient-to-br from-amber-950/80 via-rose-950 to-slate-950 text-amber-50",
    accent: "text-amber-300"
  },
  {
    id: "midnight-star",
    name: "Midnight Stars",
    css: "bg-gradient-to-br from-[#020617] via-indigo-950/40 to-[#020617] text-slate-100",
    accent: "text-indigo-400"
  },
  {
    id: "minimal-milk",
    name: "Cyber Punk",
    css: "bg-gradient-to-br from-fuchsia-950 via-[#020617] to-cyan-950/80 text-fuchsia-100",
    accent: "text-fuchsia-400"
  }
];

function AestheticQuotes({ accentColor = "emerald" }: { accentColor?: string }) {
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [selectedThemeIdx, setSelectedThemeIdx] = useState<number>(0);

  const currentQuote = EXPERIMENTAL_QUOTES[quoteIndex % EXPERIMENTAL_QUOTES.length];
  const activeTheme = BG_THEMES[selectedThemeIdx % BG_THEMES.length];

  const colorMap: Record<string, {
    text: string;
    textMuted: string;
    bg: string;
    bgMuted: string;
    bgHighlight: string;
    border: string;
    borderMuted: string;
    glowDot: string;
    shadowPulse: string;
  }> = {
    emerald: {
      text: "text-emerald-400",
      textMuted: "text-emerald-300",
      bg: "bg-emerald-500",
      bgMuted: "bg-emerald-500/15",
      bgHighlight: "bg-emerald-500/25",
      border: "border-emerald-500/20",
      borderMuted: "border-emerald-500/10",
      glowDot: "bg-emerald-500",
      shadowPulse: "hover:shadow-emerald-500/20"
    },
    blue: {
      text: "text-blue-400",
      textMuted: "text-blue-300",
      bg: "bg-blue-500",
      bgMuted: "bg-blue-500/15",
      bgHighlight: "bg-blue-500/25",
      border: "border-blue-500/20",
      borderMuted: "border-blue-500/10",
      glowDot: "bg-blue-500",
      shadowPulse: "hover:shadow-blue-500/20"
    },
    purple: {
      text: "text-fuchsia-400",
      textMuted: "text-fuchsia-300",
      bg: "bg-fuchsia-500",
      bgMuted: "bg-fuchsia-500/15",
      bgHighlight: "bg-fuchsia-500/25",
      border: "border-fuchsia-500/20",
      borderMuted: "border-fuchsia-500/10",
      glowDot: "bg-fuchsia-500",
      shadowPulse: "hover:shadow-fuchsia-500/20"
    },
    orange: {
      text: "text-orange-400",
      textMuted: "text-orange-300",
      bg: "bg-orange-500",
      bgMuted: "bg-orange-500/15",
      bgHighlight: "bg-orange-500/25",
      border: "border-orange-500/20",
      borderMuted: "border-orange-500/10",
      glowDot: "bg-orange-500",
      shadowPulse: "hover:shadow-orange-500/20"
    }
  };

  const activeColor = colorMap[accentColor] || colorMap.emerald;

  const handleNextQuote = () => {
    setQuoteIndex((prev) => prev + 1);
    setCopied(false);
  };

  const formattedShareText = () => {
    return `✨ *Daily Mindful Reminder* ✨\n\n"${currentQuote.text}"\n\n artinya: "${currentQuote.translation}"\n\n— *${currentQuote.source}* \n\nCalculated with NGELENGNE WEKTU SHOLAT`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(formattedShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="bg-slate-900/40 backdrop-blur-md rounded-[40px] p-6 md:p-8 border border-white/5 shadow-2xl flex flex-col justify-between"
      id="aesthetic-quotes-widget"
    >
      <div>
        <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className={`p-2.5 rounded-xl border ${activeColor.bgMuted} ${activeColor.text} ${activeColor.border}`}>
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase">Atmospheric Daily Quote</h3>
              <p className="text-[10px] text-slate-400">Nutrisi batin & ketenangan jiwa Gen Z</p>
            </div>
          </div>

          <button
            onClick={handleNextQuote}
            className="p-2 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-300 hover:text-white rounded-xl border border-white/5 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            id="quotes-refresh-button"
            title="Kutipan Lainnya"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Shuffle</span>
          </button>
        </div>

        {/* Current Quran/Hadith Quote content box */}
        <div className="min-h-[140px] flex flex-col justify-center py-2">
          {/* Category Pill */}
          <span className={`self-start text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-3 ${activeColor.bgMuted} ${activeColor.text} border ${activeColor.border}`}>
            {currentQuote.category}
          </span>
          
          <p className="text-xl font-bold text-white font-serif leading-relaxed text-right md:-mr-1 mb-4 select-all" dir="rtl">
            {currentQuote.text}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed font-sans italic">
            "{currentQuote.translation}"
          </p>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-2">
            — {currentQuote.source}
          </p>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-2.5 mt-5 pt-4 border-t border-white/5">
        <button
          onClick={handleCopyText}
          className="flex-1 py-3 px-4 bg-slate-950/60 hover:bg-slate-900 text-slate-200 hover:text-white rounded-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-xs font-bold border border-white/5 cursor-pointer"
          id="quotes-copy-button"
        >
          {copied ? (
            <>
              <Check className={`w-4 h-4 ${activeColor.text}`} />
              <span className={activeColor.text}>Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-slate-400" />
              <span>Salin Teks Quote</span>
            </>
          )}
        </button>

        <button
          onClick={() => setShowShareModal(true)}
          className={`py-3 px-5 rounded-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-xs font-bold border cursor-pointer ${activeColor.bgMuted} hover:${activeColor.bgHighlight} ${activeColor.textMuted} ${activeColor.border}`}
          id="quotes-share-card-trigger"
        >
          <Share2 className="w-4 h-4" />
          <span>Aesthetic Share Card</span>
        </button>
      </div>

      {/* FULL-SCREEN PREMIUM INSTAGRAM STORY SCREENSHOT DIALOG CARD OVERLAY */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center z-50 md:p-4 overflow-y-auto no-scrollbar">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-md w-full min-h-screen md:min-h-0 bg-slate-900 md:border border-white/10 rounded-none md:rounded-[40px] p-6 shadow-2xl relative flex flex-col gap-5 no-scrollbar"
              id="instagram-share-card-modal"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h4 className="font-bold text-white text-sm">Visual share card generator</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Bagus untuk di-screenshoot / dibagikan ke Story</p>
                </div>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="px-3 py-1.5 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs active:scale-95 transition-all font-bold cursor-pointer border border-white/5"
                >
                  Tutup
                </button>
              </div>

              {/* Theme Selector Circles */}
              <div className="flex gap-2 justify-center my-1">
                {BG_THEMES.map((theme, idx) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedThemeIdx(idx)}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-xl border transition-all ${
                      selectedThemeIdx === idx 
                        ? "bg-white text-slate-950 border-white font-extrabold shadow-lg" 
                        : "bg-slate-950 text-slate-400 border-white/5 hover:bg-slate-800"
                    }`}
                    id={`theme-select-${theme.id}`}
                  >
                    {theme.name}
                  </button>
                ))}
              </div>

              {/* SCREEN-SHOT SAFE POSTCARD PREVIEW (Designed exactly as modern high-end mindfulness app card) */}
              <div 
                className={`${activeTheme.css} relative rounded-3xl p-8 shadow-2xl flex flex-col justify-between aspect-[3/4] overflow-hidden group select-none border border-white/5`}
                style={{ minHeight: "360px" }}
                id="aesthetic-story-card-preview"
              >
                {/* Background ambient lighting effects inside card */}
                <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-emerald-500/10 blur-[80px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-amber-500/5 blur-[50px] pointer-events-none"></div>

                {/* Postcard Header */}
                <div className="flex justify-between items-center relative z-10 w-full">
                  <div className="flex items-center gap-1.5">
                    <Compass className={`w-5 h-5 animate-spin-slow animate-pulse ${activeTheme.id === "mystic-emerald" ? activeColor.text : "text-emerald-400"}`} />
                    <span className={`text-[9px] font-mono tracking-[0.25em] font-extrabold uppercase opacity-80 ${activeTheme.id === "mystic-emerald" ? activeColor.textMuted : "text-emerald-300"}`}>NGELENGNE WEKTU SHOLAT</span>
                  </div>
                  <span className="text-[8px] font-mono tracking-widest uppercase opacity-40">CARD NO. #00{quoteIndex + 1}</span>
                </div>

                {/* Mid quote block */}
                <div className="my-auto py-8 relative z-10 text-center flex flex-col items-center">
                  <Heart className="w-8 h-8 text-rose-500/30 fill-rose-500/5 mb-6" />
                  
                  <p className="text-xl sm:text-2xl font-bold font-serif leading-loose mb-6 tracking-wide" dir="rtl">
                    {currentQuote.text}
                  </p>
                  
                  <p className="text-xs font-sans italic opacity-95 leading-relaxed tracking-wider px-2">
                    "{currentQuote.translation}"
                  </p>
                  
                  <div className="w-6 h-px bg-white/20 my-4" />
                  
                  <p className="text-[10px] font-mono tracking-[0.2em] uppercase opacity-75 font-semibold">
                    — {currentQuote.source}
                  </p>
                </div>

                {/* Card footer details with stamp mark */}
                <div className="flex justify-between items-end relative z-10 w-full pt-4 border-t border-white/10">
                  <div className="text-left font-sans text-[8px] opacity-70">
                    <p className="font-bold tracking-wider uppercase">Sistem Hisab Astronomis</p>
                    <p className="opacity-50 mt-0.5">NGELENGNE WEKTU SHOLAT • 2026</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center opacity-40 select-none animate-spin-slow">
                    <span className="text-[6px] font-mono tracking-widest font-bold">SOLAR</span>
                  </div>
                </div>
              </div>

              {/* Instructions to screen shot */}
              <div className="bg-slate-950/40 p-4 rounded-2xl border border-white/5 text-center text-[10px] text-slate-400 leading-normal">
                💡 <span className="text-slate-350 font-bold">Tips Gen Z:</span> Ambil tangkapan layar (screenshot) kartu cantik di atas, crop sedikit, lalu langsung jadikan unggahan keren di Instagram Story atau status WhatsApp Anda!
              </div>

              {/* Quick actions code */}
              <button
                onClick={handleCopyText}
                className={`w-full py-3 ${activeColor.bg} text-slate-950 font-extrabold rounded-2xl text-xs active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg ${activeColor.shadowPulse}`}
                id="copy-text-from-modal"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Berhasil Disalin ke Clipboard" : "Salin Teks Quote untuk Caption"}</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default React.memo(AestheticQuotes);

