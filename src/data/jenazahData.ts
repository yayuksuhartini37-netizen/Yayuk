import {
  BathingStep,
  ChecklistItem,
  PrayerTakbirStep,
  QuizQuestion,
  ShroudLayer,
  ShroudingStep,
} from '../types/jenazah';

export const IMAGES = {
  hero: '/src/assets/images/hero_fiqh_jenazah_1795916748368.jpg',
  alatMemandikan: '/src/assets/images/alat_memandikan_1795916747991.jpg',
  kainKafan: '/src/assets/images/kain_kafan_set_1795916749605.jpg',
  shafShalat: '/src/assets/images/shaf_shalat_jenazah_1795916749798.jpg',
};

export const OBLIGATIONS_OVERVIEW = [
  {
    number: '01',
    id: 'memandikan' as const,
    title: 'Memandikan Jenazah',
    law: 'Fardhu Kifayah',
    summary:
      'Membersihkan jasad jenazah muslim dari hadats dan najis dengan air suci menyucikan, dimulai dari bagian kanan serta menjaga aurat dan kehormatan jenazah.',
  },
  {
    number: '02',
    id: 'mengafani' as const,
    title: 'Mengafani Jenazah',
    law: 'Fardhu Kifayah',
    summary:
      'Membungkus seluruh tubuh jenazah menggunakan kain putih yang bersih dan suci: 3 lapis utama untuk laki-laki dan 5 lapis untuk perempuan.',
  },
  {
    number: '03',
    id: 'menyolatkan' as const,
    title: 'Menyolatkan Jenazah',
    law: 'Fardhu Kifayah',
    summary:
      'Shalat empat kali takbir tanpa ruku’ dan sujud untuk memohonkan ampunan serta rahmat Allah SWT bagi jenazah sebelum dimakamkan.',
  },
  {
    number: '04',
    id: 'pengantar' as const,
    title: 'Menguburkan Jenazah',
    law: 'Tahap Akhir',
    summary:
      'Menghantarkan dan membaringkan jenazah di liang lahat menghadap kiblat serta melepas ikatan tali simpul kafan bagian kiri.',
  },
];

export const PREPARATION_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-air',
    category: 'memandikan',
    name: 'Air Mutlak (Suci & Menyucikan)',
    arabicTerm: 'مَاءٌ طَهُورٌ',
    purpose: 'Air bersih secukupnya untuk membasuh seluruh tubuh dan mewudhukan jenazah.',
    quantityNote: 'Minimal 2–3 ember besar / aliran selang stabil',
  },
  {
    id: 'chk-bidara',
    category: 'memandikan',
    name: 'Daun Bidara (Sidr) atau Sabun Lembut',
    arabicTerm: 'سِدْرٌ',
    purpose: 'Membantu membersihkan rambut dan kotoran tubuh sesuai sunnah Rasulullah SAW.',
    quantityNote: 'Secukupnya (dihaluskan / dicampur air)',
  },
  {
    id: 'chk-kapur',
    category: 'memandikan',
    name: 'Kapur Barus (Kafur)',
    arabicTerm: 'كَافُورٌ',
    purpose: 'Dicampurkan pada bilasan terakhir untuk memberi kesegaran dan wewangian alami.',
    quantityNote: '1–2 bungkus kecil (dilarutkan)',
  },
  {
    id: 'chk-sarung',
    category: 'memandikan',
    name: 'Sarung Tangan & Kain Penutup Aurat',
    purpose: 'Menjaga kesucian petugas saat istinja’ dan menutup aurat jenazah selama dimandikan.',
    quantityNote: '2 pasang sarung tangan + 2 kain penutup / handuk',
  },
  {
    id: 'chk-kafan',
    category: 'mengafani',
    name: 'Kain Kafan Putih Bersih',
    arabicTerm: 'الْكَفَنُ',
    purpose: 'Kain katun putih bersih tanpa jahitan berlebih untuk membungkus jenazah.',
    quantityNote: 'Laki-laki 3 helai · Perempuan 5 helai',
  },
  {
    id: 'chk-tali',
    category: 'mengafani',
    name: 'Tali Pengikat Kain Kafan',
    purpose: 'Mengikat bungkusan kafan agar tidak terlepas saat dibawa ke liang lahat.',
    quantityNote: '7 utas tali dari robekan kain kafan (lebar ±5 cm)',
  },
  {
    id: 'chk-kapas',
    category: 'mengafani',
    name: 'Kapas & Wewangian Non-Alkohol',
    arabicTerm: 'حَنُوطٌ',
    purpose: 'Menutup lubang tubuh/anggota sujud dan mengharumkan lipatan kain kafan.',
    quantityNote: '1–2 gulung kapas + minyak wangi murni',
  },
  {
    id: 'chk-tempat',
    category: 'umum',
    name: 'Tempat Tertutup & Dipan Pemandian',
    purpose: 'Menjaga privasi dan kehormatan jenazah agar hanya dilihat oleh petugas yang berhak.',
    quantityNote: 'Dipan miring berlubang/beralir + tabir penutup',
  },
];

