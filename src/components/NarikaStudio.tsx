import * as React from 'react';
import { useEffect, useRef, useState } from 'react';

const DISPLAY = "'Syne', system-ui, sans-serif";
const HEAD = "'Space Grotesk', system-ui, sans-serif";
const BODY = "'Inter', system-ui, sans-serif";
const IRIDESCENT = 'linear-gradient(135deg, #A78BFA, #67E8F9, #F9A8D4, #FDE68A)';
const IRIDESCENT_TEXT = 'linear-gradient(90deg, #A78BFA, #67E8F9, #F9A8D4)';
const LIME = '#C8FF00';

const NAV_LINKS = [{ label: 'work', href: '#work' }, { label: 'services', href: '#services' }, { label: 'about', href: '#about' }, { label: 'contact', href: '#contact' }] as const;
const HERO_TAGS = [{ id: 'stack', text: 'Framer • Webflow • React' }, { id: 'avail', text: 'Available for projects 2025' }] as const;
const PROOF = [{ id: 'projects', text: '24 Projects Delivered' }, { id: 'satisfaction', text: '100% Client Satisfaction' }, { id: 'est', text: 'Est. 2023' }] as const;
const MARQUEE = ['Website Design', 'Brand Identity', 'Webflow', 'Framer', 'React', 'UI/UX', 'E-Commerce', 'CMS', 'SEO', 'Web Apps'] as const;
const BENTO = [
  { id: 'design', kind: 'large', title: 'Design that moves people.', desc: 'Interfaces with intent — every pixel earns its place. We craft experiences that feel inevitable.', snippet: '' },
  { id: 'brand', kind: 'tall', title: 'Brand Strategy', desc: 'Positioning, voice, and identity systems that make brands impossible to forget.', snippet: '' },
  { id: 'dev', kind: 'wide', title: 'Development', desc: 'Fast, accessible, bespoke code.', snippet: '<section className="hero" />' },
  { id: 'stat', kind: 'small-stat', title: '', desc: '', stat: '24', statLabel: 'Sites Delivered', snippet: '' },
  { id: 'platforms', kind: 'small-tags', title: 'Framer & Webflow', desc: '', tags: ['Framer', 'Webflow', 'React'], snippet: '' },
  { id: 'timeline', kind: 'medium', title: 'From concept to launch in 4 weeks', desc: '', dots: 4, snippet: '' },
] as const;
const SERVICES = [
  { id: 'web', num: '01', title: 'Web Design', desc: 'Pixel-perfect, conversion-optimized websites.' },
  { id: 'dev', num: '02', title: 'Development', desc: 'Framer, Webflow, React. Built to perform.' },
  { id: 'brand', num: '03', title: 'Brand Identity', desc: 'Visual systems that make brands unforgettable.' },
  { id: 'seo', num: '04', title: 'Strategy & SEO', desc: 'Structure, copy, and search that drives growth.' },
] as const;
const WORK_FULL = [{ id: 'luminary', client: 'Luminary', type: 'Brand + Web · 2024', gradient: 'linear-gradient(135deg, #1a0533 0%, #0d2a3d 55%, #67E8F9 100%)' }] as const;
const WORK_HALF = [
  { id: 'aria', client: 'Aria Botanicals', type: 'E-Commerce · 2024', gradient: 'linear-gradient(135deg, #3a1f2b 0%, #b06b6b 50%, #FDE68A 100%)' },
  { id: 'meridian', client: 'Meridian', type: 'Web Platform · 2024', gradient: 'linear-gradient(135deg, #1a2230 0%, #3b4a6b 55%, #A78BFA 100%)' },
] as const;
const PROCESS = [
  { num: '01', name: 'Discovery', desc: 'We learn your goals, market, and vision.' },
  { num: '02', name: 'Strategy', desc: 'We plan the structure, content, and design direction.' },
  { num: '03', name: 'Build', desc: 'We design and develop in parallel, fast and precise.' },
  { num: '04', name: 'Launch', desc: 'We ship, test, and hand over — or stay on as partners.' },
] as const;
const FOUNDERS = [
  { id: 'nina', name: 'Nina', role: 'Creative Director / Design', gradient: 'radial-gradient(circle at 35% 30%, #F9A8D4, #A78BFA 60%, #67E8F9 100%)' },
  { id: 'riku', name: 'Riku', role: 'Technical Lead / Development', gradient: 'radial-gradient(circle at 35% 30%, #67E8F9, #A78BFA 60%, #FDE68A 100%)' },
] as const;
const ABOUT_STATS = [{ id: 'projects', num: '24', label: 'Projects' }, { id: 'countries', num: '4', label: 'Countries' }, { id: 'referral', num: '100%', label: 'Referral' }] as const;
const SOCIALS = [{ label: 'Instagram', href: '#' }, { label: 'Behance', href: '#' }, { label: 'LinkedIn', href: '#' }] as const;
const TIMELINE_DOTS = [0, 1, 2, 3] as const;

