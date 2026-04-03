import {
  Youtube,
  Users,
  Clock,
  Eye,
  CheckCircle2,
  Star,
  MessageCircle,
  Zap,
  ShieldCheck,
  TrendingUp,
  Search,
  Tag,
  Type,
  Download,
  PlayCircle
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'views',
    title: 'Jasa Tambah View YouTube',
    description: 'Tingkatkan jangkauan video Anda dengan view berkualitas tinggi dan aman dari drop.',
    icon: Eye,
    price: 'Mulai Rp 10.000',
    features: ['High Retention', 'Aman Monetisasi', 'Proses Cepat', 'Garansi Refill'],
    isBestSeller: true
  },
  {
    id: 'watchtime',
    title: 'Jasa Jam Tayang (4000 Jam)',
    description: 'Solusi tercepat untuk mengejar syarat monetisasi YouTube 4000 jam tayang.',
    icon: Clock,
    price: 'Mulai Rp 150.000',
    features: ['Real Watch Time', 'Permanen', 'Support Monetisasi', 'Update Berkala'],
    isBestSeller: false
  },
  {
    id: 'subscribers',
    title: 'Jasa Tambah Subscriber',
    description: 'Bangun kredibilitas channel Anda dengan subscriber yang terlihat profesional.',
    icon: Users,
    price: 'Mulai Rp 25.000',
    features: ['Akun Berkualitas', 'Permanen', 'Tanpa Password', 'Privasi Terjaga'],
    isBestSeller: true
  },
  {
    id: 'accounts',
    title: 'Jual Akun YouTube Monet',
    description: 'Siap pakai untuk langsung menghasilkan uang. Tersedia berbagai niche.',
    icon: Youtube,
    price: 'Mulai Rp 1.500.000',
    features: ['Sudah Monetisasi', 'Email Utama', 'Niche Pilihan', 'Full Support'],
    isBestSeller: false
  }
];

export const TESTIMONIALS = [
  {
    name: 'Andi Wijaya',
    role: 'Gaming Creator',
    comment: 'Layanan jam tayangnya mantap banget! Dalam seminggu channel saya langsung lolos monetisasi. Arus Store terpercaya!',
    rating: 5,
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    name: 'Siti Rahma',
    role: 'Vlogger Kuliner',
    comment: 'View-nya beneran high retention, retensi video saya jadi bagus dan malah masuk rekomendasi YouTube. Rekomen!',
    rating: 5,
    avatar: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    name: 'Budi Santoso',
    role: 'Tech Reviewer',
    comment: 'Beli akun monet di sini prosesnya cepet dan dibantu sampai aman. CS-nya juga ramah banget jawab pertanyaan.',
    rating: 4,
    avatar: 'https://picsum.photos/seed/user3/100/100'
  }
];

export const TOOLS = [
  {
    id: 'title-gen',
    name: 'Title Generator',
    description: 'Buat judul video yang click-worthy dan SEO friendly.',
    icon: Type
  },
  {
    id: 'keyword-gen',
    name: 'Keyword Generator',
    description: 'Temukan kata kunci potensial untuk video Anda.',
    icon: Search
  },
  {
    id: 'tag-gen',
    name: 'Tag Generator',
    description: 'Generate tag relevan untuk optimasi metadata.',
    icon: Tag
  },
  {
    id: 'thumb-down',
    name: 'Thumbnail Downloader',
    description: 'Download thumbnail video YouTube kualitas HD.',
    icon: Download
  }
];

export const FAQS = [
  {
    question: 'Apakah layanan ini aman untuk channel saya?',
    answer: 'Ya, semua layanan kami menggunakan metode yang aman dan sesuai dengan pedoman komunitas YouTube untuk meminimalisir risiko.'
  },
  {
    question: 'Berapa lama proses pengerjaannya?',
    answer: 'Waktu pengerjaan bervariasi tergantung jenis layanan. View biasanya mulai masuk dalam 1-12 jam, sementara jam tayang bisa memakan waktu 3-7 hari.'
  },
  {
    question: 'Apakah ada garansi jika subscriber/view turun?',
    answer: 'Kami memberikan garansi refill (isi ulang) selama 30 hari untuk sebagian besar layanan kami jika terjadi penurunan di atas batas wajar.'
  },
  {
    question: 'Bagaimana cara melakukan pemesanan?',
    answer: 'Cukup klik tombol "Pesan Sekarang" pada layanan yang Anda inginkan, dan Anda akan langsung terhubung dengan admin kami via WhatsApp.'
  }
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Pilih Layanan',
    description: 'Pilih paket jasa YouTube yang sesuai dengan kebutuhan channel Anda.'
  },
  {
    step: '02',
    title: 'Lakukan Pembayaran',
    description: 'Konfirmasi pesanan via WhatsApp dan lakukan pembayaran melalui metode yang tersedia.'
  },
  {
    step: '03',
    title: 'Proses & Pantau',
    description: 'Tim kami akan langsung memproses pesanan Anda. Anda tinggal duduk manis memantau hasilnya.'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Garansi Refill',
    description: 'Kami memberikan jaminan isi ulang jika terjadi penurunan (drop) pada layanan tertentu.',
    icon: ShieldCheck
  },
  {
    title: 'Proses Cepat',
    description: 'Sistem kami bekerja secara otomatis dan manual untuk memastikan kecepatan pengiriman.',
    icon: Zap
  },
  {
    title: 'Harga Termurah',
    description: 'Kualitas premium dengan harga yang sangat bersahabat bagi para kreator pemula.',
    icon: TrendingUp
  },
  {
    title: 'Support 24/7',
    description: 'Admin kami siap membantu menjawab pertanyaan Anda kapan saja melalui WhatsApp.',
    icon: MessageCircle
  }
];

export const PAYMENT_METHODS = [
  { name: 'BCA', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg' },
  { name: 'Mandiri', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg' },
  { name: 'Dana', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg' },
  { name: 'OVO', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg' },
  { name: 'QRIS', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg' }
];

export const CUSTOM_APPS = [
  {
    id: 'ai-photo-video',
    title: 'AI Photo to Video',
    description: 'Ubah foto statis menjadi video animasi sinematik dengan teknologi AI terbaru.',
    price: 'Rp 149.000',
    icon: PlayCircle,
    image: '3.jpg',
    features: ['High Resolution', 'Custom Animation', 'AI Voiceover Support']
  },
  {
    id: 'cut-video-pro',
    title: 'Video Segment Shuffler',
    description: 'Software editing video ringan khusus untuk memotong dan menggabungkan video YouTube dengan cepat.',
    price: 'Rp 99.000',
    icon: Zap,
    image: '/1.png',
    features: ['No Watermark', 'Fast Rendering', 'Support 4K']
  },
  {
    id: 'generate-prompt',
    title: 'AI Prompt Generator',
    description: 'Hasilkan prompt berkualitas untuk Midjourney, ChatGPT, dan DALL-E untuk kebutuhan konten Anda.',
    price: 'Rp 49.000',
    icon: MessageCircle,
    image: '/2.jpeg',
    features: ['Multi-Platform', 'Optimized for AI', 'Unlimited Usage']
  }
];

export const WHATSAPP_NUMBER = '6281553111616'; // Dummy number



