export interface QuranSurahMeta {
  number: number;
  name: string;
  ayahCount: number;
}

export interface QuranReciterMeta {
  id: string;
  name: string;
  folder: string;
  aliases: string[];
}

export interface QuranRecitationTrack {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  audioUrl: string;
  ayahText: string | null;
}

export type RecitationPauseMode = 'none' | 'fixed' | 'auto_ayah';

export interface QuranRecitationPayload {
  reciterId: string;
  reciterName: string;
  surahNumber: number;
  surahName: string;
  fromAyah: number;
  toAyah: number;
  pauseMode: RecitationPauseMode;
  pauseSeconds: number | null;
  tracks: QuranRecitationTrack[];
}

export const QURAN_RECITERS: QuranReciterMeta[] = [
  {
    id: 'nasser_alqatami',
    name: 'الشيخ ناصر القطامي',
    folder: 'Nasser_Alqatami_128kbps',
    aliases: ['ناصر القطامي', 'القطامي', 'ناصر بن علي القطامي', 'الشيخ ناصر', 'nasser alqatami', 'qatami'],
  },
  {
    id: 'yasser_aldosari',
    name: 'الشيخ ياسر الدوسري',
    folder: 'Yasser_Ad-Dussary_128kbps',
    aliases: ['ياسر الدوسري', 'الدوسري', 'ياسر بن راشد الدوسري', 'الشيخ ياسر', 'yasser al dosari', 'dussary'],
  },
  {
    id: 'alafasy',
    name: 'الشيخ مشاري راشد العفاسي',
    folder: 'Alafasy_128kbps',
    aliases: ['مشاري العفاسي', 'مشاري راشد العفاسي', 'العفاسي', 'مشاري راشد', 'مشاري', 'alafasy', 'mishary'],
  },
  {
    id: 'maher_almuaiqly',
    name: 'الشيخ ماهر المعيقلي',
    folder: 'MaherAlMuaiqly128kbps',
    aliases: ['ماهر المعيقلي', 'المعيقلي', 'ماهر بن حمد المعيقلي', 'ماهر', 'maher al muaiqly', 'muaiqly'],
  },
  {
    id: 'abdurrahman_assudais',
    name: 'الشيخ عبدالرحمن السديس',
    folder: 'Abdurrahmaan_As-Sudais_192kbps',
    aliases: ['عبدالرحمن السديس', 'عبد الرحمن السديس', 'السديس', 'الشيخ السديس', 'sudais'],
  },
  {
    id: 'saood_ash_shuraym',
    name: 'الشيخ سعود الشريم',
    folder: 'Saood_ash-Shuraym_128kbps',
    aliases: ['سعود الشريم', 'الشريم', 'سعود بن إبراهيم الشريم', 'shuraym', 'shuraim'],
  },
  {
    id: 'abdulbasit_murattal',
    name: 'الشيخ عبدالباسط عبدالصمد (مرتل)',
    folder: 'Abdul_Basit_Murattal_192kbps',
    aliases: ['عبدالباسط عبدالصمد', 'عبد الباسط عبد الصمد', 'عبدالباسط', 'عبد الباسط', 'عبدالباسط مرتل', 'abdul basit'],
  },
  {
    id: 'abdulbasit_mujawwad',
    name: 'الشيخ عبدالباسط عبدالصمد (مجود)',
    folder: 'Abdul_Basit_Mujawwad_128kbps',
    aliases: ['عبدالباسط مجود', 'عبد الباسط مجود', 'عبدالباسط عبدالصمد مجود', 'عبدالباسط تجويد', 'abdul basit mujawwad'],
  },
  {
    id: 'husary_murattal',
    name: 'الشيخ محمود خليل الحصري',
    folder: 'Husary_128kbps',
    aliases: ['محمود خليل الحصري', 'الحصري', 'الشيخ الحصري', 'الحصري مرتل', 'husary'],
  },
  {
    id: 'husary_mujawwad',
    name: 'الشيخ محمود خليل الحصري (مجود)',
    folder: 'Husary_128kbps_Mujawwad',
    aliases: ['الحصري مجود', 'محمود خليل الحصري مجود', 'الحصري تجويد', 'husary mujawwad'],
  },
  {
    id: 'husary_muallim',
    name: 'الشيخ محمود خليل الحصري (المصحف المعلم)',
    folder: 'Husary_Muallim_128kbps',
    aliases: ['الحصري المعلم', 'الحصري معلم', 'المصحف المعلم الحصري', 'husary muallim'],
  },
  {
    id: 'minshawy_murattal',
    name: 'الشيخ محمد صديق المنشاوي',
    folder: 'Minshawy_Murattal_128kbps',
    aliases: ['محمد صديق المنشاوي', 'المنشاوي', 'الشيخ المنشاوي', 'المنشاوي مرتل', 'minshawy', 'minshawi'],
  },
  {
    id: 'minshawy_mujawwad',
    name: 'الشيخ محمد صديق المنشاوي (مجود)',
    folder: 'Minshawy_Mujawwad_192kbps',
    aliases: ['المنشاوي مجود', 'محمد صديق المنشاوي مجود', 'المنشاوي تجويد', 'minshawy mujawwad'],
  },
  {
    id: 'minshawy_teacher',
    name: 'الشيخ محمد صديق المنشاوي (المصحف المعلم)',
    folder: 'Minshawy_Teacher_128kbps',
    aliases: ['المنشاوي المعلم', 'المنشاوي معلم', 'المصحف المعلم المنشاوي', 'المنشاوي مع الاطفال', 'minshawy teacher'],
  },
  {
    id: 'saad_alghamdi',
    name: 'الشيخ سعد الغامدي',
    folder: 'Ghamadi_40kbps',
    aliases: ['سعد الغامدي', 'الغامدي', 'سعد بن سعيد الغامدي', 'ghamdi', 'ghamadi'],
  },
  {
    id: 'ahmed_alajamy',
    name: 'الشيخ أحمد بن علي العجمي',
    folder: 'ahmed_ibn_ali_al_ajamy_128kbps',
    aliases: ['أحمد العجمي', 'احمد العجمي', 'أحمد بن علي العجمي', 'العجمي', 'ajamy', 'ajmi'],
  },
  {
    id: 'fares_abbad',
    name: 'الشيخ فارس عباد',
    folder: 'Fares_Abbad_64kbps',
    aliases: ['فارس عباد', 'فارس عبدربه عباد', 'fares abbad'],
  },
  {
    id: 'abu_bakr_ash_shaatree',
    name: 'الشيخ أبو بكر الشاطري',
    folder: 'Abu_Bakr_Ash-Shaatree_128kbps',
    aliases: ['أبو بكر الشاطري', 'ابو بكر الشاطري', 'شيخ أبو بكر الشاطري', 'الشاطري', 'shaatree', 'shatri'],
  },
  {
    id: 'hani_rifai',
    name: 'الشيخ هاني الرفاعي',
    folder: 'Hani_Rifai_192kbps',
    aliases: ['هاني الرفاعي', 'هاني عبد الرحيم الرفاعي', 'الشيخ هاني الرفاعي', 'hani rifai'],
  },
  {
    id: 'hudhaify',
    name: 'الشيخ علي بن عبدالرحمن الحذيفي',
    folder: 'Hudhaify_128kbps',
    aliases: ['علي الحذيفي', 'الحذيفي', 'علي بن عبدالرحمن الحذيفي', 'hudhaify'],
  },
  {
    id: 'muhammad_ayyoub',
    name: 'الشيخ محمد أيوب',
    folder: 'Muhammad_Ayyoub_128kbps',
    aliases: ['محمد أيوب', 'محمد ايوب', 'الشيخ محمد أيوب', 'ayyoub', 'ayyub'],
  },
  {
    id: 'muhammad_jibreel',
    name: 'الشيخ محمد جبريل',
    folder: 'Muhammad_Jibreel_128kbps',
    aliases: ['محمد جبريل', 'الشيخ محمد جبريل', 'جبريل', 'jibreel', 'jibril'],
  },
  {
    id: 'abdullah_aljuhaynee',
    name: 'الشيخ عبدالله عواد الجهني',
    folder: 'Abdullaah_3awwaad_Al-Juhaynee_128kbps',
    aliases: ['عبدالله عواد الجهني', 'عبدالله الجهني', 'عبد الله الجهني', 'الجهني', 'juhaynee', 'juhany'],
  },
  {
    id: 'abdullah_basfar',
    name: 'الشيخ عبدالله بصفر',
    folder: 'Abdullah_Basfar_192kbps',
    aliases: ['عبدالله بصفر', 'عبد الله بصفر', 'بصفر', 'basfar'],
  },
  {
    id: 'abdullah_matroud',
    name: 'الشيخ عبدالله المطرود',
    folder: 'Abdullah_Matroud_128kbps',
    aliases: ['عبدالله المطرود', 'عبد الله المطرود', 'المطرود', 'matroud'],
  },
  {
    id: 'khalid_alqahtani',
    name: 'الشيخ خالد القحطاني',
    folder: 'Khaalid_Abdullaah_al-Qahtaanee_192kbps',
    aliases: ['خالد القحطاني', 'خالد عبدالله القحطاني', 'القحطاني', 'qahtani', 'qahtaanee'],
  },
  {
    id: 'salah_bukhatir',
    name: 'الشيخ صلاح بو خاطر',
    folder: 'Salaah_AbdulRahman_Bukhatir_128kbps',
    aliases: ['صلاح بو خاطر', 'صلاح بوخاطر', 'بوخاطر', 'بو خاطر', 'bukhatir'],
  },
  {
    id: 'salah_albudair',
    name: 'الشيخ صلاح البدير',
    folder: 'Salah_Al_Budair_128kbps',
    aliases: ['صلاح البدير', 'البدير', 'budair'],
  },
  {
    id: 'muhsin_alqasim',
    name: 'الشيخ عبدالمحسن القاسم',
    folder: 'Muhsin_Al_Qasim_192kbps',
    aliases: ['عبدالمحسن القاسم', 'عبد المحسن القاسم', 'محسن القاسم', 'القاسم', 'muhsin al qasim'],
  },
  {
    id: 'mohammad_altablaway',
    name: 'الشيخ محمد محمود الطبلاوي',
    folder: 'Mohammad_al_Tablaway_128kbps',
    aliases: ['محمد محمود الطبلاوي', 'محمد الطبلاوي', 'الطبلاوي', 'tablaway', 'tablawi'],
  },
  {
    id: 'mustafa_ismail',
    name: 'الشيخ مصطفى إسماعيل',
    folder: 'Mustafa_Ismail_48kbps',
    aliases: ['مصطفى إسماعيل', 'مصطفى اسماعيل', 'mustafa ismail'],
  },
  {
    id: 'mahmoud_albanna',
    name: 'الشيخ محمود علي البنا',
    folder: 'mahmoud_ali_al_banna_32kbps',
    aliases: ['محمود علي البنا', 'البنا', 'محمود البنا', 'banna'],
  },
  {
    id: 'ali_jaber',
    name: 'الشيخ علي جابر',
    folder: 'Ali_Jaber_64kbps',
    aliases: ['علي جابر', 'علي عبدالله جابر', 'ali jaber'],
  },
  {
    id: 'ahmed_neana',
    name: 'الشيخ أحمد نعينع',
    folder: 'Ahmed_Neana_128kbps',
    aliases: ['أحمد نعينع', 'احمد نعينع', 'نعينع', 'neana'],
  },
  {
    id: 'muhammad_abdulkareem',
    name: 'الشيخ محمد عبدالكريم',
    folder: 'Muhammad_AbdulKareem_128kbps',
    aliases: ['محمد عبدالكريم', 'محمد عبد الكريم', 'عبدالكريم', 'abdulkareem'],
  },
  {
    id: 'ibrahim_akhdar',
    name: 'الشيخ إبراهيم الأخضر',
    folder: 'Ibrahim_Akhdar_32kbps',
    aliases: ['إبراهيم الأخضر', 'ابراهيم الاخضر', 'الأخضر', 'akhdar'],
  },
  {
    id: 'yaser_salamah',
    name: 'الشيخ ياسر سلامة',
    folder: 'Yaser_Salamah_128kbps',
    aliases: ['ياسر سلامة', 'ياسر سلامه', 'سلامة', 'salamah'],
  },
  {
    id: 'ayman_sowaid',
    name: 'الشيخ أيمن سويد',
    folder: 'Ayman_Sowaid_64kbps',
    aliases: ['أيمن سويد', 'ايمن سويد', 'أيمن رشدي سويد', 'الدكتور أيمن سويد', 'ayman sowaid'],
  },
  {
    id: 'khalefa_altunaiji',
    name: 'الشيخ خليفة الطنيجي',
    folder: 'khalefa_al_tunaiji_64kbps',
    aliases: ['خليفة الطنيجي', 'خليفه الطنيجي', 'الطنيجي', 'tunaiji'],
  },
  {
    id: 'sahl_yassin',
    name: 'الشيخ سهل ياسين',
    folder: 'Sahl_Yassin_128kbps',
    aliases: ['سهل ياسين', 'سهل زين ياسين', 'sahl yassin'],
  },
  {
    id: 'akram_alalaqimy',
    name: 'الشيخ أكرم العلاقمي',
    folder: 'Akram_AlAlaqimy_128kbps',
    aliases: ['أكرم العلاقمي', 'اكرم العلاقمي', 'العلاقمي', 'alaqimy'],
  },
  {
    id: 'nabil_rifai',
    name: 'الشيخ نبيل الرفاعي',
    folder: 'Nabil_Rifa3i_48kbps',
    aliases: ['نبيل الرفاعي', 'نبيل عبدالرحيم الرفاعي', 'nabil rifai'],
  },
  {
    id: 'ali_alsuesy',
    name: 'الشيخ علي حجاج السويسي',
    folder: 'Ali_Hajjaj_AlSuesy_128kbps',
    aliases: ['علي حجاج السويسي', 'السويسي', 'علي حجاج', 'alsuesy'],
  },
  {
    id: 'aziz_alili',
    name: 'الشيخ عزيز عليلي',
    folder: 'aziz_alili_128kbps',
    aliases: ['عزيز عليلي', 'aziz alili'],
  },
  {
    id: 'karim_mansoori',
    name: 'الشيخ كريم منصوري',
    folder: 'Karim_Mansoori_40kbps',
    aliases: ['كريم منصوري', 'منصوري', 'mansoori'],
  },
  {
    id: 'parhizgar',
    name: 'الشيخ شهريار برهيزكار',
    folder: 'Parhizgar_48kbps',
    aliases: ['شهريار برهيزكار', 'برهيزكار', 'شهريار', 'parhizgar'],
  },
  {
    id: 'warsh_ibrahim_aldosary',
    name: 'الشيخ إبراهيم الدوسري (برواية ورش)',
    folder: 'warsh/warsh_ibrahim_aldosary_128kbps',
    aliases: ['إبراهيم الدوسري', 'ابراهيم الدوسري', 'ورش إبراهيم الدوسري', 'الدوسري ورش'],
  },
  {
    id: 'warsh_yassin_aljazaery',
    name: 'الشيخ ياسين الجزائري (برواية ورش)',
    folder: 'warsh/warsh_yassin_al_jazaery_64kbps',
    aliases: ['ياسين الجزائري', 'الجزائري', 'ورش ياسين الجزائري', 'yassin al jazaery'],
  },
  {
    id: 'warsh_abdulbasit',
    name: 'الشيخ عبدالباسط عبدالصمد (برواية ورش)',
    folder: 'warsh/warsh_Abdul_Basit_128kbps',
    aliases: ['عبدالباسط ورش', 'عبد الباسط ورش', 'ورش عبدالباسط'],
  },
];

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
  const timer = setTimeout(() => controller.abort(), 1500);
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

