import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  ExternalLink, 
  Terminal, 
  Code, 
  Cpu, 
  Database, 
  Wrench, 
  GraduationCap, 
  Award, 
  Check, 
  Copy, 
  ChevronRight, 
  Sparkles, 
  Send,
  FileText,
  MapPin,
  Calendar,
  Briefcase,
  Play
} from 'lucide-react'

// Custom local implementations of brand SVGs since Lucide deprecated them
const Github = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const Linkedin = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)


// Resume Data Definitions
const WORK_EXPERIENCE = [
  {
    company: "Thoughts2Binary",
    role: "Associate Software Engineer",
    period: "Mar. 2025 – Present",
    bullets: [
      "Maintained and enhanced the App Builder module within the GraniteStack platform using React.js, TypeScript, Grommet, Formik, and Styled Components; engineered reusable component libraries and customizable UIs to accelerate feature development in a server-driven architecture.",
      "Redesigned the platform interface and editor experience, improving usability by 60%; deployed new features with enhanced metadata-driven and config-driven UI support, reducing development friction by 50% and accelerating application deployment across teams.",
      "Diagnosed and resolved 100+ critical frontend bugs including component rendering failures, state management issues, and cross-browser compatibility defects, significantly improving platform stability.",
      "Collaborated in Agile/Scrum sprints with daily standups, sprint planning, and peer code reviews via Git and GitHub, consistently shipping production-ready features on schedule."
    ],
    tech: ["React.js", "TypeScript", "Grommet", "Formik", "Styled Components", "Server-Driven UI"]
  },
  {
    company: "Techitute",
    role: "Full Stack Developer Intern",
    period: "Jun. 2024 – Jul. 2024",
    bullets: [
      "Delivered a full-featured MERN-stack Employee Management Portal within a 4-member Agile team, completing a 3-week sprint to digitize onboarding, attendance, and HR record workflows.",
      "Designed and implemented 15+ secure RESTful APIs using Node.js, Express.js, and MongoDB, achieving sub-200ms response times; implemented JWT-based authentication and role-based access control across all endpoints.",
      "Developed 20+ reusable React.js UI components styled with Tailwind CSS, reducing code redundancy by 35% and ensuring fully responsive, cross-browser-compatible UX across all devices."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "REST APIs"]
  }
]

const PROJECTS = [
  {
    id: "sdui",
    title: "yg-sdui-forms",
    subtitle: "Configurable React Form Engine",
    badge: "NPM Package",
    description: "Architected and published an open-source Server-Driven UI (SDUI) form rendering engine that decouples form layouts from client code via JSON schema configuration, reducing form deployment and feature delivery time by 60%.",
    bullets: [
      "Developed a registry of 18 reusable, configurable React components with externalized validation rules, schema-driven state management, and schema-controlled rendering behavior.",
      "Optimized rendering performance by 40% using React Hook Form's useWatch for selective dependency tracking, reducing unnecessary re-renders in complex nested form trees."
    ],
    tech: ["React.js", "TypeScript", "React Hook Form", "JSON Schema", "NPM"],
    link: "https://www.npmjs.com/"
  },
  {
    id: "slidecraft",
    title: "SlideCraft AI",
    subtitle: "Presentation Generation Platform",
    badge: "Live Demo Available",
    description: "Launched an AI-powered presentation platform converting natural language prompts into real-time-editable slide decks by integrating Google Gemini 2.5 Flash via REST API with structured JSON output for deterministic rendering.",
    bullets: [
      "Designed a scalable data layer using PostgreSQL for user and project management and IndexedDB for local persistence, improving offline performance and overall user experience.",
      "Engineered transition engines and state synchronizers to display real-time slide edits and slide configurations dynamically."
    ],
    tech: ["React.js", "Gemini 2.5 Flash", "PostgreSQL", "IndexedDB", "REST API"],
    link: "#"
  }
]

