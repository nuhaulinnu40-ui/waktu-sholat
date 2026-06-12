/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface City {
  name: string;
  latitude: number;
  longitude: number;
  timezone: number; // UTC offset (e.g. 7 for WIB, 8 for WITA, 9 for WIT)
}

// Preset Indonesian Cities
export const INDONESIAN_CITIES: City[] = [
  // DKI Jakarta
  { name: "Jakarta Pusat", latitude: -6.1864, longitude: 106.8294, timezone: 7 },
  { name: "Jakarta Utara", latitude: -6.1214, longitude: 106.8745, timezone: 7 },
  { name: "Jakarta Barat", latitude: -6.1683, longitude: 106.7588, timezone: 7 },
  { name: "Jakarta Selatan", latitude: -6.2615, longitude: 106.8106, timezone: 7 },
  { name: "Jakarta Timur", latitude: -6.2250, longitude: 106.9004, timezone: 7 },
  { name: "Kepulauan Seribu", latitude: -5.6122, longitude: 106.5622, timezone: 7 },

  // Jawa Barat
  { name: "Kota Bandung", latitude: -6.9175, longitude: 107.6191, timezone: 7 },
  { name: "Kab. Bogor", latitude: -6.4822, longitude: 106.8286, timezone: 7 },
  { name: "Kota Bogor", latitude: -6.5971, longitude: 106.7952, timezone: 7 },
  { name: "Kab. Bekasi", latitude: -6.2687, longitude: 107.1706, timezone: 7 },
  { name: "Kota Bekasi", latitude: -6.2383, longitude: 106.9756, timezone: 7 },
  { name: "Kota Depok", latitude: -6.4025, longitude: 106.7942, timezone: 7 },
  { name: "Kota Tangerang", latitude: -6.1781, longitude: 106.6300, timezone: 7 },
  { name: "Kota Tangerang Selatan", latitude: -6.2886, longitude: 106.7179, timezone: 7 },
  { name: "Kab. Tangerang", latitude: -6.2750, longitude: 106.4719, timezone: 7 },
  { name: "Kab. Bandung", latitude: -7.0311, longitude: 107.5186, timezone: 7 },
  { name: "Kab. Bandung Barat", latitude: -6.8242, longitude: 107.4892, timezone: 7 },
  { name: "Kota Cimahi", latitude: -6.8722, longitude: 107.5414, timezone: 7 },
  { name: "Kab. Garut", latitude: -7.2164, longitude: 107.9009, timezone: 7 },
  { name: "Kab. Tasikmalaya", latitude: -7.3556, longitude: 108.1139, timezone: 7 },
  { name: "Kota Tasikmalaya", latitude: -7.3274, longitude: 108.2207, timezone: 7 },
  { name: "Kab. Cirebon", latitude: -6.7594, longitude: 108.4833, timezone: 7 },
  { name: "Kota Cirebon", latitude: -6.7320, longitude: 108.5552, timezone: 7 },
  { name: "Kab. Sukabumi", latitude: -6.9856, longitude: 106.5414, timezone: 7 },
  { name: "Kota Sukabumi", latitude: -6.9278, longitude: 106.9300, timezone: 7 },
  { name: "Kab. Cianjur", latitude: -6.8208, longitude: 107.1417, timezone: 7 },
  { name: "Kab. Karawang", latitude: -6.3039, longitude: 107.3056, timezone: 7 },
  { name: "Kab. Purwakarta", latitude: -6.5569, longitude: 107.4428, timezone: 7 },
  { name: "Kab. Subang", latitude: -6.5686, longitude: 107.7600, timezone: 7 },
  { name: "Kab. Sumedang", latitude: -6.8589, longitude: 107.9189, timezone: 7 },
  { name: "Kab. Majalengka", latitude: -6.8364, longitude: 108.2278, timezone: 7 },
  { name: "Kab. Kuningan", latitude: -6.9744, longitude: 108.4844, timezone: 7 },
  { name: "Kab. Indramayu", latitude: -6.3264, longitude: 108.3200, timezone: 7 },
  { name: "Kab. Ciamis", latitude: -7.3262, longitude: 108.3533, timezone: 7 },
  { name: "Kab. Pangandaran", latitude: -7.6953, longitude: 108.4908, timezone: 7 },
  { name: "Kota Banjar", latitude: -7.3739, longitude: 108.5361, timezone: 7 },

  // Banten
  { name: "Kota Serang", latitude: -6.1115, longitude: 106.1554, timezone: 7 },
  { name: "Kab. Serang", latitude: -6.1042, longitude: 106.2428, timezone: 7 },
  { name: "Kota Cilegon", latitude: -6.0163, longitude: 106.0123, timezone: 7 },
  { name: "Kab. Pandeglang", latitude: -6.3083, longitude: 106.1072, timezone: 7 },
  { name: "Kab. Lebak", latitude: -6.4447, longitude: 106.2483, timezone: 7 },

  // Jawa Tengah
  { name: "Kota Semarang", latitude: -6.9667, longitude: 110.4167, timezone: 7 },
  { name: "Kab. Cilacap", latitude: -7.7167, longitude: 109.0167, timezone: 7 },
  { name: "Kab. Banyumas", latitude: -7.4244, longitude: 109.2300, timezone: 7 },
  { name: "Kab. Purbalingga", latitude: -7.3881, longitude: 109.3675, timezone: 7 },
  { name: "Kab. Kebumen", latitude: -7.6694, longitude: 109.6514, timezone: 7 },
  { name: "Kab. Purworejo", latitude: -7.7119, longitude: 110.0083, timezone: 7 },
  { name: "Kab. Wonosobo", latitude: -7.3597, longitude: 109.9017, timezone: 7 },
  { name: "Kab. Magelang", latitude: -7.5858, longitude: 110.2222, timezone: 7 },
  { name: "Kota Magelang", latitude: -7.4800, longitude: 110.2117, timezone: 7 },
  { name: "Kab. Boyolali", latitude: -7.5342, longitude: 110.5961, timezone: 7 },
  { name: "Kab. Klaten", latitude: -7.7028, longitude: 110.6031, timezone: 7 },
  { name: "Kab. Sukoharjo", latitude: -7.6825, longitude: 110.8283, timezone: 7 },
  { name: "Kab. Wonogiri", latitude: -7.8183, longitude: 110.9256, timezone: 7 },
  { name: "Kab. Karanganyar", latitude: -7.5958, longitude: 110.9525, timezone: 7 },
  { name: "Kab. Sragen", latitude: -7.4261, longitude: 111.0219, timezone: 7 },
  { name: "Kota Surakarta (Solo)", latitude: -7.5667, longitude: 110.8167, timezone: 7 },
  { name: "Kab. Grobogan", latitude: -7.0214, longitude: 110.9161, timezone: 7 },
  { name: "Kab. Blora", latitude: -6.9697, longitude: 111.4189, timezone: 7 },
  { name: "Kab. Rembang", latitude: -6.7083, longitude: 111.3397, timezone: 7 },
  { name: "Kab. Pati", latitude: -6.7511, longitude: 111.0378, timezone: 7 },
  { name: "Kab. Kudus", latitude: -6.8081, longitude: 110.8408, timezone: 7 },
  { name: "Kab. Jepara", latitude: -6.5897, longitude: 110.6719, timezone: 7 },
  { name: "Kab. Demak", latitude: -6.8906, longitude: 110.6386, timezone: 7 },
  { name: "Kab. Temanggung", latitude: -7.3142, longitude: 110.1681, timezone: 7 },
  { name: "Kab. Kendal", latitude: -7.0253, longitude: 110.1678, timezone: 7 },
  { name: "Kab. Batang", latitude: -6.9042, longitude: 109.7319, timezone: 7 },
  { name: "Kab. Pekalongan", latitude: -7.0267, longitude: 109.6139, timezone: 7 },
  { name: "Kota Pekalongan", latitude: -6.8886, longitude: 109.6753, timezone: 7 },
  { name: "Kab. Pemalang", latitude: -6.8889, longitude: 109.3806, timezone: 7 },
  { name: "Kab. Tegal", latitude: -6.9850, longitude: 109.1367, timezone: 7 },
  { name: "Kota Tegal", latitude: -6.8672, longitude: 109.1250, timezone: 7 },
  { name: "Kab. Brebes", latitude: -6.8711, longitude: 109.0417, timezone: 7 },

  // DI Yogyakarta
  { name: "Kota Yogyakarta", latitude: -7.7956, longitude: 110.3695, timezone: 7 },
  { name: "Kab. Sleman", latitude: -7.7211, longitude: 110.3556, timezone: 7 },
  { name: "Kab. Bantul", latitude: -7.8961, longitude: 110.3294, timezone: 7 },
  { name: "Kab. Kulon Progo", latitude: -7.8631, longitude: 110.1583, timezone: 7 },
  { name: "Kab. Gunungkidul", latitude: -7.9625, longitude: 110.6022, timezone: 7 },

  // Jawa Timur
  { name: "Kota Surabaya", latitude: -7.2575, longitude: 112.7521, timezone: 7 },
  { name: "Kab. Sidoarjo", latitude: -7.4478, longitude: 112.7183, timezone: 7 },
  { name: "Kab. Gresik", latitude: -7.1569, longitude: 112.6556, timezone: 7 },
  { name: "Kab. Mojokerto", latitude: -7.5022, longitude: 112.5539, timezone: 7 },
  { name: "Kota Mojokerto", latitude: -7.4722, longitude: 112.4339, timezone: 7 },
  { name: "Kab. Jombang", latitude: -7.5500, longitude: 112.2333, timezone: 7 },
  { name: "Kab. Lamongan", latitude: -7.1206, longitude: 112.4156, timezone: 7 },
  { name: "Kab. Bojonegoro", latitude: -7.1500, longitude: 111.8833, timezone: 7 },
  { name: "Kab. Tuban", latitude: -6.9000, longitude: 112.0500, timezone: 7 },
  { name: "Kab. Nganjuk", latitude: -7.6000, longitude: 111.9000, timezone: 7 },
  { name: "Kab. Madiun", latitude: -7.5572, longitude: 111.6539, timezone: 7 },
  { name: "Kota Madiun", latitude: -7.6256, longitude: 111.5208, timezone: 7 },
  { name: "Kab. Ngawi", latitude: -7.4042, longitude: 111.4456, timezone: 7 },
  { name: "Kab. Magetan", latitude: -7.6539, longitude: 111.3533, timezone: 7 },
  { name: "Kab. Ponorogo", latitude: -7.8667, longitude: 111.4667, timezone: 7 },
  { name: "Kab. Pacitan", latitude: -8.2031, longitude: 111.1167, timezone: 7 },
  { name: "Kab. Trenggalek", latitude: -8.0500, longitude: 111.7167, timezone: 7 },
  { name: "Kab. Tulungagung", latitude: -8.0667, longitude: 111.9000, timezone: 7 },
  { name: "Kab. Kediri", latitude: -7.8022, longitude: 112.0556, timezone: 7 },
  { name: "Kota Kediri", latitude: -7.8228, longitude: 112.0117, timezone: 7 },
  { name: "Kab. Blitar", latitude: -8.1256, longitude: 112.2178, timezone: 7 },
  { name: "Kota Blitar", latitude: -8.0983, longitude: 112.1683, timezone: 7 },
  { name: "Kab. Malang", latitude: -8.1322, longitude: 112.5714, timezone: 7 },
  { name: "Kota Malang", latitude: -7.9650, longitude: 112.6300, timezone: 7 },
  { name: "Kota Batu", latitude: -7.8700, longitude: 112.5200, timezone: 7 },
  { name: "Kab. Pasuruan", latitude: -7.5956, longitude: 112.7933, timezone: 7 },
  { name: "Kota Pasuruan", latitude: -7.6417, longitude: 112.9067, timezone: 7 },
  { name: "Kab. Probolinggo", latitude: -7.7725, longitude: 113.4111, timezone: 7 },
  { name: "Kota Probolinggo", latitude: -7.7542, longitude: 113.2158, timezone: 7 },
  { name: "Kab. Lumajang", latitude: -8.1333, longitude: 113.2242, timezone: 7 },
  { name: "Kab. Jember", latitude: -8.1725, longitude: 113.6994, timezone: 7 },
  { name: "Kab. Bondowoso", latitude: -7.9136, longitude: 113.8217, timezone: 7 },
  { name: "Kab. Situbondo", latitude: -7.7011, longitude: 114.0078, timezone: 7 },
  { name: "Kab. Banyuwangi", latitude: -8.2125, longitude: 114.3686, timezone: 7 },
  { name: "Kab. Bangkalan", latitude: -7.0314, longitude: 112.7483, timezone: 7 },
  { name: "Kab. Sampang", latitude: -7.1408, longitude: 113.2500, timezone: 7 },
  { name: "Kab. Pamekasan", latitude: -7.1583, longitude: 113.4833, timezone: 7 },
  { name: "Kab. Sumenep", latitude: -7.0083, longitude: 113.8583, timezone: 7 },

  // Bali & Nusa Tenggara
  { name: "Kota Denpasar", latitude: -8.6705, longitude: 115.2126, timezone: 8 },
  { name: "Kab. Badung", latitude: -8.5833, longitude: 115.1833, timezone: 8 },
  { name: "Kab. Gianyar", latitude: -8.5414, longitude: 115.3264, timezone: 8 },
  { name: "Kab. Buleleng", latitude: -8.1136, longitude: 115.0881, timezone: 8 },
  { name: "Kota Mataram", latitude: -8.5833, longitude: 116.1167, timezone: 8 },
  { name: "Kab. Lombok Barat", latitude: -8.6942, longitude: 116.1342, timezone: 8 },
  { name: "Kab. Lombok Tengah", latitude: -8.7083, longitude: 116.2750, timezone: 8 },
  { name: "Kab. Lombok Timur", latitude: -8.6472, longitude: 116.5319, timezone: 8 },
  { name: "Kab. Sumbawa", latitude: -8.5000, longitude: 117.4333, timezone: 8 },
  { name: "Kota Bima", latitude: -8.4617, longitude: 118.7264, timezone: 8 },
  { name: "Kota Kupang", latitude: -10.1788, longitude: 123.5750, timezone: 8 },
  { name: "Kab. Sikka", latitude: -8.6194, longitude: 122.2131, timezone: 8 },
  { name: "Kab. Manggarai", latitude: -8.6083, longitude: 120.4694, timezone: 8 },

  // Sumatera
  { name: "Kota Banda Aceh", latitude: 5.5483, longitude: 95.3238, timezone: 7 },
  { name: "Kab. Aceh Besar", latitude: 5.2858, longitude: 95.5861, timezone: 7 },
  { name: "Kota Lhokseumawe", latitude: 5.1802, longitude: 97.1507, timezone: 7 },
  { name: "Kota Medan", latitude: 3.5952, longitude: 98.6722, timezone: 7 },
  { name: "Kab. Deli Serdang", latitude: 3.5583, longitude: 98.8783, timezone: 7 },
  { name: "Kota Padang", latitude: -0.9471, longitude: 100.4172, timezone: 7 },
  { name: "Kab. Agam", latitude: -0.3233, longitude: 100.0633, timezone: 7 },
  { name: "Kota Pekanbaru", latitude: 0.5078, longitude: 101.4478, timezone: 7 },
  { name: "Kab. Kampar", latitude: 0.3217, longitude: 101.0250, timezone: 7 },
  { name: "Kota Batam", latitude: 1.1301, longitude: 104.0531, timezone: 7 },
  { name: "Kota Tanjungpinang", latitude: 0.9167, longitude: 104.4500, timezone: 7 },
  { name: "Kota Jambi", latitude: -1.6101, longitude: 103.6131, timezone: 7 },
  { name: "Kota Palembang", latitude: -2.9761, longitude: 104.7754, timezone: 7 },
  { name: "Kab. Banyuasin", latitude: -2.8808, longitude: 104.3831, timezone: 7 },
  { name: "Kota Bengkulu", latitude: -3.7928, longitude: 102.2608, timezone: 7 },
  { name: "Kota Bandar Lampung", latitude: -5.3972, longitude: 105.2667, timezone: 7 },
  { name: "Kab. Lampung Selatan", latitude: -5.7208, longitude: 105.5861, timezone: 7 },
  { name: "Kota Pangkal Pinang", latitude: -2.1306, longitude: 106.1114, timezone: 7 },

  // Kalimantan
  { name: "Kota Pontianak", latitude: -0.0263, longitude: 109.3425, timezone: 7 },
  { name: "Kab. Kubu Raya", latitude: -0.1983, longitude: 109.4319, timezone: 7 },
  { name: "Kota Singkawang", latitude: 0.9083, longitude: 108.9833, timezone: 7 },
  { name: "Kota Palangkaraya", latitude: -2.2083, longitude: 113.9167, timezone: 7 },
  { name: "Kab. Kapuas", latitude: -3.0039, longitude: 114.3850, timezone: 7 },
  { name: "Kota Banjarmasin", latitude: -3.3167, longitude: 114.5900, timezone: 8 },
  { name: "Kab. Banjar", latitude: -3.4114, longitude: 114.8550, timezone: 8 },
  { name: "Kota Samarinda", latitude: -0.5022, longitude: 117.1536, timezone: 8 },
  { name: "Kota Balikpapan", latitude: -1.2650, longitude: 116.8317, timezone: 8 },
  { name: "Kab. Kutai Kartanegara", latitude: -0.4286, longitude: 116.9856, timezone: 8 },
  { name: "Kota Tarakan", latitude: 3.3000, longitude: 117.6333, timezone: 8 },

  // Sulawesi
  { name: "Kota Makassar", latitude: -5.1477, longitude: 119.4327, timezone: 8 },
  { name: "Kab. Gowa", latitude: -5.2017, longitude: 119.4533, timezone: 8 },
  { name: "Kab. Maros", latitude: -5.0039, longitude: 119.5708, timezone: 8 },
  { name: "Kab. Bone", latitude: -4.5383, longitude: 120.3250, timezone: 8 },
  { name: "Kota Manado", latitude: 1.4822, longitude: 124.8486, timezone: 8 },
  { name: "Kab. Minahasa", latitude: 1.3128, longitude: 124.9125, timezone: 8 },
  { name: "Kota Palu", latitude: -0.8917, longitude: 119.8703, timezone: 8 },
  { name: "Kota Kendari", latitude: -3.9722, longitude: 122.5142, timezone: 8 },
  { name: "Kota Gorontalo", latitude: 0.5404, longitude: 123.0594, timezone: 8 },
  { name: "Kota Mamuju", latitude: -2.6772, longitude: 118.8919, timezone: 8 },

  // Maluku & Papua
  { name: "Kota Ambon", latitude: -3.6954, longitude: 128.1814, timezone: 9 },
  { name: "Kab. Maluku Tengah", latitude: -3.3039, longitude: 128.9567, timezone: 9 },
  { name: "Kota Ternate", latitude: 0.7850, longitude: 127.3686, timezone: 9 },
  { name: "Kota Jayapura", latitude: -2.5410, longitude: 140.7181, timezone: 9 },
  { name: "Kab. Jayapura", latitude: -2.5694, longitude: 140.5019, timezone: 9 },
  { name: "Kota Sorong", latitude: -0.8778, longitude: 131.2981, timezone: 9 },
  { name: "Kota Manokwari", latitude: -0.8647, longitude: 134.0531, timezone: 9 },
  { name: "Kota Merauke", latitude: -8.4989, longitude: 140.4011, timezone: 9 }
];

