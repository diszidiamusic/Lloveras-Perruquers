import { useState, useEffect } from "react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  ChevronDown, 
  Scissors, 
  Sparkles, 
  User, 
  Heart, 
  Menu, 
  X,
  MessageCircle,
  CalendarCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Components
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Reseñas", href: "#resenas" },
    { name: "FAQ", href: "#faq" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#FAF9F6]/90 backdrop-blur-md py-4 shadow-sm border-b-2 border-[#1A1A1A]" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-baseline text-[#1A1A1A]">
        <a href="#inicio" className="text-3xl font-serif font-black tracking-tighter uppercase whitespace-nowrap">
          LLOVERAS PERRUQUERS
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-[#c4a484] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:+34938031245"
            className="bg-[#1A1A1A] text-[#FAF9F6] px-6 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] transition-all duration-300"
          >
            Llamar ahora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#1a1a1a]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#fdfcf9] border-t border-[#1a1a1a]/10 shadow-xl md:hidden"
          >
            <div className="flex flex-col py-6 px-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium border-b border-[#1a1a1a]/5 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:+34938031245"
                className="bg-[#1a1a1a] text-[#fdfcf9] px-6 py-3 rounded-xl text-center font-bold"
              >
                Pedir Cita
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with an artistic twist */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hairdresser/1920/1080?grayscale" 
          alt="Lloveras Perruquers Igualada" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfcf9]/60 via-[#fdfcf9] to-[#fdfcf9]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-[#C5A059] text-white font-black tracking-widest uppercase text-[10px] px-2 py-1 mb-4 inline-block">
              SALÓN DE AUTOR
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-black leading-[0.9] mb-8 lg:mb-12 text-[#1A1A1A] tracking-[-0.04em]">
              Tu esencia,<br/>
              <span className="italic font-normal">esculpida</span> <br/>
              en Igualada.
            </h1>
            <p className="text-lg md:text-xl text-[#1A1A1A]/80 max-w-xl mb-10 leading-relaxed font-medium">
              Especialistas en colorimetría avanzada y cortes que respiran tu personalidad. Rambla de Sant Ferran, 37.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:+34938031245"
                className="inline-flex items-center justify-center bg-[#1A1A1A] text-[#FAF9F6] px-8 py-4 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-[#C5A059] transition-all duration-300 group shadow-[4px_4px_0_0_#C5A059]"
              >
                Reservar Cita →
              </a>
              <a 
                href="#servicios"
                className="inline-flex items-center justify-center bg-white border border-[#1a1a1a]/10 px-8 py-4 rounded-full font-bold text-lg hover:border-[#c4a484] transition-all duration-300 text-[#1a1a1a]"
              >
                Descubre nuestros servicios
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative element */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute -right-32 top-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none hidden lg:block text-[#1a1a1a]"
      >
        <Scissors size={600} />
      </motion.div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Coloración Orgánica",
      desc: "Técnicas avanzadas de color que respetan la salud de tu fibra capilar. Balayage, Babylights y matices personalizados.",
      price: "Desde 45€",
      icon: <Sparkles className="text-[#c4a484]" />,
      img: "https://picsum.photos/seed/haircolor/600/800"
    },
    {
      title: "Corte de Autor",
      desc: "Estudiamos tus facciones para diseñar un corte que no solo te favorezca, sino que sea fácil de mantener en casa.",
      price: "Desde 20€",
      icon: <Scissors className="text-[#c4a484]" />,
      img: "https://picsum.photos/seed/haircut/600/800"
    },
    {
      title: "Tratamientos Premium",
      desc: "Protocolos exclusivos de hidratación, reconstrucción con keratina y rituales detox para el cuero cabelludo.",
      price: "Desde 30€",
      icon: <Heart className="text-[#c4a484]" />,
      img: "https://picsum.photos/seed/hairtreatment/600/800"
    },
    {
      title: "Novias y Eventos",
      desc: "Servicio integral de peinado y asesoramiento para tus días más especiales. Creamos elegancia atemporal.",
      price: "Consultar",
      icon: <User className="text-[#c4a484]" />,
      img: "https://picsum.photos/seed/weddinghair/600/800"
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-white text-[#1A1A1A]">
      <div className="container mx-auto px-6">
        <div className="mb-16 border-b-2 border-[#1A1A1A] pb-4">
          <h2 className="text-3xl font-serif font-black uppercase italic tracking-tighter">Nuestros Servicios</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, idx) => (
            <motion.div 
              key={item.title}
              whileHover={{ y: -5 }}
              className="bg-white rounded-none border border-[#E5E5E5] transition-all duration-300 group"
            >
              <div className="h-64 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <h4 className="text-xs font-black text-[#C5A059] uppercase tracking-widest mb-2">{item.title}</h4>
                <p className="text-sm font-medium leading-relaxed mb-6 opacity-80">
                  {item.desc}
                </p>
                <a href="#contacto" className="inline-block border-b-2 border-[#1A1A1A] pb-1 text-xs font-black uppercase tracking-widest hover:text-[#C5A059] hover:border-[#C5A059] transition-all">
                  Reservar
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8">
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">
            * Precios competitivos con acabados de lujo. Consulta tu presupuesto personalizado.
          </p>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    { title: "25+ Años", desc: "Trayectoria local ininterrumpida cuidando tu imagen." },
    { title: "Eco-Friendly", desc: "Productos orgánicos y veganos de última generación." },
    { title: "Formación", desc: "Continuamente actualizados en Londres y París." }
  ];

  return (
    <section id="nosotros" className="py-24 bg-[#FAF9F6] text-[#1A1A1A] overflow-hidden border-y border-[#1A1A1A]/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-8 border-b-2 border-[#1A1A1A] pb-4">
              <h2 className="text-3xl font-serif font-black uppercase italic tracking-tighter">¿Por qué nosotros?</h2>
            </div>
            <div className="space-y-8">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-3 h-3 translate-y-2.5 bg-[#C5A059] group-hover:scale-125 transition-transform"></div>
                  <div>
                    <h4 className="font-black text-xs uppercase tracking-widest mb-1">{benefit.title}</h4>
                    <p className="text-[#1A1A1A] font-medium text-sm leading-snug">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-none overflow-hidden border-2 border-[#1A1A1A] shadow-[12px_12px_0_0_#C5A059]">
              <img 
                src="https://picsum.photos/seed/salon-interior/1000/1000?grayscale" 
                alt="Interior Lloveras Perruquers" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Marta R.", text: "El único sitio en Barcelona donde entienden mi rubio. Trato exquisito y resultados que duran meses.", rating: 5 },
    { name: "Jordi V.", text: "Corte arquitectónico impecable. Hacía tiempo que no encontraba este nivel de detalle en Igualada.", rating: 5 },
    { name: "Laura M.", text: "Productos de diez y un ambiente sofisticado pero cercano. Son los mejores.", rating: 5 },
  ];

  return (
    <section id="resenas" className="py-24 bg-[#1A1A1A] text-white">
      <div className="container mx-auto px-6">
        <div className="mb-16 border-b border-white/20 pb-4">
          <h2 className="text-3xl font-serif font-black uppercase italic tracking-tighter">Testimonios</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-[#1A1A1A] p-8 rounded-xl border border-white/10 flex flex-col justify-between h-full">
              <div>
                <p className="text-base italic text-white/90 mb-6 leading-relaxed">"{rev.text}"</p>
              </div>
              <p className="font-black text-[10px] tracking-[0.2em] uppercase opacity-60">— {rev.name}, Cliente desde 2018</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: "¿Es necesario pedir cita previa?", a: "Recomendamos encarecidamente pedir cita para garantizar que podamos dedicarte todo el tiempo y atención que mereces, especialmente para servicios de color o tratamientos largos." },
    { q: "¿Qué marcas de productos utilizáis?", a: "Trabajamos exclusivamente con gamas profesionales de alta gama que priorizan la salud capilar y los ingredientes de origen natural." },
    { q: "¿Realizáis diagnósticos capilares antes del servicio?", a: "Sí, siempre realizamos un diagnóstico previo gratuito para analizar el estado de tu cabello y hablar sobre tus objetivos antes de empezar cualquier proceso." },
    { q: "¿Hay parking cerca del salón?", a: "Estamos en la Rambla de Sant Ferran, una zona céntrica. Hay varias opciones de parking público y zona azul a menos de 5 minutos a pie." }
  ];

  return (
    <section id="faq" className="py-24 bg-[#fdfcf9] text-[#1a1a1a]">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl font-serif font-bold mb-12 text-center">Preguntas Frecuentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden border border-[#1a1a1a]/5">
              <button 
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left font-bold"
              >
                {faq.q}
                <ChevronDown className={`transition-transform duration-300 ${openIdx === i ? "rotate-180 text-[#c4a484]" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-[#1a1a1a]/70 border-t border-[#1a1a1a]/5 pt-4 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contacto" className="py-24 bg-white relative text-[#1a1a1a]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Ven a vernos</h2>
            <p className="text-[#1a1a1a]/70 mb-12 text-lg">
              Estamos deseando conocerte y ayudarte a encontrar el estilo que siempre has querido.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-[#c4a484]/10 p-3 rounded-xl text-[#c4a484]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Dirección</h4>
                  <p className="text-[#1a1a1a]/70">Rambla de Sant Ferran, 37, <br/> 08700 Igualada, Barcelona</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#c4a484]/10 p-3 rounded-xl text-[#c4a484]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Teléfono</h4>
                  <a href="tel:+34938031245" className="text-2xl font-serif hover:text-[#c4a484] transition-colors">938 031 245</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#c4a484]/10 p-3 rounded-xl text-[#c4a484]">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Horario</h4>
                  <p className="text-[#1a1a1a]/70 font-medium">Martes a Viernes: 09:30 – 19:30</p>
                  <p className="text-[#1a1a1a]/70 font-medium">Sábados: 09:00 – 14:00</p>
                  <p className="text-[#1a1a1a]/40 text-xs mt-1 italic">Lunes y Domingos cerrado</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="https://wa.me/34938031245" className="w-12 h-12 rounded-full border border-[#1a1a1a]/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

                <div className="bg-[#1A1A1A] p-10 rounded-none shadow-[20px_20px_0_0_#C5A059] border-2 border-[#1A1A1A]">
            <h3 className="text-3xl font-serif font-black italic tracking-tighter mb-8 text-[#FAF9F6] uppercase">¿Te llamamos?</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#FAF9F6]/60">Tu Nombre</label>
                  <input type="text" className="w-full px-5 py-4 border border-[#FAF9F6]/20 focus:border-[#C5A059] outline-none bg-transparent text-white transition-all placeholder:text-white/20" placeholder="Nombre completo" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#FAF9F6]/60">Tu Teléfono</label>
                  <input type="tel" className="w-full px-5 py-4 border border-[#FAF9F6]/20 focus:border-[#C5A059] outline-none bg-transparent text-white transition-all placeholder:text-white/20" placeholder="600 000 000" />
                </div>
              </div>
              <button disabled className="w-full bg-[#C5A059] text-[#1A1A1A] py-5 rounded-none font-black uppercase tracking-[0.2em] text-xs hover:bg-[#FAF9F6] transition-all duration-300 opacity-90 cursor-not-allowed">
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#FAF9F6] pt-20 pb-10 border-t-2 border-[#1A1A1A] text-[#1A1A1A]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-xs">
            <a href="#" className="text-3xl font-serif font-black tracking-tighter uppercase block mb-6">
              LLOVERAS<span className="text-[#C5A059]">.</span>
            </a>
            <p className="text-[11px] font-bold uppercase tracking-widest opacity-60 leading-relaxed">
              Peluquería de autor en Igualada. <br/> Rambla de Sant Ferran, 37.
            </p>
          </div>
          
          <div className="text-[11px] font-black uppercase tracking-widest">
            <p className="mb-2">L-V: 9:30 - 19:30</p>
            <p>S: 9:00 - 14:00</p>
          </div>

          <div className="text-[11px] font-black uppercase tracking-widest text-[#C5A059]">
            <a href="tel:+34938031245" className="hover:underline">938 031 245</a>
          </div>
        </div>
        
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#1A1A1A]/10">
          <p className="text-[10px] text-[#1A1A1A]/40 uppercase tracking-widest font-black">
            © 2026 LLOVERAS PERRUQUERS — IGUALADA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Benefits />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <a 
          href="tel:+34938031245"
          className="w-14 h-14 bg-[#c4a484] text-[#1a1a1a] rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <Phone />
        </a>
      </div>
    </div>
  );
}