const SKILLS = {
  frontend: [
    { name: "React.js", level: 95 },
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Tailwind CSS", level: 95 },
    { name: "HTML5 & CSS3", level: 90 },
    { name: "Redux", level: 80 },
    { name: "Styled Components", level: 85 },
    { name: "Responsive Design", level: 95 }
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 85 },
    { name: "RESTful APIs", level: 90 },
    { name: "JWT Authentication", level: 85 },
    { name: "JSON Schema", level: 85 }
  ],
  database: [
    { name: "MongoDB", level: 80 },
    { name: "Mongoose", level: 80 },
    { name: "PostgreSQL", level: 75 },
    { name: "SQL", level: 75 },
    { name: "IndexedDB", level: 85 }
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Postman", level: 90 },
    { name: "npm", level: 90 },
    { name: "Webpack", level: 75 },
    { name: "Chrome DevTools", level: 90 }
  ]
}

const EDUCATION = {
  college: "Birla Institute of Applied Sciences",
  period: "2021 – 2025",
  degree: "Bachelor of Technology in ECE",
  gpa: "GPA: 6.0/10.0"
}

const CERTIFICATIONS = [
  "Data Analysis with Python (Jovian)",
  "The Joy of Computing Using Python (NPTEL | 92%)",
  "JavaScript Algorithms & Data Structures (freeCodeCamp)",
  "Responsive Web Design (freeCodeCamp)"
]