export interface PrayerTimes {
  imsak: string;    // HH:MM standard
  subuh: string;    // HH:MM standard
  syuruq: string;   // HH:MM standard
  zuhur: string;    // HH:MM standard
  ashar: string;    // HH:MM standard
  maghrib: string;  // HH:MM standard
  isya: string;     // HH:MM standard

  imsakIstiwa: string;
  subuhIstiwa: string;
  syuruqIstiwa: string;
  zuhurIstiwa: string;
  asharIstiwa: string;
  maghribIstiwa: string;
  isyaIstiwa: string;

  transitTime: number; // in hours of standard time
  offsetIstiwa: number; // in hours (Istiwa - Standard)
}

// Math Helpers
const degToRad = (deg: number) => (deg * Math.PI) / 180;
const radToDeg = (rad: number) => (rad * 180) / Math.PI;

const normalizeAngle = (angle: number): number => {
  let a = angle % 360;
  if (a < 0) a += 360;
  return a;
};

/**
 * Calculates Solar Declination (degrees) and Equation of Time (minutes)
 * for a specific Gregorian Date.
 */
export function calculateSolarCoords(date: Date): { declination: number; eot: number } {
  // Convert standard local date to UTC float representation for smooth precision
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate() + (date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600) / 24;

  let yr = y;
  let mn = m;
  if (mn <= 2) {
    yr -= 1;
    mn += 12;
  }
  const A = Math.floor(yr / 100);
  const B = 2 - A + Math.floor(A / 4);
  const JD = Math.floor(365.25 * (yr + 4716)) + Math.floor(30.6001 * (mn + 1)) + d + B - 1524.5;

  const D = JD - 2451545.0; // days since J2000.0

  const g = normalizeAngle(357.5291 + 0.98560028 * D); // Sun mean anomaly
  const q = normalizeAngle(280.4661 + 0.98564736 * D); // Sun mean longitude

  // Ecliptic longitude
  const L = normalizeAngle(q + 1.9146 * Math.sin(degToRad(g)) + 0.0200 * Math.sin(degToRad(2 * g)));

  const e = 23.439291 - 0.00000036 * D; // Obliquity of ecliptic

  // Right Ascension (RA)
  let RA = radToDeg(Math.atan2(Math.cos(degToRad(e)) * Math.sin(degToRad(L)), Math.cos(degToRad(L))));
  RA = normalizeAngle(RA);

  // Solar Declination
  const sinD = Math.sin(degToRad(e)) * Math.sin(degToRad(L));
  const declination = radToDeg(Math.asin(sinD));

  // Equation of Time (EoT) in degrees then converted to minutes
  let eotDeg = q - RA;
  if (eotDeg > 180) eotDeg -= 360;
  if (eotDeg < -180) eotDeg += 360;
  
  const eot = eotDeg * 4; // 1 deg = 4 minutes

  return { declination, eot };
}

