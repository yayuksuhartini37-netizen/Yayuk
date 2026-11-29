import {
  EvalQuestion,
  MaterialTopic,
  SequenceGameLevel,
  SimActivityId,
  SimStepData,
  StemPillar,
} from '../types/mpi';

export const LEARNING_OBJECTIVES: string[] = [
  'Menjelaskan pengertian dan hukum merawat jenazah (Fardhu Kifayah) sesuai ajaran Islam.',
  'Mengidentifikasi empat kewajiban umat Islam terhadap jenazah secara runtut.',
  'Menjelaskan tata cara memandikan jenazah dengan menjaga adab, kesucian, dan aurat.',
  'Menjelaskan tata cara mengafani jenazah laki-laki dan perempuan beserta perlengkapannya.',
  'Menjelaskan tata cara menyalatkan jenazah, posisi imam, niat, serta bacaan empat takbir.',
  'Menjelaskan tata cara menguburkan jenazah sesuai sunnah (orientasi kiblat dan liang lahat).',
  'Mengurutkan prosedur perawatan jenazah secara tepat melalui pendekatan rekayasa prosedur.',
  'Menunjukkan sikap tanggung jawab, kepedulian sosial, gotong royong, dan menghormati sesama.',
];

export const STEM_PILLARS: StemPillar[] = [
  {
    letter: 'S',
    title: 'Science (Sains)',
    subtitle: 'Prinsip Kebersihan, Sanitasi & Bahan Alami',
    description:
      'Memahami alasan ilmiah di balik penggunaan air bersih mengalir, sarung tangan pelindung petugas, ekstrak daun bidara (sidr) sebagai pembersih alami lembut, dan kapur barus (kamper) sebagai antiseptik sekaligus pengharum jasad serta pengeringan total agar kain kafan tidak lembap.',
    exampleInTopic:
      'Penggunaan daun bidara & kapur barus serta pengeringan tubuh sebelum pengafanan menjaga kebersihan dan kehormatan jasad.',
  },
  {
    letter: 'T',
    title: 'Technology (Teknologi)',
    subtitle: 'Simulasi 3D WebGL & Media Pembelajaran Digital',
    description:
      'Memanfaatkan simulasi 3D interaktif, kontrol kamera 360°, umpan balik audio sintetis, dan pelacakan progres belajar digital untuk mempraktikkan urutan perawatan jenazah secara aman, santun, dan berulang.',
    exampleInTopic:
      'Eksplorasi model 3D dipan pemandian, susunan lapisan kafan, shaf shalat jenazah, dan penampang liang lahat.',
  },
  {
    letter: 'E',
    title: 'Engineering (Rekayasa Prosedur)',
    subtitle: 'Urutan Operasional & Desain Konstruksi',
    description:
      'Menyusun alur kerja standar operasional (SOP) secara sistematis dari memandikan hingga menguburkan, merancang ikatan 7 simpul hidup di sisi kiri agar mudah dilepas, serta memahami struktur liang lahat menghadap kiblat.',
    exampleInTopic:
      'Desain lipatan kafan kiri-ke-kanan, peletakan simpul hidup di sisi kiri, dan kemiringan dipan pemandian.',
  },
  {
    letter: 'M',
    title: 'Mathematics (Matematika)',
    subtitle: 'Hitungan Sunnah, Pengukuran & Geometri Ruang',
    description:
      'Menerapkan konsep bilangan ganjil (siraman 3, 5, atau 7 kali; 7 tali pengikat), jumlah lapisan kain kafan (3 lapis laki-laki vs 5 lapis perempuan), rumus pengukuran panjang kain kafan (Tinggi Badan + 40–50 cm), serta 4 takbir dan minimal 3 shaf.',
    exampleInTopic:
      'Kalkulator kebutuhan panjang kain kafan berdasarkan tinggi badan jenazah serta rasio 3 lapis vs 5 lapis.',
  },
];

export const APERSEPSI_PROMPTS = [
  {
    id: 'ap1',
    scenario:
      'Suatu pagi di lingkungan tempat tinggalmu, terdengar kabar seorang warga muslim wafat. Para tetangga segera berkumpul untuk takziyah, menyiapkan air bersih, kain putih, dan keperluan pemakaman.',
    question:
      'Jika seluruh warga di desa tersebut berdiam diri dan tidak ada seorang pun yang mengurus jenazah tersebut, bagaimana hukumnya dalam syariat Islam?',
    options: [
      'Tidak apa-apa karena bukan kewajiban tetangga',
      'Semua warga yang mampu menanggung dosa karena Fardhu Kifayah tidak terlaksana',
      'Hanya menjadi tanggung jawab ketua RT setempat saja',
    ],
    correctIndex: 1,
    insight:
      'Tepat. Merawat jenazah muslim hukumnya Fardhu Kifayah—kewajiban bersama umat Islam di wilayah tersebut. Bila sebagian sudah melaksanakannya dengan baik, gugurlah dosa bagi yang lain.',
  },
  {
    id: 'ap2',
    scenario:
      'Saat mengafani jenazah, petugas menaburkan kapur barus dan mengikat tali kain kafan dengan simpul hidup tepat di sisi kiri tubuh jenazah.',
    question:
      'Dari sudut pandang Sains dan Rekayasa Prosedur (STEM), mengapa pengeringan tubuh, kapur barus, dan simpul hidup sisi kiri sangat penting?',
    options: [
      'Agar terlihat rapi saja tanpa fungsi praktis',
      'Menjaga higienitas/keharuman jasad dan memudahkan pelepasan ikatan saat jenazah dimiringkan ke kanan menghadap kiblat',
      'Supaya kain kafan lebih berat saat diangkat',
    ],
    correctIndex: 1,
    insight:
      'Benar! Syariat Islam selaras dengan prinsip kebersihan dan kepraktisan teknik: jasad tetap bersih/harum dan ikatan di sisi kiri mudah dibuka ketika jenazah menghadap kiblat (ke kanan) di liang lahat.',
  },
];

