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
  const [selectedProjectTab, setSelectedProjectTab] = useState("sdui")
  
  // States for yg-sdui-forms Interactive Simulation
  const [sduiSchemaIndex, setSduiSchemaIndex] = useState(0)
  const [formData, setFormData] = useState({})
  const [submittedForm, setSubmittedForm] = useState(null)

  // States for SlideCraft AI Simulation
  const [slidecraftPrompt, setSlidecraftPrompt] = useState("Future of AI-driven User Interfaces")
  const [slidecraftSlides, setSlidecraftSlides] = useState([
    { title: "AI-driven Interfaces", points: ["Context-aware layouts adaptive to user intent", "Real-time components generated on-the-fly", "Drastically reduced time-to-value for end-users"] },
    { title: "Generative UI Architecture", points: ["Vibe-based prompting to JSON Schemas", "Dynamic validation and hydration models", "Seamless backend data sync with zero-latency updates"] },
    { title: "The Next Era", points: ["Complete automation of routine form generation", "Conversational workflows replacing static menus", "Hyper-personalized user experiences"] }
  ])
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [isGeneratingSlides, setIsGeneratingSlides] = useState(false)

  // Contact Form State
  const [contactName, setContactName] = useState("")
  const [contactEmail, setContactEmail] = useState("")
  const [contactMessage, setContactMessage] = useState("")
  const [formSent, setFormSent] = useState(false)

  // Scroll Progress Hooks
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  // Parallax elements transforms
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const heroTextY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.9])

  // Custom schemas for yg-sdui-forms simulator
  const SDUI_SCHEMAS = [
    {
      name: "Contact Request",
      schema: {
        title: "Contact Yash",
        fields: [
          { name: "senderName", label: "Your Name", type: "text", placeholder: "Yash Goswami", required: true },
          { name: "inquiryType", label: "Purpose", type: "select", options: ["Hiring", "Collaboration", "General Info"] },
          { name: "urgency", label: "Urgency Level", type: "radio", options: ["High", "Normal"] }
        ]
      }
    },
    {
      name: "Project Feedback",
      schema: {
        title: "Rate my Portfolio",
        fields: [
          { name: "rating", label: "Design Rating", type: "select", options: ["10/10 - Amazing!", "9/10 - Great", "8/10 - Nice"] },
          { name: "favoriteFeature", label: "Favorite Feature", type: "text", placeholder: "Scroll Timeline / Live Demos", required: false },
          { name: "message", label: "Notes", type: "textarea", placeholder: "Love the interactive simulator!" }
        ]
      }
    }
  ]

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    setTimeout(() => setCopiedText(""), 2000)
  }

  // Handle SDUI simulated form submit
  const handleSduiSubmit = (e) => {
    e.preventDefault()
    setSubmittedForm(formData)
    setTimeout(() => {
      setSubmittedForm(null)
      setFormData({})
    }, 4000)
  }

  // Handle SlideCraft prompt simulation
  const handleSlideCraftGenerate = () => {
    setIsGeneratingSlides(true)
    setTimeout(() => {
      // Create customized slides based on prompt
      const generated = [
        {
          title: slidecraftPrompt || "Custom Slide Deck",
          points: [
            `Tailored briefing on: ${slidecraftPrompt || "Innovative tech trends"}`,
            "Leveraging LLMs to craft contextual, high-impact structures",
            "Synthesized slide outlines mapped directly from prompt vectors"
          ]
        },
        {
          title: "Technical Integration",
          points: [
            "Parsed JSON outputs powered by Google Gemini 2.5 Flash API",
            "IndexedDB local cache layers enabling sub-50ms offline loads",
            "Clean layout distribution algorithms for optimal readability"
          ]
        },
        {
          title: "Next Steps",
          points: [
            "Exportable PDF and PPTX slide components",
            "Real-time team collaboration hubs",
            "Adaptive dark/light canvas styling modes"
          ]
        }
      ]
      setSlidecraftSlides(generated)
      setCurrentSlideIndex(0)
      setIsGeneratingSlides(false)
    }, 1500)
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

      {/* Projects Showcase & Interactive Simulator */}
      <section id="projects" className="py-24 px-4 max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neon-pink">My Creations</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Projects & Interactive Demos</h3>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto mt-4">
            Don't just read about my projects—test them live! Interact with the Server-Driven UI simulator or slide generation model below.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex justify-center mb-10">
          <div className="flex p-1 bg-obsidian-900 border border-white/5 rounded-xl">
            <button
              onClick={() => setSelectedProjectTab("sdui")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                selectedProjectTab === "sdui"
                  ? "bg-gradient-to-r from-neon-teal to-neon-violet text-obsidian-950 shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Code className="w-4 h-4" />
              yg-sdui-forms
            </button>
            <button
              onClick={() => setSelectedProjectTab("slidecraft")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                selectedProjectTab === "slidecraft"
                  ? "bg-gradient-to-r from-neon-teal to-neon-violet text-obsidian-950 shadow-md"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              SlideCraft AI
            </button>
          </div>
        </div>

        {/* Dynamic Project Details & Interactive Play Space */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Project Details Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-obsidian-900/60 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
            <AnimatePresence mode="wait">
              {selectedProjectTab === "sdui" ? (
                <motion.div
                  key="sdui-details"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-xs font-bold font-mono text-neon-teal px-3 py-1 bg-neon-teal/10 rounded-full border border-neon-teal/20">
                    {PROJECTS[0].badge}
                  </span>
                  <h4 className="text-3xl font-extrabold text-white mt-4">{PROJECTS[0].title}</h4>
                  <h5 className="text-base text-gray-400 font-semibold mt-1">{PROJECTS[0].subtitle}</h5>
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                    {PROJECTS[0].description}
                  </p>
                  <ul className="mt-6 space-y-3.5 text-gray-400 text-sm">
                    {PROJECTS[0].bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-teal mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {PROJECTS[0].tech.map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-obsidian-950 text-xs font-semibold text-gray-400 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5">
                    <a
                      href={PROJECTS[0].link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-neon-teal hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on NPM Registry
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="slidecraft-details"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-xs font-bold font-mono text-neon-violet px-3 py-1 bg-neon-violet/10 rounded-full border border-neon-violet/20">
                    {PROJECTS[1].badge}
                  </span>
                  <h4 className="text-3xl font-extrabold text-white mt-4">{PROJECTS[1].title}</h4>
                  <h5 className="text-base text-gray-400 font-semibold mt-1">{PROJECTS[1].subtitle}</h5>
                  <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                    {PROJECTS[1].description}
                  </p>
                  <ul className="mt-6 space-y-3.5 text-gray-400 text-sm">
                    {PROJECTS[1].bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-violet mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {PROJECTS[1].tech.map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-obsidian-950 text-xs font-semibold text-gray-400 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5">
                    <button
                      onClick={() => document.getElementById("contact").scrollIntoView({ behavior: 'smooth' })}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-neon-violet hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Inquire about Live Access
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Play Panel */}
          <div className="lg:col-span-7 bg-obsidian-950 border border-white/5 rounded-3xl overflow-hidden min-h-[450px] flex flex-col justify-between shadow-2xl relative">
            <div className="bg-obsidian-900 px-6 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-neon-teal/20 flex items-center justify-center">
                  <Play className="w-2 h-2 text-neon-teal fill-neon-teal" />
                </div>
                <span className="text-xs text-white font-mono font-bold tracking-wider">LIVE INTERACTIVE PLAYGROUND</span>
              </div>
              <span className="text-[10px] text-gray-500 font-mono">sandbox_env_v1.0</span>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {/* yg-sdui-forms Playground */}
                {selectedProjectTab === "sdui" && (
                  <motion.div
                    key="sdui-playground"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full items-stretch"
                  >
                    {/* JSON Schema Code View */}
                    <div className="md:col-span-5 bg-obsidian-900 border border-white/5 rounded-2xl p-4 flex flex-col justify-between font-mono text-[11px] overflow-x-auto text-gray-400">
                      <div>
                        <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-3">
                          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-sans">1. Choose Schema</span>
                        </div>
                        <div className="flex gap-2 mb-4">
                          {SDUI_SCHEMAS.map((sc, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={() => {
                                setSduiSchemaIndex(sIdx)
                                setFormData({})
                              }}
                              className={`px-2 py-1 text-[10px] rounded-md font-semibold font-sans border transition-colors ${
                                sduiSchemaIndex === sIdx
                                  ? "bg-neon-teal/10 border-neon-teal text-neon-teal"
                                  : "border-white/5 text-gray-400 hover:text-white"
                              }`}
                            >
                              {sc.name}
                            </button>
                          ))}
                        </div>
                        <span className="text-[10px] text-gray-500 font-sans block mb-1">Schema JSON input:</span>
                        <pre className="text-gray-300 overflow-x-auto select-none max-h-[180px] leading-relaxed">
                          {JSON.stringify(SDUI_SCHEMAS[sduiSchemaIndex].schema, null, 2)}
                        </pre>
                      </div>
                      <div className="pt-2 text-[9px] text-gray-600 font-sans leading-tight">
                        *Changing schema prompts the UI layout to rebuild automatically.
                      </div>
                    </div>

                    {/* Hydrated UI Form */}
                    <div className="md:col-span-7 bg-obsidian-900/40 border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-4">
                          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-sans">2. Hydrated Form UI</span>
                          <span className="px-2 py-0.5 bg-cyber-green/10 text-[9px] text-cyber-green border border-cyber-green/20 rounded font-semibold">Active</span>
                        </div>

                        <form onSubmit={handleSduiSubmit} className="space-y-4">
                          <h4 className="text-sm font-bold text-white mb-2">{SDUI_SCHEMAS[sduiSchemaIndex].schema.title}</h4>
                          
                          {SDUI_SCHEMAS[sduiSchemaIndex].schema.fields.map((field, fIdx) => (
                            <div key={fIdx} className="space-y-1.5">
                              <label className="text-xs text-gray-400 font-semibold block">{field.label} {field.required && <span className="text-red-500">*</span>}</label>
                              
                              {field.type === "text" && (
                                <input
                                  type="text"
                                  required={field.required}
                                  placeholder={field.placeholder}
                                  value={formData[field.name] || ""}
                                  onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                                  className="w-full bg-obsidian-900 border border-white/5 text-xs text-white rounded-lg px-3 py-2 focus:border-neon-teal focus:outline-none transition-colors"
                                />
                              )}

                              {field.type === "select" && (
                                <select
                                  value={formData[field.name] || ""}
                                  onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                                  className="w-full bg-obsidian-900 border border-white/5 text-xs text-white rounded-lg px-3 py-2 focus:border-neon-teal focus:outline-none transition-colors"
                                >
                                  <option value="">Select option...</option>
                                  {field.options.map((opt, oIdx) => (
                                    <option key={oIdx} value={opt}>{opt}</option>
                                  ))}
                                </select>
                              )}

                              {field.type === "radio" && (
                                <div className="flex gap-4">
                                  {field.options.map((opt, oIdx) => (
                                    <label key={oIdx} className="flex items-center gap-1.5 text-xs text-gray-400 cursor-pointer">
                                      <input
                                        type="radio"
                                        name={field.name}
                                        value={opt}
                                        checked={formData[field.name] === opt}
                                        onChange={() => setFormData({...formData, [field.name]: opt})}
                                        className="accent-neon-teal"
                                      />
                                      {opt}
                                    </label>
                                  ))}
                                </div>
                              )}

                              {field.type === "textarea" && (
                                <textarea
                                  required={field.required}
                                  placeholder={field.placeholder}
                                  value={formData[field.name] || ""}
                                  onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                                  rows={2}
                                  className="w-full bg-obsidian-900 border border-white/5 text-xs text-white rounded-lg px-3 py-2 focus:border-neon-teal focus:outline-none transition-colors resize-none"
                                />
                              )}
                            </div>
                          ))}

                          <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-neon-teal to-neon-violet text-obsidian-950 font-bold text-xs py-2 rounded-lg hover:shadow-[0_0_12px_rgba(0,221,255,0.2)] transition-all mt-4"
                          >
                            Submit Form Details
                          </button>
                        </form>
                      </div>

                      {/* Success notification block */}
                      <AnimatePresence>
                        {submittedForm && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mt-4 p-3 bg-cyber-green/10 border border-cyber-green/20 rounded-lg flex items-center gap-2"
                          >
                            <Check className="w-4 h-4 text-cyber-green shrink-0" />
                            <div>
                              <p className="text-[11px] font-bold text-cyber-green">Success: SDUI Form Render Engine Parsed Data!</p>
                              <pre className="text-[9px] font-mono text-gray-300 mt-1">{JSON.stringify(submittedForm)}</pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}

                {/* SlideCraft AI Playground */}
                {selectedProjectTab === "slidecraft" && (
                  <motion.div
                    key="slidecraft-playground"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Prompt input bar */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Future of Web Interfaces..."
                        value={slidecraftPrompt}
                        onChange={(e) => setSlidecraftPrompt(e.target.value)}
                        className="flex-1 bg-obsidian-900 border border-white/5 text-xs text-white rounded-xl px-4 py-2.5 focus:border-neon-violet focus:outline-none transition-colors"
                      />
                      <button
                        onClick={handleSlideCraftGenerate}
                        disabled={isGeneratingSlides}
                        className="px-4 py-2.5 bg-gradient-to-r from-neon-violet to-neon-pink text-white font-semibold text-xs rounded-xl shadow-md flex items-center gap-2 hover:scale-102 transition-transform disabled:opacity-50 shrink-0"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        {isGeneratingSlides ? "Synthesizing..." : "Generate Deck"}
                      </button>
                    </div>

                    {/* Slides Simulator Viewport */}
                    <div className="bg-gradient-to-tr from-obsidian-900 to-obsidian-800/40 border border-white/5 rounded-2xl p-6 min-h-[220px] flex flex-col justify-between relative shadow-inner">
                      {isGeneratingSlides ? (
                        <div className="absolute inset-0 flex flex-col justify-center items-center bg-obsidian-950/75 backdrop-blur-sm z-20 rounded-2xl">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            className="w-10 h-10 border-4 border-neon-violet border-t-transparent rounded-full mb-3"
                          />
                          <p className="text-xs text-neon-violet font-mono animate-pulse">Invoking Gemini 2.5 Flash API & Structuring Slide Schema...</p>
                        </div>
                      ) : null}

                      {/* Actual active slide */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentSlideIndex}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -50 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-4"
                        >
                          <span className="text-[9px] font-mono text-neon-violet font-semibold tracking-widest uppercase">
                            SLIDE {currentSlideIndex + 1} OF 3
                          </span>
                          <h4 className="text-lg md:text-xl font-bold text-white leading-tight">
                            {slidecraftSlides[currentSlideIndex].title}
                          </h4>
                          <ul className="space-y-2.5 text-xs text-gray-300 leading-relaxed font-sans pl-1">
                            {slidecraftSlides[currentSlideIndex].points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex gap-2 items-start">
                                <span className="w-1 h-1 rounded-full bg-neon-pink mt-1.5 shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      </AnimatePresence>

                      {/* Carousel controls */}
                      <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                        <span className="text-[10px] text-gray-500 font-mono">Gemini-2.5-Flash-Structured-Mode</span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))}
                            disabled={currentSlideIndex === 0}
                            className="px-2.5 py-1 text-[10px] bg-obsidian-950 border border-white/5 rounded text-gray-400 hover:text-white disabled:opacity-30"
                          >
                            Prev
                          </button>
                          <button
                            onClick={() => setCurrentSlideIndex(Math.min(2, currentSlideIndex + 1))}
                            disabled={currentSlideIndex === 2}
                            className="px-2.5 py-1 text-[10px] bg-obsidian-950 border border-white/5 rounded text-gray-400 hover:text-white disabled:opacity-30"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Showcase Grid */}
      <section id="skills" className="py-24 px-4 bg-obsidian-900/30 border-y border-white/5 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neon-teal">Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mt-2">Technical Skills</h3>
            <p className="text-gray-400 text-sm max-w-xl mx-auto mt-4">
              Toggle the filter below to view categorized capabilities and proficiency scores.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {[
              { id: "all", label: "All Skills" },
              { id: "frontend", label: "Frontend", icon: Code },
              { id: "backend", label: "Backend", icon: Cpu },
              { id: "database", label: "Databases", icon: Database },
              { id: "tools", label: "Tools & Utilities", icon: Wrench }
            ].map((cat) => {
              const IconComp = cat.icon
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? "bg-neon-teal border-neon-teal text-obsidian-950 shadow-md shadow-neon-teal/15"
                      : "border-white/5 text-gray-400 bg-obsidian-900/50 hover:text-white hover:border-white/10"
                  }`}
                >
                  {IconComp && <IconComp className="w-3.5 h-3.5" />}
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Grid layout with Framer Motion Layout animations */}
          <motion.div 
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {getFilteredSkills().map((skill) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={skill.name}
                  className="bg-obsidian-900 border border-white/5 rounded-xl p-5 hover:border-neon-teal/30 hover:shadow-[0_0_12px_rgba(0,221,255,0.05)] transition-all flex flex-col justify-between group"
                >
                  <div>
                    <h4 className="text-white text-sm md:text-base font-semibold group-hover:text-neon-teal transition-colors">
                      {skill.name}
                    </h4>
                  </div>
                  
                  {/* Skill level indicator */}
                  <div className="mt-4">
                    <div className="flex justify-between items-center text-[10px] text-gray-500 mb-1 font-mono font-bold">
                      <span>Proficiency</span>
                      <span className="text-gray-400 group-hover:text-neon-teal">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1 bg-obsidian-950 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-neon-teal to-neon-violet"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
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
