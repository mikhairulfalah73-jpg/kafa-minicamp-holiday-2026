import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, Code, Cpu, Blocks, Smartphone, Moon, XCircle, Frown,
  Heart, Brain, Mic, Rocket, CheckCircle2, ChevronDown, MapPin, 
  Instagram, Globe, Phone, Star
} from 'lucide-react';
import logoSrc from "/logo-minicamp.png";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CountdownTimer from "@/components/CountdownTimer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      {/* Sticky Navbar */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src={logoSrc} alt="KAFA Mini Camp" className="h-8 md:h-10 object-contain" />
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground">
            <a href="#masalah" className="hover:text-primary transition-colors">Kenapa Mini Camp?</a>
            <a href="#program" className="hover:text-primary transition-colors">Program</a>
            <a href="#investasi" className="hover:text-primary transition-colors">Investasi</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </div>
          <a href="https://wa.me/6285789102020" target="_blank" rel="noopener noreferrer">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-bold shadow-md hover:shadow-lg transition-all">
              Daftar via WhatsApp
            </Button>
          </a>
        </div>
      </nav>

      {/* Section 1 - HERO */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 relative overflow-hidden bg-white">
        <div className="absolute top-20 left-10 text-primary/10 animate-bounce">
          <Code size={64} />
        </div>
        <div className="absolute top-40 right-20 text-secondary/10 animate-pulse">
          <Bot size={80} />
        </div>
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
            <motion.div variants={fadeIn} className="flex justify-center mb-4">
              <img src={logoSrc} alt="KAFA Mini Camp Holiday 2026" className="w-64 md:w-80 lg:w-96 object-contain drop-shadow-xl" />
            </motion.div>

            <motion.div variants={fadeIn} className="flex justify-center mb-6">
              <span className="bg-secondary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider border border-secondary/30">
                Usia 9–14 Tahun
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
              🚀 Liburan Seru, Berteman Teknologi, <span className="text-primary">Jadi Future Leader!</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Program 3 Hari yang Membantu Anak Menjadi Lebih Percaya Diri, Kreatif, dan Siap Menghadapi Era AI.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a href="https://wa.me/6285789102020" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                  DAFTAR VIA WHATSAPP
                </Button>
              </a>
              <a href="#program" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto rounded-full px-8 py-6 text-lg font-bold border-2 border-primary/20 text-primary hover:bg-primary/5 transition-all">
                  LIHAT PROGRAM
                </Button>
              </a>
            </motion.div>
            
            <motion.div variants={fadeIn}>
              <CountdownTimer />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section 2 - MASALAH ORANG TUA */}
      <section id="masalah" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Apakah Ini yang Terjadi Saat Liburan?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: "📱", title: "Main HP Seharian", desc: "Kecanduan gadget tanpa arah" },
              { icon: "😴", title: "Bangun Siang", desc: "Jadwal berantakan tidak produktif" },
              { icon: "🤷", title: "Kehabisan Aktivitas", desc: "Bosan di rumah terus" },
              { icon: "😕", title: "Kurang Percaya Diri", desc: "Malu bersosialisasi" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-red-50 rounded-2xl p-6 text-center border border-red-100 shadow-sm"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mt-12"
          >
            <p className="text-2xl font-bold text-secondary">Kini ada cara liburan yang lebih bermakna.</p>
          </motion.div>
        </div>
      </section>

      {/* Section 3 - KENAPA BERBEDA */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Kenapa Mini Camp Ini Berbeda?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Bukan sekadar kumpul-kumpul, tapi program intensif yang didesain khusus oleh pakar pendidikan teknologi.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: "❤️", title: "Character Building", desc: "Membangun mental tangguh dan empatik." },
              { icon: "🧠", title: "Life Skills", desc: "Kemampuan memecahkan masalah nyata." },
              { icon: "🎤", title: "Public Speaking", desc: "Berani tampil dan menyampaikan ide." },
              { icon: "🤖", title: "AI Exploration", desc: "Memahami dan memanfaatkan AI secara positif." },
              { icon: "💻", title: "Coding Challenge", desc: "Melatih logika berpikir komputasional." },
              { icon: "🚀", title: "Leadership Games", desc: "Belajar memimpin dan bekerja dalam tim." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 - PETUALANGAN 3 HARI */}
      <section id="program" className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Petualangan 3 Hari Seru</h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">Kurikulum komprehensif yang menyeimbangkan hard skills dan soft skills.</p>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-white/20">
            {[
              { 
                day: "Hari 1", 
                title: "DISCOVER YOURSELF", 
                items: ["Leadership Games", "Team Challenge", "Public Speaking", "Dream Board"]
              },
              { 
                day: "Hari 2", 
                title: "CREATE SOLUTIONS", 
                items: ["AI Exploration", "Coding Challenge", "LEGO WeDo Robotics", "Design Thinking"]
              },
              { 
                day: "Hari 3", 
                title: "CREATE IMPACT", 
                items: ["Project Showcase", "Presentasi", "Future Leader Assessment", "Parent Session"]
              }
            ].map((day, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-primary bg-white text-primary font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {i + 1}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                  <div className="text-secondary font-bold mb-1">{day.day}</div>
                  <h3 className="text-xl font-bold mb-4">{day.title}</h3>
                  <ul className="space-y-2">
                    {day.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-primary-foreground/90">
                        <CheckCircle2 size={16} className="text-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 - YANG DIDAPATKAN */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Yang Didapatkan Anak Anda</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Sertifikat",
              "Future Leader Badge",
              "Mini Project Portfolio",
              "Assessment Report",
              "Pengalaman AI",
              "Pengalaman Robotik",
              "Pengalaman Presentasi"
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="bg-secondary/20 p-2 rounded-lg text-secondary">
                  ✅
                </div>
                <span className="font-semibold">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 & 7 - BONUS & INVESTASI */}
      <section id="investasi" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            {/* Bonus Banner */}
            <div className="bg-[#FF4500] text-white p-4 rounded-t-3xl text-center font-bold text-lg md:text-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
              <span className="relative z-10">🔥 DISKON 50% — Khusus Juara Kelas 1–3</span>
            </div>
            
            {/* Pricing Card */}
            <div className="bg-white p-8 md:p-12 rounded-b-3xl shadow-xl text-center border border-slate-100 relative">
              <div className="absolute top-4 right-4 bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                Kuota Terbatas!
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-2">Investasi Program</h3>
              <p className="text-muted-foreground mb-8">Untuk Program 3 Hari Full</p>
              
              <div className="flex flex-col items-center justify-center mb-8">
                <span className="text-slate-400 line-through text-2xl font-medium mb-2">Rp400.000</span>
                <div className="flex items-start">
                  <span className="text-2xl font-bold text-primary mt-2 mr-1">Rp</span>
                  <span className="text-6xl font-extrabold text-primary tracking-tighter">200.000</span>
                </div>
              </div>
              
              <div className="bg-accent/10 text-accent-foreground p-4 rounded-xl mb-8 border border-accent/20">
                <span className="text-xl">🎉</span> <strong>Diskon 50%</strong> khusus untuk anak yang meraih Juara 1–3 di kelasnya!
              </div>
              
              <a href="https://wa.me/6285789102020" target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-7 text-xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  DAFTAR SEKARANG
                </Button>
              </a>
              <p className="text-sm text-muted-foreground mt-4">Amankan kursi anak Anda sebelum kehabisan.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 8 - TESTIMONI */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Apa Kata Orang Tua?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Bunda Sarah", child: "Ibunda dari Kenzo (10 th)", text: "Awalnya Kenzo pemalu, tapi setelah ikut camp ini dia jadi berani presentasi di depan keluarga. Metode belajarnya sangat menyenangkan!" },
              { name: "Ayah Budi", child: "Ayah dari Rara (12 th)", text: "Programnya sangat relevan dengan zaman sekarang. Rara jadi paham dasar-dasar AI dan coding, padahal sebelumnya dia cuma suka main game." },
              { name: "Bunda Dian", child: "Ibunda dari Dika (14 th)", text: "Fasilitasnya lengkap dan mentornya sangat sabar. Dika sangat antusias menceritakan project robotiknya di rumah. Sangat recommended!" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100"
              >
                <div className="flex gap-1 text-accent mb-4">
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                </div>
                <p className="text-foreground italic mb-6">"{item.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.child}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 - FAQ */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pertanyaan yang Sering Ditanyakan</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            {[
              { q: "Apakah harus bisa coding sebelumnya?", a: "Tidak. Program ini dirancang dari dasar (beginner friendly) sehingga anak yang belum pernah coding pun bisa mengikuti dengan baik." },
              { q: "Apakah harus membawa laptop?", a: "Disarankan membawa laptop sendiri agar anak lebih terbiasa, namun kami juga menyediakan beberapa unit peminjaman jika dibutuhkan." },
              { q: "Apakah anak pemula bisa ikut?", a: "Sangat bisa! Mentor kami terlatih untuk membimbing anak-anak dari level pemula dengan bahasa yang mudah dipahami." },
              { q: "Berapa lama program berlangsung setiap hari?", a: "Program berlangsung selama 3 hari berturut-turut, mulai pukul 09.00 hingga 15.00 WIB setiap harinya." },
              { q: "Di mana lokasi Mini Camp?", a: "Mini Camp berlokasi di KAFA Future Skill Centre, Bekasi, Jawa Barat. Lokasi yang aman, nyaman, dan strategis." },
              { q: "Bagaimana cara mendaftar?", a: "Pendaftaran sangat mudah, cukup klik tombol WhatsApp yang ada di website ini, admin kami akan memandu proses selanjutnya." },
              { q: "Apakah ada makan siang?", a: "Ya, investasi sudah termasuk makan siang bernutrisi dan 2x snack break setiap harinya." },
              { q: "Apakah orang tua bisa mendampingi?", a: "Orang tua hanya diundang pada sesi akhir (Parent Session & Project Showcase) di hari ke-3 agar anak bisa mandiri selama camp." },
              { q: "Apa yang perlu dibawa anak?", a: "Anak cukup membawa botol minum pribadi, alat tulis, dan jaket jika anak mudah kedinginan di ruangan ber-AC." },
              { q: "Kapan batas pendaftaran?", a: "Pendaftaran akan ditutup jika kuota 50 peserta sudah penuh atau paling lambat H-3 sebelum acara dimulai." },
              { q: "Bagaimana jika anak sakit dan tidak bisa hadir?", a: "Silakan hubungi admin kami. Kami memiliki kebijakan reschedule ke batch selanjutnya dengan menunjukkan surat keterangan dokter." },
              { q: "Apakah sertifikat diberikan kepada semua peserta?", a: "Ya, setiap peserta yang mengikuti program secara penuh akan mendapatkan sertifikat resmi dari KAFA Future Skill Centre." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Section 10 - CTA AKHIR */}
      <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">🚀 Siap Memberikan Liburan Terbaik untuk Anak?</h2>
            <p className="text-xl text-primary-foreground/90 mb-10">Kuota hanya untuk 50 peserta. Jangan sampai kehabisan!</p>
            
            <a href="https://wa.me/6285789102020" target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-primary hover:bg-slate-100 rounded-full px-10 py-8 text-xl font-bold shadow-2xl hover:shadow-white/20 transition-all hover:-translate-y-1">
                DAFTAR SEKARANG VIA WHATSAPP
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <img src={logoSrc} alt="KAFA Logo" className="h-12 mb-6 brightness-0 invert" />
              <p className="max-w-sm mb-6">KAFA Mini Camp adalah program unggulan dari KAFA Future Skill Centre untuk mempersiapkan anak menghadapi era digital.</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Kontak Kami</h4>
              <ul className="space-y-3">
                <li>
                  <a href="https://wa.me/6285789102020" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone size={18} />
                    0857-8910-2020
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={18} className="shrink-0" />
                  <span>Bekasi, Jawa Barat</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Sosial Media</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Instagram size={18} />
                    @kafa.skills
                  </a>
                </li>
                <li>
                  <a href="https://school.kafafutureskills.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Globe size={18} />
                    school.kafafutureskills.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
            <p>&copy; 2026 KAFA Future Skill Centre. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
