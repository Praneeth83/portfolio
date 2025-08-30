import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Mail } from "lucide-react";
import './App.css'

// -----------------------------------------------------------------------------
// PortfolioPro - Complete single-file React component (animation removed)
// - Background animation removed as requested; everything else preserved
// - Fully self-contained component expected to be used with Tailwind CSS
// - Keeps skill carousel, interactive background spotlight, repos fetch
// - Contains padding/layout fixes and prevents horizontal overflow
// NOTE: Add this file to your React app and ensure tailwind + framer-motion + lucide-react are installed
// -----------------------------------------------------------------------------

const PERSON = {
  name: "Praneeth Sivakoti",
  title: "B.Tech CSE (Cyber Security) Student",
  email: "praneethsivakoti2005@gmail.com",
  phone: "+91 8074992579",
  links: {
    leetcode: "https://leetcode.com/u/Praneeth46/",
    github: "https://github.com/Praneeth83",
    linkedin: "https://www.linkedin.com/in/praneethsivakoti/",
    codechef: "https://www.codechef.com/users/praneeth85",
  },
  intro:
    "I build clean, secure web & mobile apps and I’m currently focused on Cyber Security coursework and practical projects. Strong academic record (CGPA 9.28) and hands-on experience with React, React Native, Node.js and Go.",
  experience: [
    {
      role: "React Native Intern",
      company: "Evaluate Health",
      period: "Jun 2025 - Present",
      bullets: [
        "Contributed to the Evaluate Health mobile app using React Native for cross-platform compatibility.",
        "Integrated frontend features with backend APIs built with Golang (Echo framework).",
        "Worked with WatermelonDB for efficient offline sync and local storage.",
      ],
    },
    {
      role: "Web Development Intern",
      company: "OCATANET SERVICES PVT LTD",
      period: "May 2024 - Jun 2024",
      bullets: [
        "Designed and built responsive websites (HTML, CSS, JS).",
        "Collaborated with team to improve UX and troubleshoot issues.",
      ],
    },
  ],
  education: [
    {
      school: "Vignan's Institute of Information Technology, Visakhapatnam",
      degree: "B.Tech CSE (Cyber Security)",
      years: "2022 - 2026",
      note: "CGPA: 9.28",
    },
    { school: "Narayana Junior College, Visakhapatnam", degree: "Intermediate", years: "2020 - 2022", note: "82%" },
    { school: "Narayana e-techno, Visakhapatnam", degree: "Class 10", years: "2019 - 2020", note: "99%" },
  ],
  projects: [
    {
      name: "Admin Portal (MERN Stack)",
      desc: "Web-based exam management system (create tests, upload questions, manage updates).",
      url: "https://github.com/Praneeth83/exam-portal",
    },
    {
      name: "Weather App (React)",
      desc: "Real-time weather app using OpenWeatherMap API.",
      url: "https://weather-app-praneeth83.vercel.app/",
    },
  ],
  certificates: [
    { title: "Introduction To Cybersecurity", org: "CISCO", url: "https://drive.google.com/file/d/1xjO9xOVDLYUuiix76575kAZAPLece2Lg/view" },
    { title: "CCNA: Introduction To Networks", org: "CISCO", url: "https://drive.google.com/file/d/1Fl3oX9_1svQpJUI7gLBj91M8ODeuQQRJ/view" },
    { title: "Database Management System", org: "edX", url: "https://drive.google.com/file/d/1PA7x9jAc4zr_LyoFl3tDlH4z3_4UzD-8/view" },
  ],
  skills: [
    "C",
    "C++",
    "Java",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "Go",
    "React.js",
    "React Native",
    "Node.js",
    "Express.js",
    "Echo",
    "Git",
    "GitHub",
    "MongoDB",
    "MySQL",
  ],
  awards: ["Academic Excellence Award – Top 1 rank in every semester (Cyber Security)"],
};

const SKILL_META = {
  C: { slug: "c", color: "A8B9CC" },
  "C++": { slug: "cplusplus", color: "00599C" },
  Java: { slug: "java", color: "007396" },
  Python: { slug: "python", color: "3776AB" },
  JavaScript: { slug: "javascript", color: "F7DF1E" },
  HTML: { slug: "html5", color: "E34F26" },
  CSS: { slug: "css3", color: "1572B6" },
  Go: { slug: "go", color: "00ADD8" },
  "React.js": { slug: "react", color: "61DAFB" },
  "React Native": { slug: "react", color: "61DAFB" },
  "Node.js": { slug: "nodedotjs", color: "339933" },
  "Express.js": { slug: "express", color: "000000" },
  Echo: { slug: "go", color: "00ADD8" },
  Git: { slug: "git", color: "F05032" },
  GitHub: { slug: "github", color: "181717" },
  MongoDB: { slug: "mongodb", color: "47A248" },
  MySQL: { slug: "mysql", color: "4479A1" },
};

