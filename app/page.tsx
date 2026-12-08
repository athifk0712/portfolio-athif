"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Mail, Globe, Send, GitBranch, Sparkles, Package, Cpu, BookOpen, Code, Palette, Gamepad2, TrendingUp, UtensilsCrossed, Store, Swords } from "lucide-react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "pancasila", label: "Values" },
  { id: "tugas", label: "Tugas" },
  { id: "goals", label: "Goals" },
  { id: "contact", label: "Contact" },
];

const educationData = [
  {
    period: "SD",
    title: "Masa Awal Eksplorasi",
    color: "#3ecfb2",
    content: "Aktif bermain di luar bersama teman — layangan dan permainan tradisional. Mulai mengenal handphone dan game mobile sejak kelas 4. Jadi salah satu yang pertama mengenalkan Free Fire dan Mobile Legends ke teman-teman.",
  },
  {
    period: "Pesantren",
    title: "Boarding School",
    color: "#d4a843",
    content: "Hidup jauh dari teknologi membentuk kemandirian dan kemampuan adaptasi. Belajar membaca lingkungan sosial secara langsung. Pernah mencoba berjualan — awal mula keberanian mencoba hal baru.",
  },
  {
    period: "SMK",
    title: "DKV — Desain Komunikasi Visual",
    color: "#a78bfa",
    content: "Mulai mengenal dunia desain, visual, kreativitas, dan branding. Fase readaptasi setelah pesantren sekaligus pintu masuk ke dunia digital dan teknologi modern.",
  },
  {
    period: "Kuliah",
    title: "Informatika — Sekarang",
    color: "#f472b6",
    content: "Semakin tertarik pada AI, teknologi, dan bisnis. Membangun Moeland sebagai brand snack Gen Z. Mulai mengeksplorasi bagaimana teknologi bisa dipakai untuk hal yang berdampak.",
  },
];

const technicalSkills = [
  { name: "AI Tools Exploration", level: 75 },
  { name: "Canva & Design Basics", level: 70 },
  { name: "Basic Programming", level: 55 },
  { name: "Content Editing", level: 65 },
  { name: "Branding Basics", level: 68 },
  { name: "Digital Research", level: 72 },
];

const softSkills = ["Adaptability", "Communication", "Creative Thinking", "Self Learning", "Problem Solving", "Team Collaboration"];

const interests = [
  { icon: Cpu, title: "Artificial Intelligence", desc: "Mempelajari AI dan bagaimana teknologi ini bisa membantu kehidupan dan bisnis masa depan.", color: "#3ecfb2" },
  { icon: TrendingUp, title: "Business & Entrepreneurship", desc: "Membangun bisnis dan brand dengan identitas kuat yang relevan untuk anak muda.", color: "#d4a843" },
  { icon: Palette, title: "Branding & Content", desc: "Membangun identitas brand lewat desain, konten, dan media sosial.", color: "#a78bfa" },
  { icon: Code, title: "Technology Exploration", desc: "Mencoba tools dan teknologi baru — selalu penasaran dengan perkembangan digital.", color: "#f472b6" },
  { icon: Gamepad2, title: "Game & Digital World", desc: "Dunia game yang jadi titik awal ketertarikan pada teknologi dan interaksi digital.", color: "#60a5fa" },
];

type Project = {
  icon: typeof Package;
  title: string;
  desc: string;
  tags: string[];
  color: string;
  status: string;
  role?: string;
  link?: { label: string; href: string };
  images?: { src: string; alt: string }[];
};

const statusStyle: Record<string, { bg: string; fg: string; border: string }> = {
  Active: { bg: "var(--teal-dim)", fg: "var(--teal)", border: "rgba(62,207,178,0.2)" },
  Tim: { bg: "rgba(96,165,250,0.1)", fg: "#60a5fa", border: "rgba(96,165,250,0.25)" },
  "Tugas RPL": { bg: "rgba(167,139,250,0.1)", fg: "#a78bfa", border: "rgba(167,139,250,0.25)" },
  "On Hold": { bg: "rgba(136,133,128,0.12)", fg: "var(--text-muted)", border: "var(--border-hover)" },
};

