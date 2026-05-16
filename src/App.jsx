import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, ShieldCheck, MapPin, MousePointer2, X } from 'lucide-react';
import montrealHero from './assets/hero-v3.jpg';

gsap.registerPlugin(ScrollTrigger);

// --- Composants UI ---

const Navbar = ({ onOpenModal }) => {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'bg-background/80 backdrop-blur-xl border border-primary/10 text-primary', targets: navRef.current },
        onEnter: () => gsap.to(navRef.current, { color: '#2E4036', backgroundColor: 'rgba(242, 240, 233, 0.8)' }),
        onLeaveBack: () => gsap.to(navRef.current, { color: '#F2F0E9', backgroundColor: 'transparent', border: 'none' })
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav ref={navRef} className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 rounded-[2rem] md:rounded-[3rem] px-4 md:px-8 py-3 md:py-4 flex items-center justify-between gap-4 md:gap-12 w-[95%] md:w-auto max-w-5xl text-background transition-all duration-300">
      <div className="font-outfit font-bold text-lg md:text-xl tracking-tight">LivrExpress</div>
      <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
        <a href="#features" className="hover:-translate-y-[1px] transition-transform">Système</a>
        <a href="#philosophie" className="hover:-translate-y-[1px] transition-transform">Philosophie</a>
        <a href="#protocole" className="hover:-translate-y-[1px] transition-transform">Protocole</a>
      </div>
      <button onClick={onOpenModal} className="btn-magnetic group relative overflow-hidden bg-accent text-background px-4 md:px-6 py-2 rounded-full font-sans font-semibold text-xs md:text-sm whitespace-nowrap">
        <span className="relative z-10">Demander un devis</span>
        <div className="absolute inset-0 bg-dark translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
      </button>
    </nav>
  );
};

