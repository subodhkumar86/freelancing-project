// Paste the full App.jsx code you provided here// App.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  FiCheckCircle,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowRight,
  FiGlobe,
  FiBox,
  FiShield,
  FiClock
} from 'react-icons/fi';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: 'easeOut' }
};

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="section-title">
    {eyebrow && <motion.p {...fadeUp} className="eyebrow">{eyebrow}</motion.p>}
    <motion.h2 {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }} className="title">{title}</motion.h2>
    {subtitle && (
      <motion.p {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="subtitle">{subtitle}</motion.p>
    )}
  </div>
);

const NavBar = () => (
  <header className="navbar">
    <div className="container nav-inner">
      <a href="#hero" className="brand">
        <img src="./public/logo.jpg" alt="FURNIBRIDGE logo" className="brand-logo" />
      </a>
      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#expertise">Expertise</a>
        <a href="#destinations">Destinations</a>
        <a href="#projects">Projects</a>
        <a href="#process">Process</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <section id="hero" className="hero">
    <div className="hero-overlay" />
    <div className="container hero-body">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="hero-title"
      >
        Transforming Luxury Hospitality Dreams into Reality
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.9 }}
        className="hero-sub"
      >
        Global FF&E & OS&E Sourcing for World-Class Hotels
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.6 }}
        className="cta-row"
      >
        <a href="#expertise" className="btn btn-primary">Explore Our Expertise <FiArrowRight /></a>
        <a href="#projects" className="btn btn-ghost">View Our Portfolio</a>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <SectionTitle
        eyebrow="About Us"
        title="Uncompromising Sourcing for Luxury Hospitality"
        subtitle="Founded by Badal Jain, Interior Design graduate (Jain University, 2006). Began sourcing in 2009 from China & Taiwan, and expanded to Malaysia, Italy, Indonesia, and Vietnam. Serving ultra‑HNI clients and luxury hotels across India, the Middle East, Africa, and island nations. Core Values: Precision, Integrity, Exclusivity, Craftsmanship."
      />
    </div>
  </section>
);

const Expertise = () => (
  <section id="expertise" className="section muted">
    <div className="container">
      <SectionTitle
        eyebrow="Our Expertise"
        title="End‑to‑End FF&E and OS&E"
        subtitle="From concept through installation, we deliver pieces that align perfectly with your brand vision."
      />
      <div className="grid two">
        <motion.div {...fadeUp} className="card">
          <div className="card-icon"><FiBox /></div>
          <h3 className="card-title">FF&E</h3>
          <p className="card-text">Loose furniture, fixed furniture, lighting, soft furnishings, artwork, carpets.</p>
        </motion.div>
        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="card">
          <div className="card-icon"><FiGlobe /></div>
          <h3 className="card-title">OS&E</h3>
          <p className="card-text">Guestroom amenities, bathroom fixtures, tableware, linens, housekeeping equipment, restaurant serviceware.</p>
        </motion.div>
      </div>
    </div>
  </section>
);

const Destinations = () => (
  <section id="destinations" className="section">
    <div className="container">
      <SectionTitle
        eyebrow="Sourcing Destinations"
        title="Global Network, Curated Quality"
        subtitle="China, Indonesia, Malaysia, Vietnam, Italy — selected for craftsmanship, reliability, and consistent excellence."
      />
    </div>
  </section>
);

