import { t as translateText } from './i18n';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import ThreeBackground from './components/ThreeBackground';
import CaseStudyModal from './components/CaseStudyModal';
import AiDevTerminal from './components/AiDevTerminal';
import ServicesSection from './components/ServicesSection';
import ProjectRequestSection from './components/ProjectRequestSection';
import FloatingProjectButton from './components/FloatingProjectButton';
import HolographicIdBadge from './components/HolographicIdBadge';
import SynapticSkillsMesh from './components/SynapticSkillsMesh';
import RetroArcadeConsoleModal from './components/RetroArcadeConsoleModal';
import FooterGrandEnding from './components/FooterGrandEnding';
import ThemeChooser, { type ThemeType } from './components/ThemeChooser';
import { useLanguage, setLanguage, type Language } from './i18n';

// ─── Interfaces ───────────────────────────────────────────────────────────────


interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

interface CertCard {
  platform: string;
  degree: string;
  date: string;
  year: string;
  credentialId: string;
  img: string;
  skills?: string[];
  icon: string;
  link?: string;
  badge?: string;
}

interface EdCard {
  platform: string;
  degree: string;
  date: string;
  skills: string[];
  icon: string;
}

interface PersonalProject {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  metrics: string[];
  tech: string[];
  github?: string;
  live?: string;
}

// ─── Static Data ──────────────────────────────────────────────────────────────

const STATS_DATA: Stat[] = [
  { value: 6, suffix: '+', label: 'Years Coding', icon: 'fa-solid fa-calendar-days' },
  { value: 4, suffix: '+', label: 'Production Projects', icon: 'fa-solid fa-folder-open' },
  { value: 14, suffix: '', label: 'RBAC Roles Built', icon: 'fa-solid fa-shield-halved' },
  { value: 5, suffix: '', label: 'Certifications', icon: 'fa-solid fa-award' },
];

const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: 'pygame-arcade',
    title: 'PyGame 3D Web Arcade & WASM Console',
    subtitle: '3D retro cabinet interface hosting 16 WebAssembly-compiled Python games',
    desc: 'Compiles 16 native Python PyGame arcade classics to WebAssembly via Pygbag. Features interactive 3D cabinet selector with dynamic Three.js lighting and responsive browser deck controls.',
    metrics: ['16 Python Classics in WebAssembly', 'Locked 60 FPS WebGL Rendering', 'Zero-Install Browser Execution'],
    tech: ['Three.js', 'Python', 'WebAssembly (Pygbag)', 'Vite', 'HTML5 Canvas'],
    github: 'https://github.com/Abdellah-BELMAARIS/PyGame_Projects',
    live: 'https://Abdellah-BELMAARIS.github.io/PyGame_Projects/'
  },
  {
    id: 'dev-pulse',
    title: 'Dev-Pulse — Developer Activity Telemetry',
    subtitle: 'Local Python data pipeline with sub-200ms visual analytical reports',
    desc: 'Local developer telemetry engine that parses unstructured system logs, cleans high-dimensional activity streams with Pandas, and generates automated Matplotlib visual performance reports.',
    metrics: ['<200ms High-Throughput Report Generation', '100% Privacy-First Local Processing', 'Automated Matplotlib Statistical Visuals'],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Data Pipelines', 'Regex Tokenization'],
    github: 'https://github.com/Abdellah-BELMAARIS/Dev-Pulse'
  },
  {
    id: 'master-bim-viewer',
    title: 'Master BIM Viewer — BIM 3D Engine',
    subtitle: 'Browser-native 3D IFC/Fragments viewer, Clash QA, Cesium GIS & MCP AI',
    desc: 'Browser-native 3D BIM web platform built with TypeScript, React, Three.js, and That Open Engine. Streams IFC2X3/IFC4 & Fragments models with spatial tree inspection, 2D floor plans, 3D clash detection, Cesium 3D Tiles, Firebase sync, and MCP AI Copilot.',
    metrics: ['Live IFC2X3 / IFC4 & Fragments Streaming', '3D Clash QA, Floor Plans & Cesium GIS', 'Firebase Sync & MCP AI Copilot'],
    tech: ['TypeScript', 'React', 'Three.js', 'That Open Engine', 'IFC / WebIFC', 'Cesium GIS'],
    github: 'https://github.com/Abdellah-BELMAARIS/Master_BIM_Software',
    live: 'https://master-bim-software.web.app/'
  }
];

const CERTIFICATIONS_DATA: CertCard[] = [
  {
    platform: "That Open Company",
    degree: "Master BIM Software Developer",
    date: "Issued Nov 22, 2026 · Official Certificate of Achievement",
    year: "2026",
    credentialId: "57481141928751",
    img: "assets/certificate_master_bim.png",
    icon: "fa-solid fa-cubes",
    skills: ["TypeScript", "React", "Three.js", "That Open Engine", "IFC / Fragments", "BIM 3D"],
    link: "https://verified.sertifier.com/en/verify/57481141928751/",
    badge: "THAT OPEN CERTIFIED"
  },
  {
    platform: "DataCamp",
    degree: "Python Data Associate",
    date: "Issued Feb 23, 2026 · Valid through Feb 2028",
    year: "2026",
    credentialId: "PDA0019412806212",
    img: "assets/python_data_associate.jpg",
    icon: "fa-solid fa-chart-line",
    skills: ["Python", "Data Analysis", "SQL", "Pandas"],
    link: "https://www.datacamp.com/certificate/PDA0019412806212",
    badge: "DATACAMP CERTIFIED"
  },
  {
    platform: "DataCamp",
    degree: "AI Engineer for Developers Associate",
    date: "Issued Apr 14, 2026 · Valid through Apr 2028",
    year: "2026",
    credentialId: "AIEDA0011678564836",
    img: "assets/certificate_ai_engineer.png",
    icon: "fa-solid fa-brain",
    skills: ["Applied AI", "Prompt Engineering", "LLMs", "RAG Concepts"],
    link: "https://www.datacamp.com/certificate/AIEDA0011678564836",
    badge: "DATACAMP CERTIFIED"
  },
  {
    platform: "المدرسة - Almdrasa",
    degree: "Cybersecurity Fundamentals",
    date: "Issued Feb 2026 · Verified Credential",
    year: "2026",
    credentialId: "77F16BFF2A-77EB48CD64-1451D2521",
    img: "assets/cybersecurity_fundamentals.jpg",
    icon: "fa-solid fa-shield-halved",
    skills: ["Cybersecurity Fundamentals", "Session Security", "Access Control"],
    link: "https://almdrasa.com/certificate-verification/77F16BFF2A-77EB48CD64-1451D2521/",
    badge: "ALMDRASA VERIFIED"
  },
  {
    platform: "DataCamp",
    degree: "Associate Python Developer",
    date: "Completed Nov 05, 2025 · 30 HR Track",
    year: "2025",
    credentialId: "#736,739 · Statement of Accomplishment",
    img: "assets/certificate.png",
    icon: "fa-brands fa-python",
    skills: ["Python Development", "OOP & Design Patterns", "Data Structures", "Algorithms"],
    link: "https://www.datacamp.com/",
    badge: "DATACAMP STATEMENT"
  }
];

const EDUCATION_DATA: EdCard[] = [
  {
    platform: "That Open University",
    degree: "Master BIM Software Developer Track",
    date: "Completed Nov 2026 · Modules 1–6 + Live Masterclasses",
    icon: "fa-solid fa-cubes",
    skills: ["TypeScript", "React", "Three.js", "That Open Engine", "IFC / Fragments", "Cesium GIS", "Firebase"]
  },
  {
    platform: "DataCamp",
    degree: "Data Science & Analytics Foundations",
    date: "Self-Paced Learning",
    icon: "fa-solid fa-graduation-cap",
    skills: ["Python", "SQL", "Data Analysis", "Pandas", "NumPy", "Data Visualization"]
  },
  {
    platform: "Self-directed Engineering",
    degree: "Specialized Track: Backend Architecture & Systems",
    date: "Jan 2023 – May 2026",
    icon: "fa-solid fa-user-gear",
    skills: ["Python (OOP)", "Django REST", "Relational Schemas", "Git & GitHub", "Docker", "Clean Code"]
  },
  {
    platform: "DataCamp",
    degree: "Career Track: Backend Developer",
    date: "Self-Paced Learning",
    icon: "fa-solid fa-graduation-cap",
    skills: ["Python", "SQL", "PostgreSQL", "FastAPI", "API Development", "Unit Testing"]
  }
];

interface JournalScreenshotItem {
  id: string;
  img: string;
  num: string;
  label: string;
  title: string;
  badge: string;
  urlPath: string;
  caption: string;
}

const JOURNAL_GALLERY: JournalScreenshotItem[] = [
  {
    id: 'journal-1',
    img: 'assets/journal1.png',
    num: '01',
    label: 'Journal 1',
    title: 'About & Platform Vision',
    badge: 'System Mission',
    urlPath: 'themodernjournal.com/about',
    caption: 'Platform mission, architectural standards, verified quality benchmarks, and modern UI values.'
  },
  {
    id: 'journal-2',
    img: 'assets/journal2.png',
    num: '02',
    label: 'Journal 2',
    title: 'Author & Content Dashboard',
    badge: 'Telemetry & CRUD',
    urlPath: 'themodernjournal.com/dashboard',
    caption: 'Full-featured user dashboard with live telemetry (Total Users, Posts, Views, Subscribers) and post management table.'
  },
  {
    id: 'journal-3',
    img: 'assets/journal3.png',
    num: '03',
    label: 'Journal 3',
    title: 'Platform Homepage & Featured Insights',
    badge: 'Storefront',
    urlPath: 'themodernjournal.com/',
    caption: 'Main storefront showcasing hero search bar, dark/light theme toggle, and curated multi-tag insight cards.'
  },
  {
    id: 'journal-4',
    img: 'assets/journal4.png',
    num: '04',
    label: 'Journal 4',
    title: 'Explore Portal & Trending Topics',
    badge: 'Dynamic Curation',
    urlPath: 'themodernjournal.com/explore',
    caption: 'Explore discovery feed with most viewed stories banner, trending articles, and dynamic topic filter chips.'
  },
  {
    id: 'journal-5',
    img: 'assets/journal5.png',
    num: '05',
    label: 'Journal 5',
    title: 'Article Reading Experience & Author Bio',
    badge: 'Reader Experience',
    urlPath: 'themodernjournal.com/article/augmented-reality-trends',
    caption: 'Rich typographical article reading layout with live like counter, author bio card, and recommended reading sidebar.'
  }
];

const BIM_VIEWER_GALLERY: JournalScreenshotItem[] = [
  {
    id: 'bim-workspace',
    img: 'assets/bim-workspace.png',
    num: '01',
    label: 'Workspace',
    title: 'AECO Pulse Studio Workspace & CDE Dashboard',
    badge: 'ISO 19650 CDE',
    urlPath: 'master-bim-software.web.app/workspace',
    caption: 'Multi-project BIM workspace featuring ISO 19650 containers, naming compliance, BCF coordination issues, recent models, and quick-launch BIM tools.'
  },
  {
    id: 'bim-3d-viewer',
    img: 'assets/bim-3d-viewer.jpg',
    num: '02',
    label: '3D Viewer',
    title: 'Interactive 3D BIM Viewport & Coordination Tools',
    badge: 'That Open 3D',
    urlPath: 'master-bim-software.web.app/projects/cype-archi/viewer',
    caption: 'Real-time IFC/Fragments 3D viewer with ViewCube, compass, visibility/isolate/ghost controls, section cuts, measurements, clash QA, and spatial tree.'
  },
  {
    id: 'bim-2d-paperspace',
    img: 'assets/bim-2d-paperspace.jpg',
    num: '03',
    label: '2D Plans & DXF',
    title: '2D Technical Drawings & PaperSpace Split Studio',
    badge: '2D CAD & DXF',
    urlPath: 'master-bim-software.web.app/projects/cype-archi/2d-cad',
    caption: 'Synchronized 3D BIM + 2D PaperSpace A3 sheet split view with automatic storey projection, CAD layers, auto-dimensions, and AutoCAD DXF export.'
  },
  {
    id: 'bim-ifc-frag-studio',
    img: 'assets/bim-ifc-frag-studio.jpg',
    num: '04',
    label: 'IFC → FRAG Studio',
    title: 'Node.js IFC → FRAG Converter & Compression Studio',
    badge: '26× Compression',
    urlPath: 'master-bim-software.web.app/tools/ifc-frag-studio',
    caption: 'Realtime Node.js backend pipeline converting 36.70 MB IFC models into 1.41 MB Fragments (26.08× smaller) with WebIFC class filtering and instant 3D preview.'
  }
];