export const MATERIAL_TOPICS: MaterialTopic[] = [
  {
    id: 'hukum',
    number: '01',
    title: 'Pengertian, Hukum, dan Adab Saat Terjadi Kematian',
    law: 'Fardhu Kifayah',
    summary:
      'Merawat jenazah adalah kewajiban kolektif (Fardhu Kifayah) kaum muslimin terhadap saudaranya yang meninggal dunia, meliputi memandikan, mengafani, menyalatkan, dan menguburkan.',
    keyPoints: [
      'Segera memejamkan mata jenazah dan mendoakannya dengan kalimat yang baik.',
      'Melemaskan persendian secara perlahan dan menutup seluruh tubuh dengan kain bersih.',
      'Menyegerakan pengurusan jenazah serta melunasi utang-utang yang masih tertinggal.',
      'Kewajiban keluarga/masyarakat menjaga kehormatan dan menutup aib jenazah.',
    ],
    dalilArabic: 'كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ',
    dalilLatin: 'Kullu nafsin dzā’iqatul-maut',
    dalilTranslation: 'Setiap yang bernyawa pasti akan merasakan mati.',
    dalilSource: 'QS. Ali ‘Imran [3]: 185',
    scholarlyNote:
      'Pengecualian Fardhu Kifayah berlaku bagi syuhada yang gugur di medan perang membela agama: menurut mayoritas ulama (Jumhur), jasadnya tidak dimandikan dan dikafani dengan pakaiannya saat gugur.',
    stemTieIn: {
      pillar: 'Engineering · Manajemen Alur',
      detail: 'Menyegerakan dan membagi tugas tim secara terstruktur mencegah keterlambatan dan menjaga kondisi jasad.',
    },
  },
  {
    id: 'memandikan',
    number: '02',
    title: 'Tata Cara Memandikan Jenazah',
    law: 'Wajib (Fardhu Kifayah)',
    summary:
      'Membersihkan jasad jenazah muslim menggunakan air suci dan menyucikan di tempat tertutup dengan tetap menjaga aurat serta kehormatan jenazah.',
    keyPoints: [
      'Syarat jenazah dimandikan: beragama Islam, didapati tubuhnya (walau sebagian), bukan mati syahid perang.',
      'Petugas memandikan: laki-laki untuk jenazah laki-laki, perempuan untuk jenazah perempuan (atau pasangan suami/istri serta mahram).',
      'Urutan pokok: menutup aurat dengan kain basahan, niat & basmalah, istinja’ (menekan perut lembut), mewudhukan (membersihkan mulut/hidung memakai kain basah di jari), membasuh kepala dengan air bidara/sabun, menyiram sisi kanan lalu kiri sebanyak hitungan ganjil (3/5/7x), bilasan akhir dengan air kapur barus, lalu dikeringkan handuk.',
      'Untuk jenazah perempuan berambut panjang, rambut dikepang tiga dan diletakkan di belakang (HR. Bukhari & Muslim).',
    ],
    dalilArabic:
      'اغْسِلْنَهَا ثَلَاثًا أَوْ خَمْسًا أَوْ أَكْثَرَ مِنْ ذٰلِكَ بِمَاءٍ وَسِدْرٍ وَاجْعَلْنَ فِي الْآخِرَةِ كَافُورًا',
    dalilLatin:
      'Ighsilnāhā tsalātsan au khamsan au aktsara min dzālika bimā’in wa sidrin waj‘alna fil-ākhirati kāfūrā',
    dalilTranslation:
      'Mandikanlah ia tiga kali, lima kali, atau lebih dari itu dengan air dan daun bidara, dan jadikanlah pada siraman terakhir kapur barus (kafur).',
    dalilSource: 'HR. Bukhari & Muslim (Hadits Ummu ‘Athiyyah RA)',
    scholarlyNote:
      'Sebagian ulama mewajibkan wudhu sebelum mandi menyeluruh, sementara sebagian memandangnya sunnah muakkadah; keduanya sama-sama diamalkan secara tertib dalam praktik masyarakat Indonesia.',
    stemTieIn: {
      pillar: 'Science & Math · Higienitas & Hitungan Ganjil',
      detail: 'Sarung tangan mencegah kontaminasi, daun bidara mengandung saponin pembersih alami, kapur barus mengharumkan, dan hitungan siraman minimal 3 (ganjil).',
    },
  },
  {
    id: 'mengafani',
    number: '03',
    title: 'Tata Cara Mengafani Jenazah',
    law: 'Wajib (Fardhu Kifayah)',
    summary:
      'Membungkus seluruh tubuh jenazah yang telah suci dan kering dengan kain putih bersih tanpa berlebihan, minimal satu lapis penutup seluruh badan dan disunnahkan 3 lapis (laki-laki) atau 5 lapis (perempuan).',
    keyPoints: [
      'Syarat kain kafan: suci, bersih, menutup seluruh tubuh, disunnahkan berwarna putih polos (HR. Abu Dawud & Tirmidzi).',
      'Jenazah laki-laki: disunnahkan 3 helai kain putih yang dibentangkan berlapis.',
      'Jenazah perempuan: disunnahkan 5 helai (kain basahan/izar, baju kurung/khamish, kerudung/khimar, dan 2 helai kain luar).',
      'Urutan mengafani: bentangkan 7 tali pengikat, hamparkan lapis kain & taburi wewangian/kapur barus, baringkan jenazah, beri kapas pada lubang tubuh & anggota sujud, lipat kiri ke kanan lalu kanan ke kiri, dan ikat 7 simpul hidup di sisi kiri tubuh.',
    ],
    dalilArabic:
      'كَفِّنُوا مَوْتَاكُمْ فِي ثِيَابٍ بِيْضٍ',
    dalilLatin: 'Kaffinū mautākum fī tsiyābin bīḍ',
    dalilTranslation: 'Kafanilah orang-orang yang meninggal di antara kalian dengan kain berwarna putih.',
    dalilSource: 'HR. Abu Dawud & Tirmidzi',
    scholarlyNote:
      'Kewajiban minimal mengafani adalah satu lapis kain yang menutup seluruh aurat/tubuh; jumlah 3 lapis (laki-laki) dan 5 lapis (perempuan) merupakan kesempurnaan sunnah.',
    stemTieIn: {
      pillar: 'Math & Engineering · Rumus Ukuran & Simpul Kiri',
      detail: 'Panjang kain = Tinggi badan + 40–50 cm untuk lipatan ujung kepala & kaki. 7 simpul diikat dengan simpul hidup di sisi kiri.',
    },
  },
  {
    id: 'menyolatkan',
    number: '04',
    title: 'Tata Cara Menyalatkan Jenazah',
    law: 'Wajib (Fardhu Kifayah)',
    summary:
      'Shalat khusus empat kali takbir dalam keadaan berdiri tanpa ruku’ dan sujud untuk mendoakan ampunan dan rahmat Allah SWT bagi jenazah.',
    keyPoints: [
      'Syarat sah: suci dari hadats & najis, menutup aurat, menghadap kiblat, jenazah sudah dimandikan dan dikafani.',
      'Posisi Imam: sejajar kepala jika jenazah laki-laki; sejajar bagian tengah tubuh (perut/pinggul) jika jenazah perempuan.',
      'Rukun 4 Takbir: Takbir 1 (Al-Fatihah), Takbir 2 (Shalawat Nabi), Takbir 3 (Doa ampunan jenazah: -hu untuk laki-laki / -hā untuk perempuan), Takbir 4 (Doa penutup) lalu Salam ke kanan dan kiri.',
      'Disunnahkan berjamaah membentuk minimal 3 shaf yang lurus dan rapat.',
    ],
    dalilArabic:
      'صَلُّوا عَلَى صَاحِبِكُمْ',
    dalilLatin: 'Ṣallū ‘alā ṣāḥibikum',
    dalilTranslation: 'Shalatkanlah saudara (teman) kalian ini.',
    dalilSource: 'HR. Bukhari & Muslim',
    scholarlyNote:
      'Terkait mengangkat tangan pada takbir ke-2, ke-3, dan ke-4: Mazhab Syafi’i dan Hanbali mensunnahkan mengangkat tangan di setiap takbir, sedangkan sebagian ulama lain hanya pada takbir pertama. Keduanya sah dan diterima.',
    stemTieIn: {
      pillar: 'Math & Geometry · Orientasi Ruang',
      detail: 'Geometri barisan shaf menghadap kiblat dengan titik acuan sejajar kepala (laki-laki) atau titik tengah tubuh (perempuan).',
    },
  },
  {
    id: 'menguburkan',
    number: '05',
    title: 'Tata Cara Menguburkan Jenazah',
    law: 'Wajib (Fardhu Kifayah)',
    summary:
      'Menghantarkan dan meletakkan jenazah ke dalam liang kubur (diutamakan liang lahat pada tanah yang keras) menghadap kiblat, lalu menutupnya dengan tanah secara rapi.',
    keyPoints: [
      'Lubang kubur digali cukup dalam (sekitar setinggi orang berdiri melambaikan tangan / ±1,5–2 meter) agar aman dan menjaga kehormatan jenazah.',
      'Jenazah diturunkan dari arah kaki kubur dengan membaca "Bismillāhi wa ‘alā millati Rasūlillāh".',
      'Tubuh jenazah dibaringkan miring ke kanan menghadap kiblat, 7 tali simpul kafan (terutama di bagian wajah) dilepas agar pipi/bagian kanan menempel ke bantalan tanah.',
      'Setelah ditutup papan/kayu dan ditimbun tanah, gundukan kubur ditinggikan sekitar sejengkal sebagai penanda, lalu jamaah mendoakan keteguhan bagi jenazah.',
    ],
    dalilArabic:
      'بِسْمِ اللّٰهِ وَعَلَى مِلَّةِ رَسُولِ اللّٰهِ',
    dalilLatin: 'Bismillāhi wa ‘alā millati Rasūlillāh',
    dalilTranslation: 'Dengan nama Allah dan di atas agama (sunnah) Rasulullah.',
    dalilSource: 'HR. Abu Dawud & Tirmidzi',
    scholarlyNote:
      'Liang lahat (ceruk di dinding kubur sisi kiblat) diutamakan bila struktur tanah keras dan tidak mudah longsor; apabila tanah gembur/berair, diperbolehkan menggunakan liang syaq (ceruk di tengah dasar kubur).',
    stemTieIn: {
      pillar: 'Engineering & Science · Struktur Tanah',
      detail: 'Pemilihan liang lahat vs syaq disesuaikan dengan mekanika tanah (keras vs gembur) serta kedalaman higienis ±1,5–2 m.',
    },
  },
];

