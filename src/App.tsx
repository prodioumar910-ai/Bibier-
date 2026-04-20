import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { PhoneCall, MapPin, Instagram, Facebook, Palette, Truck, Scissors, Ruler, MessageSquare, ArrowRight } from 'lucide-react';

export default function App() {
  const customEase = [0.76, 0, 0.24, 1];

  // Parallax setup for general scroll
  const { scrollYProgress } = useScroll();
  const yParallaxFast = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const yParallaxSlow = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div className="font-sans antialiased text-[#0a0a0a] selection:bg-[#c9a84c] selection:text-white bg-white">
      {/* SECTION 1 - Hero */}
      <section className="relative h-screen w-full bg-white p-4 sm:p-6 lg:p-8 flex flex-col justify-center overflow-hidden">
        {/* Frame mimicking an editorial fashion page */}
        <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl flex items-center justify-center bg-black">
          {/* Background Video */}
          <div className="absolute inset-0 w-full h-full z-0">
            <motion.video
              autoPlay
              muted
              loop
              playsInline
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: customEase }}
              className="w-full h-full object-cover opacity-80"
              poster="https://images.unsplash.com/photo-1583391733958-d25e07fac044?q=80&w=2000&auto=format&fit=crop"
            >
              <source src="https://static.vecteezy.com/system/resources/previews/001/829/490/mp4/abstract-fluid-art-background-video.mp4" type="video/mp4" />
            </motion.video>
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          <div className="z-10 flex flex-col items-center w-full max-w-7xl px-6">
            <motion.div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: customEase, delay: 0.2 }}
                className="font-display text-7xl md:text-[9rem] font-medium tracking-wide mb-2 text-white text-center leading-none"
              >
                Bibier
              </motion.h1>
            </motion.div>
            <div className="flex items-center gap-6 mb-12 overflow-hidden py-2">
              <div className="w-12 h-[1px] bg-[#c9a84c] hidden md:block"></div>
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: customEase, delay: 0.5 }}
                className="text-lg md:text-xl font-light text-[#f5f5f5] tracking-[0.3em] uppercase text-center"
              >
                L'Afrique se porte autrement
              </motion.p>
              <div className="w-12 h-[1px] bg-[#c9a84c] hidden md:block"></div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: customEase }}
              className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mt-4"
            >
              <a
                href="#gallery"
                className="px-10 py-5 border border-white text-white text-sm font-semibold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 text-center rounded-none"
              >
                Voir nos créations
              </a>
              <a
                href="#process"
                className="px-10 py-5 bg-white text-black border border-white text-sm font-semibold tracking-widest uppercase hover:bg-[#c9a84c] hover:border-[#c9a84c] hover:text-white transition-all duration-500 text-center rounded-none"
              >
                Commander 
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 - About (White Minimal Editorial) */}
      <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden bg-pattern-dots bg-opacity-10">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f9f9f9] -z-10 shadow-[-10px_0_30px_rgba(0,0,0,0.02)]"></div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-2 md:order-1 space-y-8">
            <motion.div className="overflow-hidden">
               <motion.h2 
                 initial={{ y: "100%" }}
                 whileInView={{ y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 1, ease: customEase }}
                 className="font-display text-5xl md:text-7xl font-semibold text-black uppercase tracking-tight"
               >
                 Qui est<br/><span className="italic text-[#c9a84c]">Bibier</span> ?
               </motion.h2>
            </motion.div>
            
            <motion.div 
               initial={{ width: 0 }}
               whileInView={{ width: "100%" }}
               viewport={{ once: true }}
               transition={{ duration: 1, delay: 0.3, ease: customEase }}
               className="h-[1px] bg-black max-w-[200px]"
            ></motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.4, ease: customEase }}
              className="space-y-6 text-[#444] font-light leading-relaxed text-lg"
            >
              <p>
                Styliste passionné et visionnaire, Bibier célèbre la richesse des textiles africains à travers un prisme contemporain. Chaque création est un pont entre l'héritage d'un continent et l'esthétique fashion internationale.
              </p>
              <p>
                Loin des clichés, la maison de couture Bibier redéfinit le vêtement sur-mesure. Des coupes audacieuses, des tissus minutieusement sélectionnés (Wax, Bazin, Kente, Bogolan) et une confection irréprochable pour une allure résolument moderne.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0 0 0 0)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: customEase }}
            className="order-1 md:order-2 relative"
          >
            {/* Elegant framing */}
            <div className="absolute -inset-4 border border-[#e0e0e0] -rotate-2 z-0 hidden md:block translate-y-6"></div>
            <div className="relative z-10 overflow-hidden rounded-sm bg-black aspect-[3/4] group">
              <motion.img
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, ease: customEase }}
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1600&auto=format&fit=crop"
                alt="Bibier Styliste"
                className="w-full h-full object-cover filter contrast-[1.1] transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            {/* Authentic cultural touch overlay */}
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-[#c9a84c] rounded-full mix-blend-multiply blur-2xl opacity-40 z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - Gallery (High contrast Black bg) */}
      <section id="gallery" className="py-24 md:py-32 bg-[#050505] overflow-hidden gallery-container relative">
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 mb-20 text-center z-20 relative">
          <motion.div className="overflow-hidden inline-block">
             <motion.h2 
               initial={{ y: "100%" }}
               whileInView={{ y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1, ease: customEase }}
               className="font-display text-5xl md:text-6xl font-medium text-white italic tracking-wide"
             >
               Nos Créations
             </motion.h2>
          </motion.div>
          <div className="flex justify-center mt-6">
             <div className="w-24 h-[1px] bg-[#c9a84c]"></div>
          </div>
        </div>

        {/* Top Row (Scrolls Left) */}
        <div className="mb-12 w-full hover:pause-animation">
          <div className="animate-scroll-left gap-8 px-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-8">
                {[
                  { title: "Robe Majesté", cat: "Moderne", url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" },
                  { title: "Ensemble Bogolan", cat: "Traditionnel", url: "https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=800&auto=format&fit=crop" },
                  { title: "Veste Urbaine", cat: "Fusion", url: "https://images.unsplash.com/photo-1616421558231-c4a01c40f5a7?q=80&w=800&auto=format&fit=crop" },
                  { title: "Costume Kente", cat: "Traditionnel", url: "https://images.unsplash.com/photo-1583391733958-d25e07fac044?q=80&w=800&auto=format&fit=crop" },
                ].map((art, idx) => (
                  <div key={idx} className="relative group w-[280px] md:w-[400px] aspect-[3/4] rounded-sm overflow-hidden cursor-pointer flex-shrink-0 bg-[#0a0a0a] border border-[#222]">
                    <img 
                      src={art.url} 
                      alt={art.title} 
                      className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 filter hover:contrast-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <span className="text-[#c9a84c] text-xs font-semibold tracking-[0.2em] uppercase mb-3">{art.cat}</span>
                      <h3 className="text-white font-display text-3xl font-medium">{art.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row (Scrolls Right) */}
        <div className="w-full hover:pause-animation">
          <div className="animate-scroll-right gap-8 px-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-8">
                 {[
                  { title: "Robe Soirée Wax", cat: "Fusion", url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop" },
                  { title: "Tenue Cérémonie", cat: "Traditionnel", url: "https://images.unsplash.com/photo-1550614000-4b95dcb5fec5?q=80&w=800&auto=format&fit=crop" },
                  { title: "Collection Été", cat: "Moderne", url: "https://images.unsplash.com/photo-1552874869-5c39ec9288dc?q=80&w=800&auto=format&fit=crop" },
                  { title: "Esprit Nomade", cat: "Fusion", url: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop" },
                ].map((art, idx) => (
                  <div key={idx} className="relative group w-[280px] md:w-[400px] aspect-[3/4] rounded-sm overflow-hidden cursor-pointer flex-shrink-0 bg-[#0a0a0a] border border-[#222]">
                    <img 
                      src={art.url} 
                      alt={art.title} 
                      className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 filter hover:contrast-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <span className="text-[#c9a84c] text-xs font-semibold tracking-[0.2em] uppercase mb-3">{art.cat}</span>
                      <h3 className="text-white font-display text-3xl font-medium">{art.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 - Process (High Contrast White) */}
      <section id="process" className="py-24 md:py-32 bg-[#ffffff] border-y border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1, ease: customEase }}
             className="text-center mb-24"
          >
            <h2 className="font-display text-5xl md:text-6xl font-semibold text-black mb-6 uppercase tracking-tight">Comment ça se passe ?</h2>
            <div className="w-16 h-[2px] bg-black mx-auto mb-6"></div>
            <p className="text-[#555] font-light max-w-xl mx-auto text-lg">Votre vêtement sur-mesure, étape par étape. Une expérience d'artisanat pure et personnalisée.</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row justify-between relative mb-24 md:px-8">
            {/* Elegant Line connecting steps */}
            <div className="hidden lg:block absolute top-[50%] -translate-y-1/2 left-[10%] right-[10%] h-[1px] bg-[#e0e0e0] z-0"></div>
            
            {[
              { icon: <PhoneCall strokeWidth={1.5} size={28} />, title: "Contact", desc: "Échange sur vos besoins" },
              { icon: <Ruler strokeWidth={1.5} size={28} />, title: "Mesures", desc: "Prise méticuleuse" },
              { icon: <Palette strokeWidth={1.5} size={28} />, title: "Design", desc: "Sélection des étoffes" },
              { icon: <Scissors strokeWidth={1.5} size={28} />, title: "Confection", desc: "Création à l'atelier" },
              { icon: <Truck strokeWidth={1.5} size={28} />, title: "Livraison", desc: "Essayage & remise" }
            ].map((step, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: customEase }}
                key={index} 
                className="relative z-10 flex flex-row lg:flex-col items-center gap-6 lg:gap-6 text-left lg:text-center p-4 lg:p-0 mb-8 lg:mb-0 lg:w-1/5 group"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-white rounded-full flex items-center justify-center border border-[#e0e0e0] text-black bg-white shadow-xl transition-all duration-500 group-hover:border-black group-hover:bg-black group-hover:text-white relative">
                  {step.icon}
                  <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full border border-black bg-white text-black font-semibold flex items-center justify-center text-sm z-20 group-hover:bg-[#c9a84c] group-hover:text-white group-hover:border-[#c9a84c] transition-colors">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-display font-semibold text-black uppercase">{step.title}</h3>
                  <p className="text-sm text-[#666] font-light mt-2 lg:mx-auto max-w-[150px]">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: customEase }}
            className="flex justify-center"
          >
            <a 
              href="tel:+33123456789" 
              className="flex items-center gap-4 px-12 py-5 bg-black text-white font-medium hover:bg-[#c9a84c] transition-all duration-500 text-sm tracking-[0.2em] uppercase rounded-sm"
            >
              <PhoneCall size={18} />
              <span>Appelez-moi</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 - Testimonials (Black borders on white) */}
      <section className="py-24 md:py-32 bg-[#f9f9f9] relative overflow-hidden bg-pattern-dots bg-opacity-30">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20 flex flex-col items-center">
            <motion.div className="overflow-hidden">
               <motion.h2 
                 initial={{ y: "100%" }}
                 whileInView={{ y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1, ease: customEase }}
                 className="font-display text-5xl md:text-6xl font-semibold text-black tracking-tight"
               >
                 Ce qu'ils disent.
               </motion.h2>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Aïssatou T.", city: "Paris", text: "Ma tenue de mariage cousue par Bibier était tout simplement époustouflante. Un mariage parfait entre le wax de ma mère et une coupe très moderne.", avatar: "AT" },
              { name: "Marc D.", city: "Lyon", text: "Le costume en pagne tissé fait sur-mesure attire tous les regards. L'attention aux détails est incroyable. Merci pour ce beau travail.", avatar: "MD" },
              { name: "Chloé S.", city: "Bordeaux", text: "Je cherchais une robe unique pour une soirée de gala. Bibier a su comprendre mon style et y apporter cette touche culturelle élégante.", avatar: "CS" }
            ].map((testi, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: customEase }}
                className="bg-white border-2 border-black p-10 relative group hover:-translate-y-2 transition-transform duration-500 rounded-sm"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-8 h-8 border-l-2 border-b-2 border-black bg-[#c9a84c]/10"></div>

                <div className="flex text-[#c9a84c] mb-8 text-2xl gap-1">
                  ★★★★★
                </div>
                <p className="text-black font-serif italic text-xl leading-relaxed mb-10">"{testi.text}"</p>
                <div className="flex items-center gap-4 mt-auto border-t-2 border-[#eee] pt-6">
                  <div className="w-12 h-12 bg-black flex items-center justify-center rounded-full text-white font-display text-lg">
                    {testi.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-black uppercase tracking-wider text-sm">{testi.name}</div>
                    <div className="text-xs text-[#888] uppercase tracking-widest mt-1">{testi.city}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 - Location & Footer */}
      <section className="pt-24 md:pt-32 bg-[#000000] flex flex-col relative text-white">
        <div className="max-w-7xl mx-auto px-6 w-full flex-grow mb-20">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: customEase }}
                  className="font-display text-5xl md:text-7xl font-semibold text-white mb-4 leading-none"
                >
                  L'Atelier.
                </motion.h2>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-[#a0a0a0] flex flex-col gap-2"
                >
                  <p className="font-light tracking-wider uppercase text-sm">Sur rendez-vous uniquement</p>
                  <p className="flex items-center gap-2 font-display text-2xl mt-2 text-[#c9a84c]">
                     12 Avenue Montaigne, Paris
                  </p>
                </motion.div>
              </div>
              
              <motion.a 
                 href="https://maps.google.com/maps?daddr=48.8664188,2.301389" 
                 target="_blank" 
                 rel="noreferrer"
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1, ease: customEase }}
                 className="flex items-center gap-2 border-b border-[#c9a84c] pb-1 hover:text-[#c9a84c] transition-colors uppercase tracking-widest text-sm font-semibold"
              >
                M'y rendre <ArrowRight size={16} />
              </motion.a>
            </div>

            <motion.div 
               initial={{ clipPath: "scaleY(0)" }}
               whileInView={{ clipPath: "scaleY(1)" }}
               viewport={{ once: true }}
               transition={{ duration: 1.2, ease: customEase }}
               style={{ transformOrigin: "bottom" }}
               className="w-full h-80 md:h-[500px] bg-[#161616] overflow-hidden relative group rounded-sm"
            >
              {/* Dark mode Google Maps */}
              <iframe
                title="Atelier Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.1687009405625!2d2.3013890156742918!3d48.86641887928828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fccbc2a18ad%3A0xc6ad54f9aebbd2c3!2zQXYuIE1vbnRhaWduZSwgNzUwMDggUGFyaXMsIEZyYW5jZQ!5e0!3m2!1sen!2sus!4v1689000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.5)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-transform duration-1000 group-hover:scale-[1.03]"
              ></iframe>
            </motion.div>
        </div>

        {/* Thick line separator */}
        <div className="w-full h-[1px] bg-[#333]"></div>

        {/* Footer */}
        <footer className="w-full py-12 bg-black">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="font-display text-3xl font-semibold mb-2">Bibier</h3>
              <p className="text-[#666] text-xs uppercase tracking-[0.2em]">Styliste Mode Africaine & Moderne</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex gap-8 text-[#fff]">
                <a href="#" className="hover:text-[#c9a84c] transition-colors" aria-label="Instagram">
                  <Instagram size={24} strokeWidth={1.5} />
                </a>
                <a href="#" className="hover:text-[#c9a84c] transition-colors" aria-label="Facebook">
                  <Facebook size={24} strokeWidth={1.5} />
                </a>
                <a href="#" className="hover:text-[#c9a84c] transition-colors" aria-label="WhatsApp">
                  <MessageSquare size={24} strokeWidth={1.5} />
                </a>
              </div>
              <p className="text-[#444] font-light text-xs">© {new Date().getFullYear()} BIBIER. TOUS DROITS RÉSERVÉS.</p>
            </div>
          </div>
        </footer>
      </section>

    </div>
  );
}