const Projects = () => {
  const items = [
    'Akshardham Temple – Main Garbha Gruha Lighting, New Delhi (2010): Mitsubishi optic fiber, Cree LEDs, Swarovski crystal chandelier from Austria.',
    'Le Méridien, Goa',
    'Courtyard by Marriott, Ahmedabad',
    'SSLR Project, Karnataka',
    "Poppy’s Group, Tamil Nadu",
    'Vinayaga Hotel, Tamil Nadu',
    'De Mandari Resort, Goa',
    'Attide Boutique, Bangalore',
    'Attide Biz, Bangalore',
    'Miraya Greens, Bangalore',
    'Sarovar Hotels',
    'Intercontinental, Saudi Arabia',
    'Shangri‑La, New Delhi',
    'Rose Garden Hotel, New Delhi'
  ];

  return (
    <section id="projects" className="section muted">
      <div className="container">
        <SectionTitle
          eyebrow="Featured Projects"
          title="A Portfolio That Speaks Luxury"
          subtitle="A curated selection of our work, including projects delivered by our trusted supplier partners to showcase the breadth of our extended sourcing network."
        />
        <div className="grid responsive">
          {items.map((p, i) => (
            <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.04 }} className="card project">
              <div className="project-badge">Hospitality</div>
              <p className="card-text">{p}</p>
            </motion.div>
          ))}
        </div>
        <p className="note">Disclaimer: This portfolio features a combination of projects executed directly by our team and projects completed entirely by our trusted supplier partners.</p>
      </div>
    </section>
  );
};