export const BATHING_STEPS: BathingStep[] = [
  {
    stepNumber: 1,
    zoneId: 'aurat',
    title: 'Menyiapkan Tempat Tertutup & Menjaga Aurat',
    summary:
      'Jenazah ditempatkan di ruang tertutup beratap dan berdinding tabir. Seluruh pakaian dilepas perlahan di bawah kain penutup aurat.',
    detailLaki:
      'Petugas memandikan wajib laki-laki (atau istrinya). Aurat antara pusar hingga lutut wajib selalu tertutup kain basahan (jarik) sepanjang proses.',
    detailPerempuan:
      'Petugas memandikan wajib perempuan (atau suaminya). Seluruh tubuh dari dada hingga mata kaki ditutup kain basahan longgar saat melepas pakaian.',
    waterEffect: 'none',
    practicalTips: [
      'Gunakan kain penutup yang tidak tembus pandang saat basah.',
      'Pastikan hanya petugas dan mahram yang membantu berada di ruangan.',
      'Petugas wajib menjaga rahasia/aib fisik jenazah (HR. Hakim & Baihaqi).',
    ],
  },
  {
    stepNumber: 2,
    zoneId: 'niat',
    title: 'Membaca Basmalah & Niat Memandikan',
    summary:
      'Petugas meniatkan ibadah fardhu kifayah memandikan jenazah semata-mata karena Allah SWT sambil membaca Basmalah.',
    detailLaki:
      'Niat ditujukan khusus untuk jenazah laki-laki (menggunakan lafaz hadzal mayyiti) sebelum mulai menyiramkan air.',
    detailPerempuan:
      'Niat ditujukan khusus untuk jenazah perempuan (menggunakan lafaz hadzihil mayyitati) sebelum mulai menyiramkan air.',
    arabicText: 'نَوَيْتُ الْغُسْلَ أَدَاءً عَنْ هٰذَا الْمَيِّتِ لِلّٰهِ تَعَالَى',
    latinText: 'Nawaitul ghusla adā’an ‘an hādzal mayyiti lillāhi ta‘ālā',
    translation: 'Saya niat memandikan untuk menunaikan kewajiban atas jenazah (laki-laki) ini karena Allah Ta’ala.',
    waterEffect: 'none',
    practicalTips: [
      'Untuk jenazah perempuan, ubah kata هٰذَا الْمَيِّتِ menjadi هٰذِهِ الْمَيِّتَةِ (hādzihil mayyitati).',
      'Lakukan seluruh proses dengan penuh kelembutan dan ketenangan.',
    ],
  },
  {
    stepNumber: 3,
    zoneId: 'perut',
    title: 'Istinja’ & Membersihkan Kotoran Perut',
    summary:
      'Kepala jenazah sedikit ditinggikan agar air tidak menggenang, perut diurut lembut ke bawah untuk mengeluarkan sisa kotoran, lalu dibersihkan.',
    detailLaki:
      'Petugas memakai sarung tangan/kain pembersih di tangan kiri untuk membersihkan qubul dan dubur tanpa menyentuh langsung aurat.',
    detailPerempuan:
      'Petugas perempuan memakai sarung tangan bersih untuk melakukan istinja’ dari balik kain penutup hingga benar-benar suci dari najis.',
    waterEffect: 'cleanse',
    practicalTips: [
      'Tekan perut dengan sangat halus dan perlahan, hindari tekanan keras.',
      'Ganti sarung tangan setelah selesai membersihkan najis sebelum melangkah ke tahap wudhu.',
    ],
  },
  {
    stepNumber: 4,
    zoneId: 'wudhu',
    title: 'Mewudhukan Jenazah',
    summary:
      'Jenazah diwudhukan sebagaimana wudhu shalat: wajah, kedua tangan hingga siku, mengusap kepala, dan membasuh kedua kaki.',
    detailLaki:
      'Gunakan kain basah lembut yang dililitkan di jari untuk membersihkan gigi, gusi, dan lubang hidung tanpa memasukkan air secara langsung.',
    detailPerempuan:
      'Bersihkan rongga mulut dan hidung dengan kain basah lembut tanpa mengucurkan air agar air tidak masuk ke tenggorokan atau rongga perut.',
    arabicText: 'نَوَيْتُ الْوُضُوءَ لِهٰذَا الْمَيِّتِ لِلّٰهِ تَعَالَى',
    latinText: 'Nawaitul wudhū’a lihādzal mayyiti lillāhi ta‘ālā',
    translation: 'Saya niat mewudhukan jenazah ini karena Allah Ta’ala.',
    waterEffect: 'wash',
    practicalTips: [
      'Urutan wudhu: niat, basuh wajah, tangan kanan-kiri hingga siku, usap sebagian kepala, dan kaki kanan-kiri.',
      'Bersihkan sela-sela jari tangan, kaki, dan kuku secara hati-hati.',
    ],
  },
  {
    stepNumber: 5,
    zoneId: 'kepala',
    title: 'Membasuh Kepala & Rambut dengan Air Bidara/Sabun',
    summary:
      'Kepala, wajah, serta rambut (dan jenggot jika ada) dibasuh lembut menggunakan air campuran daun bidara atau sabun yang tidak menyengat.',
    detailLaki:
      'Rambut dan jenggot dibersihkan dengan busa daun bidara/sabun secara lembut lalu disisir perlahan jika diperlukan tanpa merontokkan rambut.',
    detailPerempuan:
      'Setelah rambut dibersihkan dan dibilas, rambut perempuan yang panjang diurai kemudian dikepang menjadi tiga (kanan, kiri, tengah) dan diletakkan di belakang punggung (HR. Bukhari & Muslim).',
    waterEffect: 'wash',
    practicalTips: [
      'Jika ada rambut yang rontok, kumpulkan dengan sopan untuk ikut dikafankan.',
      'Hindari menyiram air terlalu deras langsung ke wajah jenazah.',
    ],
  },
  {
    stepNumber: 6,
    zoneId: 'tubuh',
    title: 'Membasuh Tubuh Kanan Lalu Kiri (3x atau Ganjil)',
    summary:
      'Seluruh jasad disiram mulai dari sisi kanan terlebih dahulu, kemudian sisi kiri, dengan hitungan ganjil (3, 5, atau 7 kali) hingga bersih.',
    detailLaki:
      'Miringkan tubuh jenazah ke kiri untuk membasuh punggung kanan, lalu miringkan ke kanan untuk membasuh punggung kiri dengan lembut.',
    detailPerempuan:
      'Kain basahan tetap menutupi tubuh saat dimiringkan ke kiri dan ke kanan untuk membersihkan punggung serta lipatan tubuh.',
    waterEffect: 'wash',
    practicalTips: [
      'Dahulukan anggota tubuh sebelah kanan sebelum kiri (HR. Bukhari & Muslim).',
      'Pastikan jumlah siraman sempurna ganjil (3 kali minimal; 5 atau 7 kali jika masih kotor).',
    ],
  },
  {
    stepNumber: 7,
    zoneId: 'kapur',
    title: 'Siraman Terakhir Air Kapur Barus & Pengeringan',
    summary:
      'Siraman terakhir dicampur kapur barus (kafur), lalu jasad dikeringkan menggunakan handuk bersih yang kering agar siap dikafani.',
    detailLaki:
      'Setelah dibilas air kapur barus, tubuh dikeringkan perlahan dengan handuk sambil mengganti kain basahan basah dengan kain kering bersih.',
    detailPerempuan:
      'Pastikan lipatan tubuh dan rambut sudah cukup kering dengan handuk lembut, lalu tutup dengan kain kering sebelum dipindahkan ke kain kafan.',
    waterEffect: 'camphor',
    practicalTips: [
      'Jika setelah selesai masih keluar kotoran, cukup bersihkan kotorannya saja (tidak perlu mengulang mandi dari awal).',
      'Jangan biarkan air menetes membasahi kain kafan yang akan dipasang.',
    ],
  },
];