export const SIM_ACTIVITIES: {
  id: SimActivityId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
}[] = [
  {
    id: 'pengenalan',
    number: '01',
    title: 'Aktivitas 1: Mengenal Perlengkapan 3D',
    shortTitle: '1. Perlengkapan',
    subtitle: 'Eksplorasi objek 3D perlengkapan pemandian & pengafanan secara interaktif',
  },
  {
    id: 'memandikan',
    number: '02',
    title: 'Aktivitas 2: Simulasi Memandikan',
    shortTitle: '2. Memandikan',
    subtitle: '7 langkah memandikan jenazah di ruang tertutup dengan menjaga aurat',
  },
  {
    id: 'mengafani',
    number: '03',
    title: 'Aktivitas 3: Simulasi Mengafani',
    shortTitle: '3. Mengafani',
    subtitle: 'Menyusun 7 tali, 3/5 lapis kain kafan, kapas, lipatan & simpul kiri',
  },
  {
    id: 'menyolatkan',
    number: '04',
    title: 'Aktivitas 4: Simulasi Shalat Jenazah',
    shortTitle: '4. Menyolatkan',
    subtitle: 'Denah posisi Imam 3D, niat dinamis, dan panduan 4 takbir',
  },
  {
    id: 'menguburkan',
    number: '05',
    title: 'Aktivitas 5: Simulasi Menguburkan',
    shortTitle: '5. Menguburkan',
    subtitle: 'Penurunan ke liang lahat, orientasi kiblat, dan pelepasan tali simpul',
  },
];

