import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Palette, 
  Cpu, 
  Globe,
  ChevronDown,
  Terminal,
  Layers,
  Zap,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Send,
  Loader2
} from 'lucide-react';

// --- UI Components ---

const Modal = ({ isOpen, onClose, children }: { isOpen: boolean, onClose: () => void, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100]"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-[#0a0f1d] border border-white/10 rounded-[32px] p-8 z-[101] shadow-2xl"
        >
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full transition-colors">
            <X size={20} />
          </button>
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// --- Section Components ---

const Navbar = ({ onContactClick }: { onContactClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Habilidades', href: '#habilidades' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black tracking-tighter cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          W<span className="text-blue-500">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10 text-xs uppercase tracking-widest font-bold text-slate-400">
          {navLinks.map((item) => (
            <a key={item.name} href={item.href} className="hover:text-white transition-colors relative group">
              {item.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onContactClick}
            className="hidden sm:block px-5 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-blue-500 hover:text-white transition-all"
          >
            Hablemos
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#0a0f1d] border-b border-white/10 p-6 md:hidden flex flex-col gap-6 text-center"
          >
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button 
              onClick={() => { onContactClick(); setIsMobileMenuOpen(false); }}
              className="px-5 py-3 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-full"
            >
              Hablemos
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ContactForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const apiKey = import.meta.env.VITE_BREVO_API_KEY;
    const senderEmail = import.meta.env.VITE_BREVO_SENDER_EMAIL;
    const receiverEmail = import.meta.env.VITE_BREVO_RECEIVER_EMAIL;

    if (!apiKey || !senderEmail || !receiverEmail) {
      console.error('Brevo configuration missing');
      setStatus('error');
      return;
    }

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': apiKey,
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          sender: { name: 'Portfolio Contact', email: senderEmail },
          to: [{ email: receiverEmail, name: 'Portfolio Owner' }],
          subject: `Nuevo mensaje de ${formData.name}`,
          htmlContent: `
            <html>
              <body>
                <h1>Nuevo mensaje de contacto</h1>
                <p><strong>Nombre:</strong> ${formData.name}</p>
                <p><strong>Email:</strong> ${formData.email}</p>
                <p><strong>Mensaje:</strong> ${formData.message}</p>
              </body>
            </html>
          `,
          replyTo: { email: formData.email, name: formData.name }
        })
      });

      if (response.ok) {
        setStatus('success');
        setTimeout(onSuccess, 2000);
      } else {
        const error = await response.json();
        console.error('Brevo API Error:', error);
        setStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 size={32} />
        </motion.div>
        <h3 className="text-2xl font-bold mb-2 text-white">¡Mensaje Enviado!</h3>
        <p className="text-slate-400">Gracias por contactarme, te responderé pronto.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white">Enviar un mensaje</h3>
        <p className="text-slate-400 text-sm">Cuéntame sobre tu próximo gran proyecto.</p>
      </div>
      
      {status === 'error' && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs text-center">
          Ocurrió un error al enviar el mensaje. Revisa la configuración.
        </div>
      )}

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 ml-1">Nombre</label>
            <input 
              required 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition-colors text-white" 
              placeholder="Tu nombre" 
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-500 ml-1">Email</label>
            <input 
              required 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition-colors text-white" 
              placeholder="tu@email.com" 
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-slate-500 ml-1">Mensaje</label>
          <textarea 
            required 
            rows={4} 
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-blue-500 transition-colors resize-none text-white" 
            placeholder="¿En qué puedo ayudarte?" 
          />
        </div>
      </div>
      <button 
        disabled={status === 'loading'}
        className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-all"
      >
        {status === 'loading' ? <Loader2 className="animate-spin" /> : <><Send size={18} /> Enviar Mensaje</>}
      </button>
    </form>
  );
};