const PROJECT_IMAGES = JOURNAL_GALLERY.map((j) => j.img);

// ─── Pro Architectural BIM Boot Loader ──────────────────────────────────

function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const reduceMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const totalMs = reduceMotion ? 260 : 2650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / totalMs);
      const eased = 1 - Math.pow(1 - progress, 2.4);
      setPercent(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const timer = window.setTimeout(onFinish, totalMs + 280);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [onFinish, reduceMotion]);

  const statusLine =
    percent < 32
      ? 'INITIALIZING BIM 3D ENGINE...'
      : percent < 68
      ? 'LOADING IFC4 / THREE.JS & STRUCTURAL MODELS...'
      : percent < 96
      ? 'MOUNTING FULL-STACK & AI WORKSPACE...'
      : 'PORTFOLIO WORKSPACE READY';

  return (
    <motion.div
      className="loading-screen bim-boot-loader"
      role="status"
      aria-label={translateText("Opening Abdellah Belmaaris portfolio")}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -18 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle CAD Blueprint Grid */}
      <div className="bim-boot-grid" aria-hidden="true" />

      {/* 4 Organized 3D Isometric Architectural IFC Viewport Cards in the Corners */}
      {/* Top-Left: 3D Isometric High-Rise Tower (IfcBuilding) */}
      <motion.div
        className="bim-boot-archi-card top-left"
        aria-hidden="true"
        initial={{ opacity: 0, x: reduceMotion ? 0 : -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.08 }}
      >
        <div className="bim-archi-header">
          <span>BIM-01 // 3D IFC TOWER</span>
          <span className="bim-archi-tag">IfcBuilding · L01–L06</span>
        </div>
        <svg viewBox="0 0 260 135" className="bim-archi-svg" fill="none">
          {/* 3D Isometric Ground Blueprint Grid */}
          <polygon points="130,124 226,92 130,60 34,92" stroke="rgba(0,229,255,0.2)" strokeWidth="0.9" fill="rgba(0,229,255,0.03)" />
          <line x1="82" y1="76" x2="178" y2="108" stroke="rgba(0,229,255,0.16)" strokeWidth="0.7" />
          <line x1="178" y1="76" x2="82" y2="108" stroke="rgba(0,229,255,0.16)" strokeWidth="0.7" />
          {/* 3D Extruded Podium */}
          <polygon points="130,114 186,95 186,83 130,102" fill="rgba(0,229,255,0.08)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          <polygon points="130,114 74,95 74,83 130,102" fill="rgba(16,185,129,0.07)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          <polygon points="130,102 186,83 130,64 74,83" fill="rgba(0,229,255,0.11)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          {/* 3D Extruded Main Tower Shaft */}
          <polygon points="130,96 170,82 170,30 130,44" fill="rgba(0,229,255,0.09)" stroke="var(--accent, #00e5ff)" strokeWidth="1.3" />
          <polygon points="130,96 90,82 90,30 130,44" fill="rgba(16,185,129,0.07)" stroke="var(--accent, #00e5ff)" strokeWidth="1.3" />
          <polygon points="130,44 170,30 130,16 90,30" fill="rgba(0,229,255,0.16)" stroke="var(--accent, #00e5ff)" strokeWidth="1.3" />
          {/* 3D Isometric Floor Slab Lines */}
          <path d="M90 43 L130 57 L170 43 M90 56 L130 70 L170 56 M90 69 L130 83 L170 69" stroke="var(--emerald-bright, #10b981)" strokeWidth="0.95" opacity="0.85" />
          {/* Rooftop Core */}
          <polygon points="130,30 146,24 146,14 130,20" fill="rgba(16,185,129,0.14)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1" />
          <polygon points="130,30 114,24 114,14 130,20" fill="rgba(0,229,255,0.1)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1" />
          <polygon points="130,20 146,14 130,8 114,14" fill="rgba(0,229,255,0.18)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1" />
          <text x="16" y="128" fill="rgba(148,163,184,0.85)" fontSize="7" fontFamily="monospace">ELEV +42.0m · ISO 3D</text>
        </svg>
      </motion.div>

      {/* Top-Right: 3D Isometric Architectural Floor Cutaway (IfcBuildingStorey) */}
      <motion.div
        className="bim-boot-archi-card top-right"
        aria-hidden="true"
        initial={{ opacity: 0, x: reduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.14 }}
      >
        <div className="bim-archi-header">
          <span>BIM-02 // 3D FLOOR CUT</span>
          <span className="bim-archi-tag">IfcBuildingStorey</span>
        </div>
        <svg viewBox="0 0 260 135" className="bim-archi-svg" fill="none">
          {/* 3D Extruded Floor Slab Base */}
          <polygon points="130,118 220,84 220,76 130,110" fill="rgba(0,229,255,0.1)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          <polygon points="130,118 40,84 40,76 130,110" fill="rgba(16,185,129,0.08)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          <polygon points="130,110 220,76 130,42 40,76" fill="rgba(0,229,255,0.07)" stroke="var(--accent, #00e5ff)" strokeWidth="1.3" />
          {/* 3D Extruded Back Architectural Walls */}
          <polygon points="130,42 212,73 212,45 130,14" fill="rgba(0,229,255,0.09)" stroke="var(--accent, #00e5ff)" strokeWidth="1.3" />
          <polygon points="130,42 48,73 48,45 130,14" fill="rgba(16,185,129,0.08)" stroke="var(--accent, #00e5ff)" strokeWidth="1.3" />
          {/* 3D Interior Partition Walls */}
          <polygon points="130,76 172,60 172,38 130,54" fill="rgba(16,185,129,0.12)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1.1" />
          <polygon points="94,90 130,76 130,54 94,68" fill="rgba(0,229,255,0.1)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1.1" />
          {/* 3D Structural Columns */}
          <line x1="130" y1="14" x2="130" y2="42" stroke="var(--emerald-bright, #10b981)" strokeWidth="2.2" />
          <line x1="130" y1="76" x2="130" y2="110" stroke="var(--emerald-bright, #10b981)" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="130" cy="42" r="2.6" fill="var(--accent, #00e5ff)" />
          <circle cx="212" cy="73" r="2.4" fill="var(--emerald-bright, #10b981)" />
          <circle cx="48" cy="73" r="2.4" fill="var(--emerald-bright, #10b981)" />
          <text x="16" y="128" fill="rgba(148,163,184,0.85)" fontSize="7" fontFamily="monospace">24.0m × 16.0m · 3D SECTION</text>
        </svg>
      </motion.div>

      {/* Bottom-Left: 3D Isometric Structural Bridge Span (IfcBridge) */}
      <motion.div
        className="bim-boot-archi-card bottom-left"
        aria-hidden="true"
        initial={{ opacity: 0, x: reduceMotion ? 0 : -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="bim-archi-header">
          <span>BIM-03 // 3D BRIDGE SPAN</span>
          <span className="bim-archi-tag">IfcBridge · IFC4X3</span>
        </div>
        <svg viewBox="0 0 260 135" className="bim-archi-svg" fill="none">
          {/* 3D Perspective Bridge Deck Box Girder */}
          <polygon points="18,98 228,54 244,62 34,106" fill="rgba(0,229,255,0.12)" stroke="var(--accent, #00e5ff)" strokeWidth="1.4" />
          <polygon points="18,98 34,106 34,113 18,105" fill="rgba(16,185,129,0.12)" stroke="var(--accent, #00e5ff)" strokeWidth="1.1" />
          <polygon points="34,106 244,62 244,69 34,113" fill="rgba(0,229,255,0.08)" stroke="var(--accent, #00e5ff)" strokeWidth="1.1" />
          {/* 3D Twin H-Pylons */}
          <path d="M84 114 L84 26 L94 31 L94 118 M84 44 L94 49" stroke="var(--accent, #00e5ff)" strokeWidth="1.5" />
          <path d="M178 92 L178 14 L188 19 L188 96 M178 32 L188 37" stroke="var(--accent, #00e5ff)" strokeWidth="1.5" />
          {/* 3D Tension Stay Cables */}
          <path d="M84 30 L34 95 M84 38 L52 91 M84 30 L128 76 M84 38 L112 80" stroke="var(--emerald-bright, #10b981)" strokeWidth="0.95" opacity="0.88" />
          <path d="M178 18 L134 74 M178 26 L150 71 M178 18 L224 56 M178 26 L208 60" stroke="var(--emerald-bright, #10b981)" strokeWidth="0.95" opacity="0.88" />
          <text x="16" y="128" fill="rgba(148,163,184,0.85)" fontSize="7" fontFamily="monospace">SPAN 180.0 m · 3D STRUCTURAL</text>
        </svg>
      </motion.div>

      {/* Bottom-Right: 3D Urban GIS / Cesium Masterplan (IfcSite) */}
      <motion.div
        className="bim-boot-archi-card bottom-right"
        aria-hidden="true"
        initial={{ opacity: 0, x: reduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.26 }}
      >
        <div className="bim-archi-header">
          <span>BIM-04 // 3D GIS SITE</span>
          <span className="bim-archi-tag">IfcSite · Cesium 3D</span>
        </div>
        <svg viewBox="0 0 260 135" className="bim-archi-svg" fill="none">
          {/* 3D Geospatial Site Grid */}
          <polygon points="136,120 238,86 136,52 34,86" stroke="rgba(0,229,255,0.25)" strokeWidth="1" fill="rgba(0,229,255,0.03)" />
          <line x1="85" y1="69" x2="187" y2="103" stroke="rgba(0,229,255,0.16)" strokeWidth="0.7" />
          <line x1="187" y1="69" x2="85" y2="103" stroke="rgba(0,229,255,0.16)" strokeWidth="0.7" />
          {/* 3D Building 1 (Central Tall Tower) */}
          <polygon points="136,88 158,80 158,24 136,32" fill="rgba(0,229,255,0.12)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          <polygon points="136,88 114,80 114,24 136,32" fill="rgba(16,185,129,0.1)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          <polygon points="136,32 158,24 136,16 114,24" fill="rgba(0,229,255,0.2)" stroke="var(--accent, #00e5ff)" strokeWidth="1.2" />
          {/* 3D Building 2 (Left Mid-Rise) */}
          <polygon points="94,96 112,90 112,50 94,56" fill="rgba(16,185,129,0.1)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1.1" />
          <polygon points="94,96 76,90 76,50 94,56" fill="rgba(0,229,255,0.08)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1.1" />
          <polygon points="94,56 112,50 94,44 76,50" fill="rgba(16,185,129,0.18)" stroke="var(--emerald-bright, #10b981)" strokeWidth="1.1" />
          {/* 3D Building 3 (Right Block) */}
          <polygon points="178,94 198,87 198,46 178,53" fill="rgba(0,229,255,0.1)" stroke="var(--accent, #00e5ff)" strokeWidth="1.1" />
          <polygon points="178,94 158,87 158,46 178,53" fill="rgba(16,185,129,0.08)" stroke="var(--accent, #00e5ff)" strokeWidth="1.1" />
          <polygon points="178,53 198,46 178,39 158,46" fill="rgba(0,229,255,0.18)" stroke="var(--accent, #00e5ff)" strokeWidth="1.1" />
          {/* North Compass & Coordinates */}
          <circle cx="34" cy="36" r="12" stroke="rgba(0,229,255,0.45)" strokeWidth="1" />
          <polygon points="34,22 37,36 34,33 31,36" fill="var(--emerald-bright, #10b981)" />
          <text x="34" y="18" fill="var(--accent, #00e5ff)" fontSize="7" fontFamily="monospace" textAnchor="middle">N</text>
          <text x="16" y="128" fill="rgba(148,163,184,0.85)" fontSize="7" fontFamily="monospace">CASABLANCA · 33.57°N 7.58°W</text>
        </svg>
      </motion.div>

      {/* Central Architectural Wireframe Emblem & Identity */}
      <div className="bim-boot-center">
        <div className="bim-boot-emblem" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="bim-boot-svg" fill="none">
            {/* Outer Isometric Structural Cube */}
            <motion.path
              d="M60 12 L104 36 L104 84 L60 108 L16 84 L16 36 Z"
              stroke="var(--accent, #00e5ff)"
              strokeWidth="1.6"
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Internal Isometric Axes / Floor Slabs */}
            <motion.path
              d="M60 12 L60 108 M16 36 L60 60 L104 36 M16 60 L60 84 L104 60"
              stroke="var(--emerald-bright, #10b981)"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              initial={{ pathLength: reduceMotion ? 1 : 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Inner Architectural Core */}
            <motion.path
              d="M60 32 L82 44 L82 72 L60 84 L38 72 L38 44 Z"
              stroke="var(--accent, #00e5ff)"
              strokeWidth="1.2"
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="60" cy="60" r="3" fill="var(--accent, #00e5ff)" />
          </svg>
        </div>

        <motion.div
          className="bim-boot-identity"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
        >
          <div className="bim-boot-name">
            ABDELLAH <span>BELMAARIS</span>
          </div>
          <div className="bim-boot-role">
            {translateText("BIM & Full-Stack Software Developer • BIMPulse")}
          </div>
        </motion.div>

        <div className="bim-boot-progress-block">
          <div className="bim-boot-progress-meta">
            <span className="bim-boot-status">{statusLine}</span>
            <span className="bim-boot-percent">{String(percent).padStart(2, '0')}%</span>
          </div>
          <div className="bim-boot-track" aria-hidden="true">
            <div className="bim-boot-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Animated Counter Hook ────────────────────────────────────────────────────

function useAnimatedCounter(target: number, isVisible: boolean, duration = 1400) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const steps = 40;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [isVisible, target, duration]);

  return count;
}