export const SIM_STEPS_BY_ACTIVITY: Record<SimActivityId, SimStepData[]> = {
  pengenalan: [
    {
      step: 1,
      title: 'Kendi Air Bersih, Daun Bidara & Kapur Barus',
      summaryLaki:
        'Air suci menyucikan (air mutlak) disiapkan untuk membersihkan jasad, dicampur daun bidara (sidr) sebagai pembersih lembut, dan kapur barus (kafur) pada bilasan akhir.',
      summaryPerempuan:
        'Air suci menyucikan (air mutlak) disiapkan bersama daun bidara (sidr) untuk membersihkan tubuh & rambut, serta kapur barus untuk bilasan terakhir.',
      stemNote: 'Science: Daun bidara mengandung senyawa saponin alami yang lembut membersihkan tanpa iritasi.',
      cameraPreset: 'overview',
    },
    {
      step: 2,
      title: 'Kain Kafan Putih, 7 Tali Pengikat & Kapas',
      summaryLaki:
        'Disiapkan 3 helai kain putih bersih untuk jenazah laki-laki, 7 utas tali pengikat, kapas lembut, dan wewangian non-alkohol (hanuth).',
      summaryPerempuan:
        'Disiapkan 5 helai kain putih bersih untuk jenazah perempuan (izar, khamish, khimar, dan 2 kain luar), 7 utas tali pengikat, kapas, dan wewangian.',
      stemNote: 'Mathematics: Panjang kain = Tinggi Badan + 40–50 cm agar menutup ujung kepala dan kaki.',
      cameraPreset: 'closeup',
    },
    {
      step: 3,
      title: 'Kesiapan Ruang Shalat & Arah Kiblat',
      summaryLaki:
        'Setelah suci dan dikafani, jenazah ditempatkan di depan jamaah menghadap kiblat untuk dishalatkan 4 takbir tanpa ruku’ dan sujud.',
      summaryPerempuan:
        'Setelah suci dan dikafani, jenazah perempuan diletakkan di depan imam dan makmum untuk dishalatkan dengan posisi imam sejajar bagian tengah tubuh.',
      stemNote: 'Engineering: Tata letak shaf lurus menghadap kiblat memaksimalkan ruang dan ketertiban jamaah.',
      cameraPreset: 'side',
    },
  ],
  memandikan: [
    {
      step: 1,
      title: 'Menutup Ruang Tabir & Menjaga Aurat Jenazah',
      summaryLaki:
        'Jenazah ditempatkan di dipan ruang tertutup. Pakaian dilepas perlahan di balik kain penutup aurat (dari pusar hingga lutut selalu tertutup kain basahan).',
      summaryPerempuan:
        'Jenazah ditempatkan di ruang tertutup khusus petugas perempuan. Pakaian dilepas di bawah kain penutup lebar dari dada hingga mata kaki.',
      stemNote: 'Engineering & Adab: Kemiringan dipan membuat air limbah mengalir langsung ke saluran pembuangan.',
      cameraPreset: 'overview',
    },
    {
      step: 2,
      title: 'Membaca Basmalah & Niat Memandikan',
      summaryLaki:
        'Petugas laki-laki berniat menunaikan fardhu kifayah memandikan jenazah laki-laki karena Allah Ta’ala sebelum mengalirkan air.',
      summaryPerempuan:
        'Petugas perempuan berniat menunaikan fardhu kifayah memandikan jenazah perempuan karena Allah Ta’ala sebelum mengalirkan air.',
      arabic: 'نَوَيْتُ الْغُسْلَ أَدَاءً عَنْ هٰذَا الْمَيِّتِ لِلّٰهِ تَعَالَى',
      latin: 'Nawaitul ghusla adā’an ‘an hādzal mayyiti / hādzihil mayyitati lillāhi ta‘ālā',
      translation: 'Saya niat memandikan untuk menunaikan kewajiban atas jenazah ini karena Allah Ta’ala.',
      stemNote: 'Science: Petugas memakai sarung tangan pelindung sebelum menyentuh jasad.',
      cameraPreset: 'closeup',
    },
    {
      step: 3,
      title: 'Istinja’ & Menekan Perut Secara Lembut',
      summaryLaki:
        'Kepala sedikit ditinggikan, perut diurut halus ke bawah agar sisa kotoran keluar, lalu dibersihkan memakai sarung tangan tanpa membuka aurat.',
      summaryPerempuan:
        'Kepala sedikit ditinggikan, perut ditekan perlahan untuk mengeluarkan sisa kotoran, lalu dibersihkan dari balik kain penutup aurat.',
      stemNote: 'Science: Posisi kepala lebih tinggi mencegah aliran balik cairan ke rongga pernapasan atas.',
      cameraPreset: 'side',
    },
    {
      step: 4,
      title: 'Mewudhukan Jenazah',
      summaryLaki:
        'Jenazah diwudhukan seperti wudhu shalat. Mulut dan lubang hidung dibersihkan memakai kain basah yang dililit di jari tanpa mengucurkan air langsung.',
      summaryPerempuan:
        'Jenazah perempuan diwudhukan dengan urutan tertib; rongga mulut dan hidung cukup diusap kain basah lembut di jari petugas.',
      arabic: 'نَوَيْتُ الْوُضُوءَ لِهٰذَا الْمَيِّتِ لِلّٰهِ تَعَالَى',
      latin: 'Nawaitul wudhū’a lihādzal mayyiti / lihādzihil mayyitati lillāhi ta‘ālā',
      translation: 'Saya niat mewudhukan jenazah ini karena Allah Ta’ala.',
      stemNote: 'Science: Usapan kain lembap mencegah masuknya air ke saluran pernapasan.',
      cameraPreset: 'closeup',
    },
    {
      step: 5,
      title: 'Membasuh Kepala dengan Air Daun Bidara & Sabun',
      summaryLaki:
        'Kepala, wajah, dan rambut (serta jenggot) dibasuh lembut dengan air bercampur daun bidara atau sabun ringan hingga bersih.',
      summaryPerempuan:
        'Kepala dan rambut dibasuh dengan air daun bidara; rambut panjang perempuan dikepang tiga dan diletakkan di belakang punggung (HR. Bukhari & Muslim).',
      stemNote: 'Science: Ekstrak daun bidara membersihkan minyak dan kotoran rambut secara alami.',
      cameraPreset: 'top',
    },
    {
      step: 6,
      title: 'Membasuh Tubuh Bagian Kanan Lalu Kiri (Ganjil)',
      summaryLaki:
        'Seluruh tubuh disiram mulai dari sisi kanan dahulu lalu sisi kiri sebanyak 3 kali (atau hitungan ganjil 5/7 kali), dimiringkan perlahan untuk membersihkan punggung.',
      summaryPerempuan:
        'Seluruh tubuh disiram dari sisi kanan lalu kiri sebanyak hitungan ganjil (3, 5, atau 7 kali) di balik kain penutup yang tetap menjaga kehormatan jenazah.',
      stemNote: 'Mathematics: Pengulangan dilakukan dengan bilangan ganjil (3, 5, atau 7 siklus pembilasan).',
      cameraPreset: 'overview',
    },
    {
      step: 7,
      title: 'Bilasan Akhir Kapur Barus & Pengeringan Handuk',
      summaryLaki:
        'Siraman terakhir dicampur kapur barus (kafur), kemudian seluruh tubuh dikeringkan memakai handuk bersih agar kain kafan tetap kering.',
      summaryPerempuan:
        'Bilasan akhir memakai air kapur barus, lalu jasad dikeringkan lembut dengan handuk kering sebelum dipindahkan ke atas kain kafan.',
      stemNote: 'Science: Kapur barus berfungsi sebagai pengharum & penghambat pertumbuhan mikroba; pengeringan mencegah kelembapan kain.',
      cameraPreset: 'side',
    },
  ],
  mengafani: [
    {
      step: 1,
      title: 'Membentangkan 7 Utas Tali Pengikat',
      summaryLaki:
        'Tujuh tali dari robekan kain kafan diletakkan melintang di atas alas pada titik ujung kepala, bahu, dada, pinggang, paha, betis, dan ujung kaki.',
      summaryPerempuan:
        'Tujuh tali pengikat dibentangkan secara merata dari kepala hingga ujung kaki di bagian paling bawah.',
      stemNote: 'Mathematics: Jarak antar 7 tali dibagi proporsional sepanjang tubuh agar bungkusan seimbang.',
      cameraPreset: 'top',
    },
    {
      step: 2,
      title: 'Menghamparkan Lapis Kain Kafan & Wewangian',
      summaryLaki:
        'Hamparkan 3 helai kain kafan putih berlapis di atas tali dan taburkan kapur barus serta wewangian non-alkohol di tiap lapisannya.',
      summaryPerempuan:
        'Hamparkan 2 helai kain kafan luar, lalu susun baju kurung (khamish) dan kain basahan (izar) di atasnya dengan taburan wewangian.',
      stemNote: 'Mathematics: Laki-laki menggunakan 3 lapis utama; Perempuan 5 lapis utama.',
      cameraPreset: 'overview',
    },
    {
      step: 3,
      title: 'Membaringkan Jenazah & Menutup Pakaian Dalam',
      summaryLaki:
        'Jenazah yang telah suci dan kering dibaringkan perlahan di atas lapisan ke-3 kain kafan dengan kedua tangan bersedekap rapi di dada.',
      summaryPerempuan:
        'Jenazah perempuan dibaringkan di atas hamparan kain, lalu dipakaikan kain basahan (izar), baju kurung (khamish), serta kerudung (khimar) di kepala.',
      stemNote: 'Engineering: Pemindahan jenazah dilakukan serempak oleh beberapa petugas agar posisi jasad tetap lurus.',
      cameraPreset: 'side',
    },
    {
      step: 4,
      title: 'Meletakkan Kapas Berwewangian pada Anggota Tubuh',
      summaryLaki:
        'Kapas yang diberi kapur barus diletakkan lembut pada lubang tubuh (mata, hidung, telinga, mulut) serta bagian persendian dan anggota sujud.',
      summaryPerempuan:
        'Kapas lembut berwewangian dipasang pada lubang bagian wajah, persendian, dan anggota sujud sebelum kain dilipat.',
      stemNote: 'Science: Kapas menyerap sisa cairan dan menjaga area lipatan tetap kering serta harum.',
      cameraPreset: 'closeup',
    },
    {
      step: 5,
      title: 'Melipat Kain Kafan dari Kiri ke Kanan',
      summaryLaki:
        'Lipat tiap helai kain kafan dari lapisan terdalam: sisi kiri dilipat menutupi ke kanan, lalu sisi kanan dilipat menumpuk ke kiri hingga lapisan terluar.',
      summaryPerempuan:
        'Setelah izar, khamish, dan khimar rapi, lipat kedua helai kain kafan luar secara bergantian dari kiri ke kanan lalu kanan ke kiri.',
      stemNote: 'Engineering: Pelipatan tumpang-tindih mengunci seluruh bagian tanpa jahitan jarum.',
      cameraPreset: 'overview',
    },
    {
      step: 6,
      title: 'Mengikat 7 Simpul Hidup di Sisi Kiri Tubuh',
      summaryLaki:
        'Ketujuh tali diikat menggunakan simpul hidup di sebelah kiri tubuh jenazah agar mudah dilepas ketika jenazah dimiringkan ke kanan menghadap kiblat di kubur.',
      summaryPerempuan:
        'Ketujuh tali pengikat disimpulkan di sebelah kiri tubuh dengan ikatan simpul hidup yang rapi dan mudah dibuka di liang lahat.',
      stemNote: 'Engineering: Simpul hidup di sisi kiri dirancang khusus untuk kemudahan pelepasan cepat di liang kubur.',
      cameraPreset: 'side',
    },
  ],
  menyolatkan: [
    {
      step: 1,
      title: 'Mengatur Posisi Imam & Shaf Menghadap Kiblat',
      summaryLaki:
        'Untuk jenazah laki-laki, kepala berada di arah utara/kiri jamaah dan Imam berdiri sejajar dengan bagian KEPALA jenazah. Disunnahkan 3 shaf makmum.',
      summaryPerempuan:
        'Untuk jenazah perempuan, Imam berdiri sejajar bagian TENGAH TUBUH (perut/pinggul) jenazah menghadap kiblat. Disunnahkan 3 shaf makmum.',
      arabic:
        'أُصَلِّي عَلَى هٰذَا الْمَيِّتِ أَرْبَعَ تَكْبِيرَاتٍ فَرْضَ كِفَايَةٍ إِمَامًا لِلّٰهِ تَعَالَى',
      latin: 'Uṣallī ‘alā hādzal mayyiti / hādzihil mayyitati arba‘a takbīrātin farḍa kifāyatin imāman/ma’mūman lillāhi ta‘ālā',
      translation: 'Saya niat menyolatkan jenazah ini empat takbir fardhu kifayah sebagai imam/makmum karena Allah Ta’ala.',
      stemNote: 'Mathematics (Geometri): Titik berdiri imam berubah presisi—sejajar kepala (laki-laki) vs sejajar titik tengah (perempuan).',
      cameraPreset: 'overview',
    },
    {
      step: 2,
      title: 'Takbir Pertama: Membaca Surah Al-Fatihah',
      summaryLaki:
        'Setelah takbiratul ihram dalam posisi berdiri, jamaah bersedekap dan membaca Surah Al-Fatihah secara pelan (tanpa ruku’ maupun doa iftitah).',
      summaryPerempuan:
        'Setelah takbir pertama dalam posisi berdiri menghadap kiblat, jamaah membaca Surah Al-Fatihah dengan khusyuk.',
      arabic: 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مَالِكِ يَوْمِ الدِّيْنِ...',
      latin: 'Al-ḥamdu lillāhi rabbil-‘ālamīn, Ar-raḥmānir-raḥīm, Māliki yaumid-dīn...',
      translation: 'Segala puji bagi Allah, Tuhan seluruh alam, Yang Maha Pengasih, Maha Penyayang...',
      stemNote: 'Engineering (Urutan Rukun): Setiap takbir memiliki bacaan spesifik yang tidak boleh tertukar.',
      cameraPreset: 'closeup',
    },
    {
      step: 3,
      title: 'Takbir Kedua: Membaca Shalawat Nabi SAW',
      summaryLaki:
        'Mengangkat tangan mengucapkan "Allāhu Akbar", lalu membaca Shalawat Nabi Muhammad SAW (Shalawat Ibrahimiyah).',
      summaryPerempuan:
        'Mengucapkan takbir kedua, lalu membaca Shalawat Nabi Muhammad SAW beserta keluarganya.',
      arabic: 'اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ...',
      latin: 'Allāhumma ṣalli ‘alā Muḥammadin wa ‘alā āli Muḥammad, kamā ṣallaita ‘alā Ibrāhīm...',
      translation: 'Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarga beliau...',
      stemNote: 'Technology: Klik tombol dengarkan untuk memandu pelafalan bacaan shalat secara bertahap.',
      cameraPreset: 'side',
    },
    {
      step: 4,
      title: 'Takbir Ketiga: Doa Khusus untuk Jenazah',
      summaryLaki:
        'Membaca doa memohonkan ampunan bagi jenazah laki-laki menggunakan kata ganti (dhamir) "-hu" (Allāhummaghfir lahu warḥamhu...).',
      summaryPerempuan:
        'Membaca doa memohonkan ampunan bagi jenazah perempuan menggunakan kata ganti (dhamir) "-hā" (Allāhummaghfir lahā warḥamhā...).',
      arabic: 'اَللّٰهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ',
      latin: 'Allāhummaghfir lahu/lahā warḥamhu/warḥamhā wa ‘āfihi/wa ‘āfihā wa‘fu ‘anhu/‘anhā',
      translation: 'Ya Allah, ampunilah ia, rahmatilah ia, selamatkanlah ia, dan maafkanlah kesalahannya.',
      stemNote: 'Linguistik & Presisi: Perubahan akhiran -hu (laki-laki) dan -hā (perempuan) menunjukkan ketelitian kaidah bahasa Arab.',
      cameraPreset: 'closeup',
    },
    {
      step: 5,
      title: 'Takbir Keempat: Doa Penutup & Salam',
      summaryLaki:
        'Setelah takbir keempat, membaca doa penutup sejenak lalu mengucapkan salam sambil menoleh ke kanan dan ke kiri dalam posisi tetap berdiri.',
      summaryPerempuan:
        'Membaca doa penutup setelah takbir keempat dengan dhamir perempuan (-hā), lalu diakhiri salam ke kanan dan ke kiri.',
      arabic: 'اَللّٰهُمَّ لَا تَحْرِمْنَا أَجْرَهُ وَلَا تَفْتِنَّا بَعْدَهُ وَاغْفِرْ لَنَا وَلَهُ ۝ السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ',
      latin: 'Allāhumma lā taḥrimnā ajrahu/ajrahā wa lā taftinnā ba‘dahu/ba‘dahā waghfir lanā wa lah(ā). Assalāmu ‘alaikum wa raḥmatullāh.',
      translation: 'Ya Allah, janganlah Engkau halangi kami dari pahalanya dan jangan beri kami fitnah sepeninggalnya...',
      stemNote: 'Mathematics: Total 4 takbir + 2 salam tanpa ruku’, i’tidal, sujud, maupun duduk tasyahud.',
      cameraPreset: 'overview',
    },
  ],
  menguburkan: [
    {
      step: 1,
      title: 'Penyiapan Liang Lahat Menghadap Kiblat',
      summaryLaki:
        'Kubur digali dengan kedalaman aman ±1,5–2 meter agar terjaga dari gangguan luar, dengan ceruk liang lahat di sisi dinding yang menghadap kiblat.',
      summaryPerempuan:
        'Lubang kubur disiapkan cukup dalam dan tertutup rapi; bagi jenazah perempuan dianjurkan membentangkan kain peneduh di atas kubur saat penurunan.',
      stemNote: 'Engineering & Math: Kedalaman ±1,5–2 meter dan pemilihan liang lahat (tanah keras) atau syaq (tanah gembur).',
      cameraPreset: 'overview',
    },
    {
      step: 2,
      title: 'Menurunkan Jenazah & Membaringkan Miring ke Kanan',
      summaryLaki:
        'Jenazah diturunkan perlahan dari arah kaki kubur sambil membaca doa, lalu dibaringkan miring ke sisi kanan sehingga wajah menghadap ke arah kiblat.',
      summaryPerempuan:
        'Jenazah diturunkan dengan penuh kehati-hatian oleh mahramnya, lalu dibaringkan miring ke kanan menghadap kiblat.',
      arabic: 'بِسْمِ اللّٰهِ وَعَلَى مِلَّةِ رَسُولِ اللّٰهِ',
      latin: 'Bismillāhi wa ‘alā millati Rasūlillāh',
      translation: 'Dengan menyebut nama Allah dan di atas agama (sunnah) Rasulullah.',
      stemNote: 'Engineering: Bantalan tanah (gelu) ditempatkan di bagian belakang punggung agar posisi tetap stabil menghadap kiblat.',
      cameraPreset: 'side',
    },
    {
      step: 3,
      title: 'Melepas Ikatan Tali Simpul Kiri & Penutupan Kubur',
      summaryLaki:
        'Tali simpul hidup di sisi kiri (terutama di bagian wajah) dilepas, liang lahat ditutup papan kayu/bambu rapat, lalu ditimbun tanah dan didoakan.',
      summaryPerempuan:
        'Tali ikatan kafan dilepas, ditutup papan penahan tanah agar tanah tidak langsung menimpa tubuh, lalu ditimbun dan didoakan agar diberi keteguhan.',
      stemNote: 'Science & Engineering: Papan penahan mendistribusikan beban tanah timbunan serta tanah gundukan ±1 jengkal menjadi penanda kubur.',
      cameraPreset: 'closeup',
    },
  ],
};

