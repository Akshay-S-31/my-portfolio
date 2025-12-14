import React, { useState, useEffect, useRef } from 'react';
import { 
  Code, 
  Layers, 
  ExternalLink, 
  Github, 
  Mail, 
  User, 
  Briefcase, 
  Cpu, 
  Send,
  Menu,
  X,
  ChevronDown,
  Award,
  Phone,
  Linkedin
} from 'lucide-react';

/**
 * UTILITIES & CONSTANTS
 */
const SKILLS = [
  "JavaScript",
  "React.js",
  "Node.js / Express.js",
  "Python",
  "Java",
  "HTML5 / CSS3",
  "MongoDB / SQL",
  "Git",
  "Scikit-learn",
];

const PROJECTS = [
  {
    title: "Transit X",
    subtitle: "AI-Powered Smart Travel Assistant",
    description: "A scalable full-stack travel reservation platform with real-time booking. Features a feedback sentiment analysis module and OpenCV-based crowd density detection exposed via microservices.",
    tags: ["Node.js", "Express", "Python", "OpenCV", "MySQL"],
    github: "https://github.com/Akshay-S-31/Transitx-travel-assistant.git"
  },
  {
    title: "Signora",
    subtitle: "Interactive Sign Language Tutor",
    description: "Responsive MERN stack web application for learning sign language. Uses MediaPipe & OpenCV for real-time gesture analysis and a Random Forest classifier to provide immediate feedback on user form.",
    tags: ["React.js", "MongoDB", "Node.js", "MediaPipe", "Scikit-learn"],
    github: "https://github.com/arunsk251/Signora/tree/Akshay"
  }
];

const CERTIFICATIONS = [
  "Programming, Data Structures and Algorithms (NPTEL IIT Madras)",
  "Deloitte Data Analytics Virtual Experience (Forage)",
  "IBM SkillsBuild: Become an AI Agent Architect"
];

/**
 * COMPONENTS
 */

// 1. STARFIELD BACKGROUND
const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const stars = Array.from({ length: 150 }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random()
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0f172a'); // Slate 900
      gradient.addColorStop(1, '#020617'); // Slate 950
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Move star
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }
        
        // Twinkle
        star.opacity += (Math.random() - 0.5) * 0.05;
        if (star.opacity < 0.1) star.opacity = 0.1;
        if (star.opacity > 1) star.opacity = 1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
};

// 2. NAVIGATION
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            PORTFOLIO
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-lg shadow-cyan-500/30">
                Contact Me
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

