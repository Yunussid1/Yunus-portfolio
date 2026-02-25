import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  ChevronDown, 
  CircleCheckBig, 
  ExternalLink, 
  Sparkles, 
  Phone, 
  MapPin, 
  Send,
  Moon,
  Sun,
  Menu,
  X,
  Heart,
  ArrowRight
} from 'lucide-react';
import { cn } from './utils/cn';

// --- Types ---
interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  live: string;
  category: 'Full Stack' | 'Frontend' | 'Backend';
  features: string[];
}

interface Skill {
  category: string;
  icon: string;
  color: string;
  items: string[];
}

interface ExperienceItem {
  year: string;
  title: string;
  description: string;
  skills: string[];
}

// --- Data ---
const RESUME_URL = "/resume.pdf"; // Your resume is now hosted locally in the public folder

const projects: Project[] = [
  {
    title: "E-commerce Platform",
    description: "Full-stack e-commerce application with product catalog, shopping cart, user authentication, and payment integration. Built with Next.js frontend and Node.js backend with MongoDB.",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80",
    tags: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Yunussid1/ECOMMERCE-WEBSITE",
    live: "https://centralbooksandstationary.top/",
    category: "Full Stack",
    features: ["Secure authentication with JWT", "Product search & filtering", "Order management system", "Admin dashboard"]
  },
  {
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates, team workspaces, and progress tracking. Features drag-and-drop UI, notifications, and export functionality.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    tags: ["React", "TypeScript", "Node.js", "Express", "Socket.io"],
    github: "https://github.com/Yunussid1/INVENTORY-of-centralbooks",
    live: "https://managment-rosy.vercel.app/",
    category: "Full Stack",
    features: ["Real-time collaboration", "Drag-and-drop interface", "Team workspaces", "Email notifications"]
  },
  {
    title: "Divine Kinder School",
    description: "A comprehensive management system for educational institutions. Features student enrollment, academic tracking, notice board, and library management with a user-friendly interface.",
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80",
    tags: ["PHP", "MySQL", "Bootstrap", "HTML5", "CSS3"],
    github: "https://github.com/Yunussid1/DIVINE-KINDER-SCHOOL--1",
    live: "https://divine-kinder-school-1-4r79.vercel.app/",
    category: "Full Stack",
    features: ["Student & Staff Management", "Academic Performance Tracking", "Online Notice Board", "Events & Gallery Showcase"]
  },
  {
    title: "Animated Portfolio Landing",
    description: "A highly interactive and animated professional portfolio built with modern frontend technologies. Features advanced scroll animations, complex UI components, and a fully responsive design.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
    tags: ["React", "Framer Motion", "GSAP", "Tailwind CSS"],
    github: "https://github.com/Yunussid1/MADNI-PORTFOLIO",
    live: "https://madni-portfolio-pm6v.vercel.app/",
    category: "Frontend",
    features: ["Advanced Scroll Interactions", "Dynamic UI Components", "Sleek Dark/Light Mode", "High Performance Optimization"]
  },
  {
    title: "AI Content Automation",
    description: "Smart content generation platform leveraging Large Language Models to automate blog posts, social media updates, and marketing copy with built-in SEO optimization.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    tags: ["OpenAI API", "Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Yunussid1/AUTOMATION-",
    live: "https://automation-eight-xi.vercel.app/",
    category: "Full Stack",
    features: ["AI Copywriting", "Multi-platform posting", "SEO optimization", "Content Scheduling"]
  }
];

const skills: Skill[] = [
  {
    category: "frontend",
    icon: "🎨",
    color: "from-violet-500 to-purple-500",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Bootstrap", "GSAP", "Framer Motion", "Responsive Design", "Accessibility (ARIA)"]
  },
  {
    category: "backend",
    icon: "⚙️",
    color: "from-cyan-500 to-blue-500",
    items: ["Node.js", "Express.js", "PHP", "REST APIs", "JWT Authentication", "Session-based Auth", "CRUD Operations", "Server-side Validation"]
  },
  {
    category: "database",
    icon: "🗄️",
    color: "from-emerald-500 to-teal-500",
    items: ["MySQL", "MongoDB", "SQL Fundamentals", "Query Optimization", "Prisma ORM", "Mongoose"]
  },
  {
    category: "tools",
    icon: "🛠️",
    color: "from-orange-500 to-red-500",
    items: ["Git & GitHub", "VS Code", "Postman", "npm/yarn", "Vercel", "Netlify", "XAMPP", "Docker Basics"]
  }
];