function useReveal() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

const reveal = (visible: boolean, delay = 0): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateY(0)' : 'translateY(32px)',
  transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`,
});

function PrismDot({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="narikaPrismDot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="40%" stopColor="#67E8F9" />
          <stop offset="72%" stopColor="#F9A8D4" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>
      <path d="M12 2 L21 19 L3 19 Z" fill="url(#narikaPrismDot)" />
    </svg>
  );
}

export const NarikaStudio: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const hero = useReveal();
  const bento = useReveal();
  const services = useReveal();
  const work = useReveal();
  const process = useReveal();
  const about = useReveal();
  const testimonial = useReveal();
  const footerCta = useReveal();

  const sectionLabel: React.CSSProperties = { fontFamily: BODY, fontWeight: 400, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#666666', margin: 0 };
  const limeBtn: React.CSSProperties = { background: LIME, color: '#0A0A0A', fontFamily: HEAD, fontWeight: 600, border: 'none', borderRadius: 100, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'box-shadow 0.4s ease, transform 0.3s ease' };
  const outlineBtn: React.CSSProperties = { background: 'transparent', color: '#F0F0F0', fontFamily: HEAD, fontWeight: 500, border: '1px solid rgba(255,255,255,0.12)', borderRadius: 100, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, transition: 'border-color 0.3s ease, color 0.3s ease' };
  const gradientText: React.CSSProperties = { background: IRIDESCENT_TEXT, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' };
  const marqueeRun = [...MARQUEE, ...MARQUEE];

  return (
    <div style={{ fontFamily: BODY, background: '#0A0A0A', color: '#F0F0F0', width: '100%', minHeight: '100vh', overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');
        @keyframes narikaFloat { 0% { transform: translateY(0); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0); } }
        @keyframes narikaMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .narika-navlink { color: #666666; text-decoration: none; font-family: ${BODY}; font-weight: 400; font-size: 14px; transition: color 0.3s ease; }
        .narika-navlink:hover { color: #F0F0F0; }
        .narika-lime:hover { box-shadow: 0 0 40px rgba(200,255,0,0.4); transform: translateY(-1px); }
        .narika-outline:hover { border-color: rgba(255,255,255,0.35) !important; }
        .narika-bento { transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.3s ease; }
        .narika-bento:hover { border-color: rgba(200,255,0,0.2) !important; box-shadow: 0 0 30px rgba(200,255,0,0.05); }
        .narika-svc { transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease; }
        .narika-svc:hover { transform: translateY(-4px); box-shadow: 0 18px 50px rgba(167,139,250,0.08); }
        .narika-work:hover .narika-work-media { transform: scale(1.02); }
        .narika-work:hover .narika-work-overlay { opacity: 1; }
        .narika-work-media { transition: transform 0.6s cubic-bezier(.2,.7,.2,1); }
        .narika-work-overlay { transition: opacity 0.45s ease; }
        .narika-footlink { color: #444444; text-decoration: none; font-family: ${BODY}; font-size: 12px; transition: color 0.3s ease; }
        .narika-footlink:hover { color: #F0F0F0; }
        .narika-mail:hover { color: #F0F0F0 !important; }
        .narika-grid-bento { grid-template-columns: repeat(4, 1fr); }
        .narika-grid-services { grid-template-columns: repeat(2, 1fr); }
        .narika-grid-process { grid-template-columns: repeat(4, 1fr); }
        .narika-work-pair { grid-template-columns: 1fr 1fr; }
        .narika-about { grid-template-columns: 1.1fr 0.9fr; }
        .narika-burger { display: none; }
        @media (max-width: 1024px) { .narika-grid-process { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 880px) { .narika-navlinks { display: none !important; } .narika-burger { display: inline-flex !important; } .narika-nav-cta { display: none !important; } }
        @media (max-width: 768px) { .narika-grid-bento { grid-template-columns: 1fr !important; } .narika-bento { grid-column: auto !important; grid-row: auto !important; } .narika-grid-services { grid-template-columns: 1fr; } .narika-grid-process { grid-template-columns: 1fr; } .narika-work-pair { grid-template-columns: 1fr; } .narika-about { grid-template-columns: 1fr; } .narika-hero-cta { flex-direction: column !important; align-items: stretch !important; } }
      `}</style>

      {/* NAV */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 clamp(20px, 5vw, 56px)', background: scrolled ? 'rgba(10,10,10,0.8)' : 'rgba(10,10,10,0.3)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)', transition: 'background 0.4s ease' }}>
        <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
          <PrismDot size={13} />
          <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 18, color: '#F0F0F0', letterSpacing: '-0.01em' }}>narika</span>
        </a>
        <div className="narika-navlinks" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(20px, 3vw, 40px)' }}>
          {NAV_LINKS.map(link => <a key={link.label} href={link.href} className="narika-navlink">{link.label}</a>)}
        </div>
        <a href="#contact" className="narika-nav-cta narika-lime" style={{ ...limeBtn, fontWeight: 500, fontSize: 13, padding: '10px 20px' }}>
          <span>Start a project</span> <span aria-hidden="true">→</span>
        </a>
        <button className="narika-burger" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', flexDirection: 'column', gap: 5, padding: 6 }}>
          <span style={{ display: 'block', width: 22, height: 1.5, background: '#F0F0F0', transition: 'transform 0.3s', transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : 'none' }} />
          <span style={{ display: 'block', width: 22, height: 1.5, background: '#F0F0F0', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.3s' }} />
          <span style={{ display: 'block', width: 22, height: 1.5, background: '#F0F0F0', transition: 'transform 0.3s', transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div style={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 59, background: 'rgba(10,10,10,0.94)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden', maxHeight: menuOpen ? 320 : 0, transition: 'max-height 0.45s ease' }}>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '8px clamp(20px,5vw,56px) 20px' }}>
          {NAV_LINKS.map(link => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} style={{ padding: '14px 0', textDecoration: 'none', color: '#F0F0F0', fontFamily: BODY, fontWeight: 400, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{link.label}</a>)}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="narika-lime" style={{ ...limeBtn, fontSize: 14, padding: '13px 24px', marginTop: 18, justifyContent: 'center' }}>
            <span>Start a project</span> <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* HERO */}
      <header id="top" ref={hero.ref as React.RefObject<HTMLElement>} style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '120px clamp(20px, 5vw, 56px) 70px', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(167,139,250,0.08), transparent)', pointerEvents: 'none' }} />
        <div aria-hidden="true" style={{ position: 'absolute', top: '-8%', right: '-6%', width: 'clamp(320px, 42vw, 560px)', height: 'clamp(320px, 42vw, 560px)', borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.25), rgba(103,232,249,0.12) 45%, transparent 72%)', filter: 'blur(60px)', animation: 'narikaFloat 10s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1000, width: '100%' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 32, ...reveal(hero.visible) }}>
            {HERO_TAGS.map(tag => <span key={tag.id} style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#666666', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '7px 16px' }}>{tag.text}</span>)}
          </div>
          <h1 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 'clamp(56px, 10vw, 130px)', lineHeight: 0.95, letterSpacing: '-0.02em', color: '#F0F0F0', margin: 0, ...reveal(hero.visible, 0.08) }}>
            <span>We Build</span><br /><span>Websites That</span><br /><span style={gradientText}>Convert.</span>
          </h1>
          <p style={{ fontFamily: BODY, fontWeight: 300, fontSize: 'clamp(15px, 2vw, 18px)', lineHeight: 1.6, color: '#666666', maxWidth: 480, margin: '32px auto 0', ...reveal(hero.visible, 0.16) }}>
            narika is a boutique design studio crafting high-performance websites for ambitious brands.
          </p>
          <div className="narika-hero-cta" style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 38, ...reveal(hero.visible, 0.24) }}>
            <a href="#contact" className="narika-lime" style={{ ...limeBtn, fontSize: 15, padding: '14px 32px' }}><span>Start a project</span> <span aria-hidden="true">→</span></a>
            <a href="#work" className="narika-outline" style={{ ...outlineBtn, fontSize: 15, padding: '14px 32px' }}><span>View our work</span></a>
          </div>
        </div>
        <div aria-hidden="true" style={{ position: 'relative', zIndex: 2, width: '100vw', marginTop: 56, overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)', ...reveal(hero.visible, 0.3) }}>
          <div style={{ display: 'flex', width: 'max-content', animation: 'narikaMarquee 25s linear infinite' }}>
            {marqueeRun.map((m, i) => <span key={`${m}-${i}`} style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, letterSpacing: '0.04em', color: '#333333', padding: '0 22px', whiteSpace: 'nowrap' }}><span>{m}</span> <span style={{ color: '#222222' }}>·</span></span>)}
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 44, ...reveal(hero.visible, 0.36) }}>
          {PROOF.map(p => <span key={p.id} style={{ fontFamily: HEAD, fontWeight: 500, fontSize: 13, color: '#F0F0F0', background: '#111111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 100, padding: '9px 18px' }}>{p.text}</span>)}
        </div>
      </header>

      {/* BENTO */}
      <section ref={bento.ref as React.RefObject<HTMLElement>} style={{ padding: 'clamp(70px, 9vw, 130px) clamp(20px, 5vw, 56px)', maxWidth: 1240, margin: '0 auto' }}>
        <p style={{ ...sectionLabel, ...reveal(bento.visible) }}>What we do</p>
        <div className="narika-grid-bento" style={{ display: 'grid', gap: 16, gridAutoRows: 'minmax(180px, auto)', marginTop: 36 }}>
          {BENTO.map((cell, i) => {
            const isLarge = cell.kind === 'large'; const isTall = cell.kind === 'tall'; const isWide = cell.kind === 'wide'; const isMedium = cell.kind === 'medium'; const isStat = cell.kind === 'small-stat'; const isTags = cell.kind === 'small-tags';
            const span: React.CSSProperties = isLarge ? { gridColumn: 'span 2', gridRow: 'span 2' } : isTall ? { gridColumn: 'span 2', gridRow: 'span 2' } : isWide ? { gridColumn: 'span 2' } : isMedium ? { gridColumn: 'span 2' } : { gridColumn: 'span 1' };
            return (
              <article key={cell.id} className="narika-bento" style={{ position: 'relative', overflow: 'hidden', background: isTall ? '#141414' : '#111111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', ...span, ...reveal(bento.visible, 0.08 * i) }}>
                {isLarge && <><div aria-hidden="true" style={{ position: 'absolute', bottom: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: IRIDESCENT, opacity: 0.28, filter: 'blur(40px)' }} /><h3 style={{ position: 'relative', fontFamily: DISPLAY, fontWeight: 700, fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.05, letterSpacing: '-0.02em', color: '#F0F0F0', margin: 0, maxWidth: 360 }}>{cell.title}</h3><p style={{ position: 'relative', fontFamily: BODY, fontWeight: 300, fontSize: 15, lineHeight: 1.6, color: '#666666', margin: '20px 0 0', maxWidth: 360 }}>{cell.desc}</p></>}
                {isTall && <><PrismDot size={28} /><div><h3 style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 22, color: '#F0F0F0', margin: '0 0 12px' }}>{cell.title}</h3><p style={{ fontFamily: BODY, fontWeight: 300, fontSize: 14, lineHeight: 1.6, color: '#666666', margin: 0 }}>{cell.desc}</p></div></>}
                {isWide && <><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: LIME, boxShadow: '0 0 12px rgba(200,255,0,0.6)' }} /><h3 style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 22, color: '#F0F0F0', margin: 0 }}>{cell.title}</h3></div><p style={{ fontFamily: BODY, fontWeight: 300, fontSize: 14, color: '#666666', margin: '14px 0 0' }}>{cell.desc}</p><code style={{ fontFamily: "'Space Grotesk', monospace", fontWeight: 400, fontSize: 13, color: '#A78BFA', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, padding: '10px 14px', marginTop: 18, display: 'block' }}>{cell.snippet}</code></>}
                {isStat && <><span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, lineHeight: 1, ...gradientText }}>{(cell as { stat: string }).stat}</span><span style={{ fontFamily: BODY, fontWeight: 400, fontSize: 13, color: '#666666' }}>{(cell as { statLabel: string }).statLabel}</span></>}
                {isTags && <><h3 style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 18, color: '#F0F0F0', margin: 0 }}>{cell.title}</h3><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{(cell as { tags: readonly string[] }).tags?.map(t => <span key={t} style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#666666', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '5px 12px' }}>{t}</span>)}</div></>}
                {isMedium && <><h3 style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 'clamp(20px, 2.4vw, 26px)', lineHeight: 1.2, color: '#F0F0F0', margin: 0, maxWidth: 320 }}>{cell.title}</h3><div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>{TIMELINE_DOTS.map(di => <span key={`dot-${di}`} style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 9, height: 9, borderRadius: '50%', background: di === TIMELINE_DOTS.length - 1 ? LIME : 'rgba(255,255,255,0.2)' }} />{di < TIMELINE_DOTS.length - 1 && <span style={{ width: 'clamp(18px, 5vw, 44px)', height: 1, background: 'rgba(255,255,255,0.12)' }} />}</span>)}</div></>}
              </article>
            );
          })}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" ref={services.ref as React.RefObject<HTMLElement>} style={{ padding: 'clamp(60px, 8vw, 110px) clamp(20px, 5vw, 56px)', maxWidth: 1240, margin: '0 auto' }}>
        <h2 style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 'clamp(40px, 5vw, 72px)', letterSpacing: '-0.02em', lineHeight: 1, color: '#F0F0F0', margin: 0, ...reveal(services.visible) }}>Our Services</h2>
        <div className="narika-grid-services" style={{ display: 'grid', gap: 16, marginTop: 48 }}>
          {SERVICES.map((svc, i) => (
            <article key={svc.id} className="narika-svc" style={{ position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderTop: '2px solid transparent', borderImage: 'linear-gradient(90deg, #A78BFA, #67E8F9) 1', borderRadius: 20, minHeight: 280, padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', ...reveal(services.visible, 0.08 * i) }}>
              <span aria-hidden="true" style={{ position: 'absolute', top: 8, left: 20, fontFamily: DISPLAY, fontWeight: 800, fontSize: 'clamp(90px, 12vw, 140px)', lineHeight: 1, color: '#1A1A1A', letterSpacing: '-0.04em', pointerEvents: 'none' }}>{svc.num}</span>
              <span aria-hidden="true" style={{ position: 'absolute', top: 26, right: 28, fontSize: 20, color: LIME, lineHeight: 1 }}>↗</span>
              <h3 style={{ position: 'relative', fontFamily: HEAD, fontWeight: 700, fontSize: 24, color: '#F0F0F0', margin: 0 }}>{svc.title}</h3>
              <p style={{ position: 'relative', fontFamily: BODY, fontWeight: 300, fontSize: 14, lineHeight: 1.6, color: '#666666', margin: '12px 0 0', maxWidth: 280 }}>{svc.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section id="work" ref={work.ref as React.RefObject<HTMLElement>} style={{ padding: 'clamp(60px, 8vw, 110px) clamp(20px, 5vw, 56px)', maxWidth: 1240, margin: '0 auto' }}>
        <h2 style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 'clamp(40px, 5vw, 72px)', letterSpacing: '-0.02em', lineHeight: 1, color: '#F0F0F0', margin: 0, ...reveal(work.visible) }}>Selected Work</h2>
        <div style={{ marginTop: 48 }}>
          {WORK_FULL.map(item => (
            <a key={item.id} href="#contact" className="narika-work" style={{ display: 'block', textDecoration: 'none', color: 'inherit', ...reveal(work.visible, 0.06) }}>
              <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', aspectRatio: '16 / 7', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="narika-work-media" style={{ position: 'absolute', inset: 0, background: item.gradient }} />
                <div className="narika-work-overlay" style={{ position: 'absolute', inset: 0, opacity: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,10,0.5)' }}><span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 16, color: '#F0F0F0' }}>View Project →</span></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
                <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 16, color: '#F0F0F0' }}>{item.client}</span>
                <span style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#666666' }}>{item.type}</span>
              </div>
            </a>
          ))}
          <div aria-hidden="true" style={{ borderTop: '1px dashed rgba(255,255,255,0.1)', margin: 'clamp(36px, 5vw, 56px) 0' }} />
          <div className="narika-work-pair" style={{ display: 'grid', gap: 'clamp(20px, 3vw, 40px)' }}>
            {WORK_HALF.map((item, i) => (
              <a key={item.id} href="#contact" className="narika-work" style={{ display: 'block', textDecoration: 'none', color: 'inherit', ...reveal(work.visible, 0.14 + 0.08 * i) }}>
                <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', aspectRatio: '16 / 10', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="narika-work-media" style={{ position: 'absolute', inset: 0, background: item.gradient }} />
                  <div className="narika-work-overlay" style={{ position: 'absolute', inset: 0, opacity: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(10,10,10,0.5)' }}><span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 16, color: '#F0F0F0' }}>View Project →</span></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
                  <span style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 16, color: '#F0F0F0' }}>{item.client}</span>
                  <span style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#666666' }}>{item.type}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section ref={process.ref as React.RefObject<HTMLElement>} style={{ background: '#111111', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ padding: 'clamp(70px, 9vw, 130px) clamp(20px, 5vw, 56px)', maxWidth: 1240, margin: '0 auto' }}>
          <h2 style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 'clamp(40px, 5vw, 72px)', letterSpacing: '-0.02em', lineHeight: 1, color: '#F0F0F0', margin: 0, ...reveal(process.visible) }}>How we work</h2>
          <div className="narika-grid-process" style={{ display: 'grid', gap: 'clamp(28px, 4vw, 48px)', marginTop: 56 }}>
            {PROCESS.map((step, i) => (
              <div key={step.num} style={{ ...reveal(process.visible, 0.1 * i) }}>
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 80, lineHeight: 1, color: '#1A1A1A', letterSpacing: '-0.04em', display: 'block' }}>{step.num}</span>
                <span aria-hidden="true" style={{ display: 'block', height: 2, background: LIME, borderRadius: 2, marginTop: 14, width: process.visible ? 64 : 0, transition: `width 0.7s ease-out ${0.1 * i + 0.2}s` }} />
                <h3 style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 20, color: '#F0F0F0', margin: '22px 0 10px' }}>{step.name}</h3>
                <p style={{ fontFamily: BODY, fontWeight: 300, fontSize: 14, lineHeight: 1.6, color: '#666666', margin: 0, maxWidth: 220 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" ref={about.ref as React.RefObject<HTMLElement>} style={{ padding: 'clamp(70px, 9vw, 130px) clamp(20px, 5vw, 56px)', maxWidth: 1240, margin: '0 auto' }}>
        <div className="narika-about" style={{ display: 'grid', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>
          <div style={{ ...reveal(about.visible) }}>
            <span style={{ display: 'inline-block', fontFamily: HEAD, fontWeight: 500, fontSize: 12, color: LIME, border: '1px solid rgba(200,255,0,0.3)', borderRadius: 100, padding: '6px 14px', marginBottom: 24 }}>Currently open for work</span>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 'clamp(40px, 6vw, 90px)', lineHeight: 0.98, letterSpacing: '-0.02em', color: '#F0F0F0', margin: 0 }}><span>We are</span><br /><span>nina + riku.</span></h2>
            <p style={{ fontFamily: BODY, fontWeight: 300, fontSize: 16, lineHeight: 1.7, color: '#666666', margin: '28px 0 0', maxWidth: 460 }}>A designer and a developer. We keep it small on purpose — two people who care deeply about the work.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px, 5vw, 56px)', marginTop: 44 }}>
              {ABOUT_STATS.map(s => <div key={s.id}><span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1, display: 'block', ...gradientText }}>{s.num}</span><span style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#666666' }}>{s.label}</span></div>)}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, ...reveal(about.visible, 0.12) }}>
            {FOUNDERS.map(f => (
              <article key={f.id} style={{ background: '#111111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18 }}>
                <div aria-hidden="true" style={{ width: 'clamp(72px, 9vw, 96px)', height: 'clamp(72px, 9vw, 96px)', borderRadius: '50%', background: f.gradient, boxShadow: 'inset 0 0 30px rgba(255,255,255,0.3)' }} />
                <div><p style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 16, color: '#F0F0F0', margin: 0 }}>{f.name}</p><p style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#666666', margin: '6px 0 0' }}>{f.role}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section ref={testimonial.ref as React.RefObject<HTMLElement>} style={{ position: 'relative', background: '#111111', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 'clamp(300px, 50vw, 600px)', height: 'clamp(200px, 30vw, 380px)', borderRadius: '50%', background: IRIDESCENT, opacity: 0.1, filter: 'blur(80px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 880, margin: '0 auto', padding: 'clamp(80px, 11vw, 150px) clamp(20px, 5vw, 56px)', textAlign: 'center' }}>
          <blockquote style={{ fontFamily: DISPLAY, fontWeight: 600, fontStyle: 'italic', fontSize: 'clamp(24px, 3vw, 42px)', lineHeight: 1.3, letterSpacing: '-0.01em', color: '#F0F0F0', margin: 0, ...reveal(testimonial.visible) }}>
            "narika transformed our entire digital presence. The result was beyond what we imagined."
          </blockquote>
          <figure style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, margin: '40px 0 0', ...reveal(testimonial.visible, 0.1) }}>
            <div aria-hidden="true" style={{ width: 44, height: 44, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #67E8F9, #A78BFA 65%, #F9A8D4 100%)' }} />
            <figcaption style={{ textAlign: 'left' }}>
              <span style={{ display: 'block', fontFamily: HEAD, fontWeight: 600, fontSize: 14, color: '#F0F0F0' }}>Elena Marsh</span>
              <span style={{ display: 'block', fontFamily: BODY, fontWeight: 400, fontSize: 13, color: '#666666', marginTop: 2 }}>Founder, Luminary</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section id="contact" ref={footerCta.ref as React.RefObject<HTMLElement>} style={{ position: 'relative', background: '#0A0A0A' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: IRIDESCENT, opacity: 0.85 }} />
        <div style={{ textAlign: 'center', padding: 'clamp(90px, 13vw, 170px) clamp(20px, 5vw, 56px) 0' }}>
          <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 'clamp(56px, 9vw, 120px)', letterSpacing: '-0.03em', lineHeight: 0.95, color: '#F0F0F0', margin: 0, ...reveal(footerCta.visible) }}>
            <span>Ready to build</span><span style={gradientText}>?</span>
          </h2>
          <p style={{ fontFamily: BODY, fontWeight: 300, fontSize: 18, color: '#666666', margin: '28px auto 0', maxWidth: 440, ...reveal(footerCta.visible, 0.08) }}>Let's create something unforgettable.</p>
          <div style={{ marginTop: 40, ...reveal(footerCta.visible, 0.14) }}>
            <a href="#contact" className="narika-lime" style={{ ...limeBtn, fontSize: 18, padding: '18px 48px' }}><span>Start a project</span> <span aria-hidden="true">→</span></a>
          </div>
          <div style={{ marginTop: 24, ...reveal(footerCta.visible, 0.18) }}>
            <a href="mailto:hello@narika.studio" className="narika-mail" style={{ fontFamily: BODY, fontWeight: 400, fontSize: 14, color: '#444444', textDecoration: 'none', transition: 'color 0.3s ease' }}>hello@narika.studio</a>
          </div>
        </div>
        <footer style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, maxWidth: 1240, margin: '0 auto', padding: 'clamp(70px, 9vw, 120px) clamp(20px, 5vw, 56px) 36px' }}>
          <span style={{ fontFamily: BODY, fontWeight: 400, fontSize: 12, color: '#444444' }}>© 2025 narika studio</span>
          <div style={{ display: 'flex', gap: 24 }}>
            {SOCIALS.map(s => <a key={s.label} href={s.href} className="narika-footlink">{s.label}</a>)}
          </div>
        </footer>
        <div aria-hidden="true" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />
      </section>
    </div>
  );
};
