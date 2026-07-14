export interface Teacher {
  id: string;
  name: string;
  degree?: string; // Optional degree field
  position: string;
  subject: string;
  address?: string;
  motto?: string;
  image?: string; // URL to image (optional for fallback testing)
  type: 'struktural' | 'reguler';
}

export const teachers: Teacher[] = [
  {
    id: '1',
    type: 'struktural',
    name: 'Dede Supardi',
    degree: 'S.Pd., M.Si.',
    position: 'Kepala Sekolah',
    subject: '',
    address: 'Kp.Babakan Rt 02/11 Kel.Bubulak Kec. Bogor Barat Kota Bogor',
    motto: 'Jangan takut melangkah, karena setiap perjalanan dimulai dari satu langkah kecil.',
    image: '/images/kepsek.jpeg'
  },
  {
    id: '2',
    type: 'struktural',
    name: 'Fariddudin Faisal',
    degree: 'S.Pd.I.',
    position: 'Wakil Kepala Sekolah/Yayasan',
    subject: '',
    address: 'Ciomas Hills Blok i10 No.14 Rt 02/09 Kec. Ciomas Kab Bogor',
    motto: 'Jika tidak ada Orang Baik disekitarmu, maka Jadilah Salah Satunya',
    image: '/images/farid.jpg'
  },
  {
    id: '3',
    type: 'struktural',
    name: 'ARIO SULISTIO PAMBUDI',
    degree: 'S.Pd.',
    position: 'Waka Kurikulum/Guru',
    subject: 'Matematika',
    address: 'PERUMAHAN OASIS HILLS BLOK H18 005/007',
    motto: 'Belajar dari siapapun, kapanpun dan dimanapun. Tidak boleh menyerah, kesalahan dapat diperbaiki tetapi menyerah adalah sebuah kegagalan.',
    image: '/images/ario.jpg'
  },
  {
    id: '4',
    type: 'struktural',
    name: 'TITIN SUTINI',
    degree: 'S.E., M.M.',
    position: 'KA. KOMPETENSI',
    subject: 'Produktif Pemasaran',
    address: 'Carangpulang Rt. 03/RW.04 No. 1, Cikarawang Dramaga Bogor',
    motto: 'Iman Ilmu Amal.',
    image: '/images/hjtitin.jpg'
  },
  {
    id: '5',
    type: 'struktural',
    name: 'Hanzarsyah',
    degree: 'S.E., M.Si.',
    position: 'Kaprodi DKV',
    subject: 'Administrasi Transaksi dan Dasar DKV',
    address: 'Perum Altari, Jl. Gunung Agung, Blok D03/06, RT 008/RW 012, Ciomas, Bogor',
    motto: 'Berbeda itu Indah',
    image: '/images/ha.jpg'
  },
  {
    id: '6',
    type: 'struktural',
    name: 'Ade Surahman',
    degree: 'S.Pd.I.',
    position: 'Waka Kesiswaan',
    subject: 'PAI',
    address: 'Lebaksari RT. 04 RW 10, Kelurahan Paledang, Kecamatan Bogor Tengah',
    motto: 'Terus Bergerak Dalam Kebaikan',
    image: '/images/ade.jpg'
  },
  // --- REGULAR TEACHERS & STAFF ---
  {
    id: 'r1',
    type: 'reguler',
    name: 'Janur Alam',
    degree: '',
    position: 'Guru ',
    subject: 'Penjas',
     address: 'Kp. Sirnaraga RT 03 RW 04 Ciomas Bogor',
    motto: 'Ilmu Adalah Penerang Hidup.',
    image: '/images/alam.jpg'
  },
  {
    id: 'r2',
    type: 'reguler',
    name: 'Awalus setiawan',
    degree: '',
    position: 'Guru',
    subject: 'PKN',
    address: 'Kp.cilubang rt 05/03 balumbang jaya kota bogor',
    motto: 'Tetap semangat dan jangan pantang menyerah.',
    image: '/images/awalus.jpg'
  },
  {
    id: 'r3',
    type: 'reguler',
    name: 'Nengsih Supratman',
    degree: 'S.Pd.',
    position: 'Guru',
    subject: 'Pemasaran & Sejarah Indonesia',
    address: 'Kp. Bojongrangkas rt 01/04 Ds. Bojongrangkas',
    motto: 'Bahagia itu sederhana, yaitu bersyukur tanpa henti.',
    // Deliberately empty image to test fallback edge case
    image: 'images/nengsih.jpg' 
  },
  {
    id: 'r4',
    type: 'reguler',
    name: 'Siti Mintarsih',
    degree: '',
    position: 'Guru',
    subject: 'Tahfidz',
    address: 'Cemplang Rt. 02 Rw.01 Cibungbulang',
    motto: 'Tidak ada kesempurnaan dalam hidup, namun selalu ada kesempatan untuk memperbaiki diri.',
    image: 'images/hay.jpg'
  },
  {
    id: 'r5',
    type: 'reguler',
    name: 'Lia Amelianti ',
    degree: '.',
    position: 'Guru',
    subject: 'B.Indonesia',
    address: 'Lebak sari RT 04rw 10 Kel paledang ',
    motto: 'Jadilah manusia yang selalu bersyukur dan bermanfaat bagi orang lain.',
    image: '/images/lia.jpg'
  },
  {
    id: 'r6',
    type: 'reguler',
    name: 'Adang Jalu Ajie',
    degree: '',
    position: 'Guru',
    subject: 'Fiqih',
    address: 'Jln. HM. Syarifudin Sbj Pilar 2 Bubulak',
    motto: 'Syukuri apa yang ada. Hidup adalah anugerah',
    image: '/images/adang.jpeg'
  },
  {
    id: 'r7',
    type: 'reguler',
    name: 'Dian Kurnia Sutandar',
    degree: 'S.E.',
    position: 'Guru',
    subject: 'Prakarya kewirausahaan',
    address: 'Jln sindang barang pengkolan Rt. 08/04',
    motto: 'Tetaplah menjadi pribadi yang baik.',
    image: '/images/dian.jpg'
  },
  {
    id: 'r8',
    type: 'reguler',
    name: 'Erik Diliana',
    degree: '',
    position: 'Guru',
    subject: 'B.Inggris',
    address: 'Cilubang Tonggoh No. 09 RT. 002/010',
    motto: 'Jadilah puisi di tengah dunia yang terlalu banyak menuntut penjelasan.',
    image: '/images/erik.png'
  },
  {
    id: 'r9',
    type: 'reguler',
    name: 'Siti Nurjanah',
    degree: 'S.Pd.',
    position: 'Guru',
    subject: 'B.Indonesia',
    address: 'Ciberem Dramaga ',
    motto: 'Tetaplah rendah hati. Biar yang tinggi itu langit.',
    image: '/images/anah.png'
  },
  {
    id: 'r10',
    type: 'reguler',
    name: 'Hilman fauzi',
    degree: '',
    position: 'Humas',
    subject: 'Staff Umum',
    address: 'Lebak sari RT 04 RW 10 paledang bogor tengah',
    motto: 'SMK IT  YASIBA kepada lebih baik Dan sukses lagi kedepanannya. Amin',
    image: '/images/hilman.jpg'
  },
   {
    id: 'r11',
    type: 'reguler',
    name: 'Muhamad Fauzia Hakiki',
    degree: '',
    position: 'Guru',
    subject: 'Bahasa Inggris',
    address: 'Babakan rt 02 rw 09',
    motto: 'Masa depan tidak ditentukan oleh keberuntungan, tetapi oleh kerja keras dan ketekunan.',
    image: '/images/fauzi.jpeg'
  },
   {
    id: 'r12',
    type: 'reguler',
    name: 'Nova Azwar Ardiana',
    degree: 'S.Pd.',
    position: 'Pelatih Ekskul Futsal',
    subject: '',
    address: 'Komplek Taman Dramaga Indah Blok J-10 ',
    motto: 'Sang Juara tidak terbentuk dari sesuatu yang Mudah. Tidak ada Hasil yang indah dari proses yang Mudah. ',
    image: '/images/nova.png'
  },
    {
    id: 'r13',
    type: 'reguler',
    name: 'Dewi Herlina',
    degree: 'S.Pd.',
    position: 'Guru',
    subject: 'B.Indonesia',
    address: 'Jln. Batara Kp Rambay RT 01 RT 06 Kel. Ciluar Kec. Bogor Utara Kota Bogor',
    motto: 'Proses belajar terbaik adalah saat kita berhenti membandingkan halaman pertama kita dengan bab pertengahan hidup orang lain.',
    image: '/images/ratu.jpg'
  },
    {
    id: 'r14',
    type: 'reguler',
    name: 'Sena Setiani',
    degree: '',
    position: 'Guru',
    subject: 'B.Sunda',
    address: 'Desa Cigaleuh, Kec. lemahsugih, Kab. Majalengka ',
    motto: 'Aku tidak tahu dimana ujung perjalanan ini, aku tidak bisa menjanjikan apapun. Tapi, selama aku mampu, mimpi-mimpiku adalah prioritasku. ',
    image: '/images/sena.png'
  },
   {
    id: 'r15',
    type: 'reguler',
    name: 'Govin Syahroni Teguh Mulya',
    degree: 'S.Kom.',
    position: 'Guru',
    subject: 'Informatika & Pemasaran',
    address: 'Jl. Raya Cifor Gg. Pesantren 2, Kp. Bubulak. Kec. Bogor Barat ',
    motto: 'Setiap perjalanan besar selalu diawali dengan satu langkah kecil, Jangan tunggu sempurna untuk memulai, karena kesempurnaan lahir dari proses yang dijalani dengan tekun dan sabar. ',
    image: '/images/ghovin.jpg'
  },
   {
    id: 'r16',
    type: 'reguler',
    name: 'Nur Horiah',
    degree: '',
    position: 'Guru',
    subject: 'Informatika & Sejarah Indonesia',
    address: 'Ciomas Parakan ',
    motto: 'Masa depan dibangun dari rasa ingin tahu yang tidak pernah padam. ',
    image: '/images/oyi.png'
  },
  {
    id: 'r17',
    type: 'reguler',
    name: 'Tri Agung Permana Putra',
    degree: '',
    position: 'Guru',
    subject: 'Matematika',
    address: 'Dramaga Kp.Manggis Rt 02 Rw 04, Desa Dramaga, Kec. Dramaga, Kab. Bogor ',
    motto: 'Kehidupan itu seperti buku. Setiap lembar tidak selalu tentang kebahagiaan, terdapat beberapa ujian yang perlu dilewati. Doa yang diucapkan diantaranya dapat memperindah kisah hidupmu.  ',
    image: '/images/tri.JPG'
  },
];