const experience: ExperienceItem[] = [
  {
    year: "2023 - Present",
    title: "Self-Taught Full Stack Developer",
    description: "Continuous learning and building production-ready projects. Mastering modern web technologies through hands-on practice and real-world problem solving.",
    skills: ["Next.js", "Node.js", "React", "TypeScript", "MongoDB", "MySQL"]
  },
  {
    year: "2023",
    title: "Frontend Development Specialization",
    description: "Focused learning on React, TypeScript, and responsive design. Built multiple projects focusing on UI/UX and performance optimization.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"]
  },
  {
    year: "2022 - 2023",
    title: "Backend & Database Fundamentals",
    description: "Mastered Node.js, Express, PHP, and database design. Learned API development, authentication, and server-side optimization.",
    skills: ["Node.js", "Express", "PHP", "MySQL", "MongoDB", "REST APIs"]
  },
  {
    year: "2022",
    title: "Web Development Foundations",
    description: "Started journey learning HTML5, CSS3, JavaScript, and web fundamentals. Built static and interactive websites.",
    skills: ["HTML5", "CSS3", "JavaScript", "Git", "Responsive Design"]
  }
];

// --- Components ---

const SectionHeading = ({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) => (
  <div className={cn("mb-16", centered && "text-center")}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl sm:text-5xl font-bold mb-4 dark:text-white text-slate-900"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-lg dark:text-gray-400 text-slate-600 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved ? saved === 'dark' : true;
    }
    return true;
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Form State
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct WhatsApp message
    const whatsappNumber = "918707437924";
    const text = `*New Portfolio Inquiry*%0A%0A*Name:* ${formState.name}%0A*Email:* ${formState.email}%0A*Message:* ${formState.message}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${text}`;

    // Simulate sending time
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');
      
      // Reset form
      setFormState({ name: '', email: '', message: '' });
    }, 1000);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen transition-colors duration-300 dark:bg-slate-900 dark:text-white bg-white text-slate-900 overflow-x-hidden font-sans">
      {/* Background blobs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden opacity-30 dark:opacity-20">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Navbar */}
      <header className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      )}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <motion.a 
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold dark:text-white text-slate-900 hover:text-cyan-500 dark:hover:text-cyan-500 transition-colors"
          >
            YS<span className="text-cyan-500">.</span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="dark:text-gray-300 text-slate-700 hover:dark:text-cyan-500 hover:text-cyan-500 transition-colors text-sm font-medium"
              >
                {item}
              </motion.a>
            ))}
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg dark:bg-slate-800 bg-gray-100 hover:dark:bg-slate-700 hover:bg-gray-200 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-900" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg dark:bg-slate-800 bg-gray-100"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-900" />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg dark:bg-slate-800 bg-gray-100"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-800 border-b dark:border-slate-700 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-medium dark:text-gray-200 text-slate-700 hover:text-cyan-500"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm">
                <p className="text-cyan-400 text-sm font-medium">Welcome to my portfolio</p>
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 dark:text-white text-slate-900"
            >
              Mohammad Yunus <span className="text-cyan-500">Siddiqui</span>
            </motion.h1>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6"
            >
              Full Stack Developer
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl dark:text-gray-400 text-slate-600 max-w-2xl mx-auto mb-10"
            >
              Building modern, scalable web applications with clean code and creative problem-solving. Specialized in React ecosystem and backend architectures.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
            >
              <a 
                href="https://wa.me/918707437924?text=Hi Mohammad, I'm interested in discussing a project with you!"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center gap-2"
              >
                WhatsApp Me
              </a>
              <a 
                href="#projects"
                className="px-8 py-3 dark:bg-slate-800 bg-gray-200 dark:text-white text-slate-900 hover:dark:bg-slate-700 hover:bg-gray-300 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                View Projects
              </a>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex justify-center gap-6"
            >
              {[
                { icon: Github, href: "https://github.com/Yunussid1", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/mohammad-yunus-siddiqui-8a013b36b/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:mohammadsid555@gmail.com", label: "Email" },
                { icon: FileText, href: RESUME_URL, label: "Resume" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={social.label === "Resume" ? "Mohammad_Yunus_Siddiqui_Resume.pdf" : undefined}
                  className="p-3 rounded-full dark:bg-slate-800 bg-gray-100 hover:dark:bg-slate-700 hover:bg-gray-200 dark:text-gray-400 text-slate-700 hover:dark:text-cyan-400 hover:text-cyan-500 transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </motion.div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 dark:text-gray-400 text-slate-600" />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 dark:bg-slate-900/50 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading 
              title="About Me" 
              subtitle="A self-taught developer on a continuous learning journey" 
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold dark:text-white text-slate-900 mb-6">Building with Code & Creativity</h3>
                <p className="dark:text-gray-300 text-slate-700 mb-6 leading-relaxed text-lg">
                  I'm a full-stack developer passionate about creating clean, efficient, and user-friendly web applications. My journey in web development has been driven by curiosity and a commitment to continuous improvement.
                </p>
                <p className="dark:text-gray-300 text-slate-700 mb-8 leading-relaxed text-lg">
                  What started as self-learning has evolved into practical real-world experience across the entire stack. I focus on writing maintainable code, implementing best practices, and delivering solutions that actually solve problems.
                </p>
                <div className="space-y-4">
                  {[
                    "Self-taught with focus on practical skills",
                    "Strong foundation in modern JavaScript ecosystem",
                    "Experienced in both frontend and backend development",
                    "Committed to clean code and best practices"
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CircleCheckBig className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                      <p className="dark:text-gray-300 text-slate-700">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-6"
              >
                {[
                  { label: "Projects", value: "15+" },
                  { label: "Tech Skills", value: "20+" },
                  { label: "Happy Learning", value: "2+ yrs" },
                  { label: "Code Commits", value: "500+" }
                ].map((stat, i) => (
                  <div key={i} className="p-8 rounded-2xl dark:bg-slate-800/50 bg-white border dark:border-slate-700/50 border-gray-200 backdrop-blur-sm hover:dark:bg-slate-700/50 hover:bg-gray-50 transition-all duration-300 group">
                    <p className="text-4xl font-bold text-cyan-500 mb-2 group-hover:scale-110 transition-transform origin-left">{stat.value}</p>
                    <p className="dark:text-gray-400 text-slate-600 font-medium">{stat.label}</p>
                  </div>
                ))}
                <div className="col-span-2 p-8 rounded-2xl dark:bg-gradient-to-br dark:from-cyan-500/10 dark:to-blue-500/10 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 border dark:border-cyan-500/30 border-cyan-500/20 backdrop-blur-sm">
                  <p className="dark:text-gray-200 text-slate-800 text-center font-medium text-lg italic">
                    "💡 <span className="text-cyan-500 font-bold">Always learning</span> and improving my craft through real projects"
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading 
              title="Technical Skills" 
              subtitle="Modern technologies and tools I work with daily" 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group h-full"
                >
                  <div className="h-full rounded-2xl dark:bg-slate-800/50 bg-white border dark:border-slate-700/50 border-gray-200 p-8 backdrop-blur-sm hover:dark:border-cyan-500 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl dark:hover:shadow-cyan-500/10 flex flex-col">
                    <div className="flex items-center gap-4 mb-8 pb-4 border-b dark:border-slate-700 border-gray-100">
                      <span className="text-4xl group-hover:scale-110 transition-transform">{skill.icon}</span>
                      <h3 className={cn("text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent capitalize", skill.color)}>
                        {skill.category}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, j) => (
                        <span 
                          key={j} 
                          className="px-3 py-1.5 rounded-lg dark:bg-slate-700/50 bg-gray-100 dark:text-gray-300 text-slate-700 text-sm font-medium hover:dark:bg-cyan-500/20 hover:bg-cyan-500/10 hover:text-cyan-500 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 dark:bg-slate-900/50 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading 
              title="Featured Projects" 
              subtitle="Showcasing my practical experience and problem-solving skills" 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group h-full flex flex-col rounded-2xl dark:bg-slate-800/50 bg-white border dark:border-slate-700/50 border-gray-200 overflow-hidden backdrop-blur-sm hover:dark:border-cyan-500/50 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl dark:hover:shadow-cyan-500/20"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                      <div className="flex gap-4 w-full">
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white py-2 rounded-lg text-center text-sm font-semibold border border-white/20 transition-colors flex items-center justify-center gap-2">
                          <Github className="w-4 h-4" /> GitHub
                        </a>
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-lg text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                          <ExternalLink className="w-4 h-4" /> Demo
                        </a>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/90 text-white backdrop-blur-md shadow-lg">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold dark:text-white text-slate-900 mb-3 group-hover:text-cyan-500 transition-colors">{project.title}</h3>
                    <p className="dark:text-gray-400 text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="mb-6 space-y-2">
                      {project.features.slice(0, 3).map((feature, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs dark:text-gray-400 text-slate-500">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-auto pt-6 border-t dark:border-slate-700 border-gray-100 flex flex-wrap gap-2">
                      {project.tags.map((tag, j) => (
                        <span key={j} className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider dark:bg-slate-700 bg-gray-100 dark:text-cyan-400 text-cyan-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-16 text-center"
            >
              <a 
                href="https://github.com/Yunussid1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-semibold text-cyan-500 hover:text-cyan-400 transition-colors"
              >
                View all projects on GitHub <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-cyan-500" />
                <h2 className="text-4xl sm:text-5xl font-bold dark:text-white text-slate-900">Learning Journey</h2>
                <Sparkles className="w-8 h-8 text-cyan-500" />
              </div>
              <p className="text-lg dark:text-gray-400 text-slate-600 max-w-2xl mx-auto">A timeline of growth, learning, and practical experience in web development</p>
            </div>
            
            <div className="max-w-4xl mx-auto relative space-y-12">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 dark:bg-slate-800 bg-gray-200 -translate-x-1/2 rounded-full hidden md:block"></div>
              
              {experience.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "relative flex flex-col md:flex-row gap-8 md:gap-0 items-center",
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  )}
                >
                  <div className="md:w-1/2 flex justify-center md:px-12">
                    <div className="w-full p-8 rounded-2xl dark:bg-slate-800/50 bg-white border dark:border-slate-700/50 border-gray-200 shadow-xl hover:dark:border-cyan-500/50 hover:border-cyan-500/50 transition-all group">
                      <div className="inline-block px-4 py-1.5 rounded-full dark:bg-cyan-500/10 bg-cyan-500/5 text-cyan-500 font-bold text-sm mb-4">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold dark:text-white text-slate-900 mb-3 group-hover:text-cyan-500 transition-colors">{item.title}</h3>
                      <p className="dark:text-gray-400 text-slate-600 text-sm leading-relaxed mb-6">{item.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((s, j) => (
                          <span key={j} className="flex items-center gap-1 text-[10px] font-bold dark:text-gray-300 text-slate-500">
                            <CircleCheckBig className="w-3 h-3 text-cyan-500" /> {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute left-8 md:left-1/2 w-10 h-10 rounded-full bg-cyan-500 border-4 dark:border-slate-900 border-white -translate-x-1/2 z-10 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                    <div className="w-3 h-3 rounded-full bg-white animate-ping"></div>
                  </div>
                  
                  <div className="md:w-1/2"></div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mt-20 p-10 rounded-3xl dark:bg-gradient-to-r dark:from-purple-500/10 dark:to-pink-500/10 bg-gradient-to-r from-purple-500/5 to-pink-500/5 border dark:border-purple-500/20 border-purple-500/20 text-center max-w-3xl mx-auto"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">My Philosophy</p>
                <Sparkles className="w-6 h-6 text-purple-400" />
              </div>
              <p className="dark:text-gray-300 text-slate-700 text-lg italic leading-relaxed">
                "Consistent learning, building real projects, and focusing on practical skills that solve real problems. Every project is a step forward in mastering web development."
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 dark:bg-slate-900/50 bg-gray-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading 
              title="Let's Connect" 
              subtitle="Have a project in mind or just want to chat? Feel free to reach out!" 
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  { icon: Mail, label: "Email", value: "mohammadsid555@gmail.com", href: "mailto:mohammadsid555@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+91 8707437924", href: "tel:+918707437924" },
                  { icon: MapPin, label: "Location", value: "Lucknow, India", href: "#" }
                ].map((item, i) => (
                  <a 
                    key={i} 
                    href={item.href}
                    className="flex items-center gap-5 p-6 rounded-2xl dark:bg-slate-800 bg-white border dark:border-slate-700 border-gray-100 shadow-lg hover:dark:border-cyan-500 hover:border-cyan-500 transition-all group"
                  >
                    <div className="p-4 rounded-xl dark:bg-slate-700 bg-gray-50 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider dark:text-gray-500 text-slate-400 mb-1">{item.label}</p>
                      <p className="font-semibold dark:text-white text-slate-900 group-hover:text-cyan-500 transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
                
                <div className="p-8 rounded-2xl dark:bg-gradient-to-br dark:from-cyan-500/20 dark:to-blue-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 border dark:border-cyan-500/30 border-cyan-500/20">
                  <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-500" />
                    Ready to work?
                  </h4>
                  <p className="text-sm dark:text-gray-400 text-slate-600 mb-6 leading-relaxed">
                    I'm currently available for freelance opportunities and full-time positions. Let's build something amazing together!
                  </p>
                  <a 
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Mohammad_Yunus_Siddiqui_Resume.pdf"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-white font-bold hover:bg-cyan-600 transition-colors"
                  >
                    <FileText className="w-5 h-5" /> Download Resume
                  </a>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                <div className="p-10 rounded-3xl dark:bg-slate-800 bg-white border dark:border-slate-700 border-gray-100 shadow-2xl overflow-hidden min-h-[500px] flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.form 
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full space-y-6" 
                        onSubmit={handleFormSubmit}
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-bold dark:text-gray-400 text-slate-700 uppercase tracking-wide">Your Name</label>
                            <input 
                              type="text" 
                              id="name" 
                              required
                              value={formState.name}
                              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                              className="w-full px-6 py-4 rounded-xl dark:bg-slate-900 bg-gray-50 border dark:border-slate-700 border-gray-200 dark:text-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                              placeholder="John Doe"
                            />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-bold dark:text-gray-400 text-slate-700 uppercase tracking-wide">Your Email</label>
                            <input 
                              type="email" 
                              id="email" 
                              required
                              value={formState.email}
                              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                              className="w-full px-6 py-4 rounded-xl dark:bg-slate-900 bg-gray-50 border dark:border-slate-700 border-gray-200 dark:text-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="message" className="text-sm font-bold dark:text-gray-400 text-slate-700 uppercase tracking-wide">Message</label>
                          <textarea 
                            id="message" 
                            rows={6}
                            required
                            value={formState.message}
                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                            className="w-full px-6 py-4 rounded-xl dark:bg-slate-900 bg-gray-50 border dark:border-slate-700 border-gray-200 dark:text-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all resize-none"
                            placeholder="Tell me about your project or inquiry..."
                          ></textarea>
                        </div>
                        <button 
                          disabled={isSubmitting}
                          type="submit"
                          className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-cyan-500/40 transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                              Sending...
                            </span>
                          ) : (
                            <span className="flex items-center gap-2">Send Message <Send className="w-5 h-5" /></span>
                          )}
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div 
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <div className="w-20 h-20 rounded-full bg-cyan-500/10 text-cyan-500 flex items-center justify-center mx-auto mb-6">
                          <CircleCheckBig className="w-10 h-10" />
                        </div>
                        <h3 className="text-3xl font-bold dark:text-white text-slate-900 mb-4">Message Sent Successfully!</h3>
                        <p className="dark:text-gray-400 text-slate-600 mb-8 max-w-sm mx-auto">
                          Thank you for reaching out! If your WhatsApp didn't open automatically, please click the button below to send your message.
                        </p>
                        <div className="flex flex-col gap-4">
                          <a 
                            href={`https://wa.me/918707437924?text=Hi, I'm trying to reach you from your portfolio!`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-cyan-500 text-white font-bold rounded-xl hover:bg-cyan-600 transition-colors inline-block"
                          >
                            Open WhatsApp Manually
                          </a>
                          <button 
                            onClick={() => setIsSubmitted(false)}
                            className="text-sm dark:text-gray-500 text-slate-400 hover:text-cyan-500 transition-colors"
                          >
                            Send another message
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="dark:bg-slate-950 bg-slate-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <a href="#home" className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                YS<span className="text-cyan-500">.</span>
              </a>
              <p className="max-w-md text-gray-500 mb-8 leading-relaxed">
                Full stack developer building modern, scalable web applications with clean code and creative problem-solving. Let's work together to create something amazing.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Github, href: "https://github.com/Yunussid1" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/mohammad-yunus-siddiqui-8a013b36b/" },
                  { icon: Mail, href: "mailto:mohammadsid555@gmail.com" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-cyan-500 hover:bg-white/10 transition-all"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="hover:text-cyan-500 transition-colors flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/20 group-hover:bg-cyan-500"></div>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
              <ul className="space-y-4">
                <li className="flex flex-col">
                  <span className="text-xs uppercase text-gray-600 font-bold mb-1">Email</span>
                  <a href="mailto:mohammadsid555@gmail.com" className="text-gray-300 hover:text-cyan-500 transition-colors">mohammadsid555@gmail.com</a>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs uppercase text-gray-600 font-bold mb-1">Phone</span>
                  <a href="tel:+918707437924" className="text-gray-300 hover:text-cyan-500 transition-colors">+91 8707437924</a>
                </li>
                <li className="flex flex-col">
                  <span className="text-xs uppercase text-gray-600 font-bold mb-1">Location</span>
                  <span className="text-gray-300">Lucknow, India</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Mohammad Yunus Siddiqui
            </p>
            <p>© {new Date().getFullYear()} All rights reserved. | v1.0</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