export const SHROUD_LAYERS: ShroudLayer[] = [
  {
    id: 'tali',
    order: 1,
    title: '7 Tali Pengikat Kafan',
    applicableTo: 'both',
    material: 'Sobekan kain kafan (±5 cm)',
    description: 'Diletakkan paling bawah sejajar ujung kepala, bahu, dada, perut, paha, lutut/betis, dan ujung kaki.',
    measurementNote: '7 utas tali memanjang melintang di bawah hamparan kafan',
    colorHex: '#CBD5E1',
  },
  {
    id: 'kafan-1',
    order: 2,
    title: 'Kain Kafan Luar Lapis ke-1',
    applicableTo: 'both',
    material: 'Kain katun putih bersih',
    description: 'Lembar pembungkus terluar berukuran lebih panjang sekitar 40–50 cm dari tinggi tubuh jenazah.',
    measurementNote: 'Panjang ±220–240 cm · Lebar ±150 cm',
    colorHex: '#FFFFFF',
  },
  {
    id: 'kafan-2',
    order: 3,
    title: 'Kain Kafan Luar Lapis ke-2',
    applicableTo: 'both',
    material: 'Kain katun putih bersih',
    description: 'Lembar pembungkus kedua yang ditaburi kapur barus dan wewangian di atas lapisan pertama.',
    measurementNote: 'Panjang ±220–240 cm · Lebar ±150 cm',
    colorHex: '#F8FAFC',
  },
  {
    id: 'kafan-3',
    order: 4,
    title: 'Kain Kafan Lapis ke-3 (Laki-laki)',
    applicableTo: 'laki',
    material: 'Kain katun putih bersih',
    description: 'Lapisan ketiga yang langsung bersentuhan dengan tubuh jenazah laki-laki.',
    measurementNote: 'Standar sunnah laki-laki: 3 helai kain putih (HR. Muslim)',
    colorHex: '#F1F5F9',
  },
  {
    id: 'izar',
    order: 4,
    title: 'Kain Basahan / Sarung (Izar)',
    applicableTo: 'perempuan',
    material: 'Kain kafan putih',
    description: 'Dililitkan dari pinggang/pusar hingga ke bawah lutut untuk menutup aurat bagian bawah jenazah perempuan.',
    measurementNote: 'Lembar ke-3 khusus perempuan',
    colorHex: '#F1F5F9',
  },
  {
    id: 'khamish',
    order: 5,
    title: 'Baju Kurung (Khamish)',
    applicableTo: 'perempuan',
    material: 'Kain kafan berlubang leher',
    description: 'Menutupi tubuh bagian atas dari bahu hingga ke paha/betis tanpa dijahit.',
    measurementNote: 'Lembar ke-4 khusus perempuan',
    colorHex: '#E2E8F0',
  },
  {
    id: 'khimar',
    order: 6,
    title: 'Kerudung Kepala (Khimar)',
    applicableTo: 'perempuan',
    material: 'Kain kafan penutup kepala',
    description: 'Menutupi kepala, rambut yang telah dikepang tiga, serta bagian dada atas jenazah perempuan.',
    measurementNote: 'Lembar ke-5 khusus perempuan (Total 5 lapis)',
    colorHex: '#CBD5E1',
  },
];