const Hero = ({ onContactClick }: { onContactClick: () => void }) => {
  return (
    <section id="inicio" className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" 
        />
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-8">
          <Zap className="w-3 h-3 fill-current" /> Disponible para nuevos proyectos
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
          DISEÑO <br />
          <span className="gradient-text">DIGITAL</span> QUE <br />
          IMPACTA.
        </h1>
        
        <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl mb-12 leading-relaxed font-light">
          Fusiono estética minimalista con tecnología de vanguardia para crear productos digitales que no solo se ven bien, sino que funcionan a la perfección.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          <motion.a 
            href="#proyectos"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-blue-600 text-white rounded-full font-bold text-sm uppercase tracking-widest flex items-center gap-3 shadow-2xl shadow-blue-500/20"
          >
            Explorar Trabajo <ArrowRight className="w-4 h-4" />
          </motion.a>
          <motion.button 
            onClick={onContactClick}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
            className="px-10 py-4 border border-white/10 text-white rounded-full font-bold text-sm uppercase tracking-widest"
          >
            Contactar
          </motion.button>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "Frontend Dev", icon: <Layers />, desc: "Interfaces reactivas de alta fidelidad con React y Tailwind." },
    { title: "Backend Systems", icon: <Terminal />, desc: "Arquitecturas escalables y APIs robustas con Node.js." },
    { title: "UI/UX Design", icon: <Palette />, desc: "Diseño centrado en el usuario con un enfoque minimalista." }
  ];

  return (
    <section id="servicios" className="section-padding">
      <div className="grid md:grid-cols-3 gap-1px bg-white/5 border border-white/10 rounded-[40px] overflow-hidden">
        {services.map((s, i) => (
          <div key={i} className="p-12 bg-[#030712] hover:bg-white/[0.02] transition-colors group">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 transition-transform">
              {React.cloneElement(s.icon as React.ReactElement, { size: 28 })}
            </div>
            <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
            <p className="text-slate-400 font-light leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }: { project: any, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group relative"
  >
    <div className="relative aspect-[16/10] overflow-hidden rounded-[32px] bg-slate-900 border border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[9px] uppercase tracking-widest font-bold px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-3xl font-bold mb-2 text-white">{project.title}</h3>
        <p className="text-slate-300 text-sm font-light mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.desc}
        </p>
        <div className="flex gap-4">
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-black rounded-full hover:bg-blue-500 hover:text-white transition-all">
            <ExternalLink size={18} />
          </a>
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-all border border-white/10">
            <Github size={18} />
          </a>
        </div>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    { title: "Nexus Store", desc: "Plataforma de e-commerce futurista con pagos integrados.", tags: ["Next.js", "Stripe", "Prisma"], demo: "https://example.com", repo: "https://github.com" },
    { title: "Vibe Analytics", desc: "Dashboard de datos en tiempo real con visualizaciones 3D.", tags: ["Three.js", "D3.js", "Firebase"], demo: "https://example.com", repo: "https://github.com" },
    { title: "Echo AI", desc: "SaaS de procesamiento de lenguaje natural avanzado.", tags: ["Python", "React", "Tailwind"], demo: "https://example.com", repo: "https://github.com" },
    { title: "UnityAccess", desc: "Sistema de control de acceso avanzado. Gestiona usuarios, accesos mediante QR y monitorea la actividad en tiempo real.", tags: ["React", "Node.js", "MySQL", "Tailwind"], demo: "https://unityaccess.online/appi/", repo: "https://github.com/Wilmer2610/UnityAccess2.0.git" }
  ];

  return (
    <section id="proyectos" className="section-padding">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="max-w-xl">
          <h2 className="text-xs uppercase tracking-[0.4em] font-black text-blue-500 mb-4">Portafolio Seleccionado</h2>
          <h3 className="text-5xl font-black tracking-tighter">TRABAJOS QUE <br /> DEFINEN CALIDAD.</h3>
        </div>
        <p className="text-slate-400 text-lg font-light max-w-sm">
          Una muestra de proyectos donde la innovación técnica se encuentra con el diseño meticuloso.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    "TypeScript", "React / Next.js", "Node.js", "PostgreSQL", 
    "Tailwind CSS", "Framer Motion", "Three.js", "Figma"
  ];

  return (
    <section id="habilidades" className="section-padding bg-white/[0.02]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-4xl font-black mb-16 tracking-tighter">STACK TECNOLÓGICO</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              whileHover={{ y: -5, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
              className="p-6 border border-white/5 rounded-2xl bg-black/40 flex flex-col items-center gap-4 transition-colors"
            >
              <CheckCircle2 className="text-blue-500 w-6 h-6" />
              <span className="text-sm font-bold tracking-widest uppercase text-slate-300">{skill}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onContactClick }: { onContactClick: () => void }) => (
  <footer id="contacto" className="py-32 px-6 border-t border-white/5 relative overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
    <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
      <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter">¿HACEMOS <br /> ALGO GRANDE?</h2>
      <button 
        onClick={onContactClick}
        className="text-2xl md:text-4xl font-light hover:text-blue-500 transition-colors mb-20 block"
      >
        hola@wportfolio.com
      </button>
      
      <div className="flex gap-10 mb-20">
        {[
          { icon: <Github />, label: "GH", href: "https://github.com" },
          { icon: <Linkedin />, label: "LI", href: "https://linkedin.com" },
          { icon: <Mail />, label: "EM", href: "mailto:hola@wportfolio.com" }
        ].map((social, i) => (
          <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="text-xs font-black uppercase tracking-[0.3em] hover:text-blue-500 transition-colors">
            {social.label}
          </a>
        ))}
      </div>
      
      <div className="flex flex-col md:flex-row justify-between w-full pt-10 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 gap-4">
        <p>© 2026 W.PORTFOLIO — TODOS LOS DERECHOS RESERVADOS</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500/30 selection:text-blue-200">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[60]" style={{ scaleX }} />
      
      <Navbar onContactClick={() => setIsContactOpen(true)} />
      <Hero onContactClick={() => setIsContactOpen(true)} />
      <Services />
      <Projects />
      <Skills />
      <Footer onContactClick={() => setIsContactOpen(true)} />

      <Modal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)}>
        <ContactForm onSuccess={() => setIsContactOpen(false)} />
      </Modal>
    </div>
  );
}

export default App;