function normalizeReciterText(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // strip tashkeel & tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[()\[\].,_-]/g, ' ')
    .replace(/\b(?:فضيله|فضيلة|الشيخ|شيخ|القارئ|قارئ|بصوت|صوت|تلاوه|تلاوة|الدكتور|دكتور|بروايه|برواية|روايه|رواية)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveQuranReciter(reciterQuery?: string | null): QuranReciterMeta {
  const defaultReciter = QURAN_RECITERS.find((r) => r.id === 'yasser_aldosari') || QURAN_RECITERS[0];
  const raw = typeof reciterQuery === 'string' ? reciterQuery.trim() : '';
  if (!raw) return defaultReciter;

  const exactById = QURAN_RECITERS.find((r) => r.id.toLowerCase() === raw.toLowerCase());
  if (exactById) return exactById;

  const normQuery = normalizeReciterText(raw);
  if (!normQuery) return defaultReciter;

  let bestReciter: QuranReciterMeta | null = null;
  let bestScore = 0;

  const queryTokens = normQuery.split(' ').filter((t) => t.length >= 2);

  for (const r of QURAN_RECITERS) {
    const candidates = [r.name, ...r.aliases].map(normalizeReciterText).filter(Boolean);
    for (const cand of candidates) {
      if (cand === normQuery) {
        return r;
      }
      if (cand.includes(normQuery) || normQuery.includes(cand)) {
        const score = 100 + Math.min(cand.length, normQuery.length);
        if (score > bestScore) {
          bestScore = score;
          bestReciter = r;
        }
      }
    }

    if (queryTokens.length > 0) {
      const combined = candidates.join(' ');
      let matchedTokens = 0;
      for (const tok of queryTokens) {
        if (combined.includes(tok)) matchedTokens++;
      }
      if (matchedTokens > 0) {
        const score = matchedTokens * 30 - (queryTokens.length - matchedTokens) * 5;
        if (score > bestScore) {
          bestScore = score;
          bestReciter = r;
        }
      }
    }
  }

  return bestReciter || defaultReciter;
}

export function getReciterAyahAudioUrl(folder: string, surahNumber: number, ayahNumber: number): string {
  const s = String(surahNumber).padStart(3, '0');
  const a = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/${folder}/${s}${a}.mp3`;
}

export function getYasserDosariAyahAudioUrl(surahNumber: number, ayahNumber: number): string {
  return getReciterAyahAudioUrl('Yasser_Ad-Dussary_128kbps', surahNumber, ayahNumber);
}

export async function buildQuranRecitation(params: {
  surahNumber: number;
  fromAyah: number;
  toAyah?: number;
  reciter?: string | null;
  pauseMode?: RecitationPauseMode | string | null;
  pauseSeconds?: number | null;
}): Promise<QuranRecitationPayload> {
  const sNum = Math.trunc(Number(params.surahNumber));
  const surah = QURAN_SURAHS.find((s) => s.number === sNum);
  if (!surah) {
    throw new Error('رقم السورة غير صالح (يجب أن يكون بين 1 و 114).');
  }

  let start = Math.trunc(Number(params.fromAyah));
  if (!Number.isFinite(start) || start < 1) start = 1;
  if (start > surah.ayahCount) start = surah.ayahCount;

  let end =
    params.toAyah !== undefined && Number.isFinite(Number(params.toAyah)) && Number(params.toAyah) > 0
      ? Math.trunc(Number(params.toAyah))
      : start === 1
      ? surah.ayahCount
      : start;
  if (end < start) end = start;
  if (end > surah.ayahCount) end = surah.ayahCount;

  const rawMode = String(params.pauseMode || '').trim().toLowerCase();
  const pauseMode: RecitationPauseMode =
    rawMode === 'fixed' || rawMode === 'auto_ayah' ? rawMode : 'none';
  let pauseSeconds: number | null = null;
  if (pauseMode === 'fixed') {
    const parsedSec = Math.round(Number(params.pauseSeconds));
    pauseSeconds = Number.isFinite(parsedSec) && parsedSec > 0 ? Math.min(60, Math.max(1, parsedSec)) : 5;
  }

  const reciterMeta = resolveQuranReciter(params.reciter);
  const ayahTexts = await fetchSurahAyahTexts(surah.number);
  const tracks: QuranRecitationTrack[] = [];
  for (let ayah = start; ayah <= end; ayah++) {
    tracks.push({
      surahNumber: surah.number,
      surahName: surah.name,
      ayahNumber: ayah,
      audioUrl: getReciterAyahAudioUrl(reciterMeta.folder, surah.number, ayah),
      ayahText: ayahTexts && ayahTexts[ayah - 1] ? ayahTexts[ayah - 1] : null,
    });
  }

  return {
    reciterId: reciterMeta.id,
    reciterName: reciterMeta.name,
    surahNumber: surah.number,
    surahName: surah.name,
    fromAyah: start,
    toAyah: end,
    pauseMode,
    pauseSeconds,
    tracks,
  };
}

export async function buildYasserDosariRecitation(params: {
  surahNumber: number;
  fromAyah: number;
  toAyah?: number;
}): Promise<QuranRecitationPayload> {
  return buildQuranRecitation({ ...params, reciter: 'yasser_aldosari' });
}

function normalizeArabicDigitsAndText(input: string): string {
  return String(input || '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

const AMBIGUOUS_NAME_SURAHS = new Set<number>([10, 11, 12, 14, 19, 20, 31, 36, 38, 47, 50, 71]);

function parseArabicNumberToken(rawToken: string | undefined, unit: string | undefined): number | null {
  const token = (rawToken || '').trim();
  const u = (unit || '').trim();
  let val: number | null = null;

  if (/^\d+$/.test(token)) {
    val = Number(token);
  } else if (token) {
    const wordsMap: Record<string, number> = {
      واحد: 1,
      واحده: 1,
      ثلاث: 3,
      ثلاثه: 3,
      تلات: 3,
      تلاته: 3,
      اربع: 4,
      اربعه: 4,
      خمس: 5,
      خمسه: 5,
      ست: 6,
      سته: 6,
      سبع: 7,
      سبعه: 7,
      ثمان: 8,
      ثماني: 8,
      ثمانيه: 8,
      تمن: 8,
      تمنيه: 8,
      تسع: 9,
      تسعه: 9,
      عشر: 10,
      عشره: 10,
      احداشر: 11,
      اتناشر: 12,
      خمستاشر: 15,
      عشرين: 20,
      ثلاثين: 30,
      تلاتين: 30,
      اربعين: 40,
      خمسين: 50,
      نصف: 30,
      نص: 30,
    };
    val = wordsMap[token] ?? null;
  }

  if (val === null && /^(?:ثانيه|ثانيه واحده)$/.test(u)) val = 1;
  if (val === null && /^(?:ثانيتين|ثنيتين)$/.test(u)) val = 2;
  if (val === null && /^دقيقه$/.test(u)) val = 60;
  if (val === null && /^دقيقتين$/.test(u)) val = 60;
  if (val === null) return null;

  if (/^(?:دقيقه|دقائق|دقايق)$/.test(u) && token !== 'نصف' && token !== 'نص') {
    val = val * 60;
  }
  return Math.min(60, Math.max(1, Math.round(val)));
}

export function parseArabicPauseInstruction(norm: string): {
  pauseMode: RecitationPauseMode;
  pauseSeconds: number | null;
  cleanedText: string;
} {
  let cleaned = norm;
  let pauseMode: RecitationPauseMode = 'none';
  let pauseSeconds: number | null = null;

  // 1. Check explicit fixed duration between ayahs
  const fixedPatterns: RegExp[] = [
    /(?:^|\s)(?:و\s*)?(?:سيب|اترك|خلي|انتظر|استني|وقف|اعمل|خصص|بفاصل|فاصل)?\s*(?:بين\s+كل\s+ايه(?:\s+(?:والتانيه|والاخري|والتاليه|واللي\s+بعدها|والتي\s+تليها))?\s*)?(?:(\d{1,2}|واحد|واحده|ثلاثه?|تلاته?|اربعه?|خمسه?|سته?|سبعه?|ثمان(?:يه)?|تمن(?:يه)?|تسعه?|عشره?|احداشر|اتناشر|خمستاشر|عشرين|ثلاثين|تلاتين|اربعين|خمسين|نصف|نص)\s+)?(ثانيتين|ثنيتين|ثانيه|ثواني|ثوان|دقيقتين|دقيقه|دقائق|دقايق)(?:\s+بين\s+كل\s+ايه(?:\s+(?:والتانيه|والاخري|والتاليه|واللي\s+بعدها|والتي\s+تليها))?)?(?:\s+(?:عشان|علشان|عشين|كي|حتي|ل)?\s*(?:الطالب\s+)?(?:يرددها|يردده|يردد|ترديد|للترديد))?/i,
    /(?:^|\s)(?:و\s*)?(?:سيب|اترك|خلي|انتظر|استني|وقف|اعمل|خصص)\s+بين\s+كل\s+ايه(?:\s+(?:والتانيه|والاخري|والتاليه|واللي\s+بعدها|والتي\s+تليها))?\s*(\d{1,2})\s*(?:ث|s)?(?:\s|$)/i,
  ];

  for (const re of fixedPatterns) {
    const m = re.exec(cleaned);
    if (m) {
      const unit = m[2] || (m[0].includes('دقيق') ? 'دقيقه' : 'ثواني');
      const sec = parseArabicNumberToken(m[1], unit);
      if (sec !== null) {
        pauseMode = 'fixed';
        pauseSeconds = sec;
        cleaned = `${cleaned.slice(0, m.index)} ${cleaned.slice(m.index + m[0].length)}`.replace(/\s+/g, ' ').trim();
        break;
      }
    }
  }

  // 2. Check auto ayah repetition duration ("سيب الوقت اللي الآية محتجاه عشان الطالب يرددها")
  if (pauseMode === 'none') {
    const betweenAyahOpt =
      '(?:بين\\s+كل\\s+ايه(?:\\s+(?:والتانيه|والاخري|والتاليه|واللي\\s+بعدها|والتي\\s+تليها))?\\s+)?';
    const autoPatterns: RegExp[] = [
      new RegExp(
        `(?:^|\\s)(?:و\\s*)?(?:سيب|اترك|خلي|انتظر|استني|اعمل|خصص)\\s+(?:لها\\s+|له\\s+|للطالب\\s+)?${betweenAyahOpt}(?:الوقت|الزمن|المده|المهله|الفاصل)?(?:\\s+اللي|\\s+الي|\\s+الذي)?(?:\\s+الايه|\\s+ايه)?\\s*(?:محتجاه|محتاجاه|تحتاجه|محتاجه|يحتاجه|المناسب(?:ه)?|علي\\s+قد\\s+(?:طول\\s+)?الايه|علي\\s+حسب\\s+(?:طول\\s+)?الايه|حسب\\s+طول\\s+الايه).*$`,
        'i'
      ),
      new RegExp(
        `(?:^|\\s)(?:و\\s*)?(?:سيب|اترك|خلي|انتظر|استني|اعمل|خصص)?\\s*${betweenAyahOpt}(?:الوقت|وقت|الزمن|زمن|المده|مده|مهله|الفاصل|فاصل)?\\s*${betweenAyahOpt}(?:عشان|علشان|عشين|كي|حتي|ل)?\\s*(?:الطالب\\s+)?(?:يرددها|يردده|يردد|يكررها|يكرر|ترديد|للترديد|تلقين).*$`,
        'i'
      ),
      /(?:^|\s)(?:و\s*)?(?:مع\s+)?(?:ترديد|للترديد|تلقين|الترديد)(?:\s+(?:بعد\s+كل\s+ايه|للطالب))?(?:\s|$)/i,
    ];
    for (const re of autoPatterns) {
      const m = re.exec(cleaned);
      if (m) {
        pauseMode = 'auto_ayah';
        pauseSeconds = null;
        cleaned = `${cleaned.slice(0, m.index)} ${cleaned.slice(m.index + m[0].length)}`.replace(/\s+/g, ' ').trim();
        break;
      }
    }
  }

  // 3. Strip explicit continuous / no-pause phrasing cleanly
  const noPauseRe = /(?:^|\s)(?:و\s*)?(?:بدون|من\s+غير)\s+(?:تقطيع|انقطاع|فاصل|فواصل|توقف|انتظار)|(?:^|\s)(?:متواصل|متواصله|متصل|متصله|علي\s+طول|ما\s+يقطعش|مش\s+عايزه\s+يقطع)(?=\s|$)/i;
  const noPauseMatch = noPauseRe.exec(cleaned);
  if (noPauseMatch) {
    if (pauseMode === 'none') {
      cleaned = `${cleaned.slice(0, noPauseMatch.index)} ${cleaned.slice(noPauseMatch.index + noPauseMatch[0].length)}`
        .replace(/\s+/g, ' ')
        .trim();
    }
  }

  return { pauseMode, pauseSeconds, cleanedText: cleaned };
}

export function tryParseDirectRecitationRequest(prompt: string): {
  surahNumber: number;
  fromAyah: number;
  toAyah?: number;
  reciter?: string;
  pauseMode: RecitationPauseMode;
  pauseSeconds: number | null;
} | null {
  const rawNorm = normalizeArabicDigitsAndText(prompt);
  if (!rawNorm || rawNorm.length > 240) return null;

  // Never intercept questions, explanations, tajweed rules, plans, or admin commands
  if (
    /[?؟]/.test(rawNorm) ||
    /(?:^|\s)(?:ما|ماذا|ماهو|ماهي|ايه\s+هو|ايه\s+هي|هل|كيف|لماذا|ليه|كم|متي|اين|تفسير|فسر|شرح|اشرح|فضل|فضائل|معني|معاني|سبب|اسباب|نزول|نزل|مكيه|مدنيه|عدد|ترتيب|معلومات|نبذه|فوائد|دروس|عبر|تلخيص|لخص|اختصر|حدثني|احكي|تحدث|تكلم|اعراب|بلاغه|قصه|قصص|تجويد|حكم|احكام|خطه|مراجعه|متشابهات|معلم|المعلمين|نقاط|حضور|غياب|ماضي|لوح|اضف|سجل|احذف|عدل|غير|اعتمد|اعدادات|تقييم|اعرض|ملخص)(?:\s|$)/.test(
      rawNorm
    )
  ) {
    return null;
  }

  const { pauseMode, pauseSeconds, cleanedText: norm } = parseArabicPauseInstruction(rawNorm);
  if (!norm) return null;

  if (/(?:^|\s)(?:طالب|الطلاب|الطالب)(?:\s|$)/.test(norm)) {
    return null;
  }

  const hasReciteVerb = /(?:^|\s)(?:اقرا|قراءه|تلاوه|اتل|شغل|تشغيل|اسمع|اسمعني|سمعني|سمعنا)(?:\s|$)/.test(norm);
  const hasExplicitSurahWord = /(?:^|\s)سوره\s+/.test(norm);

  // Extract reciter if explicitly requested via "بصوت ..." or matching a known reciter alias
  let reciterQuery: string | undefined;
  const biSawtMatch = /(?:بصوت|للقارئ|للشيخ|صوت)\s+(.+)$/.exec(norm);
  if (biSawtMatch?.[1]) {
    reciterQuery = biSawtMatch[1].trim();
  } else {
    for (const r of QURAN_RECITERS) {
      const allAliases = [r.name, ...r.aliases].map(normalizeReciterText).filter((a) => a.length >= 4);
      const found = allAliases.find((alias) => norm.includes(alias));
      if (found) {
        reciterQuery = found;
        break;
      }
    }
  }

  // Famous verse shortcuts
  if (/ايه الكرسي/.test(norm)) {
    return { surahNumber: 2, fromAyah: 255, toAyah: 255, reciter: reciterQuery, pauseMode, pauseSeconds };
  }
  if (/(?:اواخر|خواتيم)\s+(?:سوره\s+)?البقره/.test(norm)) {
    return { surahNumber: 2, fromAyah: 285, toAyah: 286, reciter: reciterQuery, pauseMode, pauseSeconds };
  }
  if (/(?:اول|اوائل)\s+(?:سوره\s+)?الكهف/.test(norm)) {
    return { surahNumber: 18, fromAyah: 1, toAyah: 10, reciter: reciterQuery, pauseMode, pauseSeconds };
  }

  const surahSorted = [...QURAN_SURAHS]
    .map((s) => ({ meta: s, normName: normalizeArabicDigitsAndText(s.name) }))
    .sort((a, b) => b.normName.length - a.normName.length);

  let matchedSurah: QuranSurahMeta | null = null;
  for (const item of surahSorted) {
    const escaped = item.normName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|\\s)(?:سوره\\s+)?${escaped}(?:\\s|$)`);
    if (re.test(norm)) {
      if (AMBIGUOUS_NAME_SURAHS.has(item.meta.number) && !hasExplicitSurahWord && !hasReciteVerb) {
        continue;
      }
      matchedSurah = item.meta;
      break;
    }
  }

  if (!matchedSurah) return null;
  if (!hasReciteVerb && norm.split(' ').length > 5 && !reciterQuery) {
    return null;
  }

  // Strip reciter portion before parsing ayah numbers so numbers never collide
  const beforeReciter = biSawtMatch ? norm.slice(0, biSawtMatch.index).trim() : norm;
  const rangeMatch = /(?:من\s+(?:ايه|الايه)?\s*)?(\d{1,3})\s*(?:الي|ل|حتى|-|–)\s*(?:ايه|الايه)?\s*(\d{1,3})/.exec(
    beforeReciter
  );
  const singleMatch = /(?:ايه|الايه|رقم)\s*(\d{1,3})/.exec(beforeReciter);

  let fromAyah = 1;
  let toAyah: number | undefined = matchedSurah.ayahCount;

  if (rangeMatch) {
    fromAyah = Number(rangeMatch[1]);
    toAyah = Number(rangeMatch[2]);
  } else if (singleMatch) {
    fromAyah = Number(singleMatch[1]);
    toAyah = fromAyah;
  }

  return {
    surahNumber: matchedSurah.number,
    fromAyah,
    toAyah,
    reciter: reciterQuery,
    pauseMode,
    pauseSeconds,
  };
}