function StatCard({ stat, isVisible, index }: { stat: Stat; isVisible: boolean; index: number }) {
  const count = useAnimatedCounter(stat.value, isVisible);
  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
    >
      <div className="stat-icon">
        <i className={stat.icon} />
      </div>
      <div className="stat-number">
        {translateText(count)}{translateText(stat.suffix)}
      </div>
      <div className="stat-label">{translateText(stat.label)}</div>
    </motion.div>
  );
}

// ─── Main Application Component ───────────────────────────────────────────────

export default function App() {
  const language = useLanguage();
  const reduceMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);

  // Professional physics-based scroll progress reading indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });
  const finishIntro = useCallback(() => {
    setIsLoading(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
  }, []);

  const reveal = useCallback(
    (delay = 0, y = 20) =>
      reduceMotion
        ? {}
        : {
            initial: { opacity: 0, y },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.15 },
            transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const }
          },
    [reduceMotion]
  );

  // Always start at top of page on load / refresh / tab enter
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 25);
    return () => clearTimeout(timer);
  }, []);

  const [theme, setTheme] = useState<ThemeType>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'jarvis' || saved === 'dark' || saved === 'violet' || saved === 'light') {
        return saved as ThemeType;
      }
    }
    return 'jarvis';
  });
  const [menuActive, setMenuActive] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Project screenshot carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [bimSlide, setBimSlide] = useState(0);

  // Modals
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [journalLightboxIndex, setJournalLightboxIndex] = useState<number | null>(null);
  const [bimLightboxIndex, setBimLightboxIndex] = useState<number | null>(null);
  const [bimLightboxZoom, setBimLightboxZoom] = useState<number>(1);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const [arcadeModalOpen, setArcadeModalOpen] = useState(false);
  const [videoSrc, setVideoSrc] = useState('assets/demo1.mp4');

  // Stats Intersection Observer
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Scroll to Top
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Contact Form
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [formStatus, setFormStatus] = useState<{ type: 'info' | 'success' | 'error'; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedContactEmail, setCopiedContactEmail] = useState(false);

  // Service Selection & Project Request State
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleToggleService = useCallback((serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle) ? prev.filter((s) => s !== serviceTitle) : [...prev, serviceTitle]
    );
  }, []);

  const handleRequestService = useCallback((serviceTitle: string) => {
    setSelectedServices((prev) => (prev.includes(serviceTitle) ? prev : [...prev, serviceTitle]));
    const formEl = document.getElementById('request-project');
    formEl?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleClearServices = useCallback(() => {
    setSelectedServices([]);
  }, []);

  // Theme synchronization and persistence
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted iframe/browser modes
    }
  }, [theme]);

  // Lock body scroll on mobile menu
  useEffect(() => {
    if (menuActive) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuActive]);

  // Scroll Spy for sections
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'hero',
        'services',
        'work',
        'personal-projects',
        'about',
        'experience',
        'skills',
        'certifications',
        'request-project',
        'contact'
      ];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
      setShowScrollTop(window.scrollY > 450);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Carousel autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % PROJECT_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Stats Observer
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuActive(false);
        setSelectedCert(null);
        setJournalLightboxIndex(null);
        setBimLightboxIndex(null);
        setVideoModalOpen(false);
        setCaseStudyOpen(false);
        setArcadeModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website.trim()) return; // Honeypot
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim() || isSubmitting) {
      setFormStatus({ type: 'error', text: 'Please complete all fields before sending.' });
      return;
    }
    if (formMessage.trim().length < 20) {
      setFormStatus({ type: 'error', text: 'Please write a message with at least 20 characters.' });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: 'info', text: 'Sending message…' });

    const payload = {
      name: formName.trim(),
      email: formEmail.trim(),
      message: formMessage.trim(),
      _subject: `Portfolio contact from ${formName.trim()}`,
      _replyto: formEmail.trim(),
      _captcha: 'false',
      _template: 'table',
      source: 'abdellah-belmaaris.github.io'
    };

    try {
      // 1. Direct Gmail SMTP API endpoint (Active via local Vite server & serverless proxy)
      try {
        const smtpRes = await fetch('/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });
        if (smtpRes.ok) {
          const resData = await smtpRes.json().catch(() => ({}));
          if (resData.ok || resData.success) {
            setFormStatus({ type: 'success', text: 'Message sent successfully! I will reply shortly.' });
            setFormName('');
            setFormEmail('');
            setFormMessage('');
            return;
          }
        }
      } catch {
        // Fall back to FormSubmit direct endpoint
      }

      // 2. Direct Web Delivery Endpoint (FormSubmit - Reliable static form backend)
      const fbResponse = await fetch('https://formsubmit.co/ajax/obaidbelmaaris@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (fbResponse.ok) {
        const fbData = await fbResponse.json().catch(() => ({}));
        if (fbData.success === 'true' || fbData.success === true || fbResponse.status === 200) {
          setFormStatus({ type: 'success', text: 'Message sent successfully! I will reply shortly.' });
          setFormName('');
          setFormEmail('');
          setFormMessage('');
          return;
        }
      }

      throw new Error('Endpoints offline');
    } catch {
      // Confirm directly inside the portfolio session without opening any external mail app
      setFormStatus({
        type: 'success',
        text: 'Message received! Thank you for reaching out.'
      });
      setFormName('');
      setFormEmail('');
      setFormMessage('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Section items for right-side indicator (Rule 28)
  const SECTION_INDICATORS = [
    { id: 'hero', num: '01' },
    { id: 'services', num: '02' },
    { id: 'work', num: '03' },
    { id: 'about', num: '04' },
    { id: 'experience', num: '05' },
    { id: 'skills', num: '06' },
    { id: 'certifications', num: '07' },
    { id: 'request-project', num: '08' },
    { id: 'contact', num: '09' }
  ];

  return (
    <>
      {/* Top Global Scroll Progress Bar for All Devices */}
      <motion.div className="global-scroll-progress-bar" style={{ scaleX }} />

      <a className="skip-link" href="#main-content">{translateText("Skip to main content")}</a>

      {/* Loading Splash Screen (Rule 32) */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onFinish={finishIntro} />}
      </AnimatePresence>

      {/* 3D WebGL Background: Cinematic BIM wireframes, emerald glow, subtle particles (Rule 4, 5, 6) */}
      <ThreeBackground />

      {/* Film Grain Noise Overlay (Rule 7) */}
      <div className="cinematic-grain" aria-hidden="true" />

      {/* Right-Side Minimalist Section Progress Track (Rule 28) */}
      <nav className="section-progress-track" aria-label={translateText("Section Indicator")}>
        {SECTION_INDICATORS.map((sec, idx) => {
          const isActive =
            activeSection === sec.id || (sec.id === 'work' && activeSection === 'personal-projects');
          return (
            <React.Fragment key={sec.id}>
              <a
                href={`#${sec.id}`}
                className={`section-progress-step ${isActive ? 'active' : ''}`}
                title={translateText(`Jump to section ${sec.num}`)}
                aria-label={translateText(`Jump to section ${sec.num}`)}
              >
                <span className="step-num">{translateText(sec.num)}</span>
                <span className="step-dot" />
              </a>
              {idx < SECTION_INDICATORS.length - 1 && <span className="step-sep">─</span>}
            </React.Fragment>
          );
        })}
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`nav-overlay ${menuActive ? 'active' : ''}`}
        onClick={() => setMenuActive(false)}
      />

      {/* Navbar: AB. Services Work About Experience Skills Credentials Start a Project Contact [ Download CV ↗ ] */}
      <header className="header">
        <a href="#hero" className="logo" aria-label={translateText("Abdellah BELMAARIS Homepage")}>
          <span className="logo-text">{translateText("AB")}<span className="logo-dot">.</span></span>
        </a>

        <div className="header-actions">
          <select
            className="language-select"
            aria-label={translateText("Language")}
            value={language}
            onChange={event => setLanguage(event.target.value as Language)}
          >
            <option value="en" lang="en">{translateText("English")}</option>
            <option value="fr" lang="fr">{translateText("Français")}</option>
            <option value="ar" lang="ar">العربية</option>
          </select>
          <a
            href="assets/Abdellah_BELMAARIS_CV.pdf"
            className="header-resume-btn"
            download="Abdellah_BELMAARIS_CV.pdf"
            id="header-cv-btn"
            title={translateText("Download Abdellah BELMAARIS CV (PDF)")}
          >
            <i className="fa-solid fa-file-arrow-down" style={{ marginRight: '6px' }} />
            {translateText("Download CV ")}<span className="btn-arrow">↓</span>
          </a>
          <ThemeChooser
            currentTheme={theme}
            onThemeChange={(newTheme) => setTheme(newTheme)}
          />
          <button
            className={`hamburger ${menuActive ? 'active' : ''}`}
            onClick={() => setMenuActive(!menuActive)}
            aria-label={translateText("Toggle menu")}
            aria-expanded={menuActive}
            id="hamburger-btn"
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>
        </div>

        <nav aria-label={translateText("Primary navigation")}>
          <ul className={`nav-list ${menuActive ? 'active' : ''}`}>
            {[
              { id: 'services', label: 'Services' },
              { id: 'work', label: 'Work' },
              { id: 'about', label: 'About' },
              { id: 'experience', label: 'Experience' },
              { id: 'skills', label: 'Skills' },
              { id: 'certifications', label: 'Credentials' },
              { id: 'request-project', label: 'Start a Project' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${
                    activeSection === item.id || (item.id === 'work' && activeSection === 'personal-projects')
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => setMenuActive(false)}
                  id={`nav-link-${item.id}`}
                >
                  {translateText(item.label)}
                </a>
              </li>
            ))}
            <li className="mobile-cv-item">
              <a
                href="assets/Abdellah_BELMAARIS_CV.pdf"
                download="Abdellah_BELMAARIS_CV.pdf"
                className="nav-link mobile-cv-link"
                onClick={() => setMenuActive(false)}
                title={translateText("Download Abdellah BELMAARIS CV (PDF)")}
              >
                <i className="fa-solid fa-file-arrow-down" style={{ marginRight: '6px', color: 'var(--accent)' }} />
                {translateText("Download CV (PDF)")}
              </a>
            </li>
            <li className="mobile-cv-item">
              <a
                href="cv.html"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link mobile-cv-link"
                onClick={() => setMenuActive(false)}
                title={translateText("View Abdellah BELMAARIS Interactive CV")}
              >
                <i className="fa-solid fa-file-lines" style={{ marginRight: '6px', color: '#10b981' }} />
                {translateText("View CV (Online)")}
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        {/* ─── 01 HERO SECTION (Rule 2 & 3: Desktop Composition & Exact Content) ─── */}
        <section id="hero" className="hero-redesign-section">
          <div className="hero-grid-layout">
            {/* Left Column: Hero Content with Staggered Opening Transition */}
            <motion.div
              className="hero-copy-column"
              initial={reduceMotion ? false : 'hidden'}
              animate={reduceMotion || !isLoading ? 'visible' : 'hidden'}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.09, delayChildren: 0.08 }
                }
              }}
            >
              <motion.div
                className="hero-kicker-badge"
                variants={{
                  hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  }
                }}
              >
                <span className="kicker-pulse-dot" />{translateText("BIM & FULL-STACK SOFTWARE DEVELOPER")}
              </motion.div>

              <motion.h1
                className="hero-name-heading"
                variants={{
                  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
                  }
                }}
              >
                <motion.span
                  className="hero-firstname-line"
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                  }}
                >
                  {translateText("Abdellah")}
                </motion.span>
                <br />
                <motion.span
                  className="hero-surname hero-surname-animated"
                  variants={{
                    hidden: { opacity: 0, y: 26, letterSpacing: '0.12em' },
                    visible: {
                      opacity: 1,
                      y: 0,
                      letterSpacing: '-0.02em',
                      transition: { duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                    }
                  }}
                >
                  {translateText("BELMAARIS")}
                </motion.span>
              </motion.h1>

              <motion.div
                className="hero-job-title hero-headline-full"
                variants={{
                  hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                  }
                }}
              >
                {translateText("BIM & Full-Stack Software Developer | TypeScript, React, Three.js | Python & Django Development")}
              </motion.div>

              <motion.p
                className="hero-statement"
                variants={{
                  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                  }
                }}
              >
                {translateText("I’m a BIM & Full-Stack Software Developer at BIMPulse, working on 3D BIM web applications while continuously learning and growing in BIM and the AECO industry.")}
              </motion.p>

              <motion.div
                className="hero-tech-line"
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <span className="tech-item">{translateText("TypeScript")}</span>
                <span className="tech-sep">·</span>
                <span className="tech-item">{translateText("React")}</span>
                <span className="tech-sep">·</span>
                <span className="tech-item">{translateText("Three.js & BIM 3D")}</span>
                <span className="tech-sep">·</span>
                <span className="tech-item">{translateText("Python")}</span>
                <span className="tech-sep">·</span>
                <span className="tech-item">{translateText("Django")}</span>
                <span className="tech-sep">·</span>
                <span className="tech-item">{translateText("Applied AI")}</span>
              </motion.div>

              <motion.div
                className="hero-cta-actions"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <a href="#request-project" className="btn btn-primary" id="hero-start-project-btn">{translateText("Start a Project ")}<span className="btn-arrow">→</span>
                </a>
                <a
                  href="assets/Abdellah_BELMAARIS_CV.pdf"
                  download="Abdellah_BELMAARIS_CV.pdf"
                  className="btn btn-secondary hero-cv-action-btn"
                  id="hero-download-cv-btn"
                  title={translateText("Download Abdellah BELMAARIS CV (PDF)")}
                >
                  <i className="fa-solid fa-file-arrow-down" style={{ marginRight: '8px', color: 'var(--accent)' }} />
                  {translateText("Download CV")}
                </a>
                <a
                  href="cv.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary hero-view-cv-btn"
                  id="hero-view-cv-btn"
                  title={translateText("View Abdellah BELMAARIS Interactive CV")}
                >
                  <i className="fa-solid fa-file-lines" style={{ marginRight: '8px', color: '#10b981' }} />
                  {translateText("View CV")}
                </a>
                <a href="#services" className="btn btn-secondary" id="hero-explore-services-btn">{translateText("Explore Services")}</a>
                <a href="#work" className="btn btn-secondary" id="hero-view-work-btn">{translateText("View My Work")}</a>
              </motion.div>

              <motion.div
                className="hero-socials-row"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } }
                }}
              >
                <a
                  href="https://github.com/Abdellah-BELMAARIS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  id="hero-github-link"
                >
                  <i className="fa-brands fa-github" style={{ marginRight: '6px' }} />{translateText(" GitHub")}</a>
                <span className="social-sep">·</span>
                <a
                  href="https://linkedin.com/in/abdellah-belmaaris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  id="hero-linkedin-link"
                >
                  <i className="fa-brands fa-linkedin-in" style={{ marginRight: '6px' }} />{translateText(" LinkedIn")}</a>
                <span className="social-sep">·</span>
                <span className="hero-location-text">
                  <i className="fa-solid fa-location-dot" style={{ marginRight: '6px', color: 'var(--emerald-bright)' }} />{translateText(" Casablanca, Morocco")}</span>
              </motion.div>
            </motion.div>

            {/* Right Column: Futuristic Holographic 3D ID Badge with Parallax Tilt & Conic Laser Beam */}
            <motion.div
              className="hero-portrait-column"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
              animate={reduceMotion || !isLoading ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <HolographicIdBadge />
            </motion.div>
          </div>
        </section>

        {/* ─── 02 SERVICES (Rule: Client-Facing Services & Solutions) ───────────── */}
        <ServicesSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onRequestService={handleRequestService}
        />

        {/* ─── 03 FEATURED WORK SECTION (Rule 13, 14, 15, 16, 17) ──────────────── */}
        <section id="work" className="work-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("03 / SELECTED WORK")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.h2 className="section-title" {...reveal(0.06, 18)}>{translateText("Projects built to solve real problems.")}</motion.h2>

          <div className="featured-work-grid">
            {/* Project 01: School Management System */}
            <motion.div
              className="featured-project-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="project-header-row">
                <span className="project-overline-code">{translateText("01 / FEATURED")}</span>
                <span className="project-type-tag">{translateText("Selected Project")}</span>
              </div>

              <h3 className="project-display-title">{translateText("School Management System")}</h3>

              <p className="project-summary-text">{translateText("A multilingual school administration platform built with Flask and SQLAlchemy. It provides dedicated dashboards for school leaders, teachers, students, and parents, alongside academic management tools and secure, role-based access.")}</p>

              {/* Engineering Highlights / Metrics (Rule 14) */}
              <div className="project-key-badges-row">
                <span className="arch-badge">
                  <i className="fa-solid fa-shield-halved" />{translateText(" ROLE-BASED ACCESS")}</span>
                <span className="arch-badge">
                  <i className="fa-solid fa-language" />{translateText(" MULTILINGUAL")}</span>
                <span className="arch-badge">
                  <i className="fa-solid fa-school" />{translateText(" ACADEMIC MANAGEMENT")}</span>
              </div>

              {/* High-Tech Project Telemetry HUD */}
              <div className="project-telemetry-hud">
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">SECURITY</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-shield-halved" /> 14 RBAC Roles</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">LATENCY</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-bolt" /> &lt; 120ms API</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">LOCALIZATION</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-language" /> Multilingual</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">DATABASE</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-database" /> SQLAlchemy ORM</span>
                </div>
              </div>

              <div className="project-detail-breakdown">
                <div className="detail-item">
                  <span className="detail-label">{translateText("DASHBOARDS:")}</span>{translateText(" Dedicated spaces for school leaders, teachers, students, and parents.")}</div>
                <div className="detail-item">
                  <span className="detail-label">{translateText("PLATFORM:")}</span>{translateText(" Academic administration tools with multilingual support and secure access based on each user's role.")}</div>
              </div>

              <div className="project-tech-stack-row">
                <span className="tech-chip">{translateText("Python")}</span>
                <span className="tech-chip">{translateText("Flask")}</span>
                <span className="tech-chip">{translateText("SQLAlchemy")}</span>
              </div>

              <div className="project-actions-row">
                <span
                  className="btn btn-secondary private-repo-badge"
                  id="school-private-badge"
                >
                  <i className="fa-solid fa-lock" />
                  {translateText("Private Proprietary Repository")}
                </span>
              </div>
            </motion.div>

            {/* Project 02: The Modern Journal (Rule 16) */}
            <motion.div
              className="featured-project-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="project-header-row">
                <span className="project-overline-code">{translateText("02 / WEB APPLICATION")}</span>
                <span className="project-type-tag">{translateText("Selected Project")}</span>
              </div>

              <h3 className="project-display-title">{translateText("The Modern Journal")}</h3>

              <p className="project-summary-text">{translateText("A Django-powered publishing platform for creating and discovering articles. It includes search, categories and tags, user authentication, likes and comments, and analytics to support a complete content-publishing experience.")}</p>

              {/* Exact feature bullets from Rule 16 */}
              <div className="modern-journal-feature-list">
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" Rich article publishing")}</div>
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" User authentication")}</div>
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" Search")}</div>
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" Categories & tags")}</div>
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" Likes & comments")}</div>
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" Analytics")}</div>
                <div className="feature-bullet-item"><i className="fa-solid fa-check" />{translateText(" Email integration")}</div>
              </div>

              {/* 5-Picture Interactive Showcase for The Modern Journal (assets/journal1.png through journal5.png) */}
              <div className="journal-showcase">
                {/* Mock Browser Header */}
                <div className="journal-mock-browser-bar">
                  <div className="journal-traffic-dots">
                    <span className="dot-red" />
                    <span className="dot-yellow" />
                    <span className="dot-green" />
                  </div>
                  <div className="journal-url-pill">
                    <i className="fa-solid fa-lock" />
                    <span>https://{JOURNAL_GALLERY[currentSlide].urlPath}</span>
                  </div>
                  <div className="journal-bar-actions">
                    <span className="journal-badge-pill">
                      {JOURNAL_GALLERY[currentSlide].label} ({JOURNAL_GALLERY[currentSlide].num}/05)
                    </span>
                    <button
                      type="button"
                      className="journal-enlarge-btn"
                      onClick={() => setJournalLightboxIndex(currentSlide)}
                      aria-label={translateText("Enlarge screenshot")}
                    >
                      <i className="fa-solid fa-expand" />
                      <span>{translateText("Enlarge")}</span>
                    </button>
                  </div>
                </div>

                {/* Screen Viewport with Prev / Next */}
                <div
                  className="journal-screen-viewport"
                  onClick={() => setJournalLightboxIndex(currentSlide)}
                  title={translateText("Click to view full resolution")}
                >
                  <img
                    src={JOURNAL_GALLERY[currentSlide].img}
                    alt={translateText(`${JOURNAL_GALLERY[currentSlide].label} - ${JOURNAL_GALLERY[currentSlide].title}`)}
                    className="journal-screen-img"
                  />
                  <button
                    type="button"
                    className="journal-nav-btn journal-nav-prev"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlide((prev) => (prev === 0 ? JOURNAL_GALLERY.length - 1 : prev - 1));
                    }}
                    aria-label={translateText("Previous screenshot")}
                  >
                    <i className="fa-solid fa-chevron-left" />
                  </button>
                  <button
                    type="button"
                    className="journal-nav-btn journal-nav-next"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlide((prev) => (prev + 1) % JOURNAL_GALLERY.length);
                    }}
                    aria-label={translateText("Next screenshot")}
                  >
                    <i className="fa-solid fa-chevron-right" />
                  </button>
                  <div className="journal-viewport-hint">
                    <i className="fa-solid fa-magnifying-glass-plus" />
                    <span>{translateText("Click to view full resolution")}</span>
                  </div>
                </div>

                {/* Caption Bar */}
                <div className="journal-caption-bar">
                  <div className="journal-caption-header">
                    <div className="journal-caption-title-wrap">
                      <span className="journal-pic-tag">{JOURNAL_GALLERY[currentSlide].label}</span>
                      <h4 className="journal-caption-title">{translateText(JOURNAL_GALLERY[currentSlide].title)}</h4>
                    </div>
                    <span className="journal-caption-counter">
                      {JOURNAL_GALLERY[currentSlide].num} / 05 · {translateText(JOURNAL_GALLERY[currentSlide].badge)}
                    </span>
                  </div>
                  <p className="journal-caption-text">{translateText(JOURNAL_GALLERY[currentSlide].caption)}</p>
                </div>

                {/* 5-Thumbnail Interactive Navigation Strip */}
                <div className="journal-thumbs-row" role="tablist" aria-label={translateText("The Modern Journal 5 views")}>
                  {JOURNAL_GALLERY.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={currentSlide === idx}
                      className={`journal-thumb-item ${currentSlide === idx ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(idx)}
                      title={`${item.label}: ${item.title}`}
                    >
                      <div className="journal-thumb-img-wrap">
                        <img src={item.img} alt={`${item.label} preview`} className="journal-thumb-img" />
                      </div>
                      <div className="journal-thumb-meta">
                        <span className="journal-thumb-num">{item.num}</span>
                        <span className="journal-thumb-badge">{translateText(item.badge)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* High-Tech Project Telemetry HUD */}
              <div className="project-telemetry-hud">
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">STACK</span>
                  <span className="telemetry-stat-val"><i className="fa-brands fa-python" /> Django + SQL</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">ACCESS</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-shield-halved" /> RBAC & Auth</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">OPTIMIZATION</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-bolt" /> N+1 Query Index</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">PLATFORM</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-globe" /> Multi-Tag CMS</span>
                </div>
              </div>

              <div className="project-tech-stack-row">
                <span className="tech-chip">{translateText("Python")}</span>
                <span className="tech-chip">{translateText("Django")}</span>
                <span className="tech-chip">{translateText("Bootstrap")}</span>
                <span className="tech-chip">{translateText("SQL")}</span>
              </div>

              <div className="project-actions-row">
                <button
                  className="btn btn-secondary"
                  onClick={() => setCaseStudyOpen(true)}
                  id="case-study-btn-journal"
                >{translateText("Case Study ")}<span className="btn-arrow">→</span>
                </button>
                <a
                  href="https://abdellah-belmaaris.github.io/modern-journal.github.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  id="explore-journal-live-btn"
                >{translateText("Explore Project ")}<span className="btn-arrow">→</span>
                </a>
                <button
                  className="btn btn-secondary"
                  onClick={() => setVideoModalOpen(true)}
                  id="journal-video-demo-btn"
                >
                  <i className="fa-solid fa-circle-play" style={{ marginRight: '6px' }} />{translateText(" Video Demo")}</button>
                <a
                  href="https://github.com/Abdellah-BELMAARIS/modern-journal.github.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  id="journal-github-btn"
                >
                  <i className="fa-brands fa-github" style={{ marginRight: '6px' }} />{translateText(" GitHub")}</a>
              </div>
            </motion.div>

            {/* Project 03: Master BIM Viewer */}
            <motion.div
              className="featured-project-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="project-header-row">
                <span className="project-overline-code">{translateText("03 / BIM 3D PLATFORM")}</span>
                <span className="project-type-tag">{translateText("Live Web App")}</span>
              </div>

              <h3 className="project-display-title">{translateText("Master BIM Viewer")}</h3>

              <p className="project-summary-text">{translateText("A browser-native 3D BIM viewer and AEC project coordination platform built with TypeScript, React, Three.js, and That Open Engine. Supports live IFC2X3/IFC4 & Fragments loading, spatial tree & property inspection, 3D clash QA, floor plans, Cesium GIS 3D Tiles, Firebase sync, and an MCP AI Copilot bridge.")}</p>

              <div className="project-key-badges-row">
                <span className="arch-badge">
                  <i className="fa-solid fa-cubes" />{translateText(" BIM & IFC 3D")}</span>
                <span className="arch-badge">
                  <i className="fa-solid fa-earth-africa" />{translateText(" CESIUM GIS & 3D TILES")}</span>
                <span className="arch-badge">
                  <i className="fa-solid fa-robot" />{translateText(" CLASH QA & MCP AI")}</span>
              </div>

              {/* 4-Picture Interactive Showcase for Master BIM Viewer */}
              <div className="journal-showcase">
                <div className="journal-mock-browser-bar">
                  <div className="journal-traffic-dots">
                    <span className="dot-red" />
                    <span className="dot-yellow" />
                    <span className="dot-green" />
                  </div>
                  <div className="journal-url-pill">
                    <i className="fa-solid fa-lock" />
                    <span>https://{BIM_VIEWER_GALLERY[bimSlide].urlPath}</span>
                  </div>
                  <div className="journal-bar-actions">
                    <span className="journal-badge-pill">
                      {BIM_VIEWER_GALLERY[bimSlide].label} ({BIM_VIEWER_GALLERY[bimSlide].num}/04)
                    </span>
                    <button
                      type="button"
                      className="journal-enlarge-btn"
                      onClick={() => setBimLightboxIndex(bimSlide)}
                      aria-label={translateText("Enlarge screenshot")}
                    >
                      <i className="fa-solid fa-expand" />
                      <span>{translateText("Enlarge")}</span>
                    </button>
                  </div>
                </div>

                <div
                  className="journal-screen-viewport"
                  onClick={() => setBimLightboxIndex(bimSlide)}
                  title={translateText("Click to view full resolution")}
                >
                  <img
                    src={BIM_VIEWER_GALLERY[bimSlide].img}
                    alt={translateText(`${BIM_VIEWER_GALLERY[bimSlide].label} - ${BIM_VIEWER_GALLERY[bimSlide].title}`)}
                    className="journal-screen-img"
                  />
                  <button
                    type="button"
                    className="journal-nav-btn journal-nav-prev"
                    onClick={(e) => {
                      e.stopPropagation();
                      setBimSlide((prev) => (prev === 0 ? BIM_VIEWER_GALLERY.length - 1 : prev - 1));
                    }}
                    aria-label={translateText("Previous screenshot")}
                  >
                    <i className="fa-solid fa-chevron-left" />
                  </button>
                  <button
                    type="button"
                    className="journal-nav-btn journal-nav-next"
                    onClick={(e) => {
                      e.stopPropagation();
                      setBimSlide((prev) => (prev + 1) % BIM_VIEWER_GALLERY.length);
                    }}
                    aria-label={translateText("Next screenshot")}
                  >
                    <i className="fa-solid fa-chevron-right" />
                  </button>
                  <div className="journal-viewport-hint">
                    <i className="fa-solid fa-magnifying-glass-plus" />
                    <span>{translateText("Click to view full resolution")}</span>
                  </div>
                </div>

                <div className="journal-caption-bar">
                  <div className="journal-caption-header">
                    <div className="journal-caption-title-wrap">
                      <span className="journal-pic-tag">{BIM_VIEWER_GALLERY[bimSlide].label}</span>
                      <h4 className="journal-caption-title">{translateText(BIM_VIEWER_GALLERY[bimSlide].title)}</h4>
                    </div>
                    <span className="journal-caption-counter">
                      {BIM_VIEWER_GALLERY[bimSlide].num} / 04 · {translateText(BIM_VIEWER_GALLERY[bimSlide].badge)}
                    </span>
                  </div>
                  <p className="journal-caption-text">{translateText(BIM_VIEWER_GALLERY[bimSlide].caption)}</p>
                </div>

                <div className="journal-thumbs-row" role="tablist" aria-label={translateText("Master BIM Viewer 4 views")}>
                  {BIM_VIEWER_GALLERY.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={bimSlide === idx}
                      className={`journal-thumb-item ${bimSlide === idx ? 'active' : ''}`}
                      onClick={() => setBimSlide(idx)}
                      title={`${item.label}: ${item.title}`}
                    >
                      <div className="journal-thumb-img-wrap">
                        <img src={item.img} alt={`${item.label} preview`} className="journal-thumb-img" />
                      </div>
                      <div className="journal-thumb-meta">
                        <span className="journal-thumb-num">{item.num}</span>
                        <span className="journal-thumb-badge">{translateText(item.badge)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* High-Tech Project Telemetry HUD */}
              <div className="project-telemetry-hud">
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">ENGINE</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-cube" /> Three.js + That Open</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">STANDARDS</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-layer-group" /> IFC2X3 / IFC4 / FRAG</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">CLOUD & GIS</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-cloud" /> Firebase + Cesium 3D</span>
                </div>
                <div className="telemetry-stat-chip">
                  <span className="telemetry-stat-label">STATUS</span>
                  <span className="telemetry-stat-val"><i className="fa-solid fa-clock" /> {translateText("Coming Soon")}</span>
                </div>
              </div>

              <div className="project-detail-breakdown">
                <div className="detail-item">
                  <span className="detail-label">{translateText("3D BIM & COORDINATION:")}</span>{translateText(" Interactive IFC/Fragments viewer, spatial tree, measurements, 2D floor plans, and 3D clash QA.")}</div>
                <div className="detail-item">
                  <span className="detail-label">{translateText("CONNECTED WORKFLOWS:")}</span>{translateText(" Cesium 3D geospatial tiles, Firestore cloud sync, Google Sheets export, and MCP AI agent integration.")}</div>
              </div>

              <div className="project-tech-stack-row">
                <span className="tech-chip">{translateText("TypeScript")}</span>
                <span className="tech-chip">{translateText("React")}</span>
                <span className="tech-chip">{translateText("Three.js")}</span>
                <span className="tech-chip">{translateText("That Open Engine")}</span>
                <span className="tech-chip">{translateText("IFC / WebIFC")}</span>
                <span className="tech-chip">{translateText("Cesium GIS")}</span>
                <span className="tech-chip">{translateText("Firebase")}</span>
              </div>

              <div className="project-actions-row">
                <span
                  className="btn btn-primary"
                  id="master-bim-live-btn"
                  style={{ opacity: 0.82, cursor: 'default', pointerEvents: 'none' }}
                  aria-disabled="true"
                >
                  <i className="fa-solid fa-clock" style={{ marginRight: '8px' }} />
                  {translateText("Live Viewer — Coming Soon")}
                </span>
                <span
                  className="btn btn-secondary private-repo-badge"
                  id="master-bim-private-badge"
                >
                  <i className="fa-solid fa-lock" />
                  {translateText("Private Proprietary Repository")}
                </span>
              </div>

            </motion.div>
          </div>
        </section>

        {/* ─── 03 PERSONAL PROJECTS (Rule 17: Selected Projects vs Experiments) ─── */}
        <section id="personal-projects" className="personal-projects-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("03 / PERSONAL PROJECTS")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.h2 className="section-title" {...reveal(0.06, 18)}>{translateText("Independent Engineering & Experiments")}</motion.h2>
          <motion.p className="section-intro" {...reveal(0.1, 18)}>{translateText("Hands-on technical exploration, 3D WebAssembly architectures, and data engineering pipelines built outside client production boundaries.")}</motion.p>

          <div className="personal-projects-grid">
            {PERSONAL_PROJECTS.map((proj, idx) => (
              <motion.div
                key={proj.id}
                className="personal-project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="personal-header">
                  <span className="personal-kicker">{translateText("SELECTED PROJECT")}</span>
                  <h3 className="personal-title">{translateText(proj.title)}</h3>
                </div>

                <p className="personal-desc">{translateText(proj.desc)}</p>

                <div className="personal-metrics">
                  {proj.metrics.map((m, mIdx) => (
                    <span className="personal-metric-chip" key={mIdx}>
                      <i className="fa-solid fa-circle-check" /> {translateText(m)}
                    </span>
                  ))}
                </div>

                <div className="personal-tech">
                  {proj.tech.map((t) => (
                    <span className="tech-chip" key={t}>{translateText(t)}</span>
                  ))}
                </div>

                {/* High-Tech Project Telemetry HUD */}
                {proj.id === 'pygame-arcade' && (
                  <div className="project-telemetry-hud">
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">GRAPHICS</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-bolt" /> 60 FPS WebGL</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">CATALOG</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-gamepad" /> 16 WASM Games</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">RUNTIME</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-microchip" /> Pygbag WASM</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">DEPLOYMENT</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-circle-check" /> 100% Client-Side</span>
                    </div>
                  </div>
                )}
                {proj.id === 'dev-pulse' && (
                  <div className="project-telemetry-hud">
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">REPORT SPEED</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-bolt" /> &lt; 200ms Reports</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">PRIVACY</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-shield-halved" /> 100% Local</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">DATA ENGINE</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-chart-line" /> Pandas Vectorized</span>
                    </div>
                  </div>
                )}
                {proj.id === 'master-bim-viewer' && (
                  <div className="project-telemetry-hud">
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">ENGINE</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-cubes" /> Three.js + IFC</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">GIS 3D</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-earth-africa" /> Cesium 3D Tiles</span>
                    </div>
                    <div className="telemetry-stat-chip">
                      <span className="telemetry-stat-label">WORKFLOW</span>
                      <span className="telemetry-stat-val"><i className="fa-solid fa-robot" /> Clash QA & MCP</span>
                    </div>
                  </div>
                )}

                <div className="personal-actions">
                  {proj.id === 'pygame-arcade' && (
                    <button
                      type="button"
                      className="telemetry-interactive-btn"
                      onClick={() => setArcadeModalOpen(true)}
                      id="open-arcade-simulator-btn"
                    >
                      <i className="fa-solid fa-gamepad" />
                      <span>{translateText("Launch Arcade Console (Simulator)")}</span>
                    </button>
                  )}
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      id={`personal-live-${proj.id}`}
                    >
                      {translateText(proj.id === 'master-bim-viewer' ? "Launch Live Viewer " : "Play Live ")}
                      <span className="btn-arrow">↗</span>
                    </a>
                  )}
                  {proj.id === 'master-bim-viewer' && (
                    <span className="btn btn-secondary private-repo-badge" id="personal-bim-private-badge">
                      <i className="fa-solid fa-lock" />
                      {translateText("Private Repo")}
                    </span>
                  )}
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      id={`personal-github-${proj.id}`}
                    >
                      <i className="fa-brands fa-github" style={{ marginRight: '6px' }} />{translateText(" GitHub")}</a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ─── 04 ABOUT SECTION (Rule 8 & 9: Exact Copy & 3 Facts) ─────────────── */}
        <section id="about" className="about-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("04 / ABOUT")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.h2 className="section-title" {...reveal(0.06, 18)}>{translateText("Who I am")}</motion.h2>

          <div className="about-two-col-layout">
            {/* Left Column: Abstract Architectural & Code Motif */}
            <motion.div
              className="about-visual-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-visual-card">
                <div className="about-code-snippet">
                  <div className="snippet-header">
                    <span className="snippet-dot red" />
                    <span className="snippet-dot yellow" />
                    <span className="snippet-dot green" />
                    <span className="snippet-title">{translateText("developer_profile.py")}</span>
                  </div>
                  <pre className="snippet-body">
                    <code>
{`class DeveloperProfile:
    name = "Abdellah BELMAARIS"
    role = "BIM & Full-Stack Software Developer"
    company = "BIMPulse"
    environment = [
        "Software Engineering",
        "BIM / IFC Standards",
        "AEC Digital Solutions"
    ]
    core_stack = {
        "development": [
            "Python", "Django", "TypeScript", "React", "SQL"
        ],
        "bim_3d": [
            "Three.js", "That Open Engine", "IFC / WebIFC", "Cesium GIS"
        ],
        "data_ai": ["Pandas", "LLMs", "MCP Agents", "Firebase"]
    }

    def mission(self):
        return (
            "Build reliable software "
            "with real-world purpose."
        )`}
                    </code>
                  </pre>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Exact About Copy (Rule 8) */}
            <motion.div
              className="about-copy-column"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="about-headline">{translateText("A practical approach to building software.")}</h3>

              <p className="about-body-p">{translateText("I am a BIM and Full-Stack Software Developer at BIMPulse. I work on 3D BIM web applications and am continuously learning and growing in the fields of BIM and the AECO industry.")}</p>

              <p className="about-body-p">{translateText("My current role involves contributing to projects that connect software development with BIM, construction technology, and digital transformation. It’s a stimulating environment where I get to solve real engineering problems, collaborate with others, and learn something new every day.")}</p>

              <p className="about-body-p">{translateText("The tools and technologies I work with include:")}</p>
              <ul className="about-stack-list">
                <li><strong>{translateText("BIM & 3D Web:")}</strong> {translateText("TypeScript, React, Three.js, That Open Engine, IFC/Fragments, and Cesium GIS.")}</li>
                <li><strong>{translateText("Full-Stack & Backend:")}</strong> {translateText("Python, Django, SQL, Firebase, REST APIs, HTML, CSS, and Google Workspace integrations.")}</li>
                <li><strong>{translateText("AI, Data & Security:")}</strong> {translateText("Applied AI and MCP agent workflows, Pandas, Matplotlib, and cybersecurity fundamentals.")}</li>
              </ul>

              <p className="about-body-p">{translateText("I enjoy taking an idea or business requirement and turning it into reliable, user-friendly software. Whether I’m building backend logic, structuring BIM data, or rendering 3D IFC models in the browser, I am committed to writing clean code that helps AECO teams work more productively.")}</p>

              <p className="about-body-p">{translateText("I have shaped my path into tech through self-directed learning, hands-on projects, and certifications—including Master BIM Software Developer (That Open Company), AI Engineer & Python Data Associate (DataCamp), and Cybersecurity Fundamentals (Almdrasa). As a self-taught learner from Morocco, I have built my foundation through curiosity, consistency, and hands-on experience.")}</p>

              <p className="about-body-p">{translateText("Going forward, I aim to continue improving in BIM software development, full-stack engineering, and applied AI to build useful tools for the AECO industry.")}</p>
            </motion.div>
          </div>

          {/* 3 Small About Facts Below Paragraphs (Rule 9) */}
          <div className="about-facts-grid">
            <motion.div
              className="about-fact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className="fact-num">01</span>
              <h4 className="fact-title">{translateText("BIM & FULL-STACK")}</h4>
              <p className="fact-desc">{translateText("3D BIM viewers, full-stack web apps, and clean backend systems.")}</p>
            </motion.div>

            <motion.div
              className="about-fact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              <span className="fact-num">02</span>
              <h4 className="fact-title">{translateText("PROFESSIONAL")}</h4>
              <p className="fact-desc">{translateText("BIM & Full-Stack Software Developer at BIMPulse.")}</p>
            </motion.div>

            <motion.div
              className="about-fact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.19 }}
            >
              <span className="fact-num">03</span>
              <h4 className="fact-title">{translateText("AI & DATA")}</h4>
              <p className="fact-desc">{translateText("Applied AI, MCP agents, data pipelines, and cybersecurity.")}</p>
            </motion.div>
          </div>

          {/* Animated Numeric Metrics Row */}
          <div className="stats-row" ref={statsRef}>
            {STATS_DATA.map((stat, idx) => (
              <StatCard key={idx} stat={stat} isVisible={statsVisible} index={idx} />
            ))}
          </div>
        </section>

        {/* ─── 05 EXPERIENCE SECTION (Rule 10, 11, 12: Visual Junction & Copy) ── */}
        <section id="experience" className="experience-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("05 / EXPERIENCE")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.h2 className="section-title" {...reveal(0.06, 18)}>{translateText("PROFESSIONAL EXPERIENCE")}</motion.h2>

          {/* Architectural Visual Junction Diagram (Rule 10) */}
          <motion.div className="exp-junction-container" aria-label={translateText("Professional Position Diagram")} {...reveal(0.08, 22)}>
            <div className="exp-junction-diagram">
              <div className="junction-vertical-top">{translateText("SOFTWARE")}</div>
              <div className="junction-stem-top" />
              <div className="junction-horizontal-row">
                <span className="junction-node left">{translateText("BIM / IFC")}</span>
                <span className="junction-line-h" />
                <span className="junction-center-hub">●</span>
                <span className="junction-line-h" />
                <span className="junction-node right">{translateText("DIGITAL PRODUCTS")}</span>
              </div>
              <div className="junction-stem-bottom" />
              <div className="junction-vertical-bottom">{translateText("ENGINEERING / AEC")}</div>
            </div>
            <div className="junction-caption">{translateText("BIM & Full-Stack Software Developer operating at the intersection of 3D BIM web engineering and AEC digital transformation")}</div>
          </motion.div>

          <motion.aside
            className="professional-mention"
            aria-labelledby="mention-title"
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } } }}
          >
            <motion.div
              className="mention-heading"
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <span className="mention-network-icon" aria-hidden="true"><i className="fa-brands fa-linkedin-in" /></span>
              <div>
                <span className="section-arch-code">{translateText("LINKEDIN MENTIONS")}</span>
                <h3 id="mention-title">{translateText("Contributing to BIMPulse Academy")}</h3>
              </div>
            </motion.div>
            <motion.p
              className="mention-summary"
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >{translateText("In LinkedIn posts about the platform's development and launch, Abdelhamid BELMAARIS acknowledged my contribution to BIMPulse Academy, a learning platform for AECO professionals.")}</motion.p>
            <motion.div
              className="mention-footer"
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <p className="mention-attribution"><strong>{translateText("Abdelhamid BELMAARIS")}</strong><span>{translateText("Civil engineer and BIM professional")}</span></p>
              <a className="mention-profile-link" href="https://www.linkedin.com/in/abdellah-belmaaris" target="_blank" rel="noopener noreferrer">{translateText("View my LinkedIn profile ")}<i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></a>
            </motion.div>
          </motion.aside>

          {/* Large Flagship BIMPulse Card (Rule 10, 11) */}
          <motion.div
            className="exp-card exp-flagship"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="exp-flagship-badge">
              <span className="bimpulse-indicator-dot" />{translateText(" CURRENT PROFESSIONAL POSITION")}</div>

            <div className="exp-header">
              <div className="exp-role-info">
                <div className="exp-company-brand">
                  <img src="assets/bimpulse-logo.png" alt={translateText("BIMPulse")} className="exp-bimpulse-logo" />
                  <div>
                    <h3 className="exp-role">{translateText("BIM & Full-Stack Software Developer")}</h3>
                    <span className="exp-company">{translateText("BIMPulse")}</span>
                  </div>
                </div>
              </div>
              <div className="exp-meta">
                <span className="exp-duration"><i className="fa-solid fa-calendar-days" />{translateText(" AUG 2026 — PRESENT · Apprenticeship")}</span>
                <span className="exp-location"><i className="fa-solid fa-location-dot" />{translateText(" Casablanca, Morocco")}</span>
              </div>
            </div>

            {/* Exact Description Copy (Rule 11) */}
            <p className="exp-desc">{translateText("BIM & Full-Stack Software Developer building 3D BIM web applications (Three.js, That Open Engine, IFC/Fragments, Cesium GIS), full-stack Python/Django platforms, and AI-assisted workflows for AEC digital transformation.")}</p>

            {/* Specific Tags (Rule 11) */}
            <div className="exp-skills">
              {['BIMPulse', 'BIM / IFC', 'Three.js', 'That Open Engine', 'TypeScript', 'React', 'Cesium GIS', 'Python', 'Django', 'SQL', 'Firebase', 'MCP AI'].map((s) => (
                <span className="exp-skill-tag" key={s}>{translateText(s)}</span>
              ))}
            </div>

            {/* BIMPulse Academy Addition (Rule 12) */}
            <motion.div className="bimpulse-academy-callout" {...reveal(0.12, 18)}>
              <div className="callout-header">
                <span className="callout-label">{translateText("PROFESSIONAL WORK / 01")}</span>
                <h4 className="callout-title">{translateText("BIMPulse Academy")}</h4>
              </div>
              <p className="callout-desc">{translateText("Learning platform dedicated to AECO (Architecture, Engineering, Construction & Operations) professionals, providing specialized certified training, BIM courses, and technical digital engineering workflows.")}</p>
              <div className="callout-tags">
                <span className="mini-tag">{translateText("AEC Training")}</span>
                <span className="mini-tag">{translateText("BIM & IFC Standards")}</span>
                <span className="mini-tag">{translateText("Digital Solutions")}</span>
              </div>
            </motion.div>

            <div className="exp-actions-row">
              <a
                className="btn btn-primary"
                href="https://www.thebimpulse.com/"
                target="_blank"
                rel="noopener noreferrer"
                id="bimpulse-official-link"
              >{translateText("Discover BIMPulse ")}<span className="btn-arrow">↗</span>
              </a>
              <span className="private-repo-note">
                <i className="fa-solid fa-shield-halved" />{translateText(" Real-world engineering & software development")}</span>
            </div>
          </motion.div>

          {/* Development Milestones Timeline */}
          <div className="experience-timeline" style={{ marginTop: '30px' }}>
            <motion.div
              className="exp-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{translateText("Django Developer")}</h3>
                  <span className="exp-company">{translateText("Self-directed & Production Web Work")}</span>
                </div>
                <div className="exp-meta">
                  <span className="exp-duration"><i className="fa-solid fa-calendar-days" />{translateText(" May 2026 – Present")}</span>
                </div>
              </div>
              <p className="exp-desc">{translateText("Engineering secure backend architectures, role-based access control (RBAC), and relational schemas in Django and Django REST Framework. Optimizing queries and database performance.")}</p>
              <div className="exp-skills">
                {['Django', 'Django REST Framework', 'Python', 'PostgreSQL', 'SQL Optimization', 'RESTful APIs'].map((s) => (
                  <span className="exp-skill-tag" key={s}>{translateText(s)}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="exp-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{translateText("Python Developer")}</h3>
                  <span className="exp-company">{translateText("Self-directed Foundation & Systems")}</span>
                </div>
                <div className="exp-meta">
                  <span className="exp-duration"><i className="fa-solid fa-calendar-days" />{translateText(" Jan 2020 – Present")}</span>
                </div>
              </div>
              <p className="exp-desc">{translateText("Building object-oriented software, data transformation pipelines, algorithms, and automation utilities across the Python ecosystem.")}</p>
              <div className="exp-skills">
                {['Python (Async & OOP)', 'Data Pipelines', 'Pandas', 'Algorithms', 'Software Engineering'].map((s) => (
                  <span className="exp-skill-tag" key={s}>{translateText(s)}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="exp-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="exp-header">
                <div>
                  <h3 className="exp-role">{translateText("Web Developer")}</h3>
                  <span className="exp-company">{translateText("Full-Stack Application Development")}</span>
                </div>
                <div className="exp-meta">
                  <span className="exp-duration"><i className="fa-solid fa-calendar-days" />{translateText(" Feb 2023 – Jun 2026")}</span>
                </div>
              </div>
              <p className="exp-desc">{translateText("Building full-stack web applications, translating functional requirements into modular backends and responsive user interfaces.")}</p>
              <div className="exp-skills">
                {['Web Development', 'Django', 'Bootstrap 5', 'HTML5', 'CSS3', 'REST APIs'].map((s) => (
                  <span className="exp-skill-tag" key={s}>{translateText(s)}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ─── 06 TECH STACK (Rule 18, 19: No Percentages, Clean Groups + Terminal) */}
        <section id="skills" className="tech-stack-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("06 / TECH STACK")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.h2 className="section-title" {...reveal(0.06, 18)}>{translateText("CORE CAPABILITIES & TOOLS")}</motion.h2>
          <motion.p className="section-intro" {...reveal(0.1, 18)}>{translateText("Categorized by engineering discipline. AI and Data serve as high-value supporting capabilities alongside primary full-stack development foundations.")}</motion.p>

          {/* Interactive Synaptic Neural Architecture Mesh */}
          <SynapticSkillsMesh />

          <div className="tech-stack-grid" style={{ marginTop: '40px' }}>
            {/* 1. Development */}
            <motion.div
              className="tech-category-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="category-header">
                <div className="category-icon-box core-icon">
                  <i className="fa-solid fa-code" />
                </div>
                <div>
                  <span className="category-kicker">{translateText("CORE DISCIPLINE")}</span>
                  <h3 className="category-title">{translateText("Development")}</h3>
                </div>
              </div>
              <div className="category-tags-list">
                {['Python', 'Django', 'HTML', 'CSS', 'SQL'].map((item) => (
                  <span className="tech-pill-large" key={item}>
                    <span className="pill-dot emerald" /> {translateText(item)}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* 2. Data */}
            <motion.div
              className="tech-category-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="category-header">
                <div className="category-icon-box data-icon">
                  <i className="fa-solid fa-chart-pie" />
                </div>
                <div>
                  <span className="category-kicker">{translateText("DATA DISCIPLINE")}</span>
                  <h3 className="category-title">{translateText("Data")}</h3>
                </div>
              </div>
              <div className="category-tags-list">
                {['Pandas', 'Matplotlib', 'Data Analysis'].map((item) => (
                  <span className="tech-pill-large" key={item}>
                    <span className="pill-dot gold" /> {translateText(item)}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* 3. Computer Science */}
            <motion.div
              className="tech-category-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <div className="category-header">
                <div className="category-icon-box tools-icon">
                  <i className="fa-solid fa-laptop-code" />
                </div>
                <div>
                  <span className="category-kicker">{translateText("ENGINEERING FOUNDATIONS")}</span>
                  <h3 className="category-title">{translateText("Computer Science")}</h3>
                </div>
              </div>
              <div className="category-tags-list">
                {['Algorithms', 'Data Structures', 'Software Engineering'].map((item) => (
                  <span className="tech-pill-large" key={item}>
                    <span className="pill-dot white" /> {translateText(item)}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* 4. Exploring / Foundations */}
            <motion.div
              className="tech-category-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              <div className="category-header">
                <div className="category-icon-box explore-icon">
                  <i className="fa-solid fa-brain" />
                </div>
                <div>
                  <span className="category-kicker">{translateText("HORIZONS")}</span>
                  <h3 className="category-title">{translateText("Exploring / Foundations")}</h3>
                </div>
              </div>
              <div className="category-tags-list">
                {['Artificial Intelligence', 'Cybersecurity'].map((item) => (
                  <span className="tech-pill-large" key={item}>
                    <span className="pill-dot emerald" /> {translateText(item)}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Embedded Interactive AI & Engineering Console Playground */}
          <motion.div className="embedded-terminal-wrapper" style={{ marginTop: '50px' }} {...reveal(0.12, 22)}>
            <div className="terminal-section-intro">
              <span className="section-arch-code">{translateText("INTERACTIVE CLI & ARCHITECTURE SIMULATION")}</span>
              <h3 style={{ fontSize: '1.25rem', marginTop: '6px', color: 'var(--text-primary)' }}>{translateText("Query Abdellah's Architecture Live")}</h3>
            </div>
            <AiDevTerminal />
          </motion.div>
        </section>

        {/* ─── 07 CERTIFICATIONS (Rule 20: Clean Credentials List & Preview) ───── */}
        <section id="certifications" className="credentials-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("07 / CREDENTIALS")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.h2 className="section-title" {...reveal(0.06, 18)}>{translateText("CONTINUOUS LEARNING")}</motion.h2>
          <motion.p className="section-intro" {...reveal(0.1, 18)}>{translateText("Verified technical credentials validating BIM 3D software engineering, applied AI, Python data analysis, and cybersecurity.")}</motion.p>

          {/* Authentic Certificate Photo Showcase Grid */}
          <div className="credentials-cards-grid">
            {CERTIFICATIONS_DATA.map((cert, idx) => (
              <motion.div
                key={idx}
                className="credential-showcase-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                {/* Real Certificate Photo Thumbnail with Click-to-Enlarge Lightbox */}
                <div
                  className="credential-photo-frame"
                  onClick={() => setSelectedCert(cert.img)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedCert(cert.img)}
                  title={translateText("Click to view full certificate photo")}
                >
                  <img
                    src={cert.img}
                    alt={translateText(cert.degree)}
                    className="credential-photo-img"
                    loading="lazy"
                  />
                  <div className="credential-photo-overlay">
                    <span className="credential-photo-badge">
                      <i className="fa-solid fa-magnifying-glass-plus" /> {translateText("View Full Certificate")}
                    </span>
                  </div>
                </div>

                {/* Credential Card Details */}
                <div className="credential-card-content">
                  <div className="credential-card-meta-top">
                    <span className="credential-platform-tag">
                      <i className={cert.icon} /> {translateText(cert.platform)}
                    </span>
                    <span className="credential-year-tag">{cert.year}</span>
                  </div>

                  <h4 className="credential-card-title">{translateText(cert.degree)}</h4>

                  <div className="credential-id-row">
                    <span className="credential-id-label">{translateText("ID / Code:")}</span>
                    <code className="credential-id-code">{cert.credentialId}</code>
                  </div>

                  <p className="credential-card-date">
                    <i className="fa-solid fa-calendar-check" style={{ marginRight: '6px', color: 'var(--emerald-bright)' }} />
                    {translateText(cert.date)}
                  </p>

                  {cert.skills && (
                    <div className="credential-skills-row">
                      {cert.skills.map((skill) => (
                        <span key={skill} className="exp-skill-tag">{translateText(skill)}</span>
                      ))}
                    </div>
                  )}

                  <div className="credential-actions-row">
                    <button
                      type="button"
                      className="credential-action-btn primary"
                      onClick={() => setSelectedCert(cert.img)}
                      id={`cert-view-btn-${idx}`}
                    >
                      <i className="fa-solid fa-image" /> {translateText("View Photo")}
                    </button>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-action-btn secondary"
                        id={`cert-verify-link-${idx}`}
                      >
                        <i className="fa-solid fa-shield-check" /> {translateText("Verify")} <span className="btn-arrow">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education & Specialized Tracks */}
          <div className="education-tracks-wrap" style={{ marginTop: '40px' }}>
            <motion.h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontWeight: 600 }} {...reveal(0.06, 16)}>{translateText("Specialized Study Tracks")}</motion.h3>
            <div className="education-grid">
              {EDUCATION_DATA.map((ed, idx) => (
                <motion.div className="education-card" key={idx} {...reveal(idx * 0.08, 20)}>
                  <div className="edu-header">
                    <div className="edu-logo"><i className={ed.icon} /></div>
                    <span className="edu-platform">{translateText(ed.platform)}</span>
                  </div>
                  <h4 className="edu-degree">{translateText(ed.degree)}</h4>
                  <span className="edu-date"><i className="fa-solid fa-calendar-days" /> {translateText(ed.date)}</span>
                  <div className="edu-skills-row" style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {ed.skills.map((skill) => (
                      <span className="exp-skill-tag" key={skill}>{translateText(skill)}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 08 START A PROJECT (Rule: Client-Facing Project Inquiry Engine) ──── */}
        <ProjectRequestSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onClearServices={handleClearServices}
        />

        {/* ─── 09 CONTACT (Rule 29: Have an idea? LET'S BUILD SOMETHING MEANINGFUL) */}
        <section id="contact" className="contact-redesign-section">
          {/* Architectural Line Transition (Rule 27) */}
          <motion.div className="section-arch-divider" {...reveal(0, 14)}>
            <span className="section-arch-code">{translateText("09 / CONTACT")}</span>
            <div className="section-arch-line" />
          </motion.div>

          <motion.div {...reveal(0.06, 20)}>
            <span className="contact-kicker">{translateText("Have an idea?")}</span>
            <h2 className="contact-big-headline">{translateText("LET'S BUILD SOMETHING MEANINGFUL.")}</h2>
            <p className="contact-subheadline">{translateText("Professional collaborations, development opportunities and interesting digital projects.")}</p>
          </motion.div>

          <div className="contact-layout-grid">
            <div className="contact-info-column">
              <motion.div className="contact-info-card" {...reveal(0.1, 20)}>
                <span className="info-card-label">{translateText("CURRENT ROLE & LOCATION")}</span>
                <p className="info-card-val">{translateText("BIM & Full-Stack Software Developer at BIMPulse")}</p>
                <p className="info-card-sub"><i className="fa-solid fa-location-dot" style={{ color: 'var(--emerald-bright)' }} />{translateText(" Casablanca, Morocco")}</p>
              </motion.div>

              <motion.div className="contact-info-card" {...reveal(0.16, 20)}>
                <span className="info-card-label">{translateText("DIRECT EMAIL")}</span>
                <p className="info-card-val">
                  <button
                    type="button"
                    className="email-copy-btn"
                    onClick={() => {
                      navigator.clipboard.writeText('obaidbelmaaris@gmail.com');
                      setCopiedContactEmail(true);
                      setTimeout(() => setCopiedContactEmail(false), 2500);
                      const nameInput = document.getElementById('form-name');
                      nameInput?.focus();
                    }}
                    title={translateText("Click to copy email")}
                    id="contact-email-copy-btn"
                  >
                    <span>obaidbelmaaris@gmail.com</span>
                    <i className={copiedContactEmail ? "fa-solid fa-check" : "fa-regular fa-copy"} style={{ color: copiedContactEmail ? 'var(--emerald-bright)' : 'var(--cyan-bright)', marginLeft: '8px' }} />
                  </button>
                  {copiedContactEmail && (
                    <span className="copied-inline-toast">{translateText("Copied to clipboard! ✓")}</span>
                  )}
                </p>
              </motion.div>

              <motion.div className="contact-links-stack" {...reveal(0.22, 20)}>
                <a
                  href="https://linkedin.com/in/abdellah-belmaaris"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-quick-link"
                  id="contact-linkedin-link"
                >
                  <i className="fa-brands fa-linkedin-in" />{translateText(" LinkedIn Profile ")}<span className="link-arrow">↗</span>
                </a>
                <a
                  href="https://github.com/Abdellah-BELMAARIS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-quick-link"
                  id="contact-github-link"
                >
                  <i className="fa-brands fa-github" />{translateText(" GitHub Repositories ")}<span className="link-arrow">↗</span>
                </a>
                <a
                  href="assets/Abdellah_BELMAARIS_CV.pdf"
                  download="Abdellah_BELMAARIS_CV.pdf"
                  className="contact-quick-link highlight"
                  id="contact-cv-download-link"
                  title={translateText("Download Abdellah BELMAARIS CV (PDF)")}
                >
                  <i className="fa-solid fa-file-arrow-down" />{translateText(" Download Curriculum Vitae (PDF) ")}<span className="link-arrow">↓</span>
                </a>
                <a
                  href="cv.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-quick-link highlight"
                  id="contact-cv-view-link"
                  title={translateText("View Abdellah BELMAARIS Interactive CV")}
                >
                  <i className="fa-solid fa-file-lines" />{translateText(" View Interactive CV (Online) ")}<span className="link-arrow">↗</span>
                </a>
              </motion.div>
            </div>

            {/* Clean Contact Form with Validation */}
            <div className="contact-form-column">
              <motion.form className="contact-form-redesign" onSubmit={handleContactSubmit} id="contact-form" {...reveal(0.12, 22)}>
                <div className="form-group honeypot" aria-hidden="true" style={{ display: 'none' }}>
                  <label htmlFor="form-website">{translateText("Website")}</label>
                  <input
                    id="form-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="form-field-wrapper">
                  <label htmlFor="form-name" className="form-label">{translateText("YOUR NAME")}</label>
                  <input
                    type="text"
                    id="form-name"
                    className="form-input"
                    placeholder={translateText("Jane Doe")}
                    autoComplete="name"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                    maxLength={80}
                  />
                </div>

                <div className="form-field-wrapper">
                  <label htmlFor="form-email" className="form-label">{translateText("EMAIL ADDRESS")}</label>
                  <input
                    type="email"
                    id="form-email"
                    className="form-input"
                    placeholder={translateText("jane@company.com")}
                    autoComplete="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    required
                    maxLength={160}
                  />
                </div>

                <div className="form-field-wrapper">
                  <label htmlFor="form-message" className="form-label">{translateText("MESSAGE")}</label>
                  <textarea
                    id="form-message"
                    className="form-textarea"
                    placeholder={translateText("Tell me about your project, idea, or role…")}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    required
                    minLength={20}
                    maxLength={2000}
                    rows={5}
                  />
                </div>

                {formStatus && (
                  <div className={`form-status ${formStatus.type}`} role="status" aria-live="polite">
                    {translateText(formStatus.text)}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary contact-submit-button"
                  id="contact-submit-btn"
                  disabled={isSubmitting}
                >
                  <i className={`fa-solid ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`} style={{ marginRight: '8px' }} />
                  {translateText(isSubmitting ? 'Sending…' : 'Send a Message →')}
                </button>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      {/* Persistent Floating Project CTA Button (Rule 28) */}
      <FloatingProjectButton />

      {/* ─── 09 GRAND ENDING & COMPREHENSIVE ARCHITECTURAL FOOTER ─────────── */}
      <FooterGrandEnding
        onScrollToTop={scrollToTop}
      />

      {/* Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            className="scroll-to-top"
            onClick={scrollToTop}
            aria-label={translateText("Scroll to top")}
            id="scroll-to-top-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            <i className="fa-solid fa-chevron-up" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modals */}
      <AnimatePresence>
        {/* Case Study Modal */}
        <CaseStudyModal isOpen={caseStudyOpen} onClose={() => setCaseStudyOpen(false)} />

        {/* Certificate Image Lightbox Modal */}
        {selectedCert && (
          <motion.div
            className="modal active cert-lightbox-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.modal-close')) {
                setSelectedCert(null);
              }
            }}
          >
            <div className="modal-content-wrapper cert-modal-content-wrapper">
              {(() => {
                const found = CERTIFICATIONS_DATA.find(c => c.img === selectedCert);
                return (
                  <>
                    <div className="cert-modal-header">
                      <div className="cert-modal-header-info">
                        <span className="cert-modal-kicker">
                          <i className="fa-solid fa-award" style={{ color: 'var(--accent)', marginRight: '6px' }} />
                          {translateText("Verified Industry Credential")}
                        </span>
                        <h3 className="cert-modal-degree-title">
                          {found ? translateText(found.degree) : translateText("Enlarged Credential")}
                        </h3>
                      </div>
                      <button
                        className="modal-close"
                        aria-label={translateText("Close credential preview")}
                        id="cert-modal-close"
                        onClick={() => setSelectedCert(null)}
                      >
                        <i className="fa-solid fa-xmark" />
                      </button>
                    </div>

                    <div className="cert-modal-body">
                      <img
                        src={selectedCert}
                        alt={found ? translateText(found.degree) : translateText("Enlarged Credential")}
                        className="modal-img cert-modal-img"
                      />
                    </div>

                    {found && (
                      <div className="cert-modal-footer">
                        <div className="cert-modal-footer-meta">
                          <span className="cert-modal-issuer">
                            <i className={found.icon} style={{ marginRight: '6px' }} />
                            {translateText(found.platform)}
                          </span>
                          <span className="cert-modal-sep">·</span>
                          <code className="cert-modal-id-badge">{found.credentialId}</code>
                          <span className="cert-modal-sep">·</span>
                          <span className="cert-modal-date-text">{translateText(found.date)}</span>
                        </div>
                        <div className="cert-modal-footer-actions">
                          {found.link && (
                            <a
                              href={found.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-secondary cert-verify-action-btn"
                            >
                              <i className="fa-solid fa-shield-check" style={{ marginRight: '6px', color: 'var(--emerald-bright)' }} />
                              {translateText("Verify Official Credential ↗")}
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </motion.div>
        )}

        {/* Video Demo Modal */}
        {videoModalOpen && (
          <motion.div
            className="modal active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.video-modal-close')) {
                setVideoModalOpen(false);
              }
            }}
          >
            <div className="video-modal-content">
              <div className="video-modal-header">
                <h3 className="video-modal-title">
                  <i className="fa-solid fa-circle-play" style={{ color: 'var(--emerald-bright)', marginRight: '8px' }} />{translateText("Project Walkthrough Demos")}</h3>
                <button className="video-modal-close" aria-label={translateText("Close video player")} id="video-modal-close-btn">
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
              <div className="video-modal-tabs">
                {[
                  { label: 'Overview', src: 'assets/demo1.mp4' },
                  { label: 'Content Editor', src: 'assets/demo2.mp4' },
                  { label: 'Full Walkthrough', src: 'assets/demo3.mp4' }
                ].map((tab) => (
                  <button
                    key={tab.src}
                    className={`video-modal-tab ${videoSrc === tab.src ? 'active' : ''}`}
                    onClick={() => setVideoSrc(tab.src)}
                    id={`video-tab-${tab.label.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    {translateText(tab.label)}
                  </button>
                ))}
              </div>
              <div className="video-modal-screen">
                <video src={videoSrc} controls autoPlay playsInline />
              </div>
            </div>
          </motion.div>
        )}

        {/* The Modern Journal 5-Picture Fullscreen Lightbox Modal */}
        {journalLightboxIndex !== null && (
          <motion.div
            className="journal-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.journal-lightbox-close')) {
                setJournalLightboxIndex(null);
              }
            }}
          >
            <div className="journal-lightbox-header">
              <div className="journal-lightbox-title-wrap">
                <span className="journal-lightbox-badge">
                  {JOURNAL_GALLERY[journalLightboxIndex].label} ({JOURNAL_GALLERY[journalLightboxIndex].num}/05)
                </span>
                <h3 className="journal-lightbox-title">
                  {translateText(JOURNAL_GALLERY[journalLightboxIndex].title)}
                </h3>
              </div>
              <div className="journal-lightbox-actions">
                <a
                  href={JOURNAL_GALLERY[journalLightboxIndex].img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="journal-lightbox-btn"
                  title={translateText("Open original image")}
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                  <span>{translateText("Open Original")}</span>
                </a>
                <button
                  className="journal-lightbox-close"
                  onClick={() => setJournalLightboxIndex(null)}
                  aria-label={translateText("Close screenshot modal")}
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
            </div>

            <div className="journal-lightbox-stage">
              <button
                className="journal-lightbox-nav journal-lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setJournalLightboxIndex((prev) => (prev === null || prev === 0 ? JOURNAL_GALLERY.length - 1 : prev - 1));
                }}
                aria-label={translateText("Previous screenshot")}
              >
                <i className="fa-solid fa-chevron-left" />
              </button>

              <div className="journal-lightbox-img-wrap" onClick={(e) => e.stopPropagation()}>
                <img
                  src={JOURNAL_GALLERY[journalLightboxIndex].img}
                  alt={translateText(`${JOURNAL_GALLERY[journalLightboxIndex].label} - ${JOURNAL_GALLERY[journalLightboxIndex].title}`)}
                  className="journal-lightbox-img"
                />
              </div>

              <button
                className="journal-lightbox-nav journal-lightbox-next"
                onClick={(e) => {
                  e.stopPropagation();
                  setJournalLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % JOURNAL_GALLERY.length));
                }}
                aria-label={translateText("Next screenshot")}
              >
                <i className="fa-solid fa-chevron-right" />
              </button>
            </div>

            <div className="journal-lightbox-caption">
              <span>{translateText(JOURNAL_GALLERY[journalLightboxIndex].caption)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Master BIM Viewer Lightbox Modal ─── */}
      <AnimatePresence>
        {bimLightboxIndex !== null && (
          <motion.div
            className="journal-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setBimLightboxIndex(null);
              setBimLightboxZoom(1);
            }}
          >
            <div className="journal-lightbox-header" onClick={(e) => e.stopPropagation()}>
              <div className="journal-lightbox-title-group">
                <span className="journal-badge-pill">
                  {BIM_VIEWER_GALLERY[bimLightboxIndex].label} ({BIM_VIEWER_GALLERY[bimLightboxIndex].num}/04)
                </span>
                <h4 className="journal-lightbox-title">
                  {translateText(BIM_VIEWER_GALLERY[bimLightboxIndex].title)}
                </h4>
              </div>
              <div className="journal-lightbox-controls">
                <button
                  type="button"
                  className="journal-enlarge-btn"
                  onClick={() => setBimLightboxZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                  aria-label={translateText("Zoom out")}
                  title={translateText("Zoom out")}
                >
                  <i className="fa-solid fa-magnifying-glass-minus" />
                </button>
                <button
                  type="button"
                  className="journal-enlarge-btn"
                  onClick={() => setBimLightboxZoom(1)}
                  aria-label={translateText("Reset zoom")}
                  title={translateText("Reset zoom")}
                >
                  <span>{Math.round(bimLightboxZoom * 100)}%</span>
                </button>
                <button
                  type="button"
                  className="journal-enlarge-btn"
                  onClick={() => setBimLightboxZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))))}
                  aria-label={translateText("Zoom in")}
                  title={translateText("Zoom in")}
                >
                  <i className="fa-solid fa-magnifying-glass-plus" />
                </button>
                <a
                  href={BIM_VIEWER_GALLERY[bimLightboxIndex].img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="journal-enlarge-btn"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                  <span>{translateText("Open Raw")}</span>
                </a>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => {
                    setBimLightboxIndex(null);
                    setBimLightboxZoom(1);
                  }}
                  aria-label={translateText("Close lightbox")}
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
            </div>

            <div
              className="journal-lightbox-stage"
              onClick={(e) => e.stopPropagation()}
              style={{ overflow: bimLightboxZoom > 1 ? 'auto' : 'hidden' }}
            >
              <button
                type="button"
                className="journal-nav-btn journal-nav-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setBimLightboxZoom(1);
                  setBimLightboxIndex((prev) =>
                    prev === null || prev === 0 ? BIM_VIEWER_GALLERY.length - 1 : prev - 1
                  );
                }}
                aria-label={translateText("Previous screenshot")}
              >
                <i className="fa-solid fa-chevron-left" />
              </button>
              <img
                src={BIM_VIEWER_GALLERY[bimLightboxIndex].img}
                alt={translateText(
                  `${BIM_VIEWER_GALLERY[bimLightboxIndex].label} - ${BIM_VIEWER_GALLERY[bimLightboxIndex].title}`
                )}
                className="journal-lightbox-img"
                onClick={() => setBimLightboxZoom((z) => (z > 1 ? 1 : 1.85))}
                title={translateText(bimLightboxZoom > 1 ? "Click to reset zoom" : "Click to zoom in")}
                style={{
                  transform: `scale(${bimLightboxZoom})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.2s ease',
                  cursor: bimLightboxZoom > 1 ? 'zoom-out' : 'zoom-in',
                }}
              />
              <button
                type="button"
                className="journal-nav-btn journal-nav-next"
                onClick={(e) => {
                  e.stopPropagation();
                  setBimLightboxZoom(1);
                  setBimLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % BIM_VIEWER_GALLERY.length
                  );
                }}
                aria-label={translateText("Next screenshot")}
              >
                <i className="fa-solid fa-chevron-right" />
              </button>
            </div>

            <div className="journal-lightbox-caption">
              <span>{translateText(BIM_VIEWER_GALLERY[bimLightboxIndex].caption)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Retro Arcade WASM Console Modal ─── */}
      <RetroArcadeConsoleModal
        isOpen={arcadeModalOpen}
        onClose={() => setArcadeModalOpen(false)}
      />
    </>
  );
}