export default function LandingPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [copiedText, setCopiedText] = useState("")
  // Refs and hooks for Horizontal Scrolling Skills Section Marquees
  const skillsTargetRef = useRef(null)
  const { scrollYProgress: skillsScrollProgress } = useScroll({
    target: skillsTargetRef,
    offset: ["start end", "end start"]
  })
  // Transform scroll position into horizontal translation offsets
  const skillRow1X = useTransform(skillsScrollProgress, [0, 1], ["0%", "-25%"])
  const skillRow2X = useTransform(skillsScrollProgress, [0, 1], ["-25%", "0%"])
  const skillRow3X = useTransform(skillsScrollProgress, [0, 1], ["-5%", "-30%"])

  // Contact Form State
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactMessage, setContactMessage] = useState("")
  const [formSent, setFormSent] = useState(false)

  // Scroll Progress Hooks for Page progress
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  // Parallax elements transforms
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const heroTextY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.9])

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    setTimeout(() => setCopiedText(""), 2000)
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    if (!contactName || !contactEmail || !contactMessage) return
    setFormSent(true)
    setTimeout(() => {
      setFormSent(false)
      setContactName("")
      setContactEmail("")
      setContactMessage("")
    }, 3000)
  }

  // Get skills list based on filtering state
  const getFilteredSkills = () => {
    if (activeCategory === "all") {
      return [...SKILLS.frontend, ...SKILLS.backend, ...SKILLS.database, ...SKILLS.tools]
    }
    return SKILLS[activeCategory] || []
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-obsidian-950 bg-grid-pattern relative selection:bg-neon-teal selection:text-obsidian-950">
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-neon-teal via-neon-violet to-neon-pink z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Floating Glow Orbs */}
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-neon-teal/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow-teal z-0" />
      <div className="absolute top-[40%] right-[5%] w-[450px] h-[450px] bg-neon-violet/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow-violet z-0" />
      <div className="absolute bottom-[15%] left-[10%] w-[400px] h-[400px] bg-neon-pink/5 rounded-full blur-[110px] pointer-events-none animate-pulse-glow-teal z-0" />

      {/* Floating Navigation Header */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl backdrop-blur-md bg-obsidian-900/60 border border-white/5 rounded-full px-6 py-3 flex items-center justify-between z-40 shadow-2xl">
        <a href="#hero" className="flex items-center gap-2 group font-semibold text-lg text-white">
          <Terminal className="w-5 h-5 text-neon-teal group-hover:rotate-12 transition-transform" />
          <span>Yash<span className="text-neon-teal">.</span>Goswami</span>
        </a>
        
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400 font-medium">
          <a href="#about" className="hover:text-neon-teal transition-colors">About</a>
          <a href="#experience" className="hover:text-neon-teal transition-colors">Experience</a>
          <a href="#projects" className="hover:text-neon-teal transition-colors">Projects</a>
          <a href="#skills" className="hover:text-neon-teal transition-colors">Skills</a>
          <a href="#education" className="hover:text-neon-teal transition-colors">Education</a>
        </nav>

        <div className="flex items-center gap-3">
          <a 
            href="https://github.com/Yash-Goswami-2003" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 bg-obsidian-800/80 border border-white/5 rounded-full text-gray-300 hover:text-neon-teal hover:border-neon-teal/30 transition-all"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a 
            href="https://linkedin.com/in/yash-goswami-hsr" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 bg-obsidian-800/80 border border-white/5 rounded-full text-gray-300 hover:text-neon-teal hover:border-neon-teal/30 transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a 
            href="#contact" 
            className="text-xs md:text-sm font-semibold text-obsidian-950 bg-gradient-to-r from-neon-teal to-neon-violet px-4 py-2 rounded-full shadow-lg hover:shadow-neon-teal/20 transition-all hover:scale-105"
          >
            Hire Me
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-4 overflow-hidden pt-20">
        <motion.div 
          className="text-center max-w-4xl z-10 flex flex-col items-center"
          style={{ y: heroTextY, opacity: heroOpacity, scale: heroScale }}
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-obsidian-900 border border-neon-teal/20 text-xs font-semibold text-neon-teal mb-6 shadow-[0_0_15px_rgba(0,221,255,0.05)]"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Frontend Engineer & MERN Specialist</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-white leading-tight tracking-tight"
          >
            Crafting Dynamic <br />
            <span className="text-gradient font-extrabold">Web Architectures</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            Specializing in high-performance UI components, Server-Driven UI (SDUI) forms, and interactive, production-ready React modules.
          </motion.p>

          {/* Hero Call to Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#projects" 
              className="px-8 py-3.5 bg-gradient-to-r from-neon-teal to-neon-violet text-obsidian-950 font-bold rounded-xl shadow-lg hover:shadow-neon-teal/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              Explore Live Demos
              <ChevronRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3.5 bg-obsidian-900 border border-white/10 text-white font-semibold rounded-xl hover:bg-obsidian-800 hover:border-white/20 transition-all flex items-center justify-center gap-2"
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors cursor-pointer"
          onClick={() => document.getElementById("about").scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs uppercase tracking-widest font-bold">Scroll Down</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-9 rounded-full border-2 border-gray-600 flex justify-center p-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-neon-teal" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Bento Grid Section */}
      <section id="about" className="py-24 px-4 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neon-teal">Overview</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Executive Summary</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Main Summary terminal style */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-obsidian-900/80 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-gray-500 font-mono ml-2">summary.sh</span>
            </div>
            
            <h4 className="text-xl md:text-2xl font-bold text-white mb-4">
              Hello, I'm Yash. A dedicated Frontend Engineer with a passion for architectural precision.
            </h4>
            <p className="text-gray-400 leading-relaxed font-sans">
              I have over a year of professional experience specializing in React.js, JavaScript (ES6+), TypeScript, and the MERN stack. My strength lies in designing scalable UI libraries, custom component architecture, and metadata-driven tools. I enjoy bridging the gap between dynamic data layouts and pixel-perfect responsiveness.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-obsidian-800 border border-white/5 rounded-md text-xs text-gray-400 font-mono">React 19</span>
              <span className="px-3 py-1 bg-obsidian-800 border border-white/5 rounded-md text-xs text-gray-400 font-mono">TypeScript</span>
              <span className="px-3 py-1 bg-obsidian-800 border border-white/5 rounded-md text-xs text-gray-400 font-mono">MERN Stack</span>
              <span className="px-3 py-1 bg-obsidian-800 border border-white/5 rounded-md text-xs text-gray-400 font-mono">Server-Driven UI</span>
            </div>
          </motion.div>

          {/* Card 2: Interactive Statistics / Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-obsidian-900 to-obsidian-800/60 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative flex flex-col justify-between"
          >
            <div>
              <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">Focus & Philosophy</h4>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="p-2 bg-neon-teal/10 rounded-lg text-neon-teal h-fit">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-white text-sm">Clean Architecture</h5>
                    <p className="text-xs text-gray-400">Declarative schemas over redundant code structures.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="p-2 bg-neon-violet/10 rounded-lg text-neon-violet h-fit">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-white text-sm">Performance Focused</h5>
                    <p className="text-xs text-gray-400">Minimized rendering re-renders and sub-200ms payloads.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <span className="text-3xl font-extrabold text-white text-gradient">1+ Years</span>
              <p className="text-xs text-gray-500 mt-1">Professional Software Engineering Experience</p>
            </div>
          </motion.div>

          {/* Card 3: Location / Availability info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-obsidian-900/80 border border-white/5 rounded-3xl p-8 backdrop-blur-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <MapPin className="w-6 h-6 text-neon-teal" />
                <span className="text-xs font-semibold px-2.5 py-1 bg-cyber-green/10 text-cyber-green rounded-full border border-cyber-green/20">
                  Open for Work
                </span>
              </div>
              <h4 className="font-bold text-white text-lg mt-6">Based in India</h4>
              <p className="text-gray-400 text-sm mt-2">
                Available for full-time frontend/full-stack engineer roles and global remote opportunities.
              </p>
            </div>

            <div className="mt-6">
              <a 
                href="#contact" 
                className="text-xs font-bold text-neon-teal flex items-center gap-1.5 hover:text-white transition-colors group"
              >
                Let's discuss hiring opportunities
                <ChevronRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Card 4: Quick Details Bento Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-gradient-to-br from-obsidian-900 to-obsidian-950 border border-white/5 rounded-3xl p-8 backdrop-blur-sm flex flex-col md:flex-row justify-between gap-6"
          >
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-white font-bold text-lg mb-2">Core Tech Stack Specialties</h4>
                <p className="text-gray-400 text-sm">
                  Leveraging modern component patterns and declarative frameworks to scale enterprise platforms.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">React.js</span>
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">TypeScript</span>
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">Node.js</span>
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">Tailwind</span>
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">Express.js</span>
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">MongoDB</span>
                <span className="px-3 py-1 bg-obsidian-800 text-xs text-white rounded-md">PostgreSQL</span>
              </div>
            </div>
            
            <div className="w-full md:w-[220px] bg-obsidian-950/80 border border-white/5 rounded-2xl p-4 flex flex-col justify-center">
              <span className="text-xs text-gray-500 font-mono block mb-2">// resume.json</span>
              <ul className="text-[11px] font-mono text-gray-400 space-y-1.5">
                <li><span className="text-neon-violet">"name"</span>: "Yash Goswami"</li>
                <li><span className="text-neon-violet">"role"</span>: "Frontend Engineer"</li>
                <li><span className="text-neon-violet">"exp"</span>: "1+ Years"</li>
                <li><span className="text-neon-violet">"focus"</span>: "Server-Driven UI"</li>
                <li><span className="text-neon-violet">"github"</span>: "Yash-Goswami-2003"</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Work Experience Vertical Scroll Timeline */}
      <section id="experience" className="py-24 px-4 bg-obsidian-900/30 border-y border-white/5 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neon-violet">Career Path</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Work Experience</h3>
          </div>

          <div className="relative border-l border-obsidian-800 ml-4 md:ml-32 py-4 space-y-16">
            
            {/* Scroll Glow Timeline Tracker */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-neon-teal via-neon-violet to-transparent origin-top z-0 pointer-events-none" />

            {WORK_EXPERIENCE.map((exp, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative pl-8 md:pl-12 group"
              >
                {/* Timeline node */}
                <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-obsidian-950 border-2 border-neon-teal group-hover:bg-neon-teal group-hover:scale-125 transition-all shadow-[0_0_8px_rgba(0,221,255,0.4)] z-10" />

                {/* Left side Metadata for larger devices */}
                <div className="hidden md:block absolute -left-[140px] top-0 w-[110px] text-right font-mono text-xs text-gray-500 font-medium">
                  {exp.period}
                </div>

                <div className="bg-obsidian-900/80 border border-white/5 rounded-2xl p-6 md:p-8 hover:border-white/10 transition-all backdrop-blur-sm">
                  {/* Small devices date display */}
                  <span className="block md:hidden text-xs font-semibold text-neon-teal font-mono mb-2">{exp.period}</span>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xl md:text-2xl font-bold text-white group-hover:text-neon-teal transition-colors">
                        {exp.role}
                      </h4>
                      <h5 className="text-base font-semibold text-gray-400 mt-1">
                        {exp.company}
                      </h5>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-gray-400 text-sm md:text-base">
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex gap-2 items-start leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-teal/60 mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                    {exp.tech.map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-obsidian-950 text-xs font-semibold rounded-md border border-white/5 text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Projects Showcase Case Studies */}
      <section id="projects" className="py-24 px-4 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neon-pink">My Creations</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Technical Case Studies</h3>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mt-4">
            A deep dive into system architectures, engineering challenges, and custom solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Case Study 1: yg-sdui-forms */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-obsidian-900/80 border border-white/5 rounded-3xl p-8 backdrop-blur-sm flex flex-col justify-between hover:border-neon-teal/30 hover:shadow-[0_0_20px_rgba(0,221,255,0.05)] transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold font-mono text-neon-teal px-3 py-1 bg-neon-teal/10 rounded-full border border-neon-teal/20">
                  Open Source NPM Package
                </span>
                <a 
                  href="https://www.npmjs.com/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-obsidian-950 rounded-lg border border-white/5 text-gray-400 hover:text-neon-teal hover:border-neon-teal/25 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <h4 className="text-2xl md:text-3xl font-extrabold text-white mt-6">yg-sdui-forms</h4>
              <h5 className="text-sm text-gray-400 font-semibold mt-1">Configurable React Form Engine</h5>
              
              <p className="text-gray-400 text-sm mt-5 leading-relaxed">
                Architected a Server-Driven UI (SDUI) form rendering engine that dynamic-maps layout layers from client code via JSON schemas, reducing deployment cycles by 60%.
              </p>

              <div className="mt-8 space-y-4">
                <div className="bg-obsidian-950/60 border border-white/5 rounded-2xl p-4">
                  <span className="text-[10px] text-neon-teal font-mono font-bold tracking-widest block uppercase">// THE CHALLENGE</span>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Preventing component-wide redraw cascades during localized nested object validation in deep JSON form trees (e.g. cascading drop-down selectors).
                  </p>
                </div>

                <div className="bg-obsidian-950/60 border border-white/5 rounded-2xl p-4">
                  <span className="text-[10px] text-cyber-green font-mono font-bold tracking-widest block uppercase">// THE ARCHITECTURE & SOL</span>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Built a custom component dictionary mapped to JSON-schema schemas. Optimized rendering by using React Hook Form's `useWatch` for selective field-value dependency tracking, avoiding unnecessary re-renders by 40%.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2">
              {["React.js", "TypeScript", "React Hook Form", "JSON Schema", "SDUI Architecture"].map(t => (
                <span key={t} className="px-2.5 py-1 bg-obsidian-950 text-xs font-semibold text-gray-400 rounded-md border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Case Study 2: SlideCraft AI */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bg-obsidian-900/80 border border-white/5 rounded-3xl p-8 backdrop-blur-sm flex flex-col justify-between hover:border-neon-violet/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.05)] transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold font-mono text-neon-violet px-3 py-1 bg-neon-violet/10 rounded-full border border-neon-violet/20">
                  Full Stack Platform
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-cyber-green/10 text-cyber-green rounded-full border border-cyber-green/20">
                  Dual Caching Enabled
                </span>
              </div>
              <h4 className="text-2xl md:text-3xl font-extrabold text-white mt-6">SlideCraft AI</h4>
              <h5 className="text-sm text-gray-400 font-semibold mt-1">Presentation Generation Platform</h5>

              <p className="text-gray-400 text-sm mt-5 leading-relaxed">
                Launched an AI deck builder converting prompts to real-time editable presentation canvases by parsing JSON structures from Google Gemini 2.5 Flash API.
              </p>

              <div className="mt-8 space-y-4">
                <div className="bg-obsidian-950/60 border border-white/5 rounded-2xl p-4">
                  <span className="text-[10px] text-neon-violet font-mono font-bold tracking-widest block uppercase">// THE CHALLENGE</span>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Maintaining sub-100ms UI sync and persistence during concurrent visual edits on slides, without triggering expensive server roundtrips.
                  </p>
                </div>

                <div className="bg-obsidian-950/60 border border-white/5 rounded-2xl p-4">
                  <span className="text-[10px] text-cyber-green font-mono font-bold tracking-widest block uppercase">// THE ARCHITECTURE & SOL</span>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Engineered a dual database sync flow: IndexedDB for instant, zero-latency local state persistence & offline edits, combined with PostgreSQL background workers for server sync.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2">
              {["React.js", "Gemini 2.5 Flash", "PostgreSQL", "IndexedDB", "REST API"].map(t => (
                <span key={t} className="px-2.5 py-1 bg-obsidian-950 text-xs font-semibold text-gray-400 rounded-md border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* Skills Showcase Grid */}
      {/* Refactored Skills Section */}
      <section id="skills" ref={skillsTargetRef} className="py-24 bg-obsidian-900/30 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <div className="text-center">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neon-teal">Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Technical Skills</h3>
            <p className="text-gray-400 text-sm max-w-xl mx-auto mt-4">
              A comprehensive view of my technical capabilities. Scroll down to watch the layers slide dynamically.
            </p>
          </div>
        </div>

        {/* Scroll-linked sliding marquee rows */}
        <div className="flex flex-col gap-5 w-full overflow-hidden select-none mb-20">
          
          {/* Row 1: Frontend (Translates left) */}
          <div className="w-full flex">
            <motion.div style={{ x: skillRow1X }} className="flex gap-4 whitespace-nowrap">
              {[...SKILLS.frontend, ...SKILLS.frontend, ...SKILLS.frontend].map((skill, idx) => (
                <div 
                  key={`r1-${idx}`} 
                  className="px-6 py-3 bg-obsidian-900 border border-white/5 rounded-full flex items-center gap-2 hover:border-neon-teal/40 hover:shadow-[0_0_15px_rgba(0,221,255,0.1)] transition-all cursor-default"
                >
                  <Code className="w-4 h-4 text-neon-teal" />
                  <span className="text-sm font-semibold text-white">{skill.name}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Backend & Database (Translates right) */}
          <div className="w-full flex">
            <motion.div style={{ x: skillRow2X }} className="flex gap-4 whitespace-nowrap">
              {[...SKILLS.backend, ...SKILLS.database, ...SKILLS.backend, ...SKILLS.database].map((skill, idx) => (
                <div 
                  key={`r2-${idx}`} 
                  className="px-6 py-3 bg-obsidian-900 border border-white/5 rounded-full flex items-center gap-2 hover:border-neon-violet/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all cursor-default"
                >
                  <Cpu className="w-4 h-4 text-neon-violet" />
                  <span className="text-sm font-semibold text-white">{skill.name}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 3: Tools (Translates left) */}
          <div className="w-full flex">
            <motion.div style={{ x: skillRow3X }} className="flex gap-4 whitespace-nowrap">
              {[...SKILLS.tools, ...SKILLS.tools, ...SKILLS.tools].map((skill, idx) => (
                <div 
                  key={`r3-${idx}`} 
                  className="px-6 py-3 bg-obsidian-900 border border-white/5 rounded-full flex items-center gap-2 hover:border-neon-pink/40 hover:shadow-[0_0_15px_rgba(236,72,153,0.1)] transition-all cursor-default"
                >
                  <Wrench className="w-4 h-4 text-neon-pink" />
                  <span className="text-sm font-semibold text-white">{skill.name}</span>
                </div>
              ))}
            </motion.div>
          </div>

        </div>

        {/* Staggered category bento cards */}
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Frontend Architecture (Slides in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-obsidian-900 to-obsidian-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative group hover:border-neon-teal/20 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-neon-teal/10 rounded-2xl text-neon-teal">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Frontend Architecture</h4>
                <p className="text-xs text-gray-500 font-mono mt-0.5">Component libraries & layouts</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS.frontend.map(skill => (
                <div key={skill.name} className="px-3 py-1.5 bg-obsidian-950 border border-white/5 text-xs font-semibold text-gray-300 rounded-xl hover:text-neon-teal transition-colors">
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Backend Core (Slides in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-obsidian-900 to-obsidian-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative group hover:border-neon-violet/20 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-neon-violet/10 rounded-2xl text-neon-violet">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Backend Engineering</h4>
                <p className="text-xs text-gray-500 font-mono mt-0.5">REST APIs & Server-Driven Logics</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS.backend.map(skill => (
                <div key={skill.name} className="px-3 py-1.5 bg-obsidian-950 border border-white/5 text-xs font-semibold text-gray-300 rounded-xl hover:text-neon-violet transition-colors">
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Databases & Caching (Slides in from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-obsidian-900 to-obsidian-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative group hover:border-neon-pink/20 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-neon-pink/10 rounded-2xl text-neon-pink">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Database & Persistence</h4>
                <p className="text-xs text-gray-500 font-mono mt-0.5">Data Layers & Local Cache Structures</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS.database.map(skill => (
                <div key={skill.name} className="px-3 py-1.5 bg-obsidian-950 border border-white/5 text-xs font-semibold text-gray-300 rounded-xl hover:text-neon-pink transition-colors">
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Dev Tools & Automation (Slides in from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-obsidian-900 to-obsidian-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative group hover:border-cyber-green/20 transition-colors"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-cyber-green/10 rounded-2xl text-cyber-green">
                <Wrench className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Developer Tooling</h4>
                <p className="text-xs text-gray-500 font-mono mt-0.5">Build pipelines & Debug toolkits</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SKILLS.tools.map(skill => (
                <div key={skill.name} className="px-3 py-1.5 bg-obsidian-950 border border-white/5 text-xs font-semibold text-gray-300 rounded-xl hover:text-cyber-green transition-colors">
                  {skill.name}
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-24 px-4 max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Education panel */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-neon-teal/10 rounded-xl text-neon-teal">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">Education</h3>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-obsidian-900/60 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white">{EDUCATION.college}</h4>
                  <p className="text-gray-400 text-sm font-semibold mt-1">{EDUCATION.degree}</p>
                </div>
                <span className="px-2.5 py-1 bg-obsidian-950 text-xs font-mono font-bold text-neon-teal border border-white/5 rounded-md">
                  {EDUCATION.period}
                </span>
              </div>
              <p className="text-sm text-gray-500 font-mono font-bold">
                {EDUCATION.gpa}
              </p>
              <div className="mt-6 pt-6 border-t border-white/5 text-xs text-gray-400 leading-relaxed">
                *Studies structured around Electronics and Communication Engineering (ECE), with solid core electives focusing on computer networks, digital architecture, programming paradigms, and signal processors.
              </div>
            </motion.div>
          </div>

          {/* Certifications panel */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-neon-violet/10 rounded-xl text-neon-violet">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">Certifications</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-obsidian-900/60 border border-white/5 rounded-2xl p-5 hover:border-neon-violet/30 transition-all flex flex-col justify-between group"
                >
                  <p className="text-xs md:text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                    {cert}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-gray-500">
                    <span>Verified Credentials</span>
                    <Award className="w-3.5 h-3.5 text-neon-violet" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section & Clipboard Cards */}
      <section id="contact" className="py-24 px-4 bg-gradient-to-t from-obsidian-950 to-obsidian-900/40 border-t border-white/5 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neon-pink">Connect</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Get in Touch</h3>
            <p className="text-gray-400 text-sm max-w-xl mx-auto mt-4">
              Send an email or message through the form, or copy direct contact credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Quick Copy Contact Deck */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email Card */}
              <div className="bg-obsidian-900 border border-white/5 rounded-2xl p-6 flex items-center justify-between group hover:border-neon-teal/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-teal/10 rounded-xl text-neon-teal">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block">EMAIL ADDRESS</span>
                    <span className="text-sm font-bold text-white">yashgoswamiyg2003@gmail.com</span>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("yashgoswamiyg2003@gmail.com", "email")}
                  className="p-2.5 bg-obsidian-950 hover:bg-obsidian-800 rounded-lg text-gray-400 hover:text-neon-teal transition-all"
                  aria-label="Copy Email"
                >
                  {copiedText === "email" ? <Check className="w-4 h-4 text-cyber-green" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-obsidian-900 border border-white/5 rounded-2xl p-6 flex items-center justify-between group hover:border-neon-violet/30 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-violet/10 rounded-xl text-neon-violet">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block">PHONE NUMBER</span>
                    <span className="text-sm font-bold text-white">+91 8708366336</span>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("+91 8708366336", "phone")}
                  className="p-2.5 bg-obsidian-950 hover:bg-obsidian-800 rounded-lg text-gray-400 hover:text-neon-violet transition-all"
                  aria-label="Copy Phone"
                >
                  {copiedText === "phone" ? <Check className="w-4 h-4 text-cyber-green" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* GitHub Card */}
              <a 
                href="https://github.com/Yash-Goswami-2003" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-obsidian-900 border border-white/5 rounded-2xl p-6 flex items-center justify-between group hover:border-neon-pink/30 transition-all block"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-pink/10 rounded-xl text-neon-pink">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block">GITHUB CODEBASE</span>
                    <span className="text-sm font-bold text-white">Yash-Goswami-2003</span>
                  </div>
                </div>
                <div className="p-2.5 bg-obsidian-950 group-hover:bg-obsidian-800 rounded-lg text-gray-400 group-hover:text-neon-pink transition-all">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>

              {/* LinkedIn Card */}
              <a 
                href="https://linkedin.com/in/yash-goswami-hsr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-obsidian-900 border border-white/5 rounded-2xl p-6 flex items-center justify-between group hover:border-neon-teal/30 transition-all block"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-teal/10 rounded-xl text-neon-teal">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block">LINKEDIN CONNECT</span>
                    <span className="text-sm font-bold text-white">yash-goswami-hsr</span>
                  </div>
                </div>
                <div className="p-2.5 bg-obsidian-950 group-hover:bg-obsidian-800 rounded-lg text-gray-400 group-hover:text-neon-teal transition-all">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
            </div>

            {/* Custom Contact Form */}
            <div className="lg:col-span-7 bg-obsidian-900/60 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm relative">
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-gray-400 font-semibold">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-obsidian-950 border border-white/5 text-xs text-white rounded-xl px-4 py-3 focus:border-neon-pink focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-gray-400 font-semibold">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-obsidian-950 border border-white/5 text-xs text-white rounded-xl px-4 py-3 focus:border-neon-pink focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-semibold">Message</label>
                  <textarea
                    required
                    placeholder="Tell me about your project opportunity or company role..."
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-obsidian-950 border border-white/5 text-xs text-white rounded-xl px-4 py-3 focus:border-neon-pink focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formSent}
                  className="w-full bg-gradient-to-r from-neon-pink via-neon-violet to-neon-teal text-obsidian-950 font-bold text-xs py-3 rounded-xl hover:shadow-[0_0_15px_rgba(236,72,153,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 text-obsidian-950" />
                  {formSent ? "MESSAGE TRANSMITTED" : "TRANSMIT MESSAGE"}
                </button>
              </form>

              {/* Toast Success Alert */}
              <AnimatePresence>
                {formSent && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="absolute inset-0 bg-obsidian-950/90 rounded-3xl flex flex-col justify-center items-center p-6 text-center z-20 backdrop-blur-sm"
                  >
                    <div className="p-3 bg-cyber-green/10 text-cyber-green rounded-full mb-4 border border-cyber-green/20">
                      <Check className="w-8 h-8" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Transmission Successful</h4>
                    <p className="text-xs text-gray-400 mt-2 max-w-sm">
                      Thank you! Your inquiry has been routed. Yash will get back to you shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-8 text-center text-xs text-gray-600 border-t border-white/5 font-mono">
        <p>© {new Date().getFullYear()} Yash Goswami. Engineered using React, Tailwind & Framer Motion.</p>
      </footer>

    </div>
  )
}