export const SEQUENCE_GAME_LEVELS: SequenceGameLevel[] = [
  {
    id: 'lvl-1',
    title: 'Level 1: Empat Kewajiban Utama Merawat Jenazah',
    stemEngineeringNote:
      'Engineering SOP: Urutan kerja Fardhu Kifayah bersifat sekuensial dan tidak boleh dibalik agar kesucian dan kehormatan jenazah terjaga.',
    items: [
      { id: 'u1', text: 'Memandikan jenazah hingga bersih dan suci dari najis', correctOrder: 1 },
      { id: 'u2', text: 'Mengafani jenazah dengan kain putih bersih (3 atau 5 lapis)', correctOrder: 2 },
      { id: 'u3', text: 'Menyalatkan jenazah dengan 4 takbir tanpa ruku’ dan sujud', correctOrder: 3 },
      { id: 'u4', text: 'Menguburkan jenazah di liang lahat menghadap arah kiblat', correctOrder: 4 },
    ],
  },
  {
    id: 'lvl-2',
    title: 'Level 2: Prosedur Memandikan Jenazah',
    stemEngineeringNote:
      'Science & Hygiene SOP: Dimulai dari menjaga privasi/aurat, membersihkan sumber najis (istinja’), wudhu, pembersihan dengan bidara, hingga bilasan antiseptik kapur barus & pengeringan.',
    items: [
      { id: 'm1', text: 'Menutup ruang dengan tabir dan menutup aurat dengan kain basahan', correctOrder: 1 },
      { id: 'm2', text: 'Membaca basmalah, niat, serta melakukan istinja’ & menekan perut perlahan', correctOrder: 2 },
      { id: 'm3', text: 'Mewudhukan jenazah (mulut & hidung diusap kain basah di jari)', correctOrder: 3 },
      { id: 'm4', text: 'Membasuh kepala dengan air daun bidara/sabun lalu menyiram kanan-kiri (ganjil)', correctOrder: 4 },
      { id: 'm5', text: 'Bilasan terakhir dengan air kapur barus lalu mengeringkan dengan handuk', correctOrder: 5 },
    ],
  },
  {
    id: 'lvl-3',
    title: 'Level 3: Prosedur Mengafani & Menyalatkan',
    stemEngineeringNote:
      'Mathematics & Geometry: Penyusunan 7 tali pengikat, pelipatan rapi tanpa jahitan, pengikatan simpul sisi kiri, lalu shaf shalat menghadap kiblat.',
    items: [
      { id: 'k1', text: 'Membentangkan 7 tali pengikat dan menghamparkan kain kafan berwewangian', correctOrder: 1 },
      { id: 'k2', text: 'Membaringkan jenazah dan meletakkan kapas pada lubang tubuh & anggota sujud', correctOrder: 2 },
      { id: 'k3', text: 'Melipat kain kafan kiri ke kanan, lalu kanan ke kiri, dan mengikat 7 simpul di sisi kiri', correctOrder: 3 },
      { id: 'k4', text: 'Menyalatkan jenazah berjamaah dengan 4 takbir dan diakhiri salam', correctOrder: 4 },
    ],
  },
];