const Hero = ({ onOpenModal }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full flex flex-col justify-end p-8 md:p-16 overflow-hidden rounded-b-[3rem]">
      <div className="absolute inset-0 z-0">
        <img
          src={montrealHero}
          alt="Hero Background"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-5xl">
        <h1 className="flex flex-col text-background">
          <span className="hero-elem font-outfit font-bold text-4xl md:text-6xl tracking-tight mb-2">LivrExpress est le</span>
          <span className="hero-elem font-serif italic text-7xl md:text-[11rem] leading-[0.8] mb-12 text-accent">Mouvement.</span>
        </h1>
        <div className="hero-elem flex gap-4 items-center">
          <button onClick={onOpenModal} className="btn-magnetic group relative overflow-hidden bg-accent text-background px-8 md:px-10 py-4 md:py-5 rounded-[3rem] font-sans font-bold text-base md:text-lg flex items-center gap-3 shadow-lg shadow-accent/20">
            <span className="relative z-10">Demander un devis</span>
            <ArrowRight className="relative z-10 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-dark translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

const Card1Melangeur = () => {
  const [cards, setCards] = useState(['Déploiement Immédiat', 'En Transit Rapide', 'Livré à Destination']);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-[400px]">
      <h3 className="font-outfit font-bold text-2xl text-primary mb-2">Livraison Rapide</h3>
      <p className="font-sans text-dark/70 text-sm mb-8">Synchronisation parfaite des flux logistiques en temps réel.</p>

      <div className="relative flex-1 flex flex-col items-center justify-center">
        {cards.map((text, i) => {
          const isTop = i === 0;
          return (
            <div
              key={text}
              className={`absolute w-full p-4 rounded-2xl border transition-all duration-700 font-mono text-sm flex items-center gap-3 ${isTop ? 'bg-primary text-background border-primary z-30 scale-100 opacity-100 translate-y-0' :
                i === 1 ? 'bg-background text-primary border-primary/20 z-20 scale-95 opacity-60 -translate-y-6' :
                  'bg-background text-primary border-primary/10 z-10 scale-90 opacity-30 -translate-y-12'
                }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              <div className={`w-2 h-2 rounded-full ${isTop ? 'bg-accent animate-pulse' : 'bg-primary/30'}`}></div>
              {text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Card2Typewriter = () => {
  const [text, setText] = useState('');
  const fullText = "Système opérationnel. Qualité de service maintenue. Protocoles de courtoisie actifs.";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(prev => prev + fullText.charAt(index));
        setIndex(index + 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText('');
        setIndex(0);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  return (
    <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-[400px]">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-outfit font-bold text-2xl text-primary">Service Professionnel</h3>
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="font-mono text-xs text-primary/70">Flux en Direct</span>
        </div>
      </div>
      <p className="font-sans text-dark/70 text-sm mb-8">Un suivi méticuleux par des équipes expertes.</p>

      <div className="bg-dark text-background rounded-2xl p-6 flex-1 font-mono text-sm leading-relaxed overflow-hidden relative">
        <div className="opacity-50 text-xs mb-4">{'// Télémétrie LivrExpress'}</div>
        <p>
          {text}
          <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse"></span>
        </p>
      </div>
    </div>
  );
};

const Card3Planner = () => {
  const [activeDay, setActiveDay] = useState(2);
  const cursorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

      tl.set(cursorRef.current, { x: 50, y: 150, opacity: 0, scale: 1 })
        .to(cursorRef.current, { opacity: 1, duration: 0.3 })
        .to(cursorRef.current, { x: 140, y: 60, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, onComplete: () => setActiveDay(3) })
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { x: 220, y: 180, duration: 1, ease: "power2.inOut", delay: 0.5 })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 });

    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-sm flex flex-col h-[400px] relative">
      <h3 className="font-outfit font-bold text-2xl text-primary mb-2">Disponible 24/24</h3>
      <p className="font-sans text-dark/70 text-sm mb-8">Une couverture totale, sans interruption, à toute heure.</p>

      <div className="flex-1 border border-primary/10 rounded-2xl p-4 relative overflow-hidden">
        <div className="grid grid-cols-7 gap-1 h-12 mb-4">
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
            <div key={i} className={`flex items-center justify-center font-mono text-xs rounded-lg transition-colors ${i === activeDay ? 'bg-accent text-background' : 'bg-primary/5 text-primary/50'}`}>
              {d}
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-12">
          <button className="bg-primary text-background px-4 py-2 rounded-xl font-mono text-xs hover:bg-primary/90 transition-colors">Sauvegarder</button>
        </div>

        <div ref={cursorRef} className="absolute top-0 left-0 z-50 pointer-events-none text-dark drop-shadow-md">
          <MousePointer2 className="w-6 h-6 fill-background" />
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card1Melangeur />
        <Card2Typewriter />
        <Card3Planner />
      </div>
    </section>
  );
};

const Philosophie = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-line', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophie" ref={sectionRef} className="relative py-40 px-8 md:px-16 bg-dark text-background rounded-[3rem] overflow-hidden my-8 mx-4 md:mx-8">
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000&auto=format&fit=crop"
          alt="Texture organique abstraite"
          className="w-full h-full object-cover grayscale"
        />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        <p className="phil-line font-sans text-xl md:text-2xl text-background/60 mb-12">
          La plupart des entreprises de livraison se concentrent sur : l'attente et l'incertitude.
        </p>
        <h2 className="phil-line font-serif italic text-5xl md:text-8xl leading-tight">
          Nous nous concentrons sur :<br />la <span className="text-accent not-italic font-outfit">précision</span>.
        </h2>
      </div>
    </section>
  );
};

const Protocole = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.proto-card');

      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 10%',
            endTrigger: '.proto-container',
            end: 'bottom bottom',
            pin: true,
            pinSpacing: false,
          });

          gsap.to(card, {
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top 50%',
              end: 'top 10%',
              scrub: true,
            },
            scale: 0.9,
            filter: 'blur(10px)',
            opacity: 0.3,
            ease: "none"
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    { num: '01', title: 'Planification', desc: 'Traitement logistique immédiat et assignation intelligente des ressources.' },
    { num: '02', title: 'Expédition', desc: 'Routage optimisé en temps réel évitant les congestions pour une vitesse maximale.' },
    { num: '03', title: 'Réception', desc: 'Livraison confirmée avec signature biométrique et preuve photographique.' }
  ];

  return (
    <section id="protocole" ref={containerRef} className="proto-container py-32 px-4 md:px-8 relative">
      <div className="max-w-4xl mx-auto space-y-[30vh] md:space-y-[40vh]">
        {steps.map((step, i) => (
          <div key={i} className="proto-card h-[60vh] md:h-[80vh] bg-background border border-primary/20 rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 flex flex-col justify-between shadow-2xl origin-top relative overflow-hidden">
            <div className="font-mono text-accent text-xl relative z-10">STEP_{step.num}</div>

            <div className="flex-1 flex items-center justify-center relative z-10">
              {i === 0 && (
                <div className="relative w-48 h-48 animate-spin-slow">
                  <div className="absolute inset-0 border-4 border-dashed border-primary/30 rounded-full"></div>
                  <div className="absolute inset-4 border-4 border-accent rounded-full border-t-transparent animate-spin"></div>
                </div>
              )}
              {i === 1 && (
                <div className="relative w-full h-32 flex flex-col justify-center overflow-hidden">
                  <div className="w-full h-px bg-primary/20 absolute"></div>
                  <div className="w-24 h-1 bg-accent rounded-full relative z-10 animate-[slide_3s_ease-in-out_infinite]"></div>
                </div>
              )}
              {i === 2 && (
                <svg className="w-48 h-24 stroke-accent" viewBox="0 0 200 100" fill="none" strokeWidth="4">
                  <path d="M0 50 L40 50 L50 20 L70 80 L80 50 L200 50" className="animate-[dash_2s_linear_infinite]" strokeDasharray="300" strokeDashoffset="300" />
                </svg>
              )}
            </div>

            <div className="relative z-10">
              <h2 className="font-outfit font-bold text-5xl text-primary mb-4">{step.title}</h2>
              <p className="font-sans text-xl text-dark/70 max-w-xl">{step.desc}</p>
            </div>

            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          </div>
        ))}
        <div className="h-[20vh]"></div>
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="font-outfit font-bold text-5xl text-primary mb-4">Adhésion</h2>
        <p className="font-sans text-xl text-dark/60">Sélectionnez le protocole adapté à votre vélocité.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="bg-background border border-primary/10 rounded-[3rem] p-10 flex flex-col">
          <h3 className="font-mono text-sm text-primary/60 mb-8">ESSENTIEL</h3>
          <div className="text-4xl font-outfit font-bold text-primary mb-8">Standard</div>
          <ul className="space-y-4 mb-12 flex-1 font-sans text-dark/80">
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Livraison 24h</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Suivi de base</li>
          </ul>
          <button className="w-full py-4 rounded-full border border-primary/20 font-sans font-semibold text-primary hover:bg-primary/5 transition-colors">Sélectionner</button>
        </div>

        <div className="bg-primary text-background rounded-[3rem] p-12 flex flex-col scale-105 shadow-2xl relative z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-background px-4 py-1 rounded-full font-mono text-xs">RECOMMANDÉ</div>
          <h3 className="font-mono text-sm text-background/60 mb-8">PERFORMANCE</h3>
          <div className="text-5xl font-outfit font-bold mb-8">Express</div>
          <ul className="space-y-4 mb-12 flex-1 font-sans text-background/90">
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Livraison 2h</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Suivi télémétrique GPS</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Support prioritaire 24/7</li>
          </ul>
          <button className="btn-magnetic w-full py-4 rounded-full bg-accent text-background font-sans font-semibold relative overflow-hidden group">
            <span className="relative z-10">Sélectionner</span>
            <div className="absolute inset-0 bg-background/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>

        <div className="bg-background border border-primary/10 rounded-[3rem] p-10 flex flex-col">
          <h3 className="font-mono text-sm text-primary/60 mb-8">ENTREPRISE</h3>
          <div className="text-4xl font-outfit font-bold text-primary mb-8">Sur Mesure</div>
          <ul className="space-y-4 mb-12 flex-1 font-sans text-dark/80">
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Flotte dédiée</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> API d'intégration</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Gestionnaire de compte</li>
          </ul>
          <button className="w-full py-4 rounded-full border border-primary/20 font-sans font-semibold text-primary hover:bg-primary/5 transition-colors">Contacter</button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark text-background rounded-t-[4rem] px-8 py-20 md:px-16 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-2">
          <h2 className="font-outfit font-bold text-3xl mb-4">LivrExpress</h2>
          <p className="font-sans text-background/60 max-w-sm mb-8">Entreprise de livraison rapide à Dakar. La précision comme standard.</p>

          <div className="inline-flex items-center gap-3 bg-background/10 px-4 py-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="font-mono text-xs text-background/80">SYSTÈME OPÉRATIONNEL</span>
          </div>
        </div>

        <div>
          <h4 className="font-mono text-sm text-background/40 mb-6">NAVIGATION</h4>
          <ul className="space-y-4 font-sans text-background/80">
            <li><a href="#" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Philosophie</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Protocole</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Adhésion</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-sm text-background/40 mb-6">LÉGAL</h4>
          <ul className="space-y-4 font-sans text-background/80">
            <li><a href="#" className="hover:text-accent transition-colors">Mentions Légales</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Confidentialité</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">CGV</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

const DevisModal = ({ isOpen, onClose }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(modalRef.current, { opacity: 0, y: 20, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power3.out' });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm" onClick={onClose}></div>
      <div ref={modalRef} className="relative bg-background border border-primary/20 rounded-[2rem] w-full max-w-5xl overflow-hidden flex flex-col md:flex-row shadow-2xl">

        {/* Left side: Map/Image */}
        <div className="hidden md:block md:w-2/5 relative bg-primary">
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" alt="Carte de livraison" className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent"></div>
          <div className="absolute bottom-12 left-12 text-background">
            <h3 className="font-outfit font-bold text-3xl mb-2">LivrExpress Dakar</h3>
            <p className="font-sans text-sm opacity-80 flex items-center gap-2"><MapPin className="w-4 h-4" /> Couverture Totale</p>
          </div>
        </div>

        {/* Right side: Form */}
        <div className="w-full md:w-3/5 p-8 md:p-12 max-h-[90vh] overflow-y-auto">
          <button onClick={onClose} className="absolute top-6 right-6 text-primary/50 hover:text-primary transition-all hover:rotate-90">
            <X className="w-6 h-6" />
          </button>

          <h2 className="font-outfit font-bold text-3xl text-primary mb-2">Initier un Protocole</h2>
          <p className="font-sans text-dark/60 mb-8 text-sm">Veuillez fournir les paramètres de votre expédition pour une prise en charge immédiate.</p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-xs text-primary/70">POINT D'EXTRACTION (DÉPART)</label>
                <input type="text" placeholder="Ex: Plateau, Almadies..." className="w-full bg-primary/5 border border-primary/10 rounded-xl px-4 py-3 font-sans text-sm text-primary focus:outline-none focus:border-accent transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-xs text-primary/70">POINT D'INSERTION (ARRIVÉE)</label>
                <input type="text" placeholder="Ex: Yoff, Médina..." className="w-full bg-primary/5 border border-primary/10 rounded-xl px-4 py-3 font-sans text-sm text-primary focus:outline-none focus:border-accent transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-xs text-primary/70">IDENTIFIANT (NOM)</label>
                <input type="text" placeholder="Votre nom complet" className="w-full bg-primary/5 border border-primary/10 rounded-xl px-4 py-3 font-sans text-sm text-primary focus:outline-none focus:border-accent transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-xs text-primary/70">CANAL COM (TÉLÉPHONE)</label>
                <input type="tel" placeholder="+1 (___) ___-____" className="w-full bg-primary/5 border border-primary/10 rounded-xl px-4 py-3 font-sans text-sm text-primary focus:outline-none focus:border-accent transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs text-primary/70">NATURE DE LA CARGAISON</label>
              <input type="text" placeholder="Ex: Documents confidentiels, Colis fragile..." className="w-full bg-primary/5 border border-primary/10 rounded-xl px-4 py-3 font-sans text-sm text-primary focus:outline-none focus:border-accent transition-colors" />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs text-primary/70">PARAMÈTRE FINANCIER (BUDGET)</label>
              <input type="text" placeholder="Budget estimé en CAD ($)" className="w-full bg-primary/5 border border-primary/10 rounded-xl px-4 py-3 font-sans text-sm text-primary focus:outline-none focus:border-accent transition-colors" />
            </div>

            <button className="w-full bg-accent text-background py-4 rounded-xl font-sans font-bold text-lg hover:scale-[1.02] transition-transform shadow-lg shadow-accent/20 mt-4">
              Valider la Transmission
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="selection:bg-accent/30 selection:text-primary">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <Features />
        <Philosophie />
        <Protocole />
        <Pricing />
      </main>
      <Footer />
      <DevisModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;