const projects: Project[] = [
  {
    icon: UtensilsCrossed, title: "FoodHub", status: "Tim", role: "Bagian saya: Database",
    desc: "Aplikasi web resep makanan Nusantara: cari resep, simpan favorit, beri rating & ulasan, plus panel admin untuk moderasi dan statistik. Saya merancang skema database MySQL, data awal, dan query-nya.",
    tags: ["PHP", "MySQL", "JavaScript"], color: "#fb923c",
    link: { label: "GitHub", href: "https://github.com/Krupip/FoodHub" },
  },
  {
    icon: Store, title: "SupplierHub", status: "Tugas RPL",
    desc: "Platform pencarian dan perbandingan supplier bahan baku untuk UMKM. Alurnya: cari → bandingkan (maks. 3) → estimasi biaya + ongkir → kirim permintaan penawaran (RFQ) → pantau status. Dilengkapi 30 unit test.",
    tags: ["Next.js", "TypeScript", "Prisma", "SQLite"], color: "#a78bfa",
    link: { label: "GitHub", href: "https://github.com/athifk0712/Rpl-app" },
    images: [
      { src: "/supplierhub/01-beranda.png", alt: "Beranda SupplierHub" },
      { src: "/supplierhub/03-cari-filter.png", alt: "Cari dan filter supplier" },
      { src: "/supplierhub/04-detail-supplier.png", alt: "Detail supplier" },
      { src: "/supplierhub/06-bandingkan-3-supplier.png", alt: "Bandingkan 3 supplier" },
      { src: "/supplierhub/07-permintaan-rfq.png", alt: "Permintaan penawaran (RFQ)" },
    ],
  },
  {
    icon: Swords, title: "Real Leveling System", status: "On Hold",
    desc: "Game self-improvement bergaya RPG: selesaikan quest kehidupan nyata untuk dapat EXP, gabung guild, ikut weekly war, dan bersaing di leaderboard. Baru setengah jalan dan belum dilanjutkan.",
    tags: ["React", "Express", "MongoDB", "Game"], color: "#60a5fa",
  },
  { icon: Package, title: "Moeland", status: "Active", desc: "Konsep bisnis makanan modern dengan target anak muda dan fokus pada branding yang kuat dan relevan.", tags: ["F&B", "Branding", "Gen Z"], color: "#d4a843" },
  { icon: Cpu, title: "AI Learning Journey", status: "Active", desc: "Eksplorasi penggunaan AI untuk produktivitas, riset, dan pengembangan ide bisnis secara praktis.", tags: ["AI", "Produktivitas", "Tools"], color: "#3ecfb2" },
  { icon: Sparkles, title: "Personal Branding", status: "Active", desc: "Mengeksplorasi konsep personal branding dengan pendekatan trial-and-error untuk terus berkembang.", tags: ["Branding", "Konten", "Identitas"], color: "#a78bfa" },
];

const pancasilaValues = [
  { sila: "1", title: "Ketuhanan Yang Maha Esa", desc: "Berusaha bersyukur dan menjalankan kewajiban agama dalam keseharian.", color: "#f59e0b" },
  { sila: "2", title: "Kemanusiaan yang Adil dan Beradab", desc: "Belajar menghargai orang lain dan menjaga sikap dalam lingkungan sosial.", color: "#3ecfb2" },
  { sila: "3", title: "Persatuan Indonesia", desc: "Menghargai perbedaan dan membangun hubungan baik lintas latar belakang.", color: "#f472b6" },
  { sila: "4", title: "Kerakyatan", desc: "Mendengarkan pendapat orang lain dan berdiskusi untuk menyelesaikan masalah.", color: "#a78bfa" },
  { sila: "5", title: "Keadilan Sosial", desc: "Percaya setiap orang punya kesempatan yang sama untuk berkembang.", color: "#60a5fa" },
];

