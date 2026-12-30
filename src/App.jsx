import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Download,
  Mail,
  Phone,
  Linkedin,
  Github,
  ArrowUpRight,
  Sparkles,
  Sun,
  Code2,
  FileSpreadsheet,
  GraduationCap,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    id: 1,
    period: 'STAGE TECHNIQUE',
    role: 'Stagiaire en Génie Électrique & Énergie Solaire',
    company: 'Centrale Solaire Photovoltaïque de Zagtouli',
    description:
      "Immersion au cœur d'une infrastructure énergétique de référence. Observation et participation aux opérations de maintenance, suivi du rendement photovoltaïque et compréhension des systèmes de conversion d'énergie.",
    icon: Sun,
  },
  {
    id: 2,
    period: 'FORMATION SPÉCIALISÉE',
    role: 'Concepteur & Développeur SaaS',
    company: 'Programme Création & Développement de SaaS',
    description:
      "Maîtrise du cycle complet de création d'un logiciel en ligne : de l'identification du besoin et l'architecture produit jusqu'au développement web, l'intégration d'interfaces modernes et le déploiement.",
    icon: Sparkles,
  },
  {
    id: 3,
    period: 'CERTIFICATION BUREAUTIQUE',
    role: 'Spécialiste Outils de Productivité & Gestion',
    company: 'Formations Certifiantes Word & Excel',
    description:
      "Utilisation avancée de Microsoft Excel pour l'analyse de données, les tableaux de bord et l'automatisation de calculs, ainsi que de Microsoft Word pour la rédaction structurée de dossiers et rapports techniques.",
    icon: FileSpreadsheet,
  },
];

const SKILLS = [
  { name: 'Création de SaaS', category: 'PRODUIT & ARCHITECTURE', level: 90 },
  { name: 'Web Coding', category: 'FRONTEND & LOGIQUE', level: 85 },
  { name: 'Microsoft Excel', category: 'ANALYSE & TABLEURS', level: 90 },
  { name: 'Microsoft Word', category: 'RÉDACTION & RAPPORTS', level: 95 },
  { name: 'Informatique', category: 'SYSTÈMES & OUTILS', level: 88 },
];

const FORMATIONS = [
  {
    year: '2025 — PRÉSENT',
    degree: 'Licence 2 en Génie Électrique',
    institution: "Institut Supérieur de Génie Électrique (ISGE)",
  },
  {
    year: '2025',
    degree: 'Baccalauréat Série D — Mathématiques & SVT',
    institution: "Lycée de l'Alliance Chrétienne de Kamsin",
  },
];

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'fred.ilboudo@saas-studio.bf',
    href: 'mailto:fred.ilboudo@saas-studio.bf',
    icon: Mail,
  },
  {
    label: 'Téléphone',
    value: '+226 00 00 00 00',
    href: 'tel:+22600000000',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ilboudo-fred',
    href: 'https://linkedin.com',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/ilboudo-fred',
    href: 'https://github.com',
    icon: Github,
  },
];