export const SHROUDING_STEPS: ShroudingStep[] = [
  {
    stepNumber: 1,
    title: 'Membentangkan 7 Tali Pengikat',
    descriptionLaki:
      'Siapkan dan bentangkan 7 utas tali pengikat dari sobekan kain kafan di atas tikar/dipan pada posisi kepala, leher/bahu, dada, pinggang, paha, betis, dan ujung kaki.',
    descriptionPerempuan:
      'Siapkan dan bentangkan 7 utas tali pengikat secara rapi melintang di atas alas sebelum menghamparkan kain kafan.',
    activeLayerIdsLaki: ['tali'],
    activeLayerIdsPerempuan: ['tali'],
  },
  {
    stepNumber: 2,
    title: 'Menghamparkan Lapisan Kain Kafan Utama',
    descriptionLaki:
      'Hamparkan 3 lembar kain kafan putih secara bertumpuk rata di atas tali. Taburkan serbuk kapur barus dan wewangian non-alkohol di setiap lapisannya.',
    descriptionPerempuan:
      'Hamparkan 2 lembar kain kafan luar (lapis 1 dan 2) di atas tali, lalu taburi kapur barus dan wewangian. Di atasnya disiapkan baju kurung (khamish) dan kain basahan (izar).',
    activeLayerIdsLaki: ['tali', 'kafan-1', 'kafan-2', 'kafan-3'],
    activeLayerIdsPerempuan: ['tali', 'kafan-1', 'kafan-2', 'izar', 'khamish'],
    fragranceSprinkled: true,
  },
  {
    stepNumber: 3,
    title: 'Membaringkan Jenazah & Memasang Pakaian Dalam',
    descriptionLaki:
      'Angkat jenazah yang sudah kering dan suci dengan hati-hati, baringkan telentang di atas lapis ke-3 dengan kedua tangan diletakkan di atas dada (bersedekap) atau lurus di samping tubuh.',
    descriptionPerempuan:
      'Baringkan jenazah perempuan di atas kain kafan, pakaikan kain basahan (izar), baju kurung (khamish), serta pasang kerudung (khimar) menutupi kepala dan rambut.',
    activeLayerIdsLaki: ['tali', 'kafan-1', 'kafan-2', 'kafan-3'],
    activeLayerIdsPerempuan: ['tali', 'kafan-1', 'kafan-2', 'izar', 'khamish', 'khimar'],
    fragranceSprinkled: true,
  },
  {
    stepNumber: 4,
    title: 'Memasang Kapas Berwewangian di Anggota Tubuh',
    descriptionLaki:
      'Letakkan kapas yang telah ditaburi kapur barus pada bagian tubuh yang berlubang (mata, hidung, mulut, telinga, dubur/qubul) serta bagian persendian dan anggota sujud (dahi, telapak tangan, lutut, ujung kaki).',
    descriptionPerempuan:
      'Letakkan kapas lembut berwewangian kapur barus pada lubang tubuh (wajah, telinga, kemaluan) serta lipatan persendian dan anggota sujud.',
    activeLayerIdsLaki: ['tali', 'kafan-1', 'kafan-2', 'kafan-3'],
    activeLayerIdsPerempuan: ['tali', 'kafan-1', 'kafan-2', 'izar', 'khamish', 'khimar'],
    fragranceSprinkled: true,
    cottonPlaced: true,
  },
  {
    stepNumber: 5,
    title: 'Melipat Kain Kafan Helai Demi Helai',
    descriptionLaki:
      'Lipat helai kain kafan terdalam terlebih dahulu: sisi kiri dilipat ke kanan, lalu sisi kanan dilipat menumpuk ke kiri agar rapi. Ulangi hingga lapisan ke-1 (terluar).',
    descriptionPerempuan:
      'Setelah izar, khamish, dan khimar terpasang rapi, lipat 2 helai kain kafan luar dari sisi kiri ke kanan lalu sisi kanan ke kiri secara bergantian.',
    activeLayerIdsLaki: ['tali', 'kafan-1', 'kafan-2', 'kafan-3'],
    activeLayerIdsPerempuan: ['tali', 'kafan-1', 'kafan-2', 'izar', 'khamish', 'khimar'],
    fragranceSprinkled: true,
    cottonPlaced: true,
    isFolded: true,
  },
  {
    stepNumber: 6,
    title: 'Mengikat 7 Tali dengan Simpul di Sisi Kiri',
    descriptionLaki:
      'Ikat ketujuh tali pengikat menggunakan simpul hidup (mudah dibuka) di sebelah kiri tubuh jenazah. Sisa kain di ujung kepala dan kaki dikumpulkan lalu diikat rapi.',
    descriptionPerempuan:
      'Ikat ketujuh tali pengikat dengan simpul hidup di sisi kiri tubuh agar memudahkan pembukaan tali wajah ketika jenazah dimiringkan menghadap kiblat di liang lahat.',
    activeLayerIdsLaki: ['tali', 'kafan-1', 'kafan-2', 'kafan-3'],
    activeLayerIdsPerempuan: ['tali', 'kafan-1', 'kafan-2', 'izar', 'khamish', 'khimar'],
    fragranceSprinkled: true,
    cottonPlaced: true,
    isFolded: true,
    isTied: true,
  },
];

