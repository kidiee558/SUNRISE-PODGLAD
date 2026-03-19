import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Mail, Heart, Star, ArrowRight, Leaf, Gift, Menu, X, Phone, Facebook, ChevronLeft, ChevronRight } from 'lucide-react';
import { availableProjects, portfolioImages, testimonials, Project, githubImages } from './data';

const FadeIn = ({ children, delay = 0, className = "", key }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    key={key}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Project | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<{title: string, desc: string, price: string, img: string} | null>(null);
  const [visiblePortfolio, setVisiblePortfolio] = useState(8);
  const [allProjectsModalOpen, setAllProjectsModalOpen] = useState(false);
  const [allPortfolioModalOpen, setAllPortfolioModalOpen] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-cream selection:bg-rose selection:text-ink overflow-x-hidden">
      {/* All Projects Modal */}
      <AnimatePresence>
        {allProjectsModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-cream overflow-y-auto overscroll-contain hide-scrollbar"
          >
            <div className="sticky top-0 z-20 bg-cream/95 backdrop-blur-md px-6 py-4 md:py-6 border-b border-taupe/10 flex justify-between items-center">
              <h2 className="text-3xl md:text-5xl font-serif">Wszystkie <span className="italic text-taupe">Projekty</span></h2>
              <button 
                onClick={() => setAllProjectsModalOpen(false)}
                className="p-3 md:p-4 bg-white rounded-full text-ink hover:bg-rose hover:text-white transition-colors shadow-sm"
              >
                <X size={24} />
              </button>
            </div>
            <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {availableProjects.map((project, i) => (
                  <div key={project.id} className="group flex flex-col h-full bg-white rounded-3xl p-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2 gap-4">
                        <h3 className="font-serif text-xl leading-tight">{project.title}</h3>
                        <span className="text-taupe font-medium whitespace-nowrap">{project.price}</span>
                      </div>
                      <p className="text-sm text-ink/70 font-light mb-6 flex-1">{project.description}</p>
                      <button 
                        onClick={() => {
                          setAllProjectsModalOpen(false);
                          setSelectedProduct(project);
                        }}
                        className="w-full bg-blush text-ink py-3 rounded-xl hover:bg-rose hover:text-white transition-colors duration-300 font-medium tracking-wide text-sm"
                      >
                        Zamów teraz
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 text-taupe hover:text-ink transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="font-serif text-3xl mb-2 pr-8">Zamówienie</h3>
              <p className="text-sm text-taupe mb-6 uppercase tracking-widest">{selectedProduct.title}</p>
              
              <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6">
                <img src={selectedProduct.imageUrl} alt={selectedProduct.title} className="w-full h-full object-cover" />
              </div>
              
              <p className="text-ink/80 font-light mb-6 text-sm">
                Aby zamówić ten projekt, skontaktuj się ze mną telefonicznie, przez Facebooka lub zostaw swój numer - oddzwonię!
              </p>
              
              <div className="space-y-4 mb-6">
                <a href="tel:+48123456789" className="flex items-center gap-3 text-ink hover:text-rose transition-colors p-3 bg-blush/30 rounded-xl">
                  <Phone size={20} className="text-rose" /> <span className="font-medium">+48 123 456 789</span>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-ink hover:text-rose transition-colors p-3 bg-blush/30 rounded-xl">
                  <Facebook size={20} className="text-rose" /> <span className="font-medium">Napisz na Messengerze</span>
                </a>
              </div>
              
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Wiadomość wysłana! Skontaktuję się z Tobą wkrótce."); setSelectedProduct(null); }}>
                <input type="text" required placeholder="Twój numer telefonu..." className="w-full bg-cream border border-rose/20 rounded-xl px-4 py-3 focus:outline-none focus:border-rose transition-colors font-light text-sm" />
                <button type="submit" className="w-full bg-ink text-cream py-3 rounded-xl hover:bg-rose transition-colors duration-300 font-medium tracking-wide text-sm">
                  Proszę o kontakt
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-rose/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          
          {/* Desktop Left Menu */}
          <div className="hidden md:flex flex-1 justify-start gap-8 text-xs uppercase tracking-widest font-medium text-taupe">
            <a href="#o-marce" className="hover:text-rose transition-colors">O marce</a>
            <a href="#oferta" className="hover:text-rose transition-colors">Oferta</a>
            <a href="#dostepne" className="hover:text-rose transition-colors">Dostępne</a>
          </div>

          {/* Center Logo */}
          <a href="#home" className="flex flex-col items-center justify-center flex-shrink-0 group">
            <span className="font-serif italic text-4xl text-ink group-hover:text-rose transition-colors">Sunrise</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-taupe mt-1">Naturalne Świece Sojowe</span>
          </a>

          {/* Desktop Right Menu */}
          <div className="hidden md:flex flex-1 justify-end gap-8 text-xs uppercase tracking-widest font-medium text-taupe">
            <a href="#portfolio" className="hover:text-rose transition-colors">Portfolio</a>
            <a href="#opinie" className="hover:text-rose transition-colors">Opinie</a>
            <a href="#kontakt" className="text-ink hover:text-rose transition-colors">Kontakt</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-ink absolute right-6" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-24 left-0 w-full bg-cream border-b border-rose/20 py-6 px-6 flex flex-col gap-6 text-sm uppercase tracking-widest font-medium text-taupe shadow-lg overflow-hidden"
            >
              <a href="#o-marce" onClick={() => setIsMenuOpen(false)}>O marce</a>
              <a href="#oferta" onClick={() => setIsMenuOpen(false)}>Oferta</a>
              <a href="#dostepne" onClick={() => setIsMenuOpen(false)}>Dostępne Projekty</a>
              <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
              <a href="#opinie" onClick={() => setIsMenuOpen(false)}>Opinie</a>
              <a href="#kontakt" className="text-ink" onClick={() => setIsMenuOpen(false)}>Kontakt</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero */}
        <section id="home" className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 max-w-7xl mx-auto">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-20 left-10 w-64 h-64 bg-rose/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-blush/40 rounded-full blur-3xl"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight text-ink">
                Naturalne<br /><span className="italic text-taupe">Świece Sojowe</span>
              </h1>
              <p className="text-lg text-ink/70 font-light mb-8 max-w-md leading-relaxed">
                Ręcznie tworzone z pasją, by otulić Twoje wnętrze ciepłem i wyjątkowym zapachem. 100% naturalne, wegańskie i bezpieczne.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#dostepne" className="bg-ink text-cream px-8 py-4 rounded-full text-center hover:bg-rose transition-colors duration-300 font-medium tracking-wide text-sm">
                  Zobacz dostępne od ręki
                </a>
                <a href="#kontakt" className="border border-ink text-ink px-8 py-4 rounded-full text-center hover:bg-ink hover:text-cream transition-colors duration-300 font-medium tracking-wide text-sm">
                  Zamów personalizowane
                </a>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
                    <img src={githubImages[0]} alt="Świeca sojowa" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
                    <img src={githubImages[1]} alt="Zestaw świec" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-lg">
                    <img src={githubImages[2]} alt="Detale świecy" className="w-full h-full object-cover" />
                  </div>
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg">
                    <img src={githubImages[3]} alt="Kolekcja świec" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-6 rounded-full shadow-xl text-center w-32 h-32 flex flex-col items-center justify-center border border-cream">
                <span className="text-2xl font-serif text-taupe block leading-none">100%</span>
                <span className="text-xs font-medium tracking-widest uppercase text-ink mt-1">Handmade</span>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-blush/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <FadeIn delay={0.1} className="flex flex-col items-center">
                <Leaf className="text-rose mb-4" size={32} strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-2">Naturalny Wosk</h3>
                <p className="text-sm text-ink/70 font-light">Wegański, biodegradowalny i bezpieczny dla zdrowia wosk sojowy.</p>
              </FadeIn>
              <FadeIn delay={0.2} className="flex flex-col items-center">
                <Heart className="text-rose mb-4" size={32} strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-2">Rękodzieło</h3>
                <p className="text-sm text-ink/70 font-light">Każdy bukiet i koszyczek tworzony jest ręcznie z dbałością o detale.</p>
              </FadeIn>
              <FadeIn delay={0.3} className="flex flex-col items-center">
                <Gift className="text-rose mb-4" size={32} strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-2">Wyjątkowy Prezent</h3>
                <p className="text-sm text-ink/70 font-light">Personalizowane kompozycje idealne na każdą wyjątkową okazję.</p>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="o-marce" className="py-24 px-6 relative overflow-hidden bg-cream text-ink">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-rose/10 rounded-l-full blur-3xl -z-10"></div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <FadeIn className="order-2 md:order-1 relative">
              <div className="aspect-[3/4] rounded-t-full overflow-hidden border border-rose/20 relative shadow-xl">
                <img src={githubImages[4]} alt="Tworzenie świec" className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-cream/80 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-full overflow-hidden border-8 border-cream shadow-xl hidden md:block">
                <img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=801" alt="Detale" className="w-full h-full object-cover" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="order-1 md:order-2">
              <span className="uppercase tracking-widest text-xs text-taupe font-semibold mb-4 block">O marce</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Tworzone z <span className="italic text-rose">miłością</span> do detali.</h2>
              <div className="space-y-6 text-ink/70 font-light leading-relaxed text-lg">
                <p>
                  Cześć! Za marką Sunrise stoję ja i moja pasja do tworzenia rzeczy pięknych i naturalnych. Każda świeca, bukiet czy koszyczek, który opuszcza moją pracownię, to efekt wielu godzin precyzyjnej, ręcznej pracy.
                </p>
                <p>
                  Używam wyłącznie certyfikowanego wosku sojowego, naturalnych olejków eterycznych i bawełnianych knotów. Wierzę, że to, czym otaczamy się w domu, ma ogromny wpływ na nasze samopoczucie. Dlatego moje produkty są nie tylko estetyczne, ale też w 100% bezpieczne dla Ciebie i środowiska.
                </p>
              </div>
              <div className="mt-10 pt-10 border-t border-rose/10 flex gap-8">
                <div>
                  <p className="font-serif text-3xl text-rose mb-1">100%</p>
                  <p className="text-xs uppercase tracking-widest text-taupe">Naturalne</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-rose mb-1">Handmade</p>
                  <p className="text-xs uppercase tracking-widest text-taupe">Z pasją</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Full Offer */}
        <section id="oferta" className="py-24 bg-white px-6">
          <div className="max-w-7xl mx-auto">
            <FadeIn className="text-center mb-16">
              <span className="uppercase tracking-widest text-xs text-taupe font-semibold mb-4 block">Co tworzymy</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Nasza <span className="italic">Oferta</span></h2>
              <p className="text-ink/70 max-w-2xl mx-auto font-light">Wybierz spośród naszych starannie zaprojektowanych kompozycji lub zamów projekt spersonalizowany.</p>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {[
                { 
                  title: "Bukiety Świecowe", 
                  desc: "Piękne kompozycje kwiatowe wykonane w całości z wosku sojowego. Idealne na prezent ślubny, urodziny czy Dzień Matki.", 
                  price: "od 149 zł",
                  img: githubImages[5]
                },
                { 
                  title: "Koszyczki Prezentowe", 
                  desc: "Zestawy pełne relaksu. Zawierają świece, woski zapachowe i naturalne dodatki, pięknie zapakowane w plecione koszyczki.", 
                  price: "od 189 zł",
                  img: githubImages[6]
                },
                { 
                  title: "Świece Klasyczne", 
                  desc: "Minimalistyczne świece w szkle oraz unikalne formy rzeźbiarskie, które stanowią piękną dekorację każdego wnętrza.", 
                  price: "od 49 zł",
                  img: githubImages[7]
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1} className="bg-cream rounded-3xl border border-rose/10 hover:border-rose/30 transition-all duration-500 flex flex-col overflow-hidden group hover:shadow-xl hover:-translate-y-1">
                  <div className="aspect-[4/3] w-full overflow-hidden relative">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-8 flex flex-col flex-1 bg-white">
                    <h3 className="font-serif text-2xl mb-3 text-ink">{item.title}</h3>
                    <p className="text-sm text-ink/70 font-light mb-8 flex-1 leading-relaxed">{item.desc}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-cream">
                      <span className="text-taupe font-medium text-sm uppercase tracking-widest">{item.price}</span>
                      <button 
                        onClick={() => setSelectedOffer(item)}
                        className="text-xs font-medium uppercase tracking-widest text-ink hover:text-rose transition-colors flex items-center gap-1 group/btn"
                      >
                        Dowiedz się więcej <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { 
                  title: "Podziękowania dla gości", 
                  desc: "Personalizowane mini-świece z dedykowaną etykietą. Piękny i pachnący upominek dla gości weselnych, komunijnych czy na chrzest.", 
                  price: "Wycena indywidualna",
                  img: githubImages[8]
                },
                { 
                  title: "Cyfry z wosku sojowego", 
                  desc: "Ręcznie zalewane cyfry (np. 18, 30, 50) z zatopionymi suszonymi kwiatami. Wyjątkowy dodatek do prezentu urodzinowego lub rocznicowego.", 
                  price: "od 89 zł",
                  img: githubImages[9]
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={0.4 + (i * 0.1)} className="bg-blush/40 rounded-3xl border border-rose/10 hover:border-rose/30 transition-all duration-500 flex flex-col overflow-hidden group hover:shadow-xl hover:-translate-y-1">
                  <div className="aspect-[4/3] w-full overflow-hidden relative">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-8 flex flex-col flex-1 bg-white">
                    <h3 className="font-serif text-2xl mb-3 text-ink">{item.title}</h3>
                    <p className="text-sm text-ink/70 font-light mb-8 flex-1 leading-relaxed">{item.desc}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-cream">
                      <span className="text-taupe font-medium text-sm uppercase tracking-widest">{item.price}</span>
                      <button 
                        onClick={() => setSelectedOffer(item)}
                        className="text-xs font-medium uppercase tracking-widest text-ink hover:text-rose transition-colors flex items-center gap-1 group/btn"
                      >
                        Dowiedz się więcej <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Available Projects (Dynamic) */}
        <section id="dostepne" className="py-24 bg-cream relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-12">
            <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="uppercase tracking-widest text-xs text-taupe font-semibold mb-4 block">Sklep</span>
                <h2 className="text-4xl md:text-5xl font-serif">Dostępne <span className="italic">od ręki</span></h2>
              </div>
              <p className="text-ink/70 font-light max-w-md hidden md:block">Te wyjątkowe projekty czekają na nowy dom. Możesz je zamówić od razu, bez czasu oczekiwania na realizację.</p>
            </FadeIn>
          </div>

          <div className="w-full px-0 md:px-8 lg:px-12 relative">
            <div 
              ref={sliderRef}
              className="flex md:grid md:grid-cols-2 lg:grid-cols-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none hide-scrollbar gap-4 md:gap-8 pb-2 md:pb-8 px-6 md:px-0 mb-2 md:mb-4"
            >
              {availableProjects.map((project, i) => (
                <React.Fragment key={project.id}>
                  <FadeIn delay={i * 0.1} className="w-[85vw] sm:w-[350px] md:w-auto snap-start group flex flex-col h-full bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition-shadow shrink-0 md:shrink">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 relative">
                      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-3 gap-2">
                        <h3 className="font-serif text-2xl leading-tight text-ink">{project.title}</h3>
                        <span className="text-taupe font-medium whitespace-nowrap text-lg">{project.price}</span>
                      </div>
                      <p className="text-sm text-ink/70 font-light mb-6 flex-1 line-clamp-3 leading-relaxed">{project.description}</p>
                      <button 
                        onClick={() => setSelectedProduct(project)}
                        className="w-full bg-blush text-ink py-3.5 rounded-xl hover:bg-rose hover:text-white transition-colors duration-300 font-medium tracking-wide text-sm mt-auto"
                      >
                        Zamów teraz
                      </button>
                    </div>
                  </FadeIn>
                </React.Fragment>
              ))}
            </div>

            {/* Mobile Arrows */}
            <div className="flex justify-center gap-4 mt-0 mb-8 md:hidden">
              <button onClick={() => scrollSlider('left')} className="w-12 h-12 rounded-full border border-rose/30 flex items-center justify-center text-ink hover:bg-rose hover:text-white transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={() => scrollSlider('right')} className="w-12 h-12 rounded-full border border-rose/30 flex items-center justify-center text-ink hover:bg-rose hover:text-white transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 text-center mt-4">
            <button 
              onClick={() => setAllProjectsModalOpen(true)}
              className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 rounded-full hover:bg-rose transition-colors duration-300 font-medium tracking-wide text-sm"
            >
              Zobacz wszystkie dostępne <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* Testimonials Slider (Realizations + Opinions) */}
        <section id="opinie" className="py-24 bg-blush/30 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn className="text-center mb-16">
              <span className="uppercase tracking-widest text-xs text-taupe font-semibold mb-4 block">Wasze historie</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Zrealizowane <span className="italic">Projekty</span></h2>
              <p className="text-ink/70 max-w-2xl mx-auto font-light">Zobacz, co stworzyliśmy wspólnie z naszymi klientkami i przeczytaj ich opinie.</p>
            </FadeIn>
          </div>

          <div className="relative w-full mask-edges pb-8">
            <div className="flex w-max animate-marquee">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div key={`${t.id}-${i}`} className="w-[65vw] sm:w-[280px] md:w-[600px] mx-2 md:mx-4 bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row flex-shrink-0">
                  <div className="md:w-2/5 aspect-[4/3] md:aspect-auto">
                    <img src={t.imageUrl} alt={t.projectDescription} className="w-full h-full object-cover" />
                  </div>
                  <div className="md:w-3/5 p-5 md:p-10 flex flex-col justify-center">
                    <div className="flex gap-1 mb-3 md:mb-4 text-rose">
                      {[...Array(5)].map((_, j) => <Star key={j} size={14} className="md:w-4 md:h-4" fill="currentColor" />)}
                    </div>
                    <h4 className="font-serif text-lg md:text-xl mb-2">{t.projectDescription}</h4>
                    <p className="text-ink/80 font-light mb-4 md:mb-6 italic text-xs md:text-base leading-relaxed">"{t.opinion}"</p>
                    <p className="font-serif font-medium text-base md:text-lg text-taupe">— {t.clientName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Masonry Portfolio */}
        <section id="portfolio" className="py-24 bg-white px-6">
          <div className="max-w-7xl mx-auto">
            <FadeIn className="text-center mb-16">
              <span className="uppercase tracking-widest text-xs text-taupe font-semibold mb-4 block">Portfolio (+50 projektów)</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Galeria <span className="italic">Inspiracji</span></h2>
              <p className="text-ink/70 max-w-2xl mx-auto font-light">Każdy projekt jest unikalny. Zobacz wybrane realizacje, które opuściły naszą pracownię.</p>
            </FadeIn>

            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {portfolioImages.slice(0, visiblePortfolio).map((img, i) => (
                <React.Fragment key={i}>
                  <FadeIn delay={(i % 4) * 0.1} className="break-inside-avoid">
                    <div className="rounded-2xl overflow-hidden relative group cursor-pointer">
                      <img src={img} alt={`Realizacja ${i + 1}`} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <Heart className="text-white" size={32} />
                      </div>
                    </div>
                  </FadeIn>
                </React.Fragment>
              ))}
            </div>

            {visiblePortfolio < portfolioImages.length ? (
              <div className="mt-12 text-center">
                <button 
                  onClick={() => setVisiblePortfolio(portfolioImages.length)}
                  className="inline-flex items-center gap-2 bg-cream border border-rose/30 text-ink px-8 py-4 rounded-full hover:bg-blush transition-colors duration-300 font-medium tracking-wide text-sm"
                >
                  Rozwiń
                </button>
              </div>
            ) : (
              <div className="mt-12 text-center flex flex-col sm:flex-row justify-center items-center gap-4">
                <button 
                  onClick={() => setVisiblePortfolio(8)}
                  className="inline-flex items-center gap-2 bg-cream border border-rose/30 text-ink px-8 py-4 rounded-full hover:bg-blush transition-colors duration-300 font-medium tracking-wide text-sm"
                >
                  Zwiń
                </button>
                <button 
                  onClick={() => setAllPortfolioModalOpen(true)}
                  className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 rounded-full hover:bg-rose transition-colors duration-300 font-medium tracking-wide text-sm"
                >
                  Zobacz wszystkie realizacje <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Contact */}
        <section id="kontakt" className="py-24 bg-blush px-6">
          <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <span className="uppercase tracking-widest text-xs text-taupe font-semibold mb-4 block">Kontakt</span>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Stwórzmy coś <span className="italic">wyjątkowego</span></h2>
              <p className="text-ink/70 font-light mb-10 leading-relaxed">Szukasz czegoś wyjątkowego? Chcesz dopasować kolory bukietu, stworzyć unikalny koszyczek prezentowy lub zamówić podziękowania dla gości? Napisz lub zadzwoń!</p>
              
              <div className="space-y-6 mb-8">
                <a href="tel:+48123456789" className="flex items-center gap-4 text-ink hover:text-rose transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center group-hover:bg-rose group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-taupe mb-1">Zadzwoń do nas</p>
                    <p className="font-serif text-xl">+48 123 456 789</p>
                  </div>
                </a>
                <a href="mailto:kontakt@sunrisecandles.pl" className="flex items-center gap-4 text-ink hover:text-rose transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center group-hover:bg-rose group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-taupe mb-1">Napisz maila</p>
                    <p className="font-serif text-xl">kontakt@sunrisecandles.pl</p>
                  </div>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-ink hover:text-rose transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-cream flex items-center justify-center group-hover:bg-rose group-hover:text-white transition-colors">
                    <Facebook size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-taupe mb-1">Odwiedź nasz profil</p>
                    <p className="font-serif text-xl">Sunrise na Facebooku</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="md:w-1/2 bg-cream p-10 md:p-16">
              <h3 className="font-serif text-2xl mb-8">Formularz kontaktowy</h3>
              <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert("Wiadomość wysłana!"); }}>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-taupe mb-2">Imię i nazwisko</label>
                  <input type="text" required className="w-full bg-transparent border-b border-rose/30 py-2 focus:outline-none focus:border-rose transition-colors font-light" placeholder="Twoje imię..." />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-taupe mb-2">Adres Email lub Telefon</label>
                  <input type="text" required className="w-full bg-transparent border-b border-rose/30 py-2 focus:outline-none focus:border-rose transition-colors font-light" placeholder="Jak mamy się skontaktować?" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-taupe mb-2">Wiadomość / Pomysł</label>
                  <textarea rows={4} required className="w-full bg-transparent border-b border-rose/30 py-2 focus:outline-none focus:border-rose transition-colors font-light resize-none" placeholder="Opisz swój wymarzony projekt..."></textarea>
                </div>
                <button type="submit" className="w-full bg-ink text-cream py-4 rounded-full hover:bg-rose transition-colors duration-300 font-medium tracking-wide text-sm">
                  Wyślij zapytanie
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Offer Details Modal */}
      <AnimatePresence>
        {selectedOffer && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOffer(null)}
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain hide-scrollbar shadow-2xl"
            >
              <button 
                onClick={() => setSelectedOffer(null)}
                className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-rose hover:text-white transition-colors z-10"
              >
                <X size={20} />
              </button>
              
              <div className="h-64 sm:h-80 w-full relative">
                <img src={selectedOffer.img} alt={selectedOffer.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="font-serif text-3xl text-ink">{selectedOffer.title}</h3>
                  <span className="text-taupe font-medium whitespace-nowrap text-lg">{selectedOffer.price}</span>
                </div>
                <p className="text-ink/70 font-light mb-8 leading-relaxed">{selectedOffer.desc}</p>
                
                <div className="bg-cream p-6 rounded-2xl mb-8">
                  <h4 className="font-medium text-ink mb-2">Jak zamówić?</h4>
                  <p className="text-sm text-ink/70 font-light">
                    Każdy projekt z tej kategorii jest wyceniany indywidualnie w zależności od wielkości, użytych materiałów i stopnia personalizacji. Skontaktuj się z nami, aby omówić szczegóły.
                  </p>
                </div>

                <a 
                  href="#kontakt"
                  onClick={() => setSelectedOffer(null)}
                  className="w-full block text-center bg-ink text-cream py-4 rounded-xl hover:bg-rose transition-colors duration-300 font-medium tracking-wide"
                >
                  Przejdź do kontaktu
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* All Portfolio Modal */}
      <AnimatePresence>
        {allPortfolioModalOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAllPortfolioModalOpen(false)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative bg-cream rounded-3xl w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-rose/10 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                <h3 className="font-serif text-2xl text-ink">Wszystkie Realizacje</h3>
                <button 
                  onClick={() => setAllPortfolioModalOpen(false)}
                  className="p-2 hover:bg-rose/20 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto flex-1 overscroll-contain hide-scrollbar">
                <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
                  {portfolioImages.map((img, i) => (
                    <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <img src={img} alt={`Realizacja ${i + 1}`} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-ink text-cream py-16 px-6 text-center">
        <h2 className="font-serif italic text-4xl mb-2">Sunrise</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] text-taupe mb-8">Naturalne Świece Sojowe</p>
        <p className="text-cream/60 font-light text-sm mb-8 max-w-md mx-auto">Rękodzieło tworzone z miłością. Rozświetlamy wnętrza naturalnym blaskiem i zapachem.</p>
        <div className="flex justify-center gap-6 mb-12">
          <a href="#" className="text-cream/60 hover:text-rose transition-colors"><Instagram size={24} /></a>
          <a href="#" className="text-cream/60 hover:text-rose transition-colors"><Facebook size={24} /></a>
          <a href="mailto:kontakt@sunrisecandles.pl" className="text-cream/60 hover:text-rose transition-colors"><Mail size={24} /></a>
        </div>
        <p className="text-cream/40 text-xs tracking-widest uppercase">&copy; 2026 Sunrise. Wszelkie prawa zastrzeżone.</p>
      </footer>
    </div>
  );
}
