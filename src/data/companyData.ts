// SEMUA KONTEN DIUBAH DI SINI. Data bertanda "contoh" wajib diganti sebelum tayang.
export const company = {
  name: "PT Mitra Atedaselaras",
  motto: "Mitra Membangun",
  headline: "Mitra Anda mengelola lahan hijau yang produktif dan terawat",
  sub: "Layanan kehutanan, pertanian, perkebunan, lanskap, lapangan golf, dan pusat rekreasi.",
  about: "PT Mitra Atedaselaras mendampingi pemilik dan pengelola lahan sejak tahap perencanaan, pelaksanaan, hingga pemeliharaan.",
  phone: "+62 812-0000-0000", // contoh
  whatsapp: "6281200000000", // contoh, tanpa "+"
  waMessage: "Halo PT Mitra Atedaselaras, saya ingin berkonsultasi.",
  email: "info@contoh.co.id", // contoh
  address: "Jl. Contoh Raya No. 10, Jakarta", // contoh
  mapQuery: "Jakarta, Indonesia",
  hours: "Senin–Jumat, 08.00–17.00 WIB",
  socials: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
  ],
};
export const vision = "Menjadi mitra tepercaya dalam pengelolaan lahan hijau yang produktif dan lestari di Indonesia.";
export const missions = ["Memberi solusi sesuai kondisi lahan.", "Bekerja aman, terukur, dan ramah lingkungan.", "Membangun kemitraan jangka panjang."];
export const values = ["Integritas", "Ketelitian", "Kelestarian", "Kemitraan"];
export const usps = [
  { title: "Satu mitra, banyak keahlian", text: "Dari hutan tanaman hingga lapangan golf dalam satu koordinasi." },
  { title: "Berbasis survei lapangan", text: "Rekomendasi disusun dari kondisi tanah, air, dan iklim setempat." },
  { title: "Laporan berkala", text: "Progres pekerjaan terdokumentasi dan mudah dipantau." },
];
export const team = [ // contoh
  { role: "Direktur Utama", text: "Arah perusahaan dan kemitraan" },
  { role: "Manajer Operasional", text: "Pelaksanaan proyek dan mutu" },
  { role: "Ahli Agronomi & Kehutanan", text: "Kajian teknis lahan" },
  { role: "Arsitek Lanskap", text: "Perancangan ruang hijau" },
];
export const services = [
  { name: "Kehutanan", desc: "Pengembangan dan pemeliharaan hutan tanaman serta rehabilitasi lahan.", scope: ["Inventarisasi tegakan", "Pembibitan dan penanaman", "Pemeliharaan"] },
  { name: "Pertanian & Hortikultura", desc: "Pendampingan budidaya tanaman pangan, buah, sayur, dan tanaman hias.", scope: ["Analisis tanah", "Sistem irigasi", "Pengendalian hama terpadu"] },
  { name: "Perkebunan", desc: "Pembukaan, penanaman, dan perawatan kebun secara terencana.", scope: ["Studi kesesuaian lahan", "Penanaman", "Pemupukan"] },
  { name: "Lanskap", desc: "Desain dan pembangunan taman untuk kawasan komersial, industri, dan hunian.", scope: ["Desain", "Konstruksi taman", "Perawatan rutin"] },
  { name: "Lapangan Golf", desc: "Konstruksi dan pemeliharaan rumput serta area permainan.", scope: ["Pembentukan lahan dan drainase", "Penanaman rumput", "Perawatan green dan fairway"] },
  { name: "Pusat Rekreasi", desc: "Perencanaan dan penataan kawasan rekreasi luar ruang.", scope: ["Masterplan", "Penataan kawasan", "Fasilitas pendukung"] },
];
export const products = [ // contoh
  { name: "Bibit & Benih Unggul", desc: "Penyediaan bibit tanaman kehutanan, buah, hortikultura, dan tanaman hias siap tanam.", variants: ["Bibit pohon keras & pionir", "Bibit buah & hortikultura", "Tanaman hias & peneduh"] },
  { name: "Rumput Lapangan & Lanskap", desc: "Rumput berkualitas untuk taman, area komersial, hingga lapangan golf.", variants: ["Bermuda & Zoysia", "Rumput Gajah Mini", "Rumput khusus green & fairway"] },
  { name: "Pupuk & Media Tanam", desc: "Nutrisi dan pembenah tanah untuk mendukung pertumbuhan tanaman optimal.", variants: ["Pupuk organik & kompos", "Media tanam siap pakai", "Mikoriza & pembenah tanah"] },
  { name: "Sistem Irigasi & Drainase", desc: "Komponen pengairan dan pengelolaan air untuk kebun, taman, dan lapangan.", variants: ["Sprinkler otomatis", "Sistem irigasi tetes (drip)", "Pipa & komponen drainase"] },
  { name: "Perlengkapan Perawatan Lahan", desc: "Peralatan kerja untuk pemeliharaan rumput, pemangkasan, dan operasional taman.", variants: ["Mesin potong rumput", "Alat pangkas & semprot", "Perlengkapan keselamatan kerja"] },
  { name: "Material Hardscape & Taman", desc: "Elemen pendukung penataan kawasan hijau dan area rekreasi luar ruang.", variants: ["Batu alam & stepping stone", "Paving ramah lingkungan", "Bangku & penanda kawasan"] },
];
export const projects = [ // contoh
  { title: "Rehabilitasi Lahan Bekas Tambang", category: "Kehutanan", result: "Penanaman tanaman pionir dan pemeliharaan bertahap." },
  { title: "Kebun Buah Terpadu", category: "Perkebunan", result: "Tata blok tanam dan jaringan irigasi." },
  { title: "Taman Kawasan Industri", category: "Lanskap", result: "Desain, penanaman, dan perawatan area hijau." },
  { title: "Renovasi Fairway", category: "Lapangan Golf", result: "Perbaikan drainase dan penanaman ulang rumput." },
  { title: "Area Rekreasi Keluarga", category: "Lanskap", result: "Penataan jalur pejalan kaki dan taman tematik." },
];
export const clients = ["Mitra Contoh A", "Mitra Contoh B", "Mitra Contoh C", "Mitra Contoh D"];
export const testimonials = [ // contoh, ganti dengan testimoni asli
  { quote: "Contoh testimoni: pekerjaan dijadwalkan jelas dan dilaporkan rutin.", by: "Nama Klien, Perusahaan A" },
  { quote: "Contoh testimoni: tim tanggap terhadap kondisi di lapangan.", by: "Nama Klien, Perusahaan B" },
];
export const waLink = (msg = company.waMessage) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`;