const tugasKuliah = [
  {
    matkul: "Pancasila",
    kelompok: "Kelompok 1",
    color: "#3ecfb2",
    title: "Saring Sebelum Sharing",
    desc: "Project Pancasila yang mengajarkan para mahasiswa dalam menyaring konten radikalisme di TikTok serta menghindari sikap tersebut dalam kehidupan sehari-hari terutama di internet.",
    overview: "Saring Sebelum Sharing adalah kampanye edukasi untuk membekali mahasiswa dalam mengenali, menilai, dan menolak konten radikalisme di platform TikTok dan internet.",
    links: [
      { label: "📝 Blog", href: "https://nicholaswijayapradita.blogspot.com/" },
      { label: "🎬 Videografis", href: "https://youtu.be/HhcY3ht6SIY?si=FaVVPaEYm1EBS7ER" },
      { label: "📄 Laporan", href: "https://docs.google.com/document/u/3/d/1FnoLyZSRQFb8ZD8fXEwf2-agueOWo-GT2XacSbtQGZk/mobilebasic" },
    ],
  },
  {
    matkul: "Kewarganegaraan",
    kelompok: "Kelompok 4",
    color: "#f87171",
    title: "Analisis Implementasi Program Makan Bergizi Gratis (MBG) di SMK Muhammadiyah 9 Cidodol",
    desc: "Project Kewarganegaraan berbasis Project Based Learning yang menganalisis pelaksanaan Program Makan Bergizi Gratis (MBG) di SMK Muhammadiyah 9 Cidodol, Jakarta Selatan, melalui studi kasus dan observasi langsung.",
    overview: "Kami mengamati penerimaan makanan di sekolah serta proses di Satuan Pelayanan Pemenuhan Gizi (SPPG): ketepatan waktu pengiriman, kualitas dan higienitas makanan, penerapan SOP memasak, pengadaan bahan, pengemasan, hingga kesejahteraan tenaga kerja, untuk melihat apa yang sudah berjalan baik dan apa yang perlu ditingkatkan.",
    links: [
      { label: "📝 Blog", href: "https://daffaabdurrasyidblog.wordpress.com/2026/10/25/kewarganegaraankel4/" },
      { label: "🎙️ Podcast", href: "https://daffaabdurrasyidblog.wordpress.com/2026/10/27/podcast-video-grafis/" },
      { label: "🎬 Videografis", href: "https://daffaabdurrasyidblog.wordpress.com/2026/11/17/video-gravis/" },
      { label: "📄 Laporan", href: "https://daffaabdurrasyidblog.wordpress.com/2026/12/01/laporan-hasil/" },
    ],
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [loaded, setLoaded] = useState(false);
  const [activeEdu, setActiveEdu] = useState(0);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => {
      const ids = navItems.map(n => n.id);
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) { setActiveSection(id); break; }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const SectionHeader = ({ num, title }: { num: string; title: string }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "40px" }}>
      <span style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "'Syne', sans-serif" }}>{num}</span>
      <h2 style={{ fontSize: "28px", fontWeight: 700 }}>{title}</h2>
      <div style={{ flex: 1, height: "0.5px", background: "var(--border)" }} />
    </div>
  );

  return (
    <main style={{ maxWidth: "740px", margin: "0 auto", padding: "0 24px" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
        background: "rgba(14,14,16,0.9)", backdropFilter: "blur(16px)",
        border: "0.5px solid var(--border)", borderRadius: "40px",
        padding: "6px 16px", display: "flex", gap: "2px", zIndex: 100,
        boxShadow: "0 4px 32px rgba(0,0,0,0.5)",
        maxWidth: "calc(100vw - 24px)", overflowX: "auto", scrollbarWidth: "none"
      }}>
        {navItems.map(n => (
          <button key={n.id} onClick={() => scrollTo(n.id)} style={{
            background: activeSection === n.id ? "var(--bg-hover)" : "transparent",
            border: activeSection === n.id ? "0.5px solid var(--border-hover)" : "0.5px solid transparent",
            color: activeSection === n.id ? "var(--text)" : "var(--text-muted)",
            borderRadius: "20px", padding: "4px 12px",
            fontSize: "11px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s",
            letterSpacing: "0.02em", whiteSpace: "nowrap"
          }}>{n.label}</button>
        ))}
      </nav>

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: "80px", position: "relative" }}>
        <div className={loaded ? "animate-fade-up delay-1" : ""} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "28px" }}>
          <div className="glow-dot" />
          <span style={{ fontSize: "11px", color: "var(--text-muted)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Informatics Student · Indonesia</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", flexWrap: "wrap-reverse", position: "relative", zIndex: 1 }}>
          <h1 className={`serif ${loaded ? "animate-fade-up delay-2" : ""}`} style={{
            fontSize: "clamp(2.8rem, 9vw, 5.5rem)", fontWeight: 400,
            lineHeight: 1.05, marginBottom: "4px", color: "var(--text)",
            flex: "1 1 280px"
          }}>
            Athif<br />
            <span style={{ color: "var(--accent)", fontStyle: "italic" }}>Khairullah.</span>
          </h1>
          <div className={loaded ? "animate-fade-up delay-3" : ""} style={{
            position: "relative", width: "clamp(150px, 32vw, 210px)", aspectRatio: "4 / 5", flexShrink: 0,
            borderRadius: "24px", overflow: "hidden", border: "0.5px solid var(--border-hover)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 6px rgba(212,168,67,0.06)"
          }}>
            <Image src="/foto-athif.jpg" alt="Foto Athif Khairullah" fill priority sizes="210px" style={{ objectFit: "cover", objectPosition: "80% 30%" }} />
          </div>
        </div>

        <p className={loaded ? "animate-fade-up delay-3" : ""} style={{
          fontSize: "16px", color: "var(--text-muted)", margin: "20px 0 12px",
          fontWeight: 300, maxWidth: "500px", lineHeight: 1.7
        }}>
          AI & Business Enthusiast. Suka mencoba hal baru dan percaya bahwa{" "}
          <em style={{ color: "var(--text)", fontStyle: "italic" }}>proses belajar adalah perjalanan</em>, bukan destinasi.
        </p>

        <div className={loaded ? "animate-fade-up delay-4" : ""} style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "16px" }}>
          <button onClick={() => scrollTo("education")} style={{
            background: "var(--accent)", color: "#0c0c0e", border: "none",
            borderRadius: "40px", padding: "11px 26px", fontSize: "13px",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 500, cursor: "pointer",
            display: "flex", alignItems: "center", gap: "6px", transition: "opacity 0.2s"
          }}>
            Explore My Journey <ArrowUpRight size={13} />
          </button>
          <button onClick={() => scrollTo("contact")} style={{
            background: "transparent", color: "var(--text)",
            border: "0.5px solid var(--border-hover)", borderRadius: "40px",
            padding: "11px 26px", fontSize: "13px",
            fontFamily: "'DM Sans', sans-serif", cursor: "pointer"
          }}>Contact Me</button>
        </div>

        {/* Big decorative bg text */}
        <div style={{
          position: "absolute", right: "-2%", top: "30%",
          fontFamily: "'Syne', sans-serif", fontSize: "clamp(5rem, 18vw, 12rem)",
          fontWeight: 800, color: "rgba(255,255,255,0.018)",
          letterSpacing: "-0.05em", userSelect: "none", pointerEvents: "none", lineHeight: 1
        }}>AK</div>

        <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)" }}>
          <ChevronDown size={18} color="var(--text-dim)" style={{ animation: "fadeUp 1.5s ease infinite alternate" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ paddingTop: "100px", paddingBottom: "80px" }}>
        <SectionHeader num="01" title="About Me" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
          {[
            { label: "Nama", value: "Athif Khairullah" },
            { label: "Program Studi", value: "Informatika" },
            { label: "Minat Utama", value: "AI & Bisnis" },
            { label: "Prinsip", value: "Coba aja dulu" },
          ].map(item => (
            <div key={item.label} className="card" style={{ padding: "18px 22px" }}>
              <div style={{ fontSize: "10px", color: "var(--text-dim)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "5px" }}>{item.label}</div>
              <div style={{ fontSize: "15px", fontWeight: 500 }}>{item.value}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <div className="card" style={{ position: "relative", flex: "1 1 200px", minHeight: "300px", overflow: "hidden", padding: 0 }}>
          <Image src="/foto-about.jpg" alt="Athif melompat di taman" fill sizes="(max-width: 600px) 100vw, 260px" style={{ objectFit: "cover", objectPosition: "45% 62%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,12,14,0.85), transparent 45%)" }} />
          <div className="serif" style={{ position: "absolute", left: "18px", bottom: "14px", fontSize: "20px", fontStyle: "italic", color: "var(--text)" }}>&ldquo;Coba aja dulu.&rdquo;</div>
        </div>
        <div className="card" style={{ padding: "28px 30px", flex: "2 1 320px" }}>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85, marginBottom: "14px" }}>
            Saya mahasiswa Informatika dengan minat besar pada <span style={{ color: "var(--text)" }}>teknologi, AI, bisnis, dan branding</span>. Perjalanan hidup saya cukup beragam — dari bermain layangan di SD, pengalaman mondok yang membentuk kemandirian, belajar desain di DKV SMK, hingga sekarang di dunia Informatika.
          </p>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85 }}>
            Saya percaya proses belajar dan pengalaman hidup membentuk cara berpikir seseorang. Dengan mindset <em style={{ color: "var(--accent)" }}>"coba aja dulu"</em>, saya terus mengeksplorasi hal baru dan belajar dari setiap langkah.
          </p>
        </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="02" title="Education Journey" />
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
          {educationData.map((e, i) => (
            <button key={i} onClick={() => setActiveEdu(i)} style={{
              background: activeEdu === i ? "var(--bg-hover)" : "transparent",
              border: `0.5px solid ${activeEdu === i ? e.color : "var(--border)"}`,
              color: activeEdu === i ? "var(--text)" : "var(--text-muted)",
              borderRadius: "20px", padding: "6px 16px", fontSize: "12px",
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s"
            }}>{e.period}</button>
          ))}
        </div>
        <div className="card" style={{ padding: "28px 30px", minHeight: "160px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: educationData[activeEdu].color, flexShrink: 0 }} />
            <h3 style={{ fontSize: "17px", fontWeight: 600 }}>{educationData[activeEdu].title}</h3>
            <span style={{ fontSize: "11px", color: educationData[activeEdu].color, fontFamily: "'Syne', sans-serif", fontWeight: 600, letterSpacing: "0.1em" }}>{educationData[activeEdu].period}</span>
          </div>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85 }}>{educationData[activeEdu].content}</p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="03" title="Skills" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div className="card" style={{ padding: "24px 26px" }}>
            <div style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "20px" }}>Technical</div>
            {technicalSkills.map((s, i) => (
              <div key={i} style={{ marginBottom: i < technicalSkills.length - 1 ? "16px" : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 400 }}>{s.name}</span>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{s.level}%</span>
                </div>
                <div style={{ height: "2px", background: "var(--border)", borderRadius: "2px" }}>
                  <div style={{ height: "100%", width: `${s.level}%`, background: i % 2 === 0 ? "var(--accent)" : "var(--teal)", borderRadius: "2px" }} />
                </div>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: "24px 26px" }}>
            <div style={{ fontSize: "11px", color: "var(--text-dim)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "20px" }}>Soft Skills</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {softSkills.map((s, i) => (
                <span key={i} style={{
                  fontSize: "12px", padding: "5px 12px", borderRadius: "20px",
                  border: "0.5px solid var(--border-hover)", color: "var(--text-muted)",
                  background: "var(--bg)"
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERESTS */}
      <section id="interests" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="04" title="Interests & Passion" />
        <div style={{ display: "grid", gap: "10px" }}>
          {interests.map((item, i) => (
            <div key={i} className="card" style={{ padding: "20px 24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div style={{
                width: "38px", height: "38px", borderRadius: "10px", flexShrink: 0,
                background: `${item.color}18`, border: `0.5px solid ${item.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <item.icon size={16} color={item.color} />
              </div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>{item.title}</div>
                <div style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="05" title="Projects" />

        {/* FEATURED: FLOWKU */}
        <div className="card" style={{ padding: "28px 30px", marginBottom: "12px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "220px", height: "220px", borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,178,0.14), transparent 70%)", pointerEvents: "none" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "14px" }}>
            <Image src="/flowku/icon-512.png" alt="Ikon Flowku" width={48} height={48} style={{ borderRadius: "12px", flexShrink: 0 }} />
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 700 }}>Flowku</h3>
                <span style={{ fontSize: "9px", padding: "2px 7px", borderRadius: "8px", background: "var(--accent-dim)", color: "var(--accent)", border: "0.5px solid rgba(212,168,67,0.3)" }}>Featured</span>
              </div>
              <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Aplikasi catatan keuangan pribadi · Android & Web</div>
            </div>
          </div>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "14px" }}>
            Teman keuangan yang tenang. Catat uang masuk dan keluar dalam hitungan detik, lalu lihat berapa yang <span style={{ color: "var(--text)" }}>masih aman dibelanjakan</span> sampai gajian berikutnya, sudah dikurangi tagihan rutin, utang, dan target tabungan.
          </p>
          <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "6px 16px", marginBottom: "20px" }}>
            {[
              "Catat cepat + scan struk otomatis",
              "Budget, siklus gajian & target tabungan",
              "Diagram pengeluaran & tren 6 bulan",
              "Flowku AI: tanya apa saja soal uangmu",
              "Flowku Bareng untuk patungan grup",
              "Kunci PIN / sidik jari, tanpa iklan",
            ].map(f => (
              <li key={f} style={{ fontSize: "12px", color: "var(--text-muted)", display: "flex", gap: "8px", alignItems: "baseline" }}>
                <span style={{ color: "var(--teal)" }}>✓</span>{f}
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "6px", marginBottom: "20px", scrollSnapType: "x mandatory" }}>
            {[
              { src: "/flowku/01-beranda.png", alt: "Beranda Flowku" },
              { src: "/flowku/02-catat.png", alt: "Catat transaksi" },
              { src: "/flowku/04-diagram.png", alt: "Diagram pengeluaran" },
              { src: "/flowku/06-flowku-ai.png", alt: "Flowku AI" },
            ].map(s => (
              <Image key={s.src} src={s.src} alt={s.alt} width={1080} height={1920} sizes="150px" style={{ width: "150px", height: "auto", flexShrink: 0, borderRadius: "14px", border: "0.5px solid var(--border-hover)", scrollSnapAlign: "start" }} />
            ))}
          </div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "18px" }}>
            {["React Native", "Expo", "TypeScript", "Supabase", "AI"].map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a href="https://flowku.expo.app/" target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", gap: "6px",
              background: "var(--teal)", color: "#0c0c0e", borderRadius: "40px", padding: "9px 20px",
              fontSize: "12px", fontWeight: 500, textDecoration: "none"
            }}>Buka Flowku <ArrowUpRight size={13} /></a>
            <a href="https://github.com/athifk0712/FLOW" target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", gap: "6px",
              background: "transparent", color: "var(--text)", border: "0.5px solid var(--border-hover)",
              borderRadius: "40px", padding: "9px 20px", fontSize: "12px", textDecoration: "none"
            }}><GitBranch size={13} /> GitHub</a>
          </div>
        </div>

        <div style={{ display: "grid", gap: "12px" }}>
          {projects.map((p, i) => (
            <div key={i} className="card" style={{ padding: "24px 28px", display: "flex", gap: "18px" }}>
              <div style={{
                width: "42px", height: "42px", borderRadius: "11px", flexShrink: 0,
                background: `${p.color}18`, border: `0.5px solid ${p.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <p.icon size={17} color={p.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 600 }}>{p.title}</h3>
                  <span style={{ fontSize: "9px", padding: "2px 7px", borderRadius: "8px", background: statusStyle[p.status].bg, color: statusStyle[p.status].fg, border: `0.5px solid ${statusStyle[p.status].border}` }}>{p.status}</span>
                  {p.role && <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>· {p.role}</span>}
                </div>
                <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "10px", lineHeight: 1.65 }}>{p.desc}</p>
                {p.images && (
                  <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "6px", marginBottom: "12px", scrollSnapType: "x mandatory" }}>
                    {p.images.map(s => (
                      <a key={s.src} href={s.src} target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0, scrollSnapAlign: "start" }}>
                        <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="280px" style={{ width: "280px", height: "auto", display: "block", borderRadius: "10px", border: "0.5px solid var(--border-hover)" }} />
                      </a>
                    ))}
                  </div>
                )}
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  {p.link && (
                    <a href={p.link.href} target="_blank" rel="noopener noreferrer" style={{
                      marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px",
                      fontSize: "12px", color: "var(--text)", textDecoration: "none",
                      border: "0.5px solid var(--border-hover)", borderRadius: "20px", padding: "4px 12px"
                    }}><GitBranch size={12} /> {p.link.label} <ArrowUpRight size={12} /></a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PANCASILA */}
      <section id="pancasila" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="06" title="Nilai Pancasila" />
        <div style={{ display: "grid", gap: "10px" }}>
          {pancasilaValues.map((v, i) => (
            <div key={i} className="card" style={{ padding: "18px 24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div style={{
                width: "34px", height: "34px", borderRadius: "50%", flexShrink: 0,
                background: `${v.color}18`, border: `0.5px solid ${v.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "12px", fontWeight: 700, color: v.color,
                fontFamily: "'Syne', sans-serif"
              }}>{v.sila}</div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 600, marginBottom: "3px" }}>{v.title}</div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", lineHeight: 1.65 }}>{v.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TUGAS KULIAH */}
      <section id="tugas" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="07" title="Tugas Kuliah" />
        <div style={{ display: "grid", gap: "16px" }}>
          {tugasKuliah.map(t => (
            <div key={t.matkul} className="card" style={{ padding: "28px 30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: t.color, flexShrink: 0 }} />
                <span style={{ fontSize: "10px", color: "var(--text-dim)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{t.kelompok} · {t.matkul}</span>
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px", lineHeight: 1.35 }}>{t.title}</h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "20px" }}>{t.desc}</p>
              <div style={{ borderTop: "0.5px solid var(--border)", paddingTop: "18px", marginBottom: "24px" }}>
                <div style={{ fontSize: "10px", color: t.color, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600, marginBottom: "10px" }}>Overview</div>
                <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.75 }}>{t.overview}</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" }}>
                {t.links.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "var(--bg)", border: "0.5px solid var(--border-hover)",
                    borderRadius: "12px", padding: "14px 16px",
                    fontSize: "13px", fontWeight: 500, color: "var(--text)",
                    textDecoration: "none", transition: "all 0.2s",
                    fontFamily: "'DM Sans', sans-serif"
                  }}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE GOALS */}
      <section id="goals" style={{ paddingBottom: "80px" }}>
        <SectionHeader num="08" title="Future Goals" />
        <div className="card" style={{ padding: "36px 32px", textAlign: "center" }}>
          <div style={{ fontSize: "32px", marginBottom: "20px" }}>🎯</div>
          <h3 className="serif" style={{ fontSize: "26px", fontWeight: 400, fontStyle: "italic", marginBottom: "16px", color: "var(--text)" }}>
            Menggabungkan teknologi,<br />AI, dan bisnis.
          </h3>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.85, maxWidth: "480px", margin: "0 auto" }}>
            Ingin menjadi seseorang yang mampu memanfaatkan teknologi untuk membangun sesuatu yang berdampak positif bagi banyak orang. Terus berkembang sebagai pribadi yang kreatif, adaptif, dan relevan dengan perkembangan zaman.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ paddingBottom: "120px" }}>
        <SectionHeader num="09" title="Contact" />
        <div className="card" style={{ padding: "36px 32px", textAlign: "center" }}>
          <h3 className="serif" style={{ fontSize: "28px", fontWeight: 400, fontStyle: "italic", marginBottom: "10px" }}>Let's connect.</h3>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "28px" }}>
            Terbuka untuk kolaborasi, diskusi bisnis, atau ngobrol soal AI & tech.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
            {[
              { icon: Mail, label: "Email" },
              { icon: Globe, label: "Instagram" },
              { icon: GitBranch, label: "GitHub" },
              { icon: Send, label: "LinkedIn" },
            ].map(({ icon: Icon, label }) => (
              <a key={label} href="#" style={{
                display: "flex", alignItems: "center", gap: "7px",
                background: "var(--bg-hover)", border: "0.5px solid var(--border-hover)",
                borderRadius: "40px", padding: "9px 18px",
                fontSize: "12px", color: "var(--text-muted)", textDecoration: "none",
                transition: "color 0.2s"
              }}>
                <Icon size={13} /> {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: "0.5px solid var(--border)", padding: "24px 0", textAlign: "center" }}>
        <p style={{ fontSize: "11px", color: "var(--text-dim)" }}>© 2025 Athif Khairullah · Built with Next.js · Deployed on Vercel</p>
      </footer>
    </main>
  );
}
