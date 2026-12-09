export interface QuranSurahMeta {
  number: number;
  name: string;
  ayahCount: number;
}

export interface QuranRecitationTrack {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  audioUrl: string;
  ayahText: string | null;
}

export interface QuranRecitationPayload {
  reciterName: string;
  surahNumber: number;
  surahName: string;
  fromAyah: number;
  toAyah: number;
  tracks: QuranRecitationTrack[];
}

export const QURAN_SURAHS: QuranSurahMeta[] = [
  { number: 1, name: 'الفاتحة', ayahCount: 7 },
  { number: 2, name: 'البقرة', ayahCount: 286 },
  { number: 3, name: 'آل عمران', ayahCount: 200 },
  { number: 4, name: 'النساء', ayahCount: 176 },
  { number: 5, name: 'المائدة', ayahCount: 120 },
  { number: 6, name: 'الأنعام', ayahCount: 165 },
  { number: 7, name: 'الأعراف', ayahCount: 206 },
  { number: 8, name: 'الأنفال', ayahCount: 75 },
  { number: 9, name: 'التوبة', ayahCount: 129 },
  { number: 10, name: 'يونس', ayahCount: 109 },
  { number: 11, name: 'هود', ayahCount: 123 },
  { number: 12, name: 'يوسف', ayahCount: 111 },
  { number: 13, name: 'الرعد', ayahCount: 43 },
  { number: 14, name: 'إبراهيم', ayahCount: 52 },
  { number: 15, name: 'الحجر', ayahCount: 99 },
  { number: 16, name: 'النحل', ayahCount: 128 },
  { number: 17, name: 'الإسراء', ayahCount: 111 },
  { number: 18, name: 'الكهف', ayahCount: 110 },
  { number: 19, name: 'مريم', ayahCount: 98 },
  { number: 20, name: 'طه', ayahCount: 135 },
  { number: 21, name: 'الأنبياء', ayahCount: 112 },
  { number: 22, name: 'الحج', ayahCount: 78 },
  { number: 23, name: 'المؤمنون', ayahCount: 118 },
  { number: 24, name: 'النور', ayahCount: 64 },
  { number: 25, name: 'الفرقان', ayahCount: 77 },
  { number: 26, name: 'الشعراء', ayahCount: 227 },
  { number: 27, name: 'النمل', ayahCount: 93 },
  { number: 28, name: 'القصص', ayahCount: 88 },
  { number: 29, name: 'العنكبوت', ayahCount: 69 },
  { number: 30, name: 'الروم', ayahCount: 60 },
  { number: 31, name: 'لقمان', ayahCount: 34 },
  { number: 32, name: 'السجدة', ayahCount: 30 },
  { number: 33, name: 'الأحزاب', ayahCount: 73 },
  { number: 34, name: 'سبأ', ayahCount: 54 },
  { number: 35, name: 'فاطر', ayahCount: 45 },
  { number: 36, name: 'يس', ayahCount: 83 },
  { number: 37, name: 'الصافات', ayahCount: 182 },
  { number: 38, name: 'ص', ayahCount: 88 },
  { number: 39, name: 'الزمر', ayahCount: 75 },
  { number: 40, name: 'غافر', ayahCount: 85 },
  { number: 41, name: 'فصلت', ayahCount: 54 },
  { number: 42, name: 'الشورى', ayahCount: 53 },
  { number: 43, name: 'الزخرف', ayahCount: 89 },
  { number: 44, name: 'الدخان', ayahCount: 59 },
  { number: 45, name: 'الجاثية', ayahCount: 37 },
  { number: 46, name: 'الأحقاف', ayahCount: 35 },
  { number: 47, name: 'محمد', ayahCount: 38 },
  { number: 48, name: 'الفتح', ayahCount: 29 },
  { number: 49, name: 'الحجرات', ayahCount: 18 },
  { number: 50, name: 'ق', ayahCount: 45 },
  { number: 51, name: 'الذاريات', ayahCount: 60 },
  { number: 52, name: 'الطور', ayahCount: 49 },
  { number: 53, name: 'النجم', ayahCount: 62 },
  { number: 54, name: 'القمر', ayahCount: 55 },
  { number: 55, name: 'الرحمن', ayahCount: 78 },
  { number: 56, name: 'الواقعة', ayahCount: 96 },
  { number: 57, name: 'الحديد', ayahCount: 29 },
  { number: 58, name: 'المجادلة', ayahCount: 22 },
  { number: 59, name: 'الحشر', ayahCount: 24 },
  { number: 60, name: 'الممتحنة', ayahCount: 13 },
  { number: 61, name: 'الصف', ayahCount: 14 },
  { number: 62, name: 'الجمعة', ayahCount: 11 },
  { number: 63, name: 'المنافقون', ayahCount: 11 },
  { number: 64, name: 'التغابن', ayahCount: 18 },
  { number: 65, name: 'الطلاق', ayahCount: 12 },
  { number: 66, name: 'التحريم', ayahCount: 12 },
  { number: 67, name: 'الملك', ayahCount: 30 },
  { number: 68, name: 'القلم', ayahCount: 52 },
  { number: 69, name: 'الحاقة', ayahCount: 52 },
  { number: 70, name: 'المعارج', ayahCount: 44 },
  { number: 71, name: 'نوح', ayahCount: 28 },
  { number: 72, name: 'الجن', ayahCount: 28 },
  { number: 73, name: 'المزمل', ayahCount: 20 },
  { number: 74, name: 'المدثر', ayahCount: 56 },
  { number: 75, name: 'القيامة', ayahCount: 40 },
  { number: 76, name: 'الإنسان', ayahCount: 31 },
  { number: 77, name: 'المرسلات', ayahCount: 50 },
  { number: 78, name: 'النبأ', ayahCount: 40 },
  { number: 79, name: 'النازعات', ayahCount: 46 },
  { number: 80, name: 'عبس', ayahCount: 42 },
  { number: 81, name: 'التكوير', ayahCount: 29 },
  { number: 82, name: 'الانفطار', ayahCount: 19 },
  { number: 83, name: 'المطففين', ayahCount: 36 },
  { number: 84, name: 'الانشقاق', ayahCount: 25 },
  { number: 85, name: 'البروج', ayahCount: 22 },
  { number: 86, name: 'الطارق', ayahCount: 17 },
  { number: 87, name: 'الأعلى', ayahCount: 19 },
  { number: 88, name: 'الغاشية', ayahCount: 26 },
  { number: 89, name: 'الفجر', ayahCount: 30 },
  { number: 90, name: 'البلد', ayahCount: 20 },
  { number: 91, name: 'الشمس', ayahCount: 15 },
  { number: 92, name: 'الليل', ayahCount: 21 },
  { number: 93, name: 'الضحى', ayahCount: 11 },
  { number: 94, name: 'الشرح', ayahCount: 8 },
  { number: 95, name: 'التين', ayahCount: 8 },
  { number: 96, name: 'العلق', ayahCount: 19 },
  { number: 97, name: 'القدر', ayahCount: 5 },
  { number: 98, name: 'البينة', ayahCount: 8 },
  { number: 99, name: 'الزلزلة', ayahCount: 8 },
  { number: 100, name: 'العاديات', ayahCount: 11 },
  { number: 101, name: 'القارعة', ayahCount: 11 },
  { number: 102, name: 'التكاثر', ayahCount: 8 },
  { number: 103, name: 'العصر', ayahCount: 3 },
  { number: 104, name: 'الهمزة', ayahCount: 9 },
  { number: 105, name: 'الفيل', ayahCount: 5 },
  { number: 106, name: 'قريش', ayahCount: 4 },
  { number: 107, name: 'الماعون', ayahCount: 7 },
  { number: 108, name: 'الكوثر', ayahCount: 3 },
  { number: 109, name: 'الكافرون', ayahCount: 6 },
  { number: 110, name: 'النصر', ayahCount: 3 },
  { number: 111, name: 'المسد', ayahCount: 5 },
  { number: 112, name: 'الإخلاص', ayahCount: 4 },
  { number: 113, name: 'الفلق', ayahCount: 5 },
  { number: 114, name: 'الناس', ayahCount: 6 },
];

