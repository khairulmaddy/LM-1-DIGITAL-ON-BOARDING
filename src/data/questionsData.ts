import { Question } from '../types/quiz';

export const QUESTIONS_DATA: Question[] = [
  // ==================== PART A: PILIHAN GANDA (No. 1 - 16) ====================
  {
    id: 1,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C1',
    title: 'Soal No. 1',
    context: 'Manakah pernyataan yang paling tepat mendefinisikan "digital onboarding"?',
    options: [
      { key: 'A', label: 'Proses transaksi pembayaran digital antara penjual dan pembeli' },
      { key: 'B', label: 'Proses memperkenalkan dan mengaktifkan pengguna baru pada suatu platform digital agar dapat memanfaatkan fitur dan layanan yang tersedia' },
      { key: 'C', label: 'Proses pengiriman barang secara digital melalui aplikasi logistik' },
      { key: 'D', label: 'Proses evaluasi kinerja karyawan baru di sebuah perusahaan digital' },
      { key: 'E', label: 'Proses penggantian sistem lama dengan sistem digital baru' }
    ],
    correctKey: 'B',
    pembahasan: 'Digital onboarding adalah rangkaian proses (registrasi, verifikasi, pengenalan fitur) yang dirancang agar pengguna baru cepat memahami dan aktif menggunakan suatu produk/layanan digital. Opsi lain menggambarkan proses bisnis digital lain yang tidak berkaitan langsung dengan pengenalan pengguna baru.'
  },
  {
    id: 2,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C2',
    title: 'Soal No. 2',
    context: 'Toko online "Kirana Shop" baru saja meluncurkan aplikasi mobile. Saat pengguna pertama kali membuka aplikasi, muncul tampilan selamat datang, lalu beberapa layar berisi tooltip yang menjelaskan cara mencari produk, cara checkout, dan cara melacak pesanan. Tahapan onboarding yang ditunjukkan pada kasus tersebut termasuk dalam tahap...',
    options: [
      { key: 'A', label: 'Verifikasi identitas' },
      { key: 'B', label: 'Registrasi akun' },
      { key: 'C', label: 'Pengenalan fitur (product walkthrough)' },
      { key: 'D', label: 'Aktivasi pembayaran' },
      { key: 'E', label: 'Evaluasi kepuasan pelanggan' }
    ],
    correctKey: 'C',
    pembahasan: 'Tampilan welcome screen dan tooltip yang menjelaskan fitur aplikasi merupakan bagian dari tahap pengenalan fitur (walkthrough), yang bertujuan membantu pengguna memahami cara kerja aplikasi sebelum menggunakannya secara mandiri.'
  },
  {
    id: 3,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C2',
    title: 'Soal No. 3',
    context: 'Salah satu tujuan utama diterapkannya digital onboarding yang baik pada aplikasi e-commerce adalah...',
    options: [
      { key: 'A', label: 'Meningkatkan biaya operasional perusahaan' },
      { key: 'B', label: 'Menurunkan jumlah pengguna aktif' },
      { key: 'C', label: 'Menurunkan tingkat drop-off pengguna baru dan meningkatkan retensi' },
      { key: 'D', label: 'Memperlambat proses pendaftaran agar lebih aman' },
      { key: 'E', label: 'Menhapus fitur verifikasi data' }
    ],
    correctKey: 'C',
    pembahasan: 'Onboarding yang dirancang dengan baik akan mempermudah pengguna baru sehingga mengurangi kemungkinan mereka berhenti di tengah proses (drop-off) dan meningkatkan kemungkinan mereka menjadi pengguna aktif dalam jangka panjang (retensi).'
  },
  {
    id: 4,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C3',
    title: 'Soal No. 4',
    context: 'Perhatikan tahapan berikut: (1) Registrasi akun, (2) Verifikasi data/OTP, (3) Pengenalan fitur, (4) Personalisasi preferensi, (5) Aktivasi penuh akun. Urutan tahapan digital onboarding yang paling logis adalah...',
    options: [
      { key: 'A', label: '3-1-2-4-5' },
      { key: 'B', label: '1-2-3-4-5' },
      { key: 'C', label: '2-1-3-5-4' },
      { key: 'D', label: '5-4-3-2-1' },
      { key: 'E', label: '1-3-2-5-4' }
    ],
    correctKey: 'B',
    pembahasan: 'Alur onboarding yang logis dimulai dari registrasi akun, kemudian verifikasi data agar identitas pengguna valid, dilanjutkan pengenalan fitur agar pengguna memahami layanan, personalisasi preferensi agar layanan sesuai kebutuhan, dan diakhiri aktivasi penuh akun agar pengguna dapat menggunakan seluruh layanan.'
  },
  {
    id: 5,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C3',
    title: 'Soal No. 5',
    context: 'Sebuah aplikasi perbankan digital mewajibkan calon nasabah mengunggah foto KTP dan melakukan swafoto (selfie) sebelum akun dapat digunakan untuk transaksi. Tindakan tersebut merupakan penerapan dari komponen onboarding berupa...',
    options: [
      { key: 'A', label: 'Content marketing' },
      { key: 'B', label: 'Know Your Customer (KYC) / verifikasi identitas' },
      { key: 'C', label: 'Search Engine Optimization' },
      { key: 'D', label: 'Retargeting ads' },
      { key: 'E', label: 'Affiliate marketing' }
    ],
    correctKey: 'B',
    pembahasan: 'Unggah KTP dan swafoto untuk mencocokkan identitas adalah proses Know Your Customer (KYC), yaitu verifikasi identitas yang wajib pada layanan finansial digital untuk mencegah penipuan dan memenuhi regulasi.'
  },
  {
    id: 6,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C4',
    title: 'Soal No. 6',
    context: 'Data internal sebuah aplikasi fintech menunjukkan bahwa 60% calon pengguna berhenti mengisi formulir pada tahap unggah dokumen KYC. Berdasarkan data tersebut, langkah paling tepat yang dapat diambil tim produk untuk memperbaiki proses onboarding adalah...',
    options: [
      { key: 'A', label: 'Menghapus seluruh proses KYC agar pendaftaran lebih cepat' },
      { key: 'B', label: 'Menambah jumlah dokumen yang harus diunggah agar data lebih lengkap' },
      { key: 'C', label: 'Menyederhanakan tampilan dan instruksi unggah dokumen, misalnya dengan panduan visual dan deteksi otomatis foto KTP' },
      { key: 'D', label: 'Meniadakan customer service pada tahap tersebut' },
      { key: 'E', label: 'Memindahkan proses KYC ke tahap paling akhir setelah transaksi pertama' }
    ],
    correctKey: 'C',
    pembahasan: 'Tingginya angka drop-off pada tahap KYC menunjukkan adanya hambatan usability, bukan berarti proses keamanan boleh dihilangkan (karena bersifat wajib secara regulasi). Solusi yang tepat adalah menyederhanakan pengalaman pengguna (UX) pada tahap tersebut tanpa mengorbankan keamanan, misalnya dengan panduan visual dan deteksi otomatis.'
  },
  {
    id: 7,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C4',
    title: 'Soal No. 7',
    context: 'Perhatikan dua desain onboarding aplikasi berikut. Desain A meminta pengguna mengisi 10 kolom data sekaligus dalam satu halaman sebelum bisa lanjut. Desain B membagi pengisian data ke dalam beberapa langkah singkat dengan indikator progres (progress bar). Berdasarkan prinsip UX onboarding, desain yang lebih efektif menurunkan drop-off pengguna adalah...',
    options: [
      { key: 'A', label: 'Desain A, karena data langsung lengkap dalam satu waktu' },
      { key: 'B', label: 'Desain B, karena membagi proses menjadi langkah-langkah kecil yang tidak membebani pengguna dan memberi gambaran progres' },
      { key: 'C', label: 'Kedua desain sama efektifnya' },
      { key: 'D', label: 'Desain A, karena lebih hemat halaman' },
      { key: 'E', label: 'Tidak dapat ditentukan tanpa data pengguna' }
    ],
    correctKey: 'B',
    pembahasan: 'Prinsip UX onboarding menganjurkan progressive disclosure, yaitu membagi informasi menjadi langkah-langkah kecil disertai progress bar sehingga pengguna tidak merasa terbebani dan dapat mengetahui sejauh mana proses telah berjalan, sehingga menurunkan risiko drop-off.'
  },
  {
    id: 8,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C5',
    title: 'Soal No. 8',
    context: 'Sebuah startup e-commerce ingin menilai keberhasilan proses digital onboarding mereka dalam tiga bulan terakhir. Indikator yang PALING tepat untuk mengevaluasi efektivitas onboarding adalah...',
    options: [
      { key: 'A', label: 'Jumlah pengikut media sosial perusahaan' },
      { key: 'B', label: 'Tingkat penyelesaian proses registrasi (completion rate) dan persentase pengguna baru yang aktif bertransaksi dalam 30 hari pertama' },
      { key: 'C', label: 'Jumlah iklan yang ditayangkan di televisi' },
      { key: 'D', label: 'Rating aplikasi di tahun sebelumnya' },
      { key: 'E', label: 'Jumlah karyawan customer service' }
    ],
    correctKey: 'B',
    pembahasan: 'Efektivitas onboarding paling relevan diukur melalui completion rate (persentase pengguna yang berhasil menyelesaikan seluruh tahap onboarding) dan tingkat aktivasi/retensi awal pengguna, karena kedua metrik ini langsung mencerminkan seberapa baik proses onboarding mengantarkan pengguna menjadi pengguna aktif.'
  },
  {
    id: 9,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C1',
    title: 'Soal No. 9',
    context: 'Media pemasaran digital yang memanfaatkan mesin pencari seperti Google untuk menampilkan iklan berbayar pada hasil pencarian disebut...',
    options: [
      { key: 'A', label: 'Search Engine Marketing (SEM)' },
      { key: 'B', label: 'Email marketing' },
      { key: 'C', label: 'Affiliate marketing' },
      { key: 'D', label: 'Content marketing' },
      { key: 'E', label: 'Direct marketing' }
    ],
    correctKey: 'A',
    pembahasan: 'SEM adalah strategi pemasaran digital yang menggunakan iklan berbayar (misalnya Google Ads) agar tampil pada hasil pencarian mesin pencari, berbeda dengan SEO yang bersifat organik tanpa biaya per klik.'
  },
  {
    id: 10,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C2',
    title: 'Soal No. 10',
    context: 'Sebuah UMKM ingin membangun kepercayaan jangka panjang dengan calon pelanggan melalui artikel blog, video tutorial, dan infografis yang informatif tanpa secara langsung menjual produk. Strategi pemasaran digital yang digunakan UMKM tersebut adalah...',
    options: [
      { key: 'A', label: 'Content marketing' },
      { key: 'B', label: 'Search Engine Marketing' },
      { key: 'C', label: 'Cold calling' },
      { key: 'D', label: 'Direct selling' },
      { key: 'E', label: 'Flash sale' }
    ],
    correctKey: 'A',
    pembahasan: 'Content marketing berfokus pada penyediaan konten yang bernilai (edukatif, informatif, menghibur) untuk membangun kepercayaan dan hubungan jangka panjang dengan audiens, bukan penjualan langsung.'
  },
  {
    id: 11,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C3',
    title: 'Soal No. 11',
    context: 'Sebuah brand kosmetik bekerja sama dengan beberapa pengguna TikTok yang memiliki pengikut setia untuk mengulas produk mereka secara jujur dalam video pendek. Media pemasaran digital yang diterapkan brand tersebut adalah...',
    options: [
      { key: 'A', label: 'Search Engine Optimization' },
      { key: 'B', label: 'Influencer/KOL (Key Opinion Leader) marketing' },
      { key: 'C', label: 'Email marketing' },
      { key: 'D', label: 'Programmatic advertising' },
      { key: 'E', label: 'Marketplace advertising' }
    ],
    correctKey: 'B',
    pembahasan: 'Kerja sama dengan individu yang memiliki pengaruh dan pengikut setia di media sosial untuk mempromosikan produk disebut influencer marketing atau KOL marketing, karena memanfaatkan kepercayaan audiens terhadap sosok tersebut.'
  },
  {
    id: 12,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C3',
    title: 'Soal No. 12',
    context: 'Perhatikan ilustrasi berikut: Toko "Batik Nusantara" mengirimkan penawaran diskon khusus kepada pelanggan yang pernah berbelanja, melalui pesan yang dikirim langsung ke alamat surel pelanggan berdasarkan riwayat pembelian mereka. Media pemasaran digital yang digunakan adalah...',
    options: [
      { key: 'A', label: 'Email marketing tersegmentasi' },
      { key: 'B', label: 'Search Engine Marketing' },
      { key: 'C', label: 'Native advertising' },
      { key: 'D', label: 'Podcast marketing' },
      { key: 'E', label: 'Guerrilla marketing' }
    ],
    correctKey: 'A',
    pembahasan: 'Pengiriman pesan penawaran melalui surel yang disesuaikan dengan riwayat pembelian pelanggan merupakan bentuk email marketing yang tersegmentasi, memanfaatkan data pelanggan untuk personalisasi pesan.'
  },
  {
    id: 13,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C4',
    title: 'Soal No. 13',
    context: 'Sebuah bisnis fesyen online mengalokasikan anggaran promosi ke tiga media berikut dalam sebulan: Instagram Ads Rp5.000.000 menghasilkan 500 transaksi, Google Ads Rp8.000.000 menghasilkan 400 transaksi, dan TikTok Ads Rp3.000.000 menghasilkan 450 transaksi. Berdasarkan efisiensi biaya per transaksi (Customer Acquisition Cost), media yang paling efisien adalah...',
    options: [
      { key: 'A', label: 'Instagram Ads, karena menghasilkan transaksi terbanyak' },
      { key: 'B', label: 'Google Ads, karena anggarannya paling besar' },
      { key: 'C', label: 'TikTok Ads, karena memiliki biaya per transaksi paling rendah' },
      { key: 'D', label: 'Ketiganya sama efisien' },
      { key: 'E', label: 'Tidak dapat dibandingkan karena platform berbeda' }
    ],
    correctKey: 'C',
    pembahasan: 'CAC dihitung dengan membagi biaya dengan jumlah transaksi. Instagram: Rp10.000/transaksi; Google: Rp20.000/transaksi; TikTok: Rp6.667/transaksi. TikTok Ads memiliki CAC terendah sehingga paling efisien meskipun jumlah transaksinya bukan yang tertinggi.'
  },
  {
    id: 14,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C4',
    title: 'Soal No. 14',
    context: 'Sebuah restoran ingin meningkatkan kunjungan pelanggan baru di sekitar lokasi tokonya dalam waktu singkat. Media pemasaran digital yang PALING sesuai untuk tujuan tersebut adalah...',
    options: [
      { key: 'A', label: 'Content marketing jangka panjang berupa artikel SEO' },
      { key: 'B', label: 'Iklan berbasis lokasi (geotargeting) melalui media sosial atau Google Ads' },
      { key: 'C', label: 'Email marketing ke seluruh basis data lama' },
      { key: 'D', label: 'Podcast marketing' },
      { key: 'E', label: 'Public relations melalui siaran pers nasional' }
    ],
    correctKey: 'B',
    pembahasan: 'Untuk tujuan jangka pendek dan menyasar audiens di sekitar lokasi fisik, iklan berbasis lokasi (geotargeting) pada media sosial atau Google Ads paling efektif karena dapat langsung menjangkau calon pelanggan terdekat dalam waktu singkat, dibanding strategi content marketing atau SEO yang bersifat jangka panjang.'
  },
  {
    id: 15,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C5',
    title: 'Soal No. 15',
    context: 'Sebuah tim pemasaran mengevaluasi performa kampanye iklan digital selama satu bulan dan menemukan data: Click Through Rate (CTR) tinggi tetapi tingkat konversi (conversion rate) sangat rendah. Kesimpulan dan tindakan yang paling tepat berdasarkan data tersebut adalah...',
    options: [
      { key: 'A', label: 'Iklan sudah sangat efektif dan tidak perlu diubah' },
      { key: 'B', label: 'Materi iklan menarik perhatian (banyak diklik), tetapi halaman tujuan (landing page) atau penawaran produk kemungkinan kurang meyakinkan sehingga perlu dievaluasi dan diperbaiki' },
      { key: 'C', label: 'Perlu menghentikan seluruh aktivitas pemasaran digital' },
      { key: 'D', label: 'Perlu mengganti platform iklan tanpa mengevaluasi landing page' },
      { key: 'E', label: 'CTR tinggi menunjukkan produk pasti akan laku dalam jangka panjang' }
    ],
    correctKey: 'B',
    pembahasan: 'CTR tinggi menunjukkan iklan berhasil menarik perhatian dan mendorong klik, namun konversi rendah mengindikasikan ada masalah setelah pengguna mengklik, misalnya landing page yang kurang persuasif, proses checkout yang rumit, atau penawaran yang kurang relevan, sehingga evaluasi funnel setelah klik menjadi tindakan yang tepat.'
  },
  {
    id: 16,
    section: 'A',
    sectionTitle: 'A. PILIHAN GANDA (No. 1–16)',
    type: 'pg',
    cognitiveLevel: 'C5',
    title: 'Soal No. 16',
    context: 'Sebuah bisnis kuliner ingin memilih kombinasi media pemasaran digital yang paling tepat untuk membangun kesadaran merek (brand awareness) sekaligus meningkatkan penjualan langsung dalam waktu bersamaan. Kombinasi strategi yang paling tepat adalah...',
    options: [
      { key: 'A', label: 'Hanya menggunakan email marketing kepada pelanggan lama' },
      { key: 'B', label: 'Kombinasi content marketing/media sosial organik untuk membangun kesadaran merek, dipadukan dengan iklan berbayar (SEM/social ads) bertarget konversi untuk mendorong penjualan' },
      { key: 'C', label: 'Hanya menggunakan billboard cetak di jalan raya' },
      { key: 'D', label: 'Menghentikan seluruh promosi digital dan mengandalkan word of mouth' },
      { key: 'E', label: 'Hanya menggunakan SEO tanpa promosi berbayar' }
    ],
    correctKey: 'B',
    pembahasan: 'Untuk mencapai dua tujuan berbeda (brand awareness dan penjualan) secara bersamaan, diperlukan kombinasi strategi: konten organik/media sosial untuk membangun kesadaran dan keterikatan audiens dalam jangka panjang, serta iklan berbayar yang ditargetkan untuk mendorong konversi/penjualan dalam jangka pendek.'
  },

  // ==================== PART B: PILIHAN GANDA KOMPLEKS (No. 17 - 24) ====================
  {
    id: 17,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C4',
    title: 'Soal No. 17',
    context: 'Berikut adalah beberapa pernyataan mengenai proses digital onboarding. Pilihlah pernyataan yang BENAR (jawaban bisa lebih dari satu)!',
    multiOptions: [
      { key: 'A', label: 'Onboarding yang baik dapat menurunkan tingkat drop-off pengguna baru' },
      { key: 'B', label: 'Verifikasi identitas (KYC) hanya diperlukan pada aplikasi hiburan' },
      { key: 'C', label: 'Personalisasi preferensi pengguna termasuk bagian dari proses onboarding' },
      { key: 'D', label: 'Tutorial atau walkthrough fitur bertujuan membantu pengguna memahami cara kerja aplikasi' },
      { key: 'E', label: 'Onboarding yang rumit selalu meningkatkan keamanan data secara otomatis' }
    ],
    correctKeys: ['A', 'C', 'D'],
    pembahasan: 'Onboarding yang dirancang baik memang menurunkan drop-off (A benar), personalisasi termasuk tahap onboarding (C benar), dan walkthrough fitur membantu pemahaman pengguna (D benar). KYC diperlukan terutama pada aplikasi finansial/berisiko tinggi, bukan hanya aplikasi hiburan (B salah). Onboarding yang rumit tidak otomatis lebih aman, justru dapat menurunkan usability tanpa jaminan keamanan lebih baik (E salah).'
  },
  {
    id: 18,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C4',
    title: 'Soal No. 18',
    context: 'Manakah yang termasuk contoh media pemasaran digital berbayar (paid media)? (Jawaban bisa lebih dari satu)',
    multiOptions: [
      { key: 'A', label: 'Google Ads' },
      { key: 'B', label: 'Instagram Ads' },
      { key: 'C', label: 'Postingan organik di akun Instagram bisnis tanpa promosi' },
      { key: 'D', label: 'TikTok Ads' },
      { key: 'E', label: 'Artikel blog SEO yang muncul organik di pencarian' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pembahasan: 'Google Ads, Instagram Ads, dan TikTok Ads merupakan bentuk paid media karena bisnis membayar untuk menampilkan iklan. Postingan organik dan artikel SEO organik termasuk owned/earned media karena tidak melibatkan pembayaran langsung untuk penayangannya.'
  },
  {
    id: 19,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C5',
    title: 'Soal No. 19',
    context: 'Sebuah aplikasi e-commerce mengalami penurunan jumlah pengguna baru yang menyelesaikan proses registrasi. Manakah tindakan berikut yang tepat untuk memperbaiki masalah tersebut? (Jawaban bisa lebih dari satu)',
    multiOptions: [
      { key: 'A', label: 'Menyederhanakan jumlah langkah dan kolom data yang wajib diisi pada tahap awal' },
      { key: 'B', label: 'Menambahkan indikator progres (progress bar) agar pengguna tahu sejauh mana proses berlangsung' },
      { key: 'C', label: 'Menghapus seluruh proses verifikasi keamanan meskipun berisiko terhadap penipuan' },
      { key: 'D', label: 'Memberikan opsi masuk cepat (misalnya melalui akun Google/media sosial) untuk mempercepat registrasi' },
      { key: 'E', label: 'Memperbanyak jumlah dokumen yang harus diunggah pada tahap pertama' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pembahasan: 'Menyederhanakan langkah (A), menambahkan progress bar (B), dan menyediakan opsi single sign-on (D) merupakan praktik terbaik untuk mengurangi hambatan onboarding. Menghapus verifikasi keamanan (C) berisiko terhadap penipuan dan pelanggaran regulasi, sedangkan menambah dokumen di awal (E) justru dapat meningkatkan drop-off.'
  },
  {
    id: 20,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C3',
    title: 'Soal No. 20',
    context: 'Berikut merupakan pernyataan mengenai Search Engine Optimization (SEO). Pilihlah pernyataan yang TIDAK TEPAT/SALAH mengenai SEO (jawaban bisa lebih dari satu)!',
    multiOptions: [
      { key: 'A', label: 'Menulis artikel dengan kata kunci relevan yang sering dicari target audiens termasuk praktik SEO yang baik' },
      { key: 'B', label: 'SEO dilakukan dengan membayar penyedia mesin pencari agar tautan selalu muncul di posisi teratas hasil pencarian' },
      { key: 'C', label: 'Kecepatan loading halaman website memengaruhi keberhasilan SEO' },
      { key: 'D', label: 'Struktur URL dan judul halaman yang jelas termasuk bagian dari praktik SEO' },
      { key: 'E', label: 'Membeli ribuan backlink dari situs tidak relevan secara massal dalam waktu singkat termasuk praktik SEO yang baik dan dianjurkan' }
    ],
    correctKeys: ['B', 'E'],
    pembahasan: 'SEO bersifat organik dan tidak melibatkan pembayaran langsung ke mesin pencari untuk posisi teratas, sehingga pernyataan B keliru (itu ciri SEM, bukan SEO). Membeli backlink secara massal dari situs tidak relevan termasuk praktik black hat SEO yang justru dapat menurunkan reputasi situs (E keliru). Pernyataan A, C, dan D merupakan praktik SEO organik yang benar.'
  },
  {
    id: 21,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C3',
    title: 'Soal No. 21',
    context: 'Manakah pernyataan berikut yang tepat mengenai influencer marketing? (Jawaban bisa lebih dari satu)',
    multiOptions: [
      { key: 'A', label: 'Memanfaatkan kepercayaan pengikut terhadap figur tertentu untuk mempromosikan produk' },
      { key: 'B', label: 'Selalu lebih murah dibandingkan seluruh jenis iklan digital lainnya' },
      { key: 'C', label: 'Efektivitasnya dapat diukur melalui engagement rate dan konversi penjualan dari tautan/kode unik' },
      { key: 'D', label: 'Hanya dapat dilakukan oleh perusahaan besar dengan anggaran tak terbatas' },
      { key: 'E', label: 'Kecocokan (relevansi) antara nilai merek dan audiens influencer memengaruhi keberhasilan kampanye' }
    ],
    correctKeys: ['A', 'C', 'E'],
    pembahasan: 'Influencer marketing memang memanfaatkan kepercayaan audiens (A) dan dapat diukur melalui metrik seperti engagement dan konversi menggunakan kode unik (C), serta kecocokan nilai merek dengan audiens sangat memengaruhi hasil kampanye (E). Namun biayanya tidak selalu lebih murah (B salah) dan dapat pula dilakukan oleh UMKM dengan micro/nano-influencer (D salah).'
  },
  {
    id: 22,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C4',
    title: 'Soal No. 22',
    context: 'Perhatikan pernyataan mengenai evaluasi kampanye pemasaran digital berikut. Manakah yang tepat? (Jawaban bisa lebih dari satu)',
    multiOptions: [
      { key: 'A', label: 'Conversion rate menunjukkan persentase pengunjung yang melakukan tindakan yang diinginkan (misalnya membeli)' },
      { key: 'B', label: 'Customer Acquisition Cost (CAC) yang semakin tinggi selalu menandakan kampanye semakin berhasil' },
      { key: 'C', label: 'Return on Investment (ROI) digunakan untuk menilai keuntungan yang diperoleh dibanding biaya yang dikeluarkan' },
      { key: 'D', label: 'CTR yang tinggi tanpa disertai konversi yang baik menandakan perlunya evaluasi landing page atau penawaran' },
      { key: 'E', label: 'Engagement rate hanya relevan untuk mengukur keberhasilan email marketing' }
    ],
    correctKeys: ['A', 'C', 'D'],
    pembahasan: 'Conversion rate (A) dan ROI (C) memang digunakan sebagaimana dijelaskan, serta CTR tinggi tanpa konversi baik mengindikasikan perlunya evaluasi pada tahap setelah klik (D). CAC yang tinggi justru menandakan biaya perolehan pelanggan semakin mahal/tidak efisien, bukan tanda keberhasilan (B salah). Engagement rate relevan untuk berbagai media, terutama media sosial, bukan hanya email marketing (E salah).'
  },
  {
    id: 23,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C5',
    title: 'Soal No. 23',
    context: 'Sebuah bisnis fesyen daring mempertimbangkan kombinasi strategi pemasaran digital baru. Manakah kombinasi berikut yang secara konsep TEPAT digunakan untuk membangun loyalitas pelanggan lama sekaligus mendorong pembelian ulang? (Jawaban bisa lebih dari satu)',
    multiOptions: [
      { key: 'A', label: 'Email marketing berisi penawaran khusus berdasarkan riwayat pembelian pelanggan' },
      { key: 'B', label: 'Program loyalitas yang diinformasikan melalui notifikasi aplikasi (push notification)' },
      { key: 'C', label: 'Iklan pencarian (SEM) yang menyasar kata kunci umum untuk audiens baru yang belum mengenal merek' },
      { key: 'D', label: 'Konten edukatif rutin di media sosial yang menjaga keterikatan (engagement) pelanggan lama' },
      { key: 'E', label: 'Menghentikan seluruh komunikasi setelah transaksi pertama selesai' }
    ],
    correctKeys: ['A', 'B', 'D'],
    pembahasan: 'Email marketing bertarget (A), push notification program loyalitas (B), dan konten rutin yang menjaga engagement (D) merupakan strategi yang tepat untuk retensi dan pembelian ulang karena menyasar pelanggan yang sudah ada. SEM untuk kata kunci umum lebih cocok untuk akuisisi pelanggan baru, bukan retensi pelanggan lama (C kurang tepat untuk tujuan ini), dan menghentikan komunikasi justru menurunkan loyalitas (E salah).'
  },
  {
    id: 24,
    section: 'B',
    sectionTitle: 'B. PILIHAN GANDA KOMPLEKS (No. 17–24)',
    type: 'pg_kompleks',
    cognitiveLevel: 'C3',
    title: 'Soal No. 24',
    context: 'Manakah pernyataan berikut yang benar mengenai elemen digital onboarding yang efektif? (Jawaban bisa lebih dari satu)',
    multiOptions: [
      { key: 'A', label: 'Bahasa instruksi yang sederhana dan mudah dipahami membantu pengguna baru' },
      { key: 'B', label: 'Proses onboarding sebaiknya dirancang seragam untuk semua jenis pengguna tanpa personalisasi' },
      { key: 'C', label: 'Umpan balik (feedback) visual seperti tanda centang saat data berhasil diisi meningkatkan kenyamanan pengguna' },
      { key: 'D', label: 'Waktu penyelesaian onboarding yang terlalu panjang cenderung meningkatkan risiko pengguna berhenti di tengah jalan' },
      { key: 'E', label: 'Keamanan data pengguna tidak perlu menjadi prioritas dalam mendesain onboarding' }
    ],
    correctKeys: ['A', 'C', 'D'],
    pembahasan: 'Bahasa yang sederhana (A), umpan balik visual (C), dan kesadaran akan risiko drop-off akibat proses yang panjang (D) merupakan prinsip onboarding yang baik. Personalisasi justru dianjurkan agar sesuai kebutuhan pengguna (B salah), dan keamanan data tetap harus menjadi prioritas utama, terlebih pada aplikasi yang menangani data sensitif (E salah).'
  },

  // ==================== PART C: PERNYATAAN BENAR - SALAH (No. 25 - 32) ====================
  {
    id: 25,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C2',
    title: 'Soal No. 25',
    context: 'Cermati pernyataan-pernyataan berikut terkait digital onboarding, tentukan B (Benar) atau S (Salah)!',
    statements: [
      { id: 1, text: '1) Digital onboarding hanya berlaku untuk aplikasi perbankan.', correctAnswer: 'S' },
      { id: 2, text: '2) Verifikasi OTP (One Time Password) merupakan salah satu bentuk keamanan dalam proses onboarding.', correctAnswer: 'B' },
      { id: 3, text: '3) Tahap pengenalan fitur bertujuan membantu pengguna memahami cara menggunakan produk.', correctAnswer: 'B' },
      { id: 4, text: '4) Onboarding yang baik tidak berpengaruh terhadap tingkat retensi pengguna.', correctAnswer: 'S' }
    ],
    pembahasan: '(1) Salah, karena onboarding berlaku pada berbagai jenis platform digital, tidak terbatas pada aplikasi perbankan. (2) Benar, OTP merupakan salah satu metode verifikasi keamanan. (3) Benar, tahap pengenalan fitur memang bertujuan membantu pemahaman pengguna. (4) Salah, karena onboarding yang baik justru berpengaruh positif terhadap retensi pengguna.'
  },
  {
    id: 26,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C3',
    title: 'Soal No. 26',
    context: 'Cermati pernyataan berikut terkait media pemasaran digital, tentukan B (Benar) atau S (Salah)!',
    statements: [
      { id: 1, text: '1) SEO merupakan strategi pemasaran digital yang bersifat berbayar langsung ke mesin pencari untuk posisi teratas.', correctAnswer: 'S' },
      { id: 2, text: '2) Content marketing berfokus pada penyediaan konten yang bernilai bagi audiens.', correctAnswer: 'B' },
      { id: 3, text: '3) Email marketing dapat dipersonalisasi berdasarkan riwayat interaksi pelanggan.', correctAnswer: 'B' },
      { id: 4, text: '4) Media sosial hanya dapat digunakan untuk pemasaran organik, tidak dapat digunakan untuk iklan berbayar.', correctAnswer: 'S' }
    ],
    pembahasan: '(1) Salah, SEO bersifat organik, bukan berbayar (yang berbayar adalah SEM). (2) Benar sesuai definisi content marketing. (3) Benar, personalisasi email berdasarkan data pelanggan adalah praktik umum. (4) Salah, media sosial dapat digunakan baik untuk pemasaran organik maupun iklan berbayar (social ads).'
  },
  {
    id: 27,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C2',
    title: 'Soal No. 27',
    context: 'Cermati pernyataan berikut tentang elemen onboarding, tentukan B (Benar) atau S (Salah)!',
    statements: [
      { id: 1, text: '1) Progress bar berfungsi menunjukkan sejauh mana tahapan onboarding telah diselesaikan pengguna.', correctAnswer: 'B' },
      { id: 2, text: '2) Single sign-on (masuk melalui akun Google/media sosial) dapat mempercepat proses registrasi.', correctAnswer: 'B' },
      { id: 3, text: '3) Semakin banyak kolom data yang wajib diisi di awal, semakin tinggi tingkat penyelesaian (completion rate) onboarding.', correctAnswer: 'S' },
      { id: 4, text: '4) Tooltip dan walkthrough termasuk elemen visual yang membantu pengenalan fitur.', correctAnswer: 'B' }
    ],
    pembahasan: '(1) dan (2) Benar sesuai fungsinya masing-masing. (3) Salah, karena semakin banyak kolom wajib di awal justru cenderung menurunkan completion rate akibat pengguna merasa terbebani. (4) Benar, tooltip dan walkthrough memang elemen visual pengenalan fitur.'
  },
  {
    id: 28,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C4',
    title: 'Soal No. 28',
    context: 'Cermati kasus berikut: Aplikasi "BeliCepat" menerapkan proses registrasi dalam satu langkah panjang berisi 12 kolom data, tanpa indikator progres, dan tanpa opsi masuk cepat melalui akun lain. Tentukan B (Benar) atau S (Salah) untuk setiap analisis berikut!',
    statements: [
      { id: 1, text: '1) Desain onboarding aplikasi tersebut berisiko tinggi menyebabkan drop-off pengguna.', correctAnswer: 'B' },
      { id: 2, text: '2) Ketiadaan progress bar dapat membuat pengguna merasa proses registrasi tidak jelas ujungnya.', correctAnswer: 'B' },
      { id: 3, text: '3) Ketiadaan opsi masuk cepat (single sign-on) umumnya mempercepat proses registrasi pengguna baru.', correctAnswer: 'S' },
      { id: 4, text: '4) Berdasarkan prinsip UX onboarding, aplikasi tersebut sebaiknya memecah proses menjadi beberapa langkah singkat.', correctAnswer: 'B' }
    ],
    pembahasan: '(1) Benar, karena 12 kolom sekaligus tanpa pemecahan langkah berisiko tinggi menimbulkan drop-off. (2) Benar, tanpa progress bar pengguna kehilangan gambaran proses. (3) Salah, justru ketiadaan opsi masuk cepat memperlambat proses registrasi. (4) Benar, sesuai prinsip progressive disclosure dalam UX onboarding.'
  },
  {
    id: 29,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C3',
    title: 'Soal No. 29',
    context: 'Cermati pernyataan berikut mengenai pengukuran efektivitas pemasaran digital, tentukan B (Benar) atau S (Salah)!',
    statements: [
      { id: 1, text: '1) Click Through Rate (CTR) mengukur persentase orang yang mengklik iklan dari jumlah orang yang melihatnya.', correctAnswer: 'B' },
      { id: 2, text: '2) Conversion rate mengukur jumlah pengikut baru di akun media sosial.', correctAnswer: 'S' },
      { id: 3, text: '3) Customer Acquisition Cost (CAC) yang rendah menunjukkan efisiensi biaya dalam mendapatkan pelanggan baru.', correctAnswer: 'B' },
      { id: 4, text: '4) Return on Investment (ROI) digunakan untuk mengukur kepuasan pelanggan terhadap produk.', correctAnswer: 'S' }
    ],
    pembahasan: '(1) Benar sesuai definisi CTR. (2) Salah, conversion rate mengukur persentase pengunjung yang melakukan tindakan yang diinginkan (misalnya pembelian), bukan jumlah pengikut. (3) Benar, CAC rendah menandakan efisiensi biaya akuisisi pelanggan. (4) Salah, ROI mengukur keuntungan dibanding biaya yang dikeluarkan, bukan kepuasan pelanggan.'
  },
  {
    id: 30,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C2',
    title: 'Soal No. 30',
    context: 'Cermati pernyataan berikut mengenai jenis-jenis media pemasaran digital, tentukan B (Benar) atau S (Salah)!',
    statements: [
      { id: 1, text: '1) Marketplace seperti Shopee dan Tokopedia dapat berfungsi sebagai media pemasaran sekaligus saluran penjualan.', correctAnswer: 'B' },
      { id: 2, text: '2) Native advertising adalah iklan yang tampilannya menyerupai konten asli platform tempat iklan tersebut ditayangkan.', correctAnswer: 'B' },
      { id: 3, text: '3) Podcast tidak dapat digunakan sebagai media pemasaran digital.', correctAnswer: 'S' },
      { id: 4, text: '4) Push notification aplikasi dapat digunakan untuk menyampaikan promosi kepada pengguna yang sudah terdaftar.', correctAnswer: 'B' }
    ],
    pembahasan: '(1) Benar, marketplace berfungsi ganda. (2) Benar sesuai definisi native advertising. (3) Salah, podcast dapat digunakan sebagai media pemasaran melalui sponsorship atau konten bermerek. (4) Benar, push notification lazim digunakan untuk promosi kepada pengguna terdaftar.'
  },
  {
    id: 31,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C4',
    title: 'Soal No. 31',
    context: 'Cermati kasus berikut: Sebuah brand melakukan kampanye di tiga media berbeda dan mendapati bahwa media sosial menghasilkan engagement tinggi namun penjualan rendah, sementara SEM menghasilkan penjualan tinggi dengan biaya cukup besar. Tentukan B (Benar) atau S (Salah) untuk setiap analisis berikut!',
    statements: [
      { id: 1, text: '1) Media sosial lebih cocok digunakan untuk membangun kesadaran merek dan interaksi audiens.', correctAnswer: 'B' },
      { id: 2, text: '2) SEM cenderung lebih efektif untuk mendorong konversi langsung karena menyasar audiens dengan intensi pencarian tinggi.', correctAnswer: 'B' },
      { id: 3, text: '3) Karena SEM menghasilkan penjualan tinggi, media sosial sebaiknya dihentikan sepenuhnya.', correctAnswer: 'S' },
      { id: 4, text: '4) Kombinasi kedua media tersebut dapat saling melengkapi dalam funnel pemasaran, dari kesadaran hingga konversi.', correctAnswer: 'B' }
    ],
    pembahasan: '(1) dan (2) Benar sesuai karakteristik masing-masing media. (3) Salah, karena media sosial tetap berperan penting dalam membangun kesadaran merek pada tahap awal funnel meskipun konversinya rendah. (4) Benar, kombinasi media pada berbagai tahap funnel (awareness-consideration-conversion) umumnya saling melengkapi.'
  },
  {
    id: 32,
    section: 'C',
    sectionTitle: 'C. PERNYATAAN BENAR – SALAH (No. 25–32)',
    type: 'bs',
    cognitiveLevel: 'C3',
    title: 'Soal No. 32',
    context: 'Cermati pernyataan berikut mengenai hubungan digital onboarding dan pemasaran digital, tentukan B (Benar) atau S (Salah)!',
    statements: [
      { id: 1, text: '1) Pengalaman onboarding yang buruk dapat memengaruhi citra merek meskipun kampanye pemasaran sudah efektif menarik banyak pengunjung.', correctAnswer: 'B' },
      { id: 2, text: '2) Pemasaran digital hanya bertugas menarik pengunjung, sedangkan onboarding tidak berkaitan dengan keberhasilan pemasaran secara keseluruhan.', correctAnswer: 'S' },
      { id: 3, text: '3) Onboarding yang efektif dapat meningkatkan kemungkinan pengguna baru menjadi pelanggan setia.', correctAnswer: 'B' },
      { id: 4, text: '4) Investasi besar pada iklan tidak akan berdampak optimal apabila proses onboarding menyulitkan pengguna baru.', correctAnswer: 'B' }
    ],
    pembahasan: '(1), (3), dan (4) Benar karena onboarding merupakan kelanjutan penting dari upaya pemasaran digital dalam mengonversi pengunjung menjadi pengguna aktif dan loyal. (2) Salah, karena onboarding justru sangat berkaitan dengan keberhasilan keseluruhan strategi pemasaran, sebab pengunjung yang berhasil ditarik iklan bisa hilang jika onboarding buruk.'
  },

  // ==================== PART D: MENJODOHKAN (No. 33 - 40) ====================
  // Kelompok 1 - Ruang Lingkup Digital Onboarding (33 - 36)
  {
    id: 33,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C1',
    title: 'Soal No. 33 (Kelompok 1)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '33. Know Your Customer (KYC)', correctColBKey: 'P', correctColBText: 'P. Proses verifikasi identitas pengguna untuk memastikan keaslian data dan mencegah penipuan' }
    ],
    matchingOptions: [
      { key: 'P', text: 'P. Proses verifikasi identitas pengguna untuk memastikan keaslian data dan mencegah penipuan' },
      { key: 'Q', text: 'Q. Indikator visual yang menunjukkan sejauh mana tahapan proses telah diselesaikan pengguna' },
      { key: 'R', text: 'R. Rangkaian tampilan yang memandu pengguna memahami cara menggunakan fitur utama aplikasi' },
      { key: 'S', text: 'S. Persentase pengguna yang berhenti di tengah proses sebelum menyelesaikan tahapan yang ditentukan' },
      { key: 'T', text: 'T. Strategi mengirimkan pesan promosi melalui surel kepada pelanggan (opsi pengecoh)' },
      { key: 'U', text: 'U. Iklan yang tampilannya menyerupai konten asli suatu platform (opsi pengecoh)' }
    ],
    pembahasan: 'KYC (33) adalah proses verifikasi identitas pengguna untuk memastikan keaslian data dan mencegah penipuan (Pasangan: P).'
  },
  {
    id: 34,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C2',
    title: 'Soal No. 34 (Kelompok 1)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '34. Progress bar', correctColBKey: 'Q', correctColBText: 'Q. Indikator visual yang menunjukkan sejauh mana tahapan proses telah diselesaikan pengguna' }
    ],
    matchingOptions: [
      { key: 'P', text: 'P. Proses verifikasi identitas pengguna untuk memastikan keaslian data dan mencegah penipuan' },
      { key: 'Q', text: 'Q. Indikator visual yang menunjukkan sejauh mana tahapan proses telah diselesaikan pengguna' },
      { key: 'R', text: 'R. Rangkaian tampilan yang memandu pengguna memahami cara menggunakan fitur utama aplikasi' },
      { key: 'S', text: 'S. Persentase pengguna yang berhenti di tengah proses sebelum menyelesaikan tahapan yang ditentukan' },
      { key: 'T', text: 'T. Strategi mengirimkan pesan promosi melalui surel kepada pelanggan (opsi pengecoh)' },
      { key: 'U', text: 'U. Iklan yang tampilannya menyerupai konten asli suatu platform (opsi pengecoh)' }
    ],
    pembahasan: 'Progress bar (34) adalah indikator visual yang menunjukkan sejauh mana tahapan proses telah diselesaikan pengguna (Pasangan: Q).'
  },
  {
    id: 35,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C1',
    title: 'Soal No. 35 (Kelompok 1)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '35. Product walkthrough', correctColBKey: 'R', correctColBText: 'R. Rangkaian tampilan yang memandu pengguna memahami cara menggunakan fitur utama aplikasi' }
    ],
    matchingOptions: [
      { key: 'P', text: 'P. Proses verifikasi identitas pengguna untuk memastikan keaslian data dan mencegah penipuan' },
      { key: 'Q', text: 'Q. Indikator visual yang menunjukkan sejauh mana tahapan proses telah diselesaikan pengguna' },
      { key: 'R', text: 'R. Rangkaian tampilan yang memandu pengguna memahami cara menggunakan fitur utama aplikasi' },
      { key: 'S', text: 'S. Persentase pengguna yang berhenti di tengah proses sebelum menyelesaikan tahapan yang ditentukan' },
      { key: 'T', text: 'T. Strategi mengirimkan pesan promosi melalui surel kepada pelanggan (opsi pengecoh)' },
      { key: 'U', text: 'U. Iklan yang tampilannya menyerupai konten asli suatu platform (opsi pengecoh)' }
    ],
    pembahasan: 'Product walkthrough (35) adalah rangkaian tampilan yang memandu pengguna memahami cara menggunakan fitur utama aplikasi (Pasangan: R).'
  },
  {
    id: 36,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C3',
    title: 'Soal No. 36 (Kelompok 1)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '36. Drop-off rate', correctColBKey: 'S', correctColBText: 'S. Persentase pengguna yang berhenti di tengah proses sebelum menyelesaikan tahapan yang ditentukan' }
    ],
    matchingOptions: [
      { key: 'P', text: 'P. Proses verifikasi identitas pengguna untuk memastikan keaslian data dan mencegah penipuan' },
      { key: 'Q', text: 'Q. Indikator visual yang menunjukkan sejauh mana tahapan proses telah diselesaikan pengguna' },
      { key: 'R', text: 'R. Rangkaian tampilan yang memandu pengguna memahami cara menggunakan fitur utama aplikasi' },
      { key: 'S', text: 'S. Persentase pengguna yang berhenti di tengah proses sebelum menyelesaikan tahapan yang ditentukan' },
      { key: 'T', text: 'T. Strategi mengirimkan pesan promosi melalui surel kepada pelanggan (opsi pengecoh)' },
      { key: 'U', text: 'U. Iklan yang tampilannya menyerupai konten asli suatu platform (opsi pengecoh)' }
    ],
    pembahasan: 'Drop-off rate (36) adalah persentase pengguna yang berhenti di tengah proses sebelum menyelesaikan tahapan yang ditentukan (Pasangan: S).'
  },

  // Kelompok 2 - Berbagai Media dalam Pemasaran Digital (37 - 40)
  {
    id: 37,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C2',
    title: 'Soal No. 37 (Kelompok 2)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '37. Search Engine Optimization (SEO)', correctColBKey: 'W', correctColBText: 'W. Optimasi konten dan struktur situs web secara organik agar mudah ditemukan mesin pencari' }
    ],
    matchingOptions: [
      { key: 'V', text: 'V. Biaya rata-rata yang dikeluarkan perusahaan untuk memperoleh satu pelanggan baru' },
      { key: 'W', text: 'W. Optimasi konten dan struktur situs web secara organik agar mudah ditemukan mesin pencari' },
      { key: 'X', text: 'X. Kerja sama dengan tokoh berpengaruh di media sosial untuk mempromosikan produk kepada pengikutnya' },
      { key: 'Y', text: 'Y. Iklan yang dirancang menyerupai bentuk konten asli platform tempat iklan tersebut ditayangkan' },
      { key: 'Z', text: 'Z. Pengukuran persentase klik dibanding jumlah tayangan iklan (opsi pengecoh)' }
    ],
    pembahasan: 'SEO (37) adalah optimasi konten dan struktur situs web secara organik agar mudah ditemukan mesin pencari (Pasangan: W).'
  },
  {
    id: 38,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C1',
    title: 'Soal No. 38 (Kelompok 2)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '38. Influencer/KOL Marketing', correctColBKey: 'X', correctColBText: 'X. Kerja sama dengan tokoh berpengaruh di media sosial untuk mempromosikan produk kepada pengikutnya' }
    ],
    matchingOptions: [
      { key: 'V', text: 'V. Biaya rata-rata yang dikeluarkan perusahaan untuk memperoleh satu pelanggan baru' },
      { key: 'W', text: 'W. Optimasi konten dan struktur situs web secara organik agar mudah ditemukan mesin pencari' },
      { key: 'X', text: 'X. Kerja sama dengan tokoh berpengaruh di media sosial untuk mempromosikan produk kepada pengikutnya' },
      { key: 'Y', text: 'Y. Iklan yang dirancang menyerupai bentuk konten asli platform tempat iklan tersebut ditayangkan' },
      { key: 'Z', text: 'Z. Pengukuran persentase klik dibanding jumlah tayangan iklan (opsi pengecoh)' }
    ],
    pembahasan: 'Influencer/KOL Marketing (38) adalah kerja sama dengan tokoh berpengaruh di media sosial untuk mempromosikan produk kepada pengikutnya (Pasangan: X).'
  },
  {
    id: 39,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C3',
    title: 'Soal No. 39 (Kelompok 2)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '39. Customer Acquisition Cost (CAC)', correctColBKey: 'V', correctColBText: 'V. Biaya rata-rata yang dikeluarkan perusahaan untuk memperoleh satu pelanggan baru' }
    ],
    matchingOptions: [
      { key: 'V', text: 'V. Biaya rata-rata yang dikeluarkan perusahaan untuk memperoleh satu pelanggan baru' },
      { key: 'W', text: 'W. Optimasi konten dan struktur situs web secara organik agar mudah ditemukan mesin pencari' },
      { key: 'X', text: 'X. Kerja sama dengan tokoh berpengaruh di media sosial untuk mempromosikan produk kepada pengikutnya' },
      { key: 'Y', text: 'Y. Iklan yang dirancang menyerupai bentuk konten asli platform tempat iklan tersebut ditayangkan' },
      { key: 'Z', text: 'Z. Pengukuran persentase klik dibanding jumlah tayangan iklan (opsi pengecoh)' }
    ],
    pembahasan: 'CAC (39) adalah biaya rata-rata yang dikeluarkan perusahaan untuk memperoleh satu pelanggan baru (Pasangan: V).'
  },
  {
    id: 40,
    section: 'D',
    sectionTitle: 'D. MENJODOHKAN (No. 33–40)',
    type: 'menjodohkan',
    cognitiveLevel: 'C2',
    title: 'Soal No. 40 (Kelompok 2)',
    context: 'Jodohkan istilah pada Kolom A dengan pernyataan/penjelasan yang paling tepat pada Kolom B!',
    matchingItems: [
      { id: 1, colA: '40. Native Advertising', correctColBKey: 'Y', correctColBText: 'Y. Iklan yang dirancang menyerupai bentuk konten asli platform tempat iklan tersebut ditayangkan' }
    ],
    matchingOptions: [
      { key: 'V', text: 'V. Biaya rata-rata yang dikeluarkan perusahaan untuk memperoleh satu pelanggan baru' },
      { key: 'W', text: 'W. Optimasi konten dan struktur situs web secara organik agar mudah ditemukan mesin pencari' },
      { key: 'X', text: 'X. Kerja sama dengan tokoh berpengaruh di media sosial untuk mempromosikan produk kepada pengikutnya' },
      { key: 'Y', text: 'Y. Iklan yang dirancang menyerupai bentuk konten asli platform tempat iklan tersebut ditayangkan' },
      { key: 'Z', text: 'Z. Pengukuran persentase klik dibanding jumlah tayangan iklan (opsi pengecoh)' }
    ],
    pembahasan: 'Native Advertising (40) adalah iklan yang dirancang menyerupai bentuk konten asli platform tempat iklan tersebut ditayangkan (Pasangan: Y).'
  }
];
