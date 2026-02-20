import { Shield, Network, Globe, Zap, Search, Lock, EyeOff, Users, Key, Terminal as TerminalIcon, Cpu } from 'lucide-react';

export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: any;
  tools: Tool[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'network',
    title: 'Network Pentesting Suite',
    description: 'Analisis dan pengujian keamanan jaringan secara mendalam.',
    icon: Network,
    tools: [
      { id: 'nmap', name: 'Network Mapper (Nmap)', description: 'Pemindaian perangkat aktif, port terbuka, serta layanan dan sistem operasi.', icon: Network, category: 'network' },
      { id: 'wireshark', name: 'Traffic Analyzer (Wireshark)', description: 'Menangkap dan menganalisis lalu lintas data secara real-time.', icon: Zap, category: 'network' },
      { id: 'aircrack', name: 'WiFi Auditor (Aircrack-ng)', description: 'Mengaudit keamanan jaringan nirkabel dan menguji kekuatan enkripsi.', icon: Zap, category: 'network' },
    ]
  },
  {
    id: 'web',
    title: 'Web Exploitation & Vulnerability Scanner',
    description: 'Keamanan aplikasi web dan otomatisasi pencarian celah.',
    icon: Globe,
    tools: [
      { id: 'sqlmap', name: 'SQL Injection Tool (SQLmap)', description: 'Otomatisasi deteksi dan eksploitasi kerentanan SQL Injection.', icon: Globe, category: 'web' },
      { id: 'burp', name: 'Web Proxy & Scanner (Burp Suite)', description: 'Intercepting proxy untuk memeriksa lalu lintas HTTP/HTTPS.', icon: Globe, category: 'web' },
      { id: 'xss', name: 'XSS & Command Injection', description: 'Mendeteksi dan mengeksploitasi kerentanan XSS dan Command Injection.', icon: Globe, category: 'web' },
    ]
  },
  {
    id: 'exploitation',
    title: 'Exploitation & Payload Generator',
    description: 'Simulasi serangan lanjutan dan pembuatan muatan (payload).',
    icon: Zap,
    tools: [
      { id: 'metasploit', name: 'Metasploit Framework', description: 'Framework eksploitasi dengan database exploit luas.', icon: Zap, category: 'exploitation' },
      { id: 'payload', name: 'Payload Generator', description: 'Membuat payload kustom untuk berbagai platform (Windows, Linux, Android).', icon: Zap, category: 'exploitation' },
      { id: 'post-exploit', name: 'Post-Exploitation Module', description: 'Simulasi aktivitas setelah sistem berhasil diakses.', icon: Zap, category: 'exploitation' },
    ]
  },
  {
    id: 'osint',
    title: 'OSINT & Tracking',
    description: 'Pengumpulan informasi dari sumber terbuka.',
    icon: Search,
    tools: [
      { id: 'recon', name: 'IP & Domain Recon', description: 'Melacak lokasi kasar, ISP, dan riwayat lookup IP/Domain.', icon: Search, category: 'osint' },
      { id: 'hunter', name: 'Username/Email Hunter', description: 'Mencari jejak digital email atau username di berbagai platform.', icon: Search, category: 'osint' },
      { id: 'ghost', name: 'Ghost Trace', description: 'Investigasi jejak digital dengan pendekatan open-source.', icon: Search, category: 'osint' },
    ]
  },
  {
    id: 'password',
    title: 'Password & Hash Cracking',
    description: 'Menguji kekuatan kata sandi dan memulihkan hash.',
    icon: Key,
    tools: [
      { id: 'john', name: 'John The Ripper', description: 'Pemulihan kata sandi dengan berbagai algoritma hash.', icon: Key, category: 'password' },
      { id: 'hashcat', name: 'Hashcat (GPU Accelerated)', description: 'Cracking dengan akselerasi GPU untuk efisiensi tinggi.', icon: Key, category: 'password' },
    ]
  },
  {
    id: 'evasion',
    title: 'System Evasion & Persistence',
    description: 'Teknik menghindari deteksi dan mempertahankan akses.',
    icon: EyeOff,
    tools: [
      { id: 'logcleaner', name: 'Log Cleaner', description: 'Membersihkan jejak aktivitas dari file log sistem.', icon: EyeOff, category: 'evasion' },
      { id: 'persistence', name: 'Persistence Scripts', description: 'Membuat skrip untuk akses tetap terjaga ke sistem.', icon: EyeOff, category: 'evasion' },
      { id: 'hiding', name: 'Process Hiding', description: 'Menyembunyikan proses berjalan dari pemantauan sistem.', icon: EyeOff, category: 'evasion' },
    ]
  },
  {
    id: 'social',
    title: 'Social Engineering Toolkit (SET)',
    description: 'Simulasi serangan rekayasa sosial untuk kewaspadaan.',
    icon: Users,
    tools: [
      { id: 'phishing', name: 'Phishing Page Generator', description: 'Membuat halaman login palsu untuk simulasi pelatihan.', icon: Users, category: 'social' },
      { id: 'payload-media', name: 'Payload over Media', description: 'Simulasi penyisipan payload ke dalam dokumen (PDF/Word).', icon: Users, category: 'social' },
      { id: 'mass-msg', name: 'Mass Messaging Engine', description: 'Simulasi pengiriman pesan massal (SMS/Email).', icon: Users, category: 'social' },
    ]
  },
  {
    id: 'crypto',
    title: 'Cryptography & Steganography',
    description: 'Menyembunyikan dan mengamankan data.',
    icon: Lock,
    tools: [
      { id: 'encryptor', name: 'File Encryptor', description: 'Alat enkripsi dan dekripsi file menggunakan algoritma standar.', icon: Lock, category: 'crypto' },
      { id: 'stego', name: 'Image Steganography', description: 'Menyembunyikan pesan rahasia ke dalam file gambar.', icon: Lock, category: 'crypto' },
      { id: 'hashgen', name: 'Hash Generator', description: 'Membuat hash (MD5, SHA-256) untuk verifikasi integritas.', icon: Lock, category: 'crypto' },
    ]
  },
  {
    id: 'anonymity',
    title: 'Anonymity & Network Utility',
    description: 'Menjaga privasi dan membantu aktivitas jaringan.',
    icon: Shield,
    tools: [
      { id: 'proxychain', name: 'Proxy Chain Simulator', description: 'Edukasi tentang perutean lalu lintas melalui beberapa server.', icon: Shield, category: 'anonymity' },
      { id: 'macchanger', name: 'MAC Address Changer', description: 'Mengubah alamat MAC perangkat pada sistem Linux.', icon: Shield, category: 'anonymity' },
      { id: 'dnslookup', name: 'DNS Lookup & Analyzer', description: 'Analisis catatan DNS sebuah domain.', icon: Shield, category: 'anonymity' },
    ]
  },
  {
    id: 'aesthetic',
    title: 'ASCII Art & Terminal Customization',
    description: 'Fitur estetika untuk pengalaman terminal yang lebih hidup.',
    icon: TerminalIcon,
    tools: [
      { id: 'banner', name: 'Banner Generator', description: 'Membuat teks bergaya kustom dengan berbagai font.', icon: TerminalIcon, category: 'aesthetic' },
      { id: 'ascii-conv', name: 'ASCII Art Converter', description: 'Mengonversi gambar menjadi representasi karakter ASCII.', icon: TerminalIcon, category: 'aesthetic' },
      { id: 'progress', name: 'Progress Bar Simulator', description: 'Umpan balik visual berupa bilah kemajuan interaktif.', icon: TerminalIcon, category: 'aesthetic' },
    ]
  }
];
