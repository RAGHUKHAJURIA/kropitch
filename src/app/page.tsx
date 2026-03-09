import ScrollReveal from "@/components/ScrollReveal";
import ScrollTextHighlighter from "@/components/ScrollTextHighlighter";
import HeroCursorLight from "@/components/HeroCursorLight";
import HeroParticles from "@/components/HeroParticles";
import AboutKaroPitch from "@/components/AboutKaroPitch";
import FeaturedStartups from "@/components/FeaturedStartups";
import HowItWorks from "@/components/HowItWorks";
import MarqueeCards from "@/components/MarqueeCards";
import Footer from "@/components/Footer";
import styles from "./page.module.css";


export default function Home() {
  return (
    <main className={styles.main}>
      {/* Navigation */}
      <header className={styles.header}>
        <div className={styles.navContainer}>
          <div className={styles.logo} style={{ display: 'flex', alignItems: 'center', gap: '10px', lineHeight: 1 }}>
            {/* Geometric cube icon — matches KaroStartup brand, recolored for dark theme */}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Top face */}
              <polygon points="18,2 34,11 18,20 2,11" fill="#e53935" />
              {/* Left face */}
              <polygon points="2,11 18,20 18,34 2,25" fill="#7c0000" opacity="0.9" />
              {/* Right face */}
              <polygon points="34,11 18,20 18,34 34,25" fill="#6366f1" opacity="0.85" />
            </svg>
            {/* Logo text */}
            <span style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.01em', display: 'flex', gap: '0px' }}>
              <span style={{ color: '#ffffff' }}>KARO</span>
              <span style={{
                background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>PITCH</span>
            </span>
          </div>
          
          <nav className={styles.navMenu}>
            <a href="#" className={`${styles.navItem} ${styles.navItemActive}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              Home
            </a>
            <a href="#about" className={styles.navItem}>About</a>
            <a href="#how-it-works" className={styles.navItem}>How It Works</a>
            <a href="#startups" className={styles.navItem}>Startups</a>
            <div className={styles.navDivider}></div>
            <a href="#partner" className={styles.navItem}>Partner</a>
          </nav>

          <div className={styles.navActions}>
            <button className={styles.langBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z"></path></svg>
              English
              <svg width="12" height="12" style={{ marginLeft: '4px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <a href="#apply" className={styles.navApplyBtn}>
              Apply Now 
              <span className={styles.arrowIcon}>→</span>
            </a>
            <a href="#explore" className={styles.navSecondaryBtn}>
              Explore
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <HeroParticles />
        <HeroCursorLight />
        <div className={`container ${styles.heroCenter}`}>
          <div className={styles.heroCopy}>
            <ScrollReveal delay={0}>
              <span className={styles.badge}>INDIA'S LARGEST FOUNDER PLATFORM</span>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <h1 className={styles.heroTitle}>
                Pitch Your Startup to <br className={styles.desktopOnly} />
                India's <span className={styles.highlightText}>Top Investors</span>
              </h1>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <p className={styles.heroSubtitle}>
                Karo Pitch is a curated platform where founders from across<br className={styles.desktopOnly} />
                India—especially Tier-2, Tier-3 cities and Bharat—can pitch<br className={styles.desktopOnly} />
                their businesses directly to investors and raise funding.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className={styles.heroActions}>
                <button className={styles.primaryButton}>Apply to Pitch</button>
                <button className={styles.secondaryButton}>Explore Startups</button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Scroll Text Highlight Section */}
      <ScrollTextHighlighter text="Introducing Karo Pitch, India's most powerful platform connecting dynamic founders from Bharat with elite investors, turning your ambitious ideas into funded reality." />

      {/* Connector Header */}
      <section className={styles.connectorSection}>
        <div className="container">
          <ScrollReveal>
            <h2 className={styles.connectorHeadline}>
              The Engine for India's Next Big Startups
            </h2>
          </ScrollReveal>
        </div>
      </section>

      {/* About Section */}
      <AboutKaroPitch />

      {/* How It Works */}
      <HowItWorks />

      {/* Who Can Apply */}
      <section id="startups" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '900px', height: '500px',
          background: 'radial-gradient(ellipse, rgba(168,85,247,0.08) 0%, transparent 70%)',
          filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{
                background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)',
                color: '#c084fc', padding: '0.35rem 1rem', borderRadius: '100px',
                fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase'
              }}>Eligibility</span>
            </div>
            <h2 style={{
              textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 1rem'
            }}>Who Can Apply?</h2>
            <p style={{
              textAlign: 'center', color: 'rgba(255,255,255,0.45)',
              fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto 3.5rem'
            }}>
              Real businesses with solid fundamentals, big ambitions, and the drive to scale.
            </p>
          </ScrollReveal>
        </div>

        {/* Full-width marquee — outside container so it spans the viewport */}
        <MarqueeCards />
      </section>

      {/* Investors Section */}
      <section className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px', height: '400px',
          background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)',
          filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            {/* Label */}
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <span style={{
                background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)',
                color: '#818cf8', padding: '0.35rem 1rem', borderRadius: '100px',
                fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase'
              }}>Investor Network</span>
            </div>

            {/* Headline */}
            <h2 style={{
              textAlign: 'center', fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 1rem'
            }}>
              Meet Investors Looking for<br />India's Next Big Startup
            </h2>
            <p style={{
              textAlign: 'center', color: 'rgba(255,255,255,0.45)',
              fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto 3.5rem'
            }}>
              Karo Pitch connects you directly with curated Angels, VCs, and Micro-VCs actively seeking Bharat-focused startups.
            </p>

            {/* Investor type cards */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem', marginBottom: '3.5rem'
            }}>
              {[
                { icon: '👼', type: 'Angel Investors', desc: 'Early-stage founders who\'ve been there, done that — investing wisdom + capital.' },
                { icon: '💼', type: 'Venture Capitalists', desc: 'Institutional funds actively looking for the next breakout startup from Bharat.' },
                { icon: '🚀', type: 'Micro-VCs', desc: 'Specialist funds focused on pre-seed and seed rounds across emerging sectors.' },
              ].map((item, i) => (
                <div key={i} style={{
                  padding: '2rem 1.75rem',
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{item.icon}</div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.6rem', color: '#fff' }}>{item.type}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats row */}
            <div style={{
              display: 'flex', justifyContent: 'center', gap: '4rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              paddingTop: '2.5rem', marginBottom: '3rem'
            }}>
              {[
                { num: '50+', label: 'Active Investors' },
                { num: '₹100 Cr+', label: 'Capital Available' },
                { num: '12+', label: 'Sectors Covered' },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>{stat.num}</div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.25rem' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ textAlign: 'center' }}>
              <button className={styles.primaryButton} style={{ borderRadius: '12px', padding: '1rem 2.5rem', fontSize: '1rem' }}>
                Apply to Pitch
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Startups */}
      <FeaturedStartups />

      {/* Call to Action & Footer */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaInner}>
          <ScrollReveal>
            <h2 className={styles.ctaTitle}>Ready to Pitch Your Startup?</h2>
            <p className={styles.ctaSubtitle}>
              Join thousands of founders making their mark.
            </p>
            <div className={styles.ctaActions}>
              <button className={`${styles.primaryButton} ${styles.btnLight}`}>Apply Now</button>
              <button className={styles.secondaryButton}>Partner With Us</button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