export const EVALUATION_QUESTIONS: EvalQuestion[] = [
  // 10 Pilihan Ganda
  {
    id: 'ev1',
    type: 'mc',
    topic: 'Hukum & Adab',
    question: 'Hukum mengurus jenazah seorang muslim (memandikan, mengafani, menyalatkan, dan menguburkan) adalah...',
    options: [
      'Fardhu ‘Ain bagi setiap anggota keluarga',
      'Fardhu Kifayah bagi kaum muslimin yang masih hidup',
      'Sunnah Muakkadah bagi pengurus masjid saja',
      'Mubah sesuai adat istiadat daerah setempat',
    ],
    correctIndex: 1,
    explanation: 'Mengurus jenazah muslim hukumnya Fardhu Kifayah: wajib atas umat Islam secara kolektif, dan kewajibannya gugur apabila sebagian sudah melaksanakannya.',
    reviewModule: 'materi',
  },
  {
    id: 'ev2',
    type: 'mc',
    topic: 'Hukum & Adab',
    question: 'Apabila saat memandikan jenazah petugas melihat cacat fisik atau aib pada tubuh jenazah, sikap yang wajib dilakukan sesuai tuntunan Islam adalah...',
    options: [
      'Menyampaikan kepada warga sebagai nasihat',
      'Mencatatnya untuk diumumkan sebelum shalat jenazah',
      'Menjaga kerahasiaan dan tidak menceritakannya kepada siapa pun',
      'Menghentikan pemandian hingga keluarga besar datang',
    ],
    correctIndex: 2,
    explanation: 'Rasulullah SAW bersabda (HR. Hakim) bahwa siapa yang memandikan jenazah lalu merahasiakan aibnya, maka Allah mengampuninya.',
    reviewModule: 'materi',
  },
  {
    id: 'ev3',
    type: 'mc',
    topic: 'Memandikan',
    question: 'Ketika mewudhukan jenazah, bagaimana cara membersihkan mulut dan lubang hidung jenazah yang benar menurut syariat dan prinsip sains kesehatan?',
    options: [
      'Mengucurkan air langsung dengan gayung ke dalam mulut',
      'Mengusap gigi dan lubang hidung dengan kain basah lembut yang dililit di jari',
      'Menggunakan air hangat bertekanan tinggi',
      'Melewatkan bagian wajah agar tidak basah',
    ],
    correctIndex: 1,
    explanation: 'Tidak diperbolehkan memasukkan air langsung ke mulut/hidung jenazah agar tidak masuk ke rongga dalam; cukup diusap lembut dengan kain basah di jari.',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev4',
    type: 'mc',
    topic: 'Memandikan',
    question: 'Manakah urutan penyiraman tubuh jenazah yang sesuai dengan sunnah Rasulullah SAW?',
    options: [
      'Dimulai dari kaki sebelah kiri menuju kepala',
      'Dimulai dari bagian tubuh sebelah kanan terlebih dahulu lalu kiri dengan jumlah ganjil',
      'Disiram bagian punggung terlebih dahulu dengan jumlah genap (2 atau 4 kali)',
      'Bebas dari arah mana saja asalkan menggunakan sabun wangi',
    ],
    correctIndex: 1,
    explanation: 'Rasulullah SAW memerintahkan memulai dari bagian kanan dan anggota wudhu serta menyiram dalam hitungan ganjil (3, 5, atau 7 kali).',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev5',
    type: 'mc',
    topic: 'Integrasi STEM',
    question: 'Dari perspektif Sains (STEM), mengapa pada bilasan terakhir pemandian digunakan kapur barus (kafur) dan tubuh dikeringkan dengan handuk sebelum dikafani?',
    options: [
      'Agar tubuh jenazah terasa lebih berat saat diangkat ke keranda',
      'Kapur barus memberi aroma harum alami/antiseptik dan pengeringan mencegah kain kafan menjadi lembap',
      'Supaya warna kain kafan berubah menjadi kekuningan',
      'Hanya sebagai tradisi turun-temurun tanpa manfaat kebersihan',
    ],
    correctIndex: 1,
    explanation: 'Kapur barus berfungsi mengharumkan dan menghambat pertumbuhan mikroba, sementara pengeringan menjaga higienitas serta kekeringan lapisan kafan.',
    reviewModule: 'materi',
  },
  {
    id: 'ev6',
    type: 'mc',
    topic: 'Mengafani',
    question: 'Jumlah lapisan kain kafan putih yang disunnahkan secara sempurna bagi jenazah laki-laki dan jenazah perempuan berturut-turut adalah...',
    options: [
      'Laki-laki 2 lapis dan Perempuan 3 lapis',
      'Laki-laki 3 lapis dan Perempuan 5 lapis',
      'Laki-laki 4 lapis dan Perempuan 6 lapis',
      'Keduanya sama-sama wajib 7 lapis',
    ],
    correctIndex: 1,
    explanation: 'Sesuai sunnah, jenazah laki-laki dikafani dengan 3 helai kain putih, sedangkan perempuan dengan 5 helai (izar, khamish, khimar, dan 2 kain kafan luar).',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev7',
    type: 'mc',
    topic: 'Integrasi STEM',
    question: 'Jika tinggi badan jenazah adalah 165 cm, berapakah kisaran panjang potongan setiap helai kain kafan luar yang ideal menurut perhitungan matematis agar cukup menutup kepala dan kaki?',
    options: [
      '140 cm (lebih pendek dari tinggi badan)',
      '165 cm (sama persis dengan tinggi badan)',
      '205 cm sampai 215 cm (Tinggi badan + 40 hingga 50 cm)',
      '350 cm (dua kali lipat tinggi badan)',
    ],
    correctIndex: 2,
    explanation: 'Secara matematis dan teknis, panjang kain kafan perlu dilebihkan sekitar 40–50 cm dari tinggi badan (165 + 45 = ±210 cm) untuk lipatan pengikat di ujung kepala dan kaki.',
    reviewModule: 'materi',
  },
  {
    id: 'ev8',
    type: 'mc',
    topic: 'Menyolatkan',
    question: 'Apabila jenazah yang dishalatkan adalah seorang perempuan, di posisi manakah Imam berdiri menghadap kiblat?',
    options: [
      'Sejajar dengan bagian kepala jenazah',
      'Sejajar dengan bagian tengah tubuh (perut/pinggul) jenazah',
      'Sejajar dengan ujung kaki jenazah',
      'Di samping kanan keranda menghadap ke selatan',
    ],
    correctIndex: 1,
    explanation: 'Untuk jenazah perempuan, Imam berdiri sejajar bagian tengah tubuh (perut/pinggul), sedangkan untuk jenazah laki-laki Imam berdiri sejajar bagian kepala.',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev9',
    type: 'mc',
    topic: 'Menyolatkan',
    question: 'Bacaan utama yang dibaca setelah takbir ketiga pada pelaksanaan shalat jenazah adalah...',
    options: [
      'Surah Al-Fatihah',
      'Shalawat Nabi Muhammad SAW',
      'Doa khusus memohonkan ampunan bagi jenazah (Allāhummaghfir lahu/lahā...)',
      'Surah pendek Al-Ikhlas dan Al-Falaq',
    ],
    correctIndex: 2,
    explanation: 'Urutan shalat jenazah: Takbir 1 Al-Fatihah, Takbir 2 Shalawat Nabi, Takbir 3 Doa khusus jenazah, Takbir 4 Doa penutup lalu salam.',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev10',
    type: 'mc',
    topic: 'Menguburkan',
    question: 'Ketika jenazah sudah diletakkan miring ke kanan menghadap kiblat di dalam liang lahat, apa tindakan teknis penting terhadap tali pengikat kain kafan?',
    options: [
      'Mengencangkan seluruh tali agar tidak lepas selamanya',
      'Melepas simpul hidup di sisi kiri (terutama bagian wajah/pipi)',
      'Memindahkan seluruh simpul ke bagian dada',
      'Menambahkan 3 tali baru sebelum ditimbun tanah',
    ],
    correctIndex: 1,
    explanation: 'Simpul tali di sisi kiri (khususnya bagian kepala/wajah) dilepas saat di liang lahat agar jenazah terbaring alami menghadap kiblat sesuai sunnah.',
    reviewModule: 'simulasi',
  },

  // 3 Soal Benar atau Salah
  {
    id: 'ev11',
    type: 'tf',
    topic: 'Menyolatkan',
    question: 'PERNYATAAN: Dalam shalat jenazah terdapat empat kali takbir, satu kali ruku’, dan dua kali sujud seperti shalat fardhu pada umumnya.',
    correctBoolean: false,
    explanation: 'Salah. Shalat jenazah dilaksanakan seluruhnya dalam keadaan berdiri dengan 4 kali takbir dan diakhiri salam, TANPA ruku’, i’tidal, sujud, maupun duduk tasyahud.',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev12',
    type: 'tf',
    topic: 'Mengafani',
    question: 'PERNYATAAN: Simpul tujuh tali pengikat kain kafan sebaiknya diikat dengan simpul hidup di sebelah kiri tubuh jenazah agar mudah dibuka saat di liang lahat.',
    correctBoolean: true,
    explanation: 'Benar. Simpul hidup di sisi kiri tubuh merupakan teknik praktis agar petugas mudah melepas ikatan ketika jenazah dimiringkan ke kanan menghadap kiblat.',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev13',
    type: 'tf',
    topic: 'Menguburkan',
    question: 'PERNYATAAN: Jika struktur tanah pemakaman keras dan tidak mudah longsor, maka bentuk galian yang diutamakan menurut sunnah adalah liang lahat (ceruk di sisi kiblat).',
    correctBoolean: true,
    explanation: 'Benar. Liang lahat diutamakan pada tanah yang kokoh, sedangkan liang syaq (ceruk di tengah dasar kubur) digunakan apabila tanahnya gembur atau mudah longsor.',
    reviewModule: 'materi',
  },

  // 2 Soal Mengurutkan Tahapan
  {
    id: 'ev14',
    type: 'order',
    topic: 'Menyolatkan',
    question: 'Urutkan bacaan pada keempat takbir shalat jenazah dari Takbir Pertama hingga Takbir Keempat:',
    items: [
      { id: 'ord1-a', text: 'Membaca Surah Al-Fatihah', correctOrder: 1 },
      { id: 'ord1-b', text: 'Membaca Shalawat kepada Nabi Muhammad SAW', correctOrder: 2 },
      { id: 'ord1-c', text: 'Membaca doa khusus ampunan bagi jenazah', correctOrder: 3 },
      { id: 'ord1-d', text: 'Membaca doa penutup lalu mengucapkan salam', correctOrder: 4 },
    ],
    explanation: 'Urutan rukun bacaan shalat jenazah adalah: Takbir 1 (Al-Fatihah) → Takbir 2 (Shalawat) → Takbir 3 (Doa Jenazah) → Takbir 4 (Doa Penutup + Salam).',
    reviewModule: 'simulasi',
  },
  {
    id: 'ev15',
    type: 'order',
    topic: 'Memandikan',
    question: 'Urutkan tahapan merawat jenazah secara berurutan dari awal hingga akhir pemakaman:',
    items: [
      { id: 'ord2-a', text: 'Memandikan jenazah di tempat tertutup hingga suci', correctOrder: 1 },
      { id: 'ord2-b', text: 'Mengafani jenazah dengan kain putih bersih', correctOrder: 2 },
      { id: 'ord2-c', text: 'Menyalatkan jenazah berjamaah menghadap kiblat', correctOrder: 3 },
      { id: 'ord2-d', text: 'Menguburkan jenazah di liang lahat menghadap kiblat', correctOrder: 4 },
    ],
    explanation: 'Empat kewajiban Fardhu Kifayah terhadap jenazah muslim harus dilakukan berurutan: Memandikan → Mengafani → Menyalatkan → Menguburkan.',
    reviewModule: 'game',
  },
];