export const PRAYER_TAKBIR_STEPS: PrayerTakbirStep[] = [
  {
    takbirNumber: 1,
    label: 'Takbir Pertama',
    title: 'Takbiratul Ihram & Membaca Surah Al-Fatihah',
    postureNote: 'Berdiri menghadap kiblat, angkat kedua tangan sejajar telinga/bahu saat takbir, lalu bersedekap membaca Al-Fatihah dengan suara sirr (pelan).',
    arabicLaki:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مَالِكِ يَوْمِ الدِّيْنِ ۝ اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۝ اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ',
    arabicPerempuan:
      'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مَالِكِ يَوْمِ الدِّيْنِ ۝ اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۝ اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ',
    latinLaki:
      'Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an‘amta ‘alaihim gairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn.',
    latinPerempuan:
      'Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an‘amta ‘alaihim gairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn.',
    translationLaki:
      'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam... (hingga akhir Surah Al-Fatihah).',
    translationPerempuan:
      'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam... (hingga akhir Surah Al-Fatihah).',
    dalilNote: 'Tidak disyariatkan membaca doa iftitah dan surat pendek setelah Al-Fatihah (HR. Bukhari).',
  },
  {
    takbirNumber: 2,
    label: 'Takbir Kedua',
    title: 'Membaca Shalawat Nabi Muhammad SAW',
    postureNote: 'Mengucapkan "Allāhu Akbar" (disunnahkan mengangkat kedua tangan), kembali bersedekap dan membaca shalawat.',
    arabicLaki:
      'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ، وَبَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ، فِي الْعَالَمِيْنَ إِنَّكَ حَمِيْدٌ مَجِيْدٌ',
    arabicPerempuan:
      'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ، وَبَارِكْ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ، فِي الْعَالَمِيْنَ إِنَّكَ حَمِيْدٌ مَجِيْدٌ',
    latinLaki:
      'Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallaita ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm. Wa bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, fil-‘ālamīna innaka ḥamīdum majīd.',
    latinPerempuan:
      'Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallaita ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm. Wa bārik ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā bārakta ‘alā Ibrāhīma wa ‘alā āli Ibrāhīm, fil-‘ālamīna innaka ḥamīdum majīd.',
    translationLaki:
      'Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana Engkau limpahkan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.',
    translationPerempuan:
      'Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarga Nabi Muhammad, sebagaimana Engkau limpahkan kepada Nabi Ibrahim dan keluarganya. Sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.',
    dalilNote: 'Minimal membaca "Allāhumma ṣalli ‘alā Muḥammad", lebih utama menyempurnakan dengan Shalawat Ibrahimiyah.',
  },
  {
    takbirNumber: 3,
    label: 'Takbir Ketiga',
    title: 'Doa Khusus Memohonkan Ampunan bagi Jenazah',
    postureNote: 'Mengucapkan "Allāhu Akbar", bersedekap, lalu membaca doa untuk jenazah dengan menyesuaikan kata ganti (dhamir) laki-laki (-hu) atau perempuan (-hā).',
    arabicLaki:
      'اَللّٰهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مَدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ',
    arabicPerempuan:
      'اَللّٰهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مَدْخَلَهَا، وَاغْسِلْهَا بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهَا مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ',
    latinLaki:
      'Allāhummaghfir lahu warḥamhu wa ‘āfihi wa‘fu ‘anhu, wa akrim nuzulahu, wa wassi‘ madkhalahu, waghsilhu bil-mā’i waṡ-ṡalji wal-barad, wa naqqihi minal-khaṭāyā kamā yunaqqaṡ-ṡaubul-abyaḍu minad-danas.',
    latinPerempuan:
      'Allāhummaghfir lahā warḥamhā wa ‘āfihā wa‘fu ‘anhā, wa akrim nuzulahā, wa wassi‘ madkhalahā, waghsilhā bil-mā’i waṡ-ṡalji wal-barad, wa naqqihā minal-khaṭāyā kamā yunaqqaṡ-ṡaubul-abyaḍu minad-danas.',
    translationLaki:
      'Ya Allah, ampunilah dia (laki-laki), rahmatilah dia, selamatkanlah dia, maafkanlah kesalahannya, muliakanlah tempat tinggalnya, luaskanlah kuburnya, mandikanlah ia dengan air, salju, dan embun, serta bersihkanlah ia dari segala dosa sebagaimana kain putih dibersihkan dari kotoran.',
    translationPerempuan:
      'Ya Allah, ampunilah dia (perempuan), rahmatilah dia, selamatkanlah dia, maafkanlah kesalahannya, muliakanlah tempat tinggalnya, luaskanlah kuburnya, mandikanlah ia dengan air, salju, dan embun, serta bersihkanlah ia dari segala dosa sebagaimana kain putih dibersihkan dari kotoran.',
    dalilNote: 'Doa shahih riwayat Imam Muslim (HR. Muslim no. 963).',
  },
  {
    takbirNumber: 4,
    label: 'Takbir Keempat & Salam',
    title: 'Doa Penutup & Salam ke Kanan dan Kiri',
    postureNote: 'Mengucapkan "Allāhu Akbar", membaca doa penutup sejenak, lalu menoleh ke kanan dan ke kiri sambil mengucapkan salam dalam posisi tetap berdiri.',
    arabicLaki:
      'اَللّٰهُمَّ لَا تَحْرِمْنَا أَجْرَهُ وَلَا تَفْتِنَّا بَعْدَهُ وَاغْفِرْ لَنَا وَلَهُ ۝ السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ',
    arabicPerempuan:
      'اَللّٰهُمَّ لَا تَحْرِمْنَا أَجْرَهَا وَلَا تَفْتِنَّا بَعْدَهَا وَاغْفِرْ لَنَا وَلَهَا ۝ السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ',
    latinLaki:
      'Allāhumma lā taḥrimnā ajrahu wa lā taftinnā ba‘dahu waghfir lanā wa lah. (Salam: Assalāmu ‘alaikum wa raḥmatullāhi wa barakātuh).',
    latinPerempuan:
      'Allāhumma lā taḥrimnā ajrahā wa lā taftinnā ba‘dahā waghfir lanā wa lahā. (Salam: Assalāmu ‘alaikum wa raḥmatullāhi wa barakātuh).',
    translationLaki:
      'Ya Allah, janganlah Engkau halangi kami dari pahalanya, janganlah Engkau beri kami fitnah sepeninggalnya, dan ampunilah kami serta dia. Keselamatan, rahmat, dan berkah Allah semoga tercurah atas kalian.',
    translationPerempuan:
      'Ya Allah, janganlah Engkau halangi kami dari pahalanya, janganlah Engkau beri kami fitnah sepeninggalnya, dan ampunilah kami serta dia. Keselamatan, rahmat, dan berkah Allah semoga tercurah atas kalian.',
    dalilNote: 'Shalat jenazah tidak memiliki ruku’, i’tidal, sujud, maupun duduk tasyahud (HR. Abu Dawud & Ibnu Majah).',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Hukum & Adab',
    question: 'Apa hukum merawat jenazah seorang muslim (memandikan, mengafani, menyolatkan, dan menguburkan) bagi kaum muslimin yang masih hidup?',
    options: [
      'Fardhu ‘Ain bagi setiap individu muslim di seluruh dunia',
      'Fardhu Kifayah yang gugur jika sudah dilaksanakan sebagian muslim',
      'Sunnah Muakkadah yang dianjurkan hanya untuk kerabat dekat',
      'Mubah sesuai kesiapan keluarga yang ditinggalkan',
    ],
    correctIndex: 1,
    explanation: 'Merawat jenazah muslim hukumnya Fardhu Kifayah: wajib atas umat Islam secara kolektif, dan kewajibannya gugur apabila telah ditunaikan oleh sebagian kaum muslimin di lingkungan tersebut.',
  },
  {
    id: 'q2',
    topic: 'Memandikan',
    question: 'Ketika mewudhukan jenazah sebelum disiram secara menyeluruh, bagaimana cara membersihkan bagian mulut dan lubang hidung jenazah?',
    options: [
      'Mengucurkan air langsung dengan gayung ke mulut dan hidung',
      'Melewatkan bagian wajah agar tidak terkena air',
      'Menggunakan kain basah lembut yang dililitkan di jari tanpa memasukkan air',
      'Menggunakan semprotan air bertekanan sedang',
    ],
    correctIndex: 2,
    explanation: 'Untuk jenazah tidak disyariatkan berkumur atau memasukkan air ke hidung secara langsung agar air tidak masuk ke rongga dalam; cukup diusap lembut dengan kain basah di jari.',
  },
  {
    id: 'q3',
    topic: 'Memandikan',
    question: 'Pada tahap akhir memandikan jenazah, campuran apakah yang disunnahkan untuk dilarutkan ke dalam air bilasan terakhir?',
    options: [
      'Kapur barus (kafur)',
      'Garam dapur kasar',
      'Minyak zaitun pekat',
      'Air mawar bercampur alkohol',
    ],
    correctIndex: 0,
    explanation: 'Rasulullah SAW memerintahkan saat memandikan jenazah putrinya agar siraman terakhir dicampur dengan kafur (kapur barus) sebagai wewangian dan penjaga kebersihan jasad (HR. Bukhari & Muslim).',
  },
  {
    id: 'q4',
    topic: 'Memandikan',
    question: 'Bagaimana perlakuan yang disunnahkan terhadap rambut jenazah perempuan yang panjang setelah dibersihkan dengan air daun bidara?',
    options: [
      'Dipotong pendek agar mudah dibungkus kain kafan',
      'Dibiarkan terurai ke depan dada',
      'Dikepang menjadi tiga bagian dan diletakkan di belakang punggung',
      'Diikat satu ke atas seperti sanggul',
    ],
    correctIndex: 2,
    explanation: 'Berdasarkan hadits shahih dari Ummu ‘Athiyyah RA (HR. Bukhari & Muslim), rambut jenazah perempuan dikepang tiga bagian lalu diletakkan di belakang kepala/punggungnya.',
  },
  {
    id: 'q5',
    topic: 'Mengafani',
    question: 'Berapakah jumlah lapisan kain kafan putih yang disunnahkan untuk jenazah laki-laki dan jenazah perempuan?',
    options: [
      'Laki-laki 2 lapis · Perempuan 3 lapis',
      'Laki-laki 3 lapis · Perempuan 5 lapis',
      'Laki-laki 5 lapis · Perempuan 7 lapis',
      'Keduanya sama-sama wajib 4 lapis',
    ],
    correctIndex: 1,
    explanation: 'Sesuai sunnah, jenazah laki-laki dikafani dengan 3 helai kain putih bersih, sedangkan jenazah perempuan dengan 5 helai (kain basahan/izar, baju kurung/khamish, kerudung/khimar, dan 2 kain kafan luar).',
  },
  {
    id: 'q6',
    topic: 'Mengafani',
    question: 'Di sisi manakah simpul tali pengikat kain kafan sebaiknya diletakkan ketika selesai mengafani?',
    options: [
      'Tepat di bagian tengah dada dan perut jenazah',
      'Di sisi kanan tubuh jenazah',
      'Di sisi kiri tubuh jenazah dengan ikatan simpul hidup',
      'Di bagian bawah punggung jenazah',
    ],
    correctIndex: 2,
    explanation: 'Simpul tali diletakkan di sisi kiri dengan ikatan simpul hidup agar mudah dibuka kembali oleh petugas ketika jenazah dimiringkan ke kanan menghadap kiblat di liang lahat.',
  },
  {
    id: 'q7',
    topic: 'Menyolatkan',
    question: 'Jika jenazah yang disholatkan adalah seorang perempuan, di bagian manakah imam berdiri menghadap kiblat?',
    options: [
      'Sejajar dengan kepala jenazah',
      'Sejajar dengan bagian tengah tubuh (perut/pinggul) jenazah',
      'Sejajar dengan ujung kaki jenazah',
      'Di sebelah kiri keranda menghadap ke selatan',
    ],
    correctIndex: 1,
    explanation: 'Menurut sunnah (HR. Abu Dawud & Tirmidzi), untuk jenazah perempuan imam berdiri sejajar bagian tengah tubuh (perut/pinggul), sedangkan untuk jenazah laki-laki imam berdiri sejajar bagian kepala.',
  },
  {
    id: 'q8',
    topic: 'Menyolatkan',
    question: 'Apa bacaan utama yang dibaca setelah takbir kedua pada shalat jenazah?',
    options: [
      'Surah Al-Fatihah',
      'Doa Iftitah',
      'Shalawat kepada Nabi Muhammad SAW',
      'Doa khusus ampunan untuk jenazah',
    ],
    correctIndex: 2,
    explanation: 'Urutan bacaan shalat jenazah: Takbir 1 membaca Al-Fatihah, Takbir 2 membaca Shalawat Nabi, Takbir 3 membaca Doa bagi jenazah, dan Takbir 4 membaca doa penutup sebelum salam.',
  },
  {
    id: 'q9',
    topic: 'Menyolatkan',
    question: 'Manakah potongan doa takbir ketiga yang tepat apabila jenazah yang disholatkan berjenis kelamin perempuan?',
    options: [
      'Allāhummaghfir lahu warḥamhu wa ‘āfihi wa‘fu ‘anhu',
      'Allāhummaghfir lahā warḥamhā wa ‘āfihā wa‘fu ‘anhā',
      'Allāhummaghfir lahum warḥamhum wa ‘āfihim',
      'Allāhumma lā taḥrimnā ajrahu wa lā taftinnā ba‘dah',
    ],
    correctIndex: 1,
    explanation: 'Untuk jenazah perempuan tunggal, kata ganti (dhamir) yang digunakan adalah -hā (لَهَا / وَارْحَمْهَا / وَعَافِهَا / عَنْهَا), sedangkan untuk laki-laki tunggal menggunakan -hu.',
  },
  {
    id: 'q10',
    topic: 'Hukum & Adab',
    question: 'Jika seseorang meninggal dunia saat memandikan jenazah ditemukan aib atau cacat fisik pada tubuh jenazah, apa sikap yang wajib dilakukan petugas?',
    options: [
      'Menceritakan kepada tetangga sebagai pelajaran hidup',
      'Mendokumentasikan kondisi tersebut untuk arsip keluarga',
      'Menjaga kerahasiaan dan tidak menceritakannya kepada siapa pun',
      'Menghentikan proses pemandian dan menyerahkan ke orang lain',
    ],
    correctIndex: 2,
    explanation: 'Menjaga kehormatan dan menutupi aib jenazah adalah kewajiban moral dan syariat bagi pemandi jenazah (HR. Hakim: barang siapa memandikan mayit lalu menutupi aibnya, Allah mengampuninya 40 kali).',
  },
];