function SkillIcon({ name, size = 48 }) {
  const meta = SKILL_META[name] || { slug: encodeURIComponent(name.toLowerCase()), color: "FFFFFF" };
  const src = `https://cdn.simpleicons.org/${meta.slug}/${meta.color}`;
  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      className="rounded-md shadow-sm"
      onError={(e) => {
        const initials = name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "SK";
        const svg = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><rect width='100%' height='100%' fill='#111827'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='${size / 2}' fill='#fff' font-family='sans-serif'>${initials}</text></svg>`);
        e.currentTarget.src = `data:image/svg+xml;utf8,${svg}`;
      }}
    />
  );
}

function LangIcon({ lang }) {
  const map = { JavaScript: "javascript", TypeScript: "typescript", Python: "python", Java: "java", Go: "go", C: "c", "C++": "cplusplus", HTML: "html5", CSS: "css3" };
  const slug = map[lang] || "github";
  return <img src={`https://cdn.simpleicons.org/${slug}/FFFFFF`} alt={lang} className="w-5 h-5 inline-block" />;
}

export default function PortfolioPro() {
  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const wrapperRef = useRef(null);

  // ----- Reveal animation props for scroll reveal (applied to all sections) -----
  const revealProps = {
  initial: { opacity: 0, y: 50 },
  whileInView: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } 
  },
  viewport: { once: false, amount: 0.18 },
};


  useEffect(() => {
    fetch("https://api.github.com/users/Praneeth83/repos?per_page=100&sort=pushed")
      .then((r) => r.json())
      .then((list) => {
        if (Array.isArray(list)) {
          list.sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at));
          setRepos(list);
        }
      })
      .catch(() => setRepos([]))
      .finally(() => setLoadingRepos(false));
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    let raf = null;
    // Subtle spotlight that follows cursor — smoother and professional
    const onMove = (e) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty("--spotlight-x", `${x}%`);
        el.style.setProperty("--spotlight-y", `${y}%`);
        const dx = Math.abs(x - 50) / 50;
        const dy = Math.abs(y - 50) / 50;
        const dist = Math.sqrt(dx * dx + dy * dy); // 0 center .. 1 corners
        // Spotlight size reduces slightly as pointer moves farther from center
        const size = Math.max(30, 60 - dist * 30); // percent
        el.style.setProperty("--spotlight-size", `${size}%`);
        // Opacity lower when pointer is far away; subtle max opacity
        const opacity = Math.max(0.02, 0.12 - dist * 0.08);
        el.style.setProperty("--spotlight-opacity", opacity.toFixed(3));
      });
    };
    const onLeave = () => {
      el.style.setProperty("--spotlight-x", `50%`);
      el.style.setProperty("--spotlight-y", `50%`);
      el.style.setProperty("--spotlight-size", `45%`);
      el.style.setProperty("--spotlight-opacity", `0.06`);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const next = () => { setDir(1); setIndex((i) => (i + 1) % PERSON.skills.length); };
  const prev = () => { setDir(-1); setIndex((i) => (i - 1 + PERSON.skills.length) % PERSON.skills.length); };

  const leftIdx = (index - 1 + PERSON.skills.length) % PERSON.skills.length;
  const centerIdx = index;
  const rightIdx = (index + 1) % PERSON.skills.length;

  const skillVariants = {
    enter: ({ side, dir }) => {
      const base = side === "left" ? -260 : side === "right" ? 260 : dir === 1 ? 260 : -260;
      return { x: base, opacity: 0, scale: 0.86 };
    },
    center: { x: 0, opacity: 1, scale: 1.18 },
    side: ({ side }) => ({ x: side === "left" ? -90 : 90, opacity: 0.96, scale: 0.96 }),
    exit: ({ side, dir }) => {
      const base = side === "left" ? -480 : side === "right" ? 480 : dir === 1 ? 480 : -480;
      return { x: base, opacity: 0, scale: 0.82 };
    },
  };

  const spring = { type: "spring", stiffness: 360, damping: 28 };

  return (
    <div ref={wrapperRef} style={{ '--spotlight-x': '50%', '--spotlight-y': '50%', '--spotlight-size': '45%', '--spotlight-opacity': 0.06, maxWidth: '100%', overflowX: 'hidden' }} className="min-h-screen text-gray-100">
      {/* Static background (animation removed) */}
      <div className="fixed inset-0 -z-30 overflow-hidden" style={{ background: 'linear-gradient(135deg,#0b0f2a 0%, #4b1678 40%, #0b1230 100%)' }} />

      {/* Spotlight overlay — subtle, professional */}
      <div
        className="fixed inset-0 -z-20 pointer-events-none spotlight-overlay"
        style={{
          background: 'radial-gradient(circle at var(--spotlight-x) var(--spotlight-y), rgba(255,255,255,var(--spotlight-opacity)) 0%, rgba(255,255,255,0) var(--spotlight-size))',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-12">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{PERSON.name}</h1>
            <p className="text-indigo-300 mt-1">{PERSON.title}</p>
          </div>
          <div className="flex gap-3 items-center">
            <a href={PERSON.links.github} target="_blank" rel="noreferrer" className="text-sm bg-white/6 px-3 py-2 rounded-md">GitHub</a>
            <a href={PERSON.links.linkedin} target="_blank" rel="noreferrer" className="text-sm bg-white/6 px-3 py-2 rounded-md">LinkedIn</a>
            <a href={`mailto:${PERSON.email}`} className="text-sm bg-indigo-600/80 px-3 py-2 rounded-md flex items-center gap-2"><Mail size={16} />Email</a>
          </div>
        </header>

        {/* About (using revealProps) */}
        <motion.section {...revealProps} className="p-6 rounded-2xl bg-white/4 shadow-md border border-white/8">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div className="md:flex-1">
              <h2 className="text-2xl font-semibold">About</h2>
              <p className="text-gray-200 mt-3 leading-relaxed max-w-3xl">{PERSON.intro}</p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`mailto:${PERSON.email}`} className="text-xs bg-white/6 px-3 py-1 rounded-md">{PERSON.email}</a>
                <span className="text-xs bg-white/6 px-3 py-1 rounded-md">{PERSON.phone}</span>
                <a href={PERSON.links.leetcode} className="text-xs bg-white/6 px-3 py-1 rounded-md">LeetCode</a>
              </div>
            </div>

            <div className="w-44 h-44 bg-gradient-to-br from-purple-700/30 to-indigo-600/20 rounded-2xl border border-white/6 p-4 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-2">
                <SkillIcon name="JavaScript" size={28} />
                <SkillIcon name="React.js" size={28} />
                <SkillIcon name="Node.js" size={28} />
                <SkillIcon name="Python" size={28} />
                <SkillIcon name="Go" size={28} />
                <SkillIcon name="MongoDB" size={28} />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section {...revealProps} className="mt-8">
          <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Experience</h3>
          <div className="space-y-4">
            {PERSON.experience.map((exp, idx) => (
              <article key={idx} className="p-4 bg-white/4 rounded-lg border border-white/6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-lg font-medium">{exp.role} <span className="text-sm text-slate-300">@ {exp.company}</span></div>
                    <div className="text-xs text-slate-400">{exp.period}</div>
                    <ul className="mt-3 list-disc list-inside text-slate-300">
                      {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section {...revealProps} className="mt-8">
          <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Education</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {PERSON.education.map((ed, i) => (
              <div key={i} className="p-4 bg-white/4 rounded-lg border border-white/6">
                <div className="font-medium">{ed.school}</div>
                <div className="text-sm text-slate-300">{ed.degree} • {ed.years}</div>
                <div className="text-xs text-slate-400 mt-2">{ed.note}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Certificates */}
        <motion.section {...revealProps} className="mt-8">
          <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Certificates</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {PERSON.certificates.map((c, i) => (
              <div key={i} className="p-4 bg-white/4 rounded-lg border border-white/6 flex items-center justify-between">
                <div>
                  <div className="font-medium">{c.title}</div>
                  <div className="text-sm text-slate-300">{c.org}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button onClick={() => setSelectedCert(c)} className="text-sm underline text-indigo-300">Preview</button>
                  <a href={c.url} target="_blank" rel="noreferrer" className="text-xs text-slate-300">Open</a>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Skills (carousel) */}
        <motion.section {...revealProps} className="mt-8">
          <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Skills</h3>

          <div className="flex items-center gap-6 justify-center relative">
            <button onClick={prev} aria-label="previous skill" className="absolute left-[-72px] top-1/2 -translate-y-1/2 z-50 p-1 focus:outline-none">
              <div className="w-12 h-12 bg-white/6 rounded-full flex items-center justify-center">
                <ChevronLeft />
              </div>
            </button>

            <div className="relative w-[520px] h-56 flex items-center justify-center overflow-visible">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div key={`left-${leftIdx}`} custom={{ side: 'left', dir }} variants={skillVariants} initial="enter" animate="side" exit="exit" transition={spring} className="absolute left-16 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 text-center opacity-90 pointer-events-none">
                  <div className="w-24 h-24 p-2 bg-white/6 rounded-2xl flex items-center justify-center">
                    <SkillIcon name={PERSON.skills[leftIdx]} size={56} />
                  </div>
                  <div className="text-sm text-slate-200">{PERSON.skills[leftIdx]}</div>
                </motion.div>

                <motion.div key={`center-${centerIdx}`} custom={{ side: 'center', dir }} variants={skillVariants} initial="enter" animate="center" exit="exit" transition={spring} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4 text-center z-40">
                  <div className="w-36 h-36 p-3 bg-gradient-to-br from-purple-600/30 to-indigo-500/20 rounded-3xl flex items-center justify-center shadow-2xl">
                    <SkillIcon name={PERSON.skills[centerIdx]} size={96} />
                  </div>
                  <div className="text-base font-semibold text-white">{PERSON.skills[centerIdx]}</div>
                </motion.div>

                <motion.div key={`right-${rightIdx}`} custom={{ side: 'right', dir }} variants={skillVariants} initial="enter" animate="side" exit="exit" transition={spring} className="absolute right-16 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 text-center opacity-90 pointer-events-none">
                  <div className="w-24 h-24 p-2 bg-white/6 rounded-2xl flex items-center justify-center">
                    <SkillIcon name={PERSON.skills[rightIdx]} size={56} />
                  </div>
                  <div className="text-sm text-slate-200">{PERSON.skills[rightIdx]}</div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button onClick={next} aria-label="next skill" className="absolute right-[-72px] top-1/2 -translate-y-1/2 z-50 p-1 focus:outline-none">
              <div className="w-12 h-12 bg-white/6 rounded-full flex items-center justify-center">
                <ChevronRight />
              </div>
            </button>
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section {...revealProps} className="mt-8">
          <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Projects</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {PERSON.projects.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noreferrer" className="p-4 rounded-lg bg-white/4 border border-white/8">
                <div className="font-medium text-white">{p.name}</div>
                <div className="text-sm text-slate-300 mt-2">{p.desc}</div>
              </a>
            ))}
          </div>
        </motion.section>

        {/* Awards */}
        <motion.section {...revealProps} className="mt-8">
          <h3 className="text-2xl font-semibold text-indigo-300 mb-4">Awards</h3>
          <div className="space-y-3">
            {PERSON.awards.map((a, i) => (
              <div key={i} className="p-3 rounded-lg bg-white/4 border border-white/6 flex items-center gap-3">
                <div className="p-2 bg-yellow-400/20 rounded-md">
                  <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#FFD54F" d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z"/></svg>
                </div>
                <div className="text-slate-200">{a}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* GitHub Repos */}
        <motion.section {...revealProps} className="mt-8 mb-20">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold text-indigo-300">GitHub Repositories</h3>
            <div className="text-sm text-slate-300">{loadingRepos ? 'Loading...' : `${repos.length} public repos`}</div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            {repos.map((r) => (
              <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="p-4 rounded-lg bg-white/4 border border-white/8 hover:scale-[1.01] transition transform">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="font-medium text-white">{r.name}</div>
                    <div className="text-sm text-slate-300 mt-1">{r.description || 'No description'}</div>
                  </div>
                  <div className="text-right text-slate-300">
                    {r.language && <div className="flex items-center gap-2"><LangIcon lang={r.language} /> <span className="text-xs">{r.language}</span></div>}
                    <div className="text-xs mt-2">⭐ {r.stargazers_count}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </motion.section>

        <footer className="text-center text-slate-400 py-8">Built by {PERSON.name} • <a href={PERSON.links.github} className="underline">Source</a></footer>
      </div>

      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedCert(null)} />
          <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative max-w-3xl w-full p-6 bg-[#071029] rounded-2xl border border-white/8">
            <button onClick={() => setSelectedCert(null)} className="absolute right-4 top-4 text-slate-300">Close</button>
            <h4 className="text-xl font-semibold">{selectedCert.title}</h4>
            <p className="text-sm text-slate-300">{selectedCert.org}</p>
            <iframe src={selectedCert.url} className="w-full h-96 mt-4 rounded-md border border-white/8" title="certificate-preview" />
          </motion.div>
        </div>
      )}

      <style>{`
        :root { --spotlight-x: 50%; --spotlight-y: 50%; --spotlight-size: 45%; --spotlight-opacity: 0.06; }
        [style] { --spotlight-x: 50%; --spotlight-y: 50%; }
        .min-h-screen { transition: background 220ms linear; }
        /* spotlight overlay uses mix-blend-mode to subtly brighten highlights */
        .spotlight-overlay { mix-blend-mode: screen; transition: background-position 120ms linear, background 180ms linear; }
        .w-12 { width: 48px; height: 48px; }
        .w-24 { width: 96px; height: 96px; }
        .w-\[520px\] { overflow: visible; }
        @media (max-width: 640px) {
          .w-\[520px\] { width: 100% !important; }
          .absolute[left-\[\-72px\]] { left: 8px; }
          .absolute[right-\[\-72px\]] { right: 8px; }
        }
      `}</style>
    </div>
  );
}