const WhyChoose = () => (
  <section className="section">
    <div className="container">
      <SectionTitle
        eyebrow="Why Choose Us"
        title="Precision That Protects Your Brand"
        subtitle="Premium network • Luxury hospitality expertise • Boutique & large‑scale capability • Custom finishes • Rigorous QC & on‑time delivery"
      />
      <div className="grid two responsive">
        {[{ icon: <FiShield/>, text: 'Premium sourcing network' },
          { icon: <FiCheckCircle/>, text: 'Luxury hospitality expertise' },
          { icon: <FiBox/>, text: 'Boutique & large-scale capability' },
          { icon: <FiGlobe/>, text: 'Custom finishes and global reach' },
          { icon: <FiClock/>, text: 'Quality control & timely delivery' }].map((f, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="feature">
            <span className="feature-icn">{f.icon}</span>
            <span className="feature-txt">{f.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Process = () => {
  const steps = [
    'Consultation & Briefing',
    'Curated Proposal & Budgeting',
    'Sampling & Approval',
    'Production Oversight',
    'Logistics & Delivery',
    'On‑Site Installation Support'
  ];
  return (
    <section id="process" className="section muted">
      <div className="container">
        <SectionTitle eyebrow="Our Process" title="From Brief to Installation" />
        <ol className="timeline">
          {steps.map((s, i) => (
            <motion.li key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }}>
              <span className="dot" />
              <span>{i + 1}. {s}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="contact">
    <div className="container contact-inner">
      <SectionTitle title="Contact Us" />
      <div className="contact-grid">
        <div className="contact-item"><FiMapPin/> FURNIBRIDGE – ONE TECHNOLOGY INC, Bengaluru, India</div>
        <a className="contact-item" href="mailto:badal@furnibridge.com"><FiMail/> badal@furnibridge.com</a>
        <a className="contact-item" href="tel:+919845655111"><FiPhone/> +91 9845655111</a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container foot-inner">
      <img src="/logo.jpg" alt="FURNIBRIDGE" className="foot-logo" />
      <p>© {new Date().getFullYear()} FURNIBRIDGE. All rights reserved.</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <About />
      <Expertise />
      <Destinations />
      <Projects />
      <WhyChoose />
      <Process />
      <Contact />
      <Footer />

      <style>{`
:root{
  --bg:#f3efe8;
  --ink:#101314;
  --teal:#0e5d5b;
  --teal-600:#0b4847;
  --sand:#cdb8a0;
  --charcoal:#3f4a4d;
  --muted:#e9e5de;
  --white:#ffffff;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family: 'Inter', sans-serif; color:var(--ink); background:var(--bg)}
.container{width:min(1200px,92%);margin-inline:auto}

/* Navbar */
.navbar{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.8);backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid rgba(0,0,0,.06)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;padding:14px 0}
.brand-logo{height:44px;width:auto;display:block}
.nav-links{display:flex;gap:28px;flex-wrap:wrap}
.nav-links a{font-weight:600;color:var(--charcoal);text-decoration:none;transition:.3s}
.nav-links a:hover{color:var(--teal)}

/* Hero */
.hero{position:relative;min-height:88vh;display:grid;place-items:center;background:linear-gradient(135deg,rgba(13,93,91,.55),rgba(205,184,160,.4)), url('/hero.jpg') center/cover no-repeat;}
.hero-overlay{position:absolute;inset:0;background:radial-gradient(80% 70% at 50% 40%, transparent, rgba(0,0,0,.55));}
.hero-body{position:relative;text-align:center;color:var(--white);padding:0 18px}
.hero-title{font-size:clamp(32px,6vw,64px);line-height:1.05;font-weight:800;letter-spacing:.2px}
.hero-sub{margin-top:10px;font-size:clamp(16px,2.2vw,22px);opacity:.95}
.cta-row{margin-top:26px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:999px;font-weight:700;text-decoration:none;border:1px solid transparent;transition:.3s}
.btn-primary{background:var(--teal);color:#fff}
.btn-primary:hover{background:var(--teal-600)}
.btn-ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.6)}
.btn-ghost:hover{background:rgba(255,255,255,.15)}

/* Sections */
.section{padding:84px 0}
.section.muted{background:var(--muted)}
.section-title{text-align:center;max-width:900px;margin:0 auto 36px}
.eyebrow{letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--teal)}
.title{font-size:clamp(26px,3.2vw,40px);margin:8px 0 10px}
.subtitle{color:#4b5563;line-height:1.7}
.grid{display:grid;gap:22px}
.grid.two{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.grid.three{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.grid.responsive{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}

.card{background:#fff;border-radius:20px;padding:26px;box-shadow:0 8px 30px rgba(0,0,0,.06);border:1px solid rgba(0,0,0,.05);transition:.3s}
.card:hover{transform:translateY(-4px);box-shadow:0 12px 36px rgba(0,0,0,.08)}
.card-icon{width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,var(--teal),var(--sand));display:grid;place-items:center;color:#fff;font-size:26px;margin-bottom:14px}
.card-title{margin:6px 0 10px;font-size:22px}
.card-text{color:#475569;line-height:1.6}

.project{position:relative}
.project-badge{position:absolute;top:12px;right:12px;background:var(--teal);color:#fff;padding:6px 10px;border-radius:999px;font-size:12px;font-weight:700}
.note{margin-top:22px;color:#6b7280;text-align:center;font-size:14px}

.feature{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid rgba(0,0,0,.05);padding:16px;border-radius:16px;box-shadow:0 6px 18px rgba(0,0,0,.05);transition:.3s}
.feature:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,.08)}
.feature-icn{font-size:24px;color:var(--teal)}
.feature-txt{font-weight:600;color:var(--charcoal)}

.contact{background:var(--muted);padding:64px 0}
.contact-inner{display:grid;gap:22px;max-width:800px;margin:0 auto;text-align:center}
.contact-grid{display:grid;gap:18px}
.contact-item{display:flex;align-items:center;gap:12px;font-weight:500;color:var(--ink);text-decoration:none;transition:.3s}
.contact-item:hover{color:var(--teal)}

.footer{background:var(--charcoal);color:var(--white);padding:32px 0;text-align:center}
.foot-logo{height:36px;width:auto;margin-bottom:12px}

.timeline{list-style:none;padding-left:0;counter-reset:step;position:relative}
.timeline li{position:relative;padding-left:36px;margin-bottom:24px}
.timeline li .dot{position:absolute;left:0;top:4px;width:12px;height:12px;background:var(--teal);border-radius:50%;counter-increment:step}
.timeline li span:last-child{font-weight:500;color:var(--ink)}

@media(max-width:768px){
  .nav-links{gap:16px}
  .hero-title{font-size:clamp(28px,8vw,48px)}
  .hero-sub{font-size:clamp(14px,4vw,20px)}
  .grid.two,.grid.responsive{grid-template-columns:1fr}
  .cta-row{flex-direction:column}
}
      `}</style>
    </>
  );
}