// 3. SECTIONS

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse delay-700" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h2 className="text-cyan-400 font-medium tracking-wider mb-4 animate-fade-in-up">WELCOME TO MY PORTFOLIO</h2>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight animate-fade-in-up delay-100">
          Hello, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Akshay </span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
          Computer Science Engineering Student & Full Stack Developer. 
          Specializing in AI-integrated web applications, real-time systems, and responsive interfaces.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-bold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transform hover:-translate-y-1 transition-all">
            View My Projects
          </a>
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white rounded-lg font-bold hover:bg-white/10 backdrop-blur-sm transition-all">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <div className="relative bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-2xl">
              <Code size={48} className="text-cyan-400 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">About Me</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                I am a Computer Science undergraduate at <span className="text-cyan-400">TKM College of Engineering</span>, Kerala (2023-2027). 
                I have a strong passion for combining full-stack development with artificial intelligence.
              </p>
              <p className="text-gray-400 leading-relaxed">
                My work ranges from building real-time travel assistants to AI-powered sign language tutors. I enjoy solving complex problems using modern tools like Node.js, React, and OpenCV.
              </p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="bg-purple-500/20 p-3 rounded-lg text-purple-400">
                <Briefcase size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Education</h4>
                <p className="text-gray-400 mt-1">B.Tech in Computer Science & Engineering</p>
                <p className="text-cyan-400 text-sm">TKM College of Engineering (GPA: 8.67)</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="bg-cyan-500/20 p-3 rounded-lg text-cyan-400">
                <Award size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Certifications</h4>
                <ul className="text-gray-400 text-sm mt-1 list-disc list-inside">
                  {CERTIFICATIONS.map((cert, i) => (
                    <li key={i}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="bg-pink-500/20 p-3 rounded-lg text-pink-400">
                <User size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Status</h4>
                <p className="text-gray-400 text-sm mt-1">Open for Internships & Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, index) => (
            <div key={index} className="bg-slate-800/50 p-6 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20 group flex items-center justify-center">
              <span className="text-white font-medium group-hover:text-cyan-400 transition-colors text-lg text-center">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center">
          Featured <span className="text-purple-400">Projects</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <div key={index} className="group relative bg-slate-900 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300">
              {/* Pseudo-image placeholder */}
              <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
                <Cpu size={48} className="text-gray-600 group-hover:text-purple-400 transform group-hover:scale-110 transition-all duration-300" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4 backdrop-blur-sm">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center space-x-2 px-4 py-2 bg-white/10 rounded-full hover:bg-purple-600 text-white transition-colors backdrop-blur-md" 
                    title="View on GitHub"
                  >
                    <Github size={20} />
                    <span className="font-medium text-sm">View Code</span>
                  </a>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <h4 className="text-sm text-cyan-400 mb-3 font-medium">{project.subtitle}</h4>
                <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs px-3 py-1 bg-white/5 text-cyan-300 rounded-full border border-cyan-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  // 1. Load EmailJS Script dynamically
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
    script.async = true;
    script.onload = () => {
      // 2. Initialize EmailJS with your Public Key
      // REPLACE "YOUR_PUBLIC_KEY" WITH YOUR ACTUAL KEY FROM EMAILJS DASHBOARD
      // window.emailjs.init("YOUR_PUBLIC_KEY"); 
      console.log('EmailJS loaded');
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Check if EmailJS is loaded and configured
    // Note: Since this is a template, you must add your keys below for it to work.
    
    // REPLACE THESE THREE STRINGS WITH YOUR ACTUAL KEYS FROM EMAILJS
    const YOUR_SERVICE_ID = "service_0932989";
    const YOUR_TEMPLATE_ID = "template_uuhnfym";
    const YOUR_PUBLIC_KEY = "I_5k5r8Dl6aIj7nr7";

    if (YOUR_SERVICE_ID === "YOUR_SERVICE_ID") {
      // Simulation mode if keys aren't set yet
      setTimeout(() => {
        setIsSubmitting(false);
        setStatus('success');
        alert("Simulation: Message sent! (Configure EmailJS keys to send real emails)");
        e.target.reset();
      }, 1500);
      return;
    }

    // Real Email Sending Logic
    window.emailjs.sendForm(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, formRef.current, YOUR_PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setIsSubmitting(false);
          setStatus('success');
          alert("Message sent successfully!");
          e.target.reset();
      }, (error) => {
          console.log(error.text);
          setIsSubmitting(false);
          setStatus('error');
          alert("Failed to send message. Please try again.");
      });
  };

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-slate-800/30 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-gray-400 mb-6">
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8 text-gray-300">
                <div className="flex items-center gap-2">
                    <Mail size={18} className="text-cyan-400" />
                    <span>akshayaththam@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                    <Phone size={18} className="text-cyan-400" />
                    <span>+91 8129163092</span>
                </div>
            </div>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Name</label>
                <input 
                  type="text" 
                  name="user_name" 
                  required
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email</label>
                <input 
                  type="email" 
                  name="user_email" 
                  required
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Message</label>
              <textarea 
                rows="5"
                name="message" 
                required
                className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <div className="text-center">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-lg font-bold shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-12 flex justify-center space-x-8 text-gray-400">
            <a href="https://github.com/Akshay-S-31" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="GitHub"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/akshay-s31/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="LinkedIn"><Linkedin size={24} /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5 bg-slate-950">
      <p>Akshay S</p>
    </footer>
  );
};

// 4. MAIN APP COMPONENT
const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans">
      <Starfield />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;