export default function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);

  // Navbar morphing via IntersectionObserver on Hero
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavScrolled(!entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // All GSAP animations inside gsap.context()
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero stagger fade-up (0.12s delay per element)
      gsap.from('.hero-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // 2. À propos fade-up
      gsap.from('.about-animate', {
        scrollTrigger: {
          trigger: '#apropos',
          start: 'top 78%',
          once: true,
        },
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
      });

      // 3. Experience timeline cards slide-in + dot pulse
      gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        const card = item.querySelector('.timeline-card');
        const dot = item.querySelector('.timeline-dot');
        const fromX = index % 2 === 0 ? -48 : 48;

        gsap.from(card, {
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
            once: true,
          },
          x: window.innerWidth >= 768 ? fromX : -24,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
        });

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.6, boxShadow: '0 0 0 0 rgba(212, 168, 67, 0.7)' },
            {
              scale: 1,
              boxShadow: '0 0 0 12px rgba(212, 168, 67, 0)',
              duration: 1.1,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: item,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }
      });

      // 4. Skills Dashboard (Pattern 2: Grille de Maîtrise - SVG ring + counter)
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: '#competences',
          start: 'top 78%',
          once: true,
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.skill-ring').forEach((ring) => {
        const targetOffset = Number(ring.dataset.offset);
        gsap.fromTo(
          ring,
          { strokeDashoffset: 282.74 },
          {
            strokeDashoffset: targetOffset,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#competences',
              start: 'top 75%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray('.skill-counter').forEach((counter) => {
        const target = Number(counter.dataset.target);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#competences',
            start: 'top 75%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(obj.val)}%`;
          },
        });
      });

      // 5. Formation fade-up stagger
      gsap.from('.formation-card', {
        scrollTrigger: {
          trigger: '#formation',
          start: 'top 80%',
          once: true,
        },
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });

      // 6. Contact icons & CTA stagger
      gsap.from('.contact-stagger', {
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 80%',
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  return (
    <div ref={rootRef} className="relative min-h-screen bg-charbon text-creme overflow-x-hidden">
      {/* Global SVG Noise Overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — "La Signature Flottante" */}
      <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-3xl">
        <nav
          className={`flex items-center justify-between px-5 py-2.5 rounded-full transition-all duration-500 ${
            navScrolled
              ? 'bg-creme/75 backdrop-blur-xl text-ardoise border border-ardoise/15 shadow-2xl'
              : 'bg-charbon/30 backdrop-blur-md text-creme border border-creme/15'
          }`}
        >
          <a
            href="#hero"
            className="font-sans font-extrabold tracking-tight text-sm md:text-base flex items-center gap-2 link-lift"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-or text-charbon font-mono text-xs font-bold">
              IF
            </span>
            <span className="hidden sm:inline">ILBOUDO FRED</span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide uppercase">
            <a href="#apropos" className="link-lift hover:text-or">
              À propos
            </a>
            <a href="#experience" className="link-lift hover:text-or">
              Expérience
            </a>
            <a href="#competences" className="link-lift hover:text-or">
              Compétences
            </a>
            <a href="#contact" className="link-lift hover:text-or">
              Contact
            </a>
          </div>

          <a
            href="/CV-ILBOUDO-FRED.pdf"
            download="CV-ILBOUDO-FRED.pdf"
            className="btn-magnetic inline-flex items-center gap-2 bg-or text-charbon font-semibold text-xs px-4 py-2 rounded-full shadow-md"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger CV</span>
          </a>
        </nav>
      </header>

      {/* B. SECTION HERO — "La Première Impression" */}
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-[100dvh] flex items-center justify-center px-6 py-28 overflow-hidden bg-charbon"
      >
        {/* Ambiance Unsplash Background + Heavy Nocturne Gradient Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80')",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-charbon/90 via-charbon/85 to-charbon"
          aria-hidden="true"
        />

        {/* Subtle radial gold glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-or/10 blur-[130px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Profile Photo Placeholder */}
          <div className="hero-stagger mb-7">
            <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-ardoise border-2 border-or flex items-center justify-center shadow-2xl shadow-or/10">
              <span className="font-serif italic text-4xl md:text-5xl text-creme/90 select-none">
                IF
              </span>
            </div>
          </div>

          {/* Massive Sans Bold Name */}
          <h1 className="hero-stagger font-sans font-black tracking-tighter text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-creme leading-[0.95]">
            ILBOUDO FRED
          </h1>

          {/* Signature Tagline */}
          <p className="hero-stagger mt-3 font-serif italic text-xl sm:text-2xl md:text-3xl text-creme/85 tracking-wide">
            Fred, homme aux multiples facettes
          </p>

          {/* Gold Serif Italic Title */}
          <p className="hero-stagger mt-2 font-serif italic text-2xl sm:text-3xl md:text-4xl text-or">
            Entrepreneur dans la création de SaaS
          </p>

          {/* 3 Monospace Stats */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm text-creme/75">
            <span>2+ ans d&apos;études &amp; tech</span>
            <span className="text-or">•</span>
            <span>SaaS &amp; Génie Électrique</span>
            <span className="text-or">•</span>
            <span>Ouagadougou</span>
          </div>

          {/* Dual CTA */}
          <div className="hero-stagger mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/CV-ILBOUDO-FRED.pdf"
              download="CV-ILBOUDO-FRED.pdf"
              className="btn-magnetic inline-flex items-center gap-2.5 bg-or text-charbon font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-or/20"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger CV</span>
            </a>
            <a
              href="#contact"
              className="btn-magnetic inline-flex items-center gap-2.5 border border-creme/30 text-creme hover:border-or hover:text-or font-medium px-7 py-3.5 rounded-full"
            >
              <span>Me contacter</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* C. À PROPOS — "Le Manifeste Personnel" */}
      <section id="apropos" className="w-full bg-creme text-ardoise py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-4 about-animate">
            <span className="font-mono text-xs uppercase tracking-widest text-or block mb-3">
              01 / Manifeste
            </span>
            <h2 className="font-serif italic text-4xl md:text-5xl text-ardoise leading-tight">
              À propos
            </h2>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center self-stretch about-animate">
            <div className="w-[2px] h-full min-h-[140px] bg-or rounded-full" />
          </div>

          <div className="md:col-span-7 about-animate">
            <p className="font-sans text-lg md:text-xl leading-relaxed text-ardoise/90">
              Diplômé d&apos;un baccalauréat en série D (option mathématiques et sciences de la vie
              et de la Terre) au Lycée de l&apos;Alliance Chrétienne de Kamsin en 2025, je poursuis
              actuellement ma deuxième année de licence à l&apos;Institut Supérieur de Génie
              Électrique.
            </p>
            <p className="mt-5 font-sans text-lg md:text-xl leading-relaxed text-ardoise/80">
              Animé par l&apos;innovation digitale et l&apos;entrepreneuriat, j&apos;unis la rigueur
              technique du génie électrique à la conception de produits SaaS performants pour bâtir
              des solutions utiles, fiables et évolutives.
            </p>
          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE — "La Timeline Vivante" */}
      <section id="experience" className="w-full bg-ardoise text-creme py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="font-mono text-xs uppercase tracking-widest text-or block mb-3">
              02 / Parcours &amp; Terrain
            </span>
            <h2 className="font-serif italic text-4xl md:text-5xl text-creme">
              Expériences clés
            </h2>
          </div>

          <div className="relative">
            {/* Vertical Timeline Line */}
            <div
              className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-or/40"
              aria-hidden="true"
            />

            <div className="space-y-12 md:space-y-16">
              {EXPERIENCES.map((exp, idx) => {
                const Icon = exp.icon;
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={exp.id}
                    className={`timeline-item relative flex flex-col md:flex-row items-start md:items-center ${
                      isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div
                      className="timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-or border-4 border-ardoise z-10 mt-6 md:mt-0"
                      aria-hidden="true"
                    />

                    {/* Card */}
                    <div
                      className={`w-full md:w-[calc(50%-2.5rem)] pl-12 md:pl-0 ${
                        isLeft ? 'md:pr-0' : 'md:pl-0'
                      }`}
                    >
                      <div className="timeline-card exp-card bg-creme text-ardoise rounded-[2rem] p-7 md:p-8 shadow-xl">
                        <div className="flex items-center justify-between gap-4 mb-3">
                          <span className="font-mono text-xs font-semibold tracking-wider text-or">
                            {exp.period}
                          </span>
                          <span className="w-9 h-9 rounded-full bg-ardoise/5 flex items-center justify-center text-or">
                            <Icon className="w-4 h-4" />
                          </span>
                        </div>
                        <h3 className="font-sans font-bold text-xl text-ardoise leading-snug">
                          {exp.role}
                        </h3>
                        <p className="font-sans text-sm font-medium text-ardoise/65 mt-1">
                          {exp.company}
                        </p>
                        <p className="font-sans text-sm md:text-base text-ardoise/80 leading-relaxed mt-4">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. COMPÉTENCES — "Le Tableau de Bord" (Pattern 2 : Grille de Maîtrise) */}
      <section id="competences" className="w-full bg-creme text-ardoise py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-or block mb-3">
                03 / Tableau de bord
              </span>
              <h2 className="font-serif italic text-4xl md:text-5xl text-ardoise">
                Compétences clés
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-ardoise/65 bg-ardoise/5 px-4 py-2 rounded-full">
              <Code2 className="w-4 h-4 text-or" />
              <span>5 domaines de maîtrise</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skill) => {
              const targetOffset = circumference - (skill.level / 100) * circumference;
              return (
                <div
                  key={skill.name}
                  className="skill-card exp-card bg-white/80 border border-ardoise/10 rounded-[2rem] p-7 flex items-center justify-between gap-5 shadow-sm"
                >
                  <div>
                    <span className="font-mono text-[11px] tracking-wider uppercase text-or block mb-1.5">
                      {skill.category}
                    </span>
                    <h3 className="font-sans font-bold text-lg text-ardoise">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Animated Circular Progress SVG */}
                  <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="rgba(30,30,38,0.1)"
                        strokeWidth="6"
                      />
                      <circle
                        className="skill-ring"
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#D4A843"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference}
                        data-offset={targetOffset}
                      />
                    </svg>
                    <span
                      className="skill-counter absolute font-mono font-semibold text-sm text-ardoise"
                      data-target={skill.level}
                    >
                      0%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. FORMATION — "Les Fondations" */}
      <section id="formation" className="w-full bg-charbon text-creme py-24 md:py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-or block mb-3">
              04 / Les Fondations
            </span>
            <h2 className="font-serif italic text-4xl md:text-5xl text-creme">
              Formation académique
            </h2>
          </div>

          <div className="space-y-5">
            {FORMATIONS.map((item) => (
              <div
                key={item.degree}
                className="formation-card exp-card bg-ardoise/80 border border-creme/10 rounded-[2rem] p-7 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-or/15 text-or flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs tracking-wider text-or block mb-1">
                      {item.year}
                    </span>
                    <h3 className="font-sans font-bold text-lg md:text-xl text-creme">
                      {item.degree}
                    </h3>
                    <p className="font-sans text-sm md:text-base text-creme/70 mt-1">
                      {item.institution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. CONTACT — "Le Pont" */}
      <section id="contact" className="w-full bg-ardoise text-creme py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto bg-charbon/70 border border-or/25 rounded-[3rem] p-8 sm:p-12 md:p-16 text-center shadow-2xl">
          <span className="contact-stagger font-mono text-xs uppercase tracking-widest text-or block mb-3">
            05 / Le Pont
          </span>
          <h2 className="contact-stagger font-serif italic text-4xl sm:text-5xl md:text-6xl text-creme">
            Travaillons ensemble
          </h2>
          <p className="contact-stagger mt-4 font-sans text-base md:text-lg text-creme/75 max-w-xl mx-auto">
            Un projet SaaS, une collaboration technique ou une opportunité ? Échangeons dès
            maintenant.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {CONTACT_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="contact-stagger group link-lift flex items-center gap-4 bg-ardoise/80 border border-creme/10 hover:border-or/50 rounded-[2rem] px-5 py-4"
                >
                  <span className="w-10 h-10 rounded-full bg-or/15 text-or flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-creme/55 block">
                      {link.label}
                    </span>
                    <span className="font-sans text-sm text-creme group-hover:text-or transition-colors truncate block relative after:content-[''] after:block after:h-[1px] after:w-0 group-hover:after:w-full after:bg-or after:transition-all after:duration-300">
                      {link.value}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="contact-stagger mt-10">
            <a
              href="/CV-ILBOUDO-FRED.pdf"
              download="CV-ILBOUDO-FRED.pdf"
              className="btn-magnetic inline-flex items-center gap-3 bg-or text-charbon font-bold px-8 py-4 rounded-full shadow-lg shadow-or/20 text-sm md:text-base"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger mon CV</span>
            </a>
          </div>
        </div>
      </section>

      {/* H. PIED DE PAGE */}
      <footer className="bg-charbon text-creme rounded-t-[4rem] border-t border-creme/10 px-6 py-12">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="font-sans text-creme/75 text-center sm:text-left">
            <span className="font-bold text-creme">ILBOUDO FRED</span>
            <span className="mx-2 text-or">•</span>
            <span>Fait avec le vibe coding</span>
            <span className="mx-2 text-or">•</span>
            <span>2026</span>
          </div>

          <div className="inline-flex items-center gap-2.5 font-mono text-xs text-creme/80 bg-ardoise/80 px-4 py-2 rounded-full border border-creme/10">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>En ligne</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