/**
 * Main Prayer Time Calculator
 */
export function calculatePrayerTimes(
  date: Date,
  latitude: number,
  longitude: number,
  timezone: number,
  ihtiytiMinutes: number = 2 // standard safety buffer in Indonesia (minutes)
): PrayerTimes {
  // Create a copy of the date set to midday (12:00:00) local time to evaluate solar coords at noon, matching LFNU standard
  const noonDate = new Date(date.getTime());
  noonDate.setHours(12, 0, 0, 0);
  const { declination, eot } = calculateSolarCoords(noonDate);

  // Solar transit in standard local time (hours)
  // Base formula: Transit = 12 + timezone - longitude / 15 - eot / 60
  const transitTime = 12 + timezone - longitude / 15 - eot / 60;

  const latRad = degToRad(latitude);
  const decRad = degToRad(declination);

  // Hour angle calculation helper
  const calculateHourAngle = (altitudeDeg: number): number => {
    const altRad = degToRad(altitudeDeg);
    const cosH = (Math.sin(altRad) - Math.sin(latRad) * Math.sin(decRad)) / (Math.cos(latRad) * Math.cos(decRad));
    
    if (cosH > 1 || cosH < -1) {
      return 0; // fallback / safeguard
    }
    return radToDeg(Math.acos(cosH));
  };

  // 1. Subuh: Sun altitude = -20 degrees (Kemenag standard)
  const angleSubuh = calculateHourAngle(-20);
  const diffSubuh = angleSubuh / 15;
  const rawSubuh = transitTime - diffSubuh;

  // 2. Syuruq: Sun altitude = -0.833 degrees (Sunrise)
  const angleSyuruq = calculateHourAngle(-0.833);
  const diffSyuruq = angleSyuruq / 15;
  const rawSyuruq = transitTime - diffSyuruq;

  // 3. Zuhur: Solar Transit time with safety buffer.
  // Standard transit is solar noon. The beginning of Zuhur is slightly after transit.
  // In standard Indonesian tables, it is transit + ihtiyti.
  const rawZuhur = transitTime;

  // 4. Ashar: Shafti shadow length = 1
  // Sun altitude formula: alt = arccot(1 + tan(abs(latitude - declination)))
  const decLatDiff = Math.abs(latitude - declination);
  const altAsharRad = Math.atan(1 / (1 + Math.tan(degToRad(decLatDiff))));
  const altAsharDeg = radToDeg(altAsharRad);
  const angleAshar = calculateHourAngle(altAsharDeg);
  const diffAshar = angleAshar / 15;
  const rawAshar = transitTime + diffAshar;

  // 5. Maghrib: Sun altitude = -1 degree (usually -0.833 sunrise/sunset plus safety)
  // Let's use standard -1 degree altitude for Maghrib.
  const angleMaghrib = calculateHourAngle(-1.0);
  const diffMaghrib = angleMaghrib / 15;
  const rawMaghrib = transitTime + diffMaghrib;

  // 6. Isya: Sun altitude = -18 degrees (Kemenag standard)
  const angleIsya = calculateHourAngle(-18.0);
  const diffIsya = angleIsya / 15;
  const rawIsya = transitTime + diffIsya;

  // Formatting helper (adds buffer for safekeeping, except for Syuruq which usually subtracts or stays standard)
  const formatTime = (rawHour: number, bufferMin: number): string => {
    let totalMinutes = Math.round(rawHour * 60 + bufferMin);
    // wrap around day
    totalMinutes = (totalMinutes + 1440) % 1440;
    const hrs = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}`;
  };

  // Apply traditional Ihtiyti (safety padding) typical of Kemenag RI / Indonesian tables:
  // Subuh: +2 mins
  // Syuruq: -2 mins (safety buffer for sunrise ends i.e. prohibition starts) or standard.
  // Zuhur: +2 mins
  // Ashar: +2 mins
  // Maghrib: +2 mins
  // Isya: +2 mins
  const imsak = formatTime(rawSubuh, ihtiytiMinutes - 10);
  const subuh = formatTime(rawSubuh, ihtiytiMinutes);
  const syuruq = formatTime(rawSyuruq, -Math.abs(ihtiytiMinutes)); // Syuruq safety is negative (sun is definitely up)
  const zuhur = formatTime(rawZuhur, ihtiytiMinutes);
  const ashar = formatTime(rawAshar, ihtiytiMinutes);
  const maghrib = formatTime(rawMaghrib, ihtiytiMinutes);
  const isya = formatTime(rawIsya, ihtiytiMinutes);

  // Calculate ISTIWA converter offset
  // Istiwa Time is Local Apparent Time (LAT). Transit is exactly 12:00:00 LAT.
  // So the offset to add to Standard Time to get Istiwa Time is:
  // Offset (hours) = 12.0 - TransitTime (standard hours)
  const offsetIstiwa = 12.0 - transitTime;

  // In Istiwa Time, Zuhur is transit converted, which is always:
  // ZuhurIstiwa = 12:00 + ihtiyti (e.g. 12:02 / 12:03)
  const getIstiwaTime = (standardRawHour: number, bufferMin: number): string => {
    // Standard raw hour + offsetIstiwa gives raw hour in Istiwa clock
    const rawIstiwaHour = standardRawHour + offsetIstiwa;
    return formatTime(rawIstiwaHour, bufferMin);
  };

  const imsakIstiwa = getIstiwaTime(rawSubuh, ihtiytiMinutes - 10);
  const subuhIstiwa = getIstiwaTime(rawSubuh, ihtiytiMinutes);
  const syuruqIstiwa = getIstiwaTime(rawSyuruq, -Math.abs(ihtiytiMinutes));
  const zuhurIstiwa = getIstiwaTime(rawZuhur, ihtiytiMinutes);
  const asharIstiwa = getIstiwaTime(rawAshar, ihtiytiMinutes);
  const maghribIstiwa = getIstiwaTime(rawMaghrib, ihtiytiMinutes);
  const isyaIstiwa = getIstiwaTime(rawIsya, ihtiytiMinutes);

  return {
    imsak,
    subuh,
    syuruq,
    zuhur,
    ashar,
    maghrib,
    isya,
    imsakIstiwa,
    subuhIstiwa,
    syuruqIstiwa,
    zuhurIstiwa,
    asharIstiwa,
    maghribIstiwa,
    isyaIstiwa,
    transitTime,
    offsetIstiwa
  };
}

/**
 * Converts any standard local Date/Time to current Istiwa Date/Time
 */
export function getIstiwaTimeFromStandard(
  standardDate: Date,
  longitude: number,
  timezone: number
): { hour: number; minute: number; second: number; timeString: string } {
  const { eot } = calculateSolarCoords(standardDate);
  // Transit time in local standard time hours
  const transitTime = 12 + timezone - longitude / 15 - eot / 60;
  const offsetHours = 12.0 - transitTime;

  // Current local standard time in hours since midnight
  const currentStdHours = 
    standardDate.getHours() + 
    standardDate.getMinutes() / 60 + 
    standardDate.getSeconds() / 3600 +
    standardDate.getMilliseconds() / 3600000;

  // Istiwa hours
  let rawIstiwaHours = (currentStdHours + offsetHours + 24) % 24;

  const hour = Math.floor(rawIstiwaHours);
  const doubleMinutes = (rawIstiwaHours - hour) * 60;
  const minute = Math.floor(doubleMinutes);
  const second = Math.round((doubleMinutes - minute) * 60) % 60;

  const pad = (num: number) => num.toString().padStart(2, "0");
  const timeString = `${pad(hour)}:${pad(minute)}:${pad(second)}`;

  return { hour, minute, second, timeString };
}

/**
 * Converts Gregorian Date to Hijri Date with adjustment offset in days.
 */
export function gregorianToHijri(date: Date, adjustDays: number = 0): {
  year: number;
  month: number;
  day: number;
  monthName: string;
} {
  let m = date.getMonth() + 1;
  let d = date.getDate();
  let y = date.getFullYear();

  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  let jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;

  // Add the user modification shift (allows calibration of visual hilal discrepancy)
  jd += adjustDays;

  const daysSinceEpoch = Math.floor(jd - 1948439.5); // 1 Muharram 1 AH epoch

  const isLeapHijriYear = (year: number): boolean => {
    const mod = year % 30;
    // Standard Kemenag/tabular common leap years cycle indexes
    return [2, 5, 7, 10, 13, 15, 18, 21, 24, 26, 29].includes(mod);
  };

  const getHijriDaysSinceEpoch = (hy: number): number => {
    const cycles = Math.floor((hy - 1) / 30);
    const rem = (hy - 1) % 30;
    let days = cycles * 10631;
    for (let i = 1; i <= rem; i++) {
      days += isLeapHijriYear(i) ? 355 : 354;
    }
    return days;
  };

  let hy = Math.floor(daysSinceEpoch / 354.367) + 1;
  if (hy < 1) hy = 1;

  let startDays = getHijriDaysSinceEpoch(hy);
  while (startDays > daysSinceEpoch) {
    hy--;
    startDays = getHijriDaysSinceEpoch(hy);
  }
  while (getHijriDaysSinceEpoch(hy + 1) <= daysSinceEpoch) {
    hy++;
    startDays = getHijriDaysSinceEpoch(hy);
  }

  let dayOfYear = daysSinceEpoch - startDays + 1;

  let hm = 1;
  let hd = dayOfYear;
  for (let mIdx = 1; mIdx <= 12; mIdx++) {
    let mLen = mIdx % 2 === 1 ? 30 : 29;
    if (mIdx === 12 && isLeapHijriYear(hy)) {
      mLen = 30;
    }
    if (hd <= mLen) {
      hm = mIdx;
      break;
    }
    hd -= mLen;
  }

  const hijriMonthNames = [
    "Muharram", "Safar", "Rabi'ul Awwal", "Rabi'ul Akhir",
    "Jumadil Awwal", "Jumadil Akhir", "Rajab", "Sya'ban",
    "Ramadhan", "Syuwwal", "Dzulqa'dah", "Dzulhijjah"
  ];

  return {
    year: hy,
    month: hm,
    day: hd,
    monthName: hijriMonthNames[hm - 1]
  };
}