const surahTextCache = new Map<number, string[]>();

async function fetchSurahAyahTexts(surahNumber: number): Promise<string[] | null> {
  const cached = surahTextCache.get(surahNumber);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`, {
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      data?: { ayahs?: Array<{ numberInSurah?: number; text?: string }> };
    };
    const ayahs = json?.data?.ayahs;
    if (!Array.isArray(ayahs) || ayahs.length === 0) return null;
    const arr = ayahs.map((a) => String(a.text || '').trim());
    if (surahTextCache.size >= 40) {
      const oldestKey = surahTextCache.keys().next().value;
      if (oldestKey !== undefined) surahTextCache.delete(oldestKey);
    }
    surahTextCache.set(surahNumber, arr);
    return arr;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function getYasserDosariAyahAudioUrl(surahNumber: number, ayahNumber: number): string {
  const s = String(surahNumber).padStart(3, '0');
  const a = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/${s}${a}.mp3`;
}

export async function buildYasserDosariRecitation(params: {
  surahNumber: number;
  fromAyah: number;
  toAyah?: number;
}): Promise<QuranRecitationPayload> {
  const sNum = Math.trunc(Number(params.surahNumber));
  const surah = QURAN_SURAHS.find((s) => s.number === sNum);
  if (!surah) {
    throw new Error('رقم السورة غير صالح (يجب أن يكون بين 1 و 114).');
  }

  let start = Math.trunc(Number(params.fromAyah));
  if (!Number.isFinite(start) || start < 1) start = 1;
  if (start > surah.ayahCount) start = surah.ayahCount;

  let end = params.toAyah !== undefined ? Math.trunc(Number(params.toAyah)) : start;
  if (!Number.isFinite(end) || end < start) end = start;
  if (end > surah.ayahCount) end = surah.ayahCount;

  // Keep playlist concise per turn (up to 30 consecutive ayahs) for smooth loading
  if (end - start + 1 > 30) {
    end = start + 29;
  }

  const ayahTexts = await fetchSurahAyahTexts(surah.number);
  const tracks: QuranRecitationTrack[] = [];
  for (let ayah = start; ayah <= end; ayah++) {
    tracks.push({
      surahNumber: surah.number,
      surahName: surah.name,
      ayahNumber: ayah,
      audioUrl: getYasserDosariAyahAudioUrl(surah.number, ayah),
      ayahText: ayahTexts && ayahTexts[ayah - 1] ? ayahTexts[ayah - 1] : null,
    });
  }

  return {
    reciterName: 'الشيخ ياسر الدوسري',
    surahNumber: surah.number,
    surahName: surah.name,
    fromAyah: start,
    toAyah: end,
    tracks,
  };
}
