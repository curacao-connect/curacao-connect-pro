'use client';

import { useState, useEffect, useRef } from 'react';

type ModalId =
  | 'getStartedModal' | 'agentModal' | 'waModal' | 'partnerModal'
  | 'planBasicModal' | 'planProModal' | 'planEnterpriseModal'
  | 'hotelsModal' | 'restaurantsModal' | 'carsModal' | 'barsModal'
  | 'webModal' | 'stackModal';

interface ToastState {
  show: boolean;
  title: string;
  msg: string;
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);
  const [toast, setToast] = useState<ToastState>({ show: false, title: '', msg: '' });
  const [agentBarsVisible, setAgentBarsVisible] = useState(false);
  const agentsSectionRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (title: string, msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, title, msg });
    toastTimerRef.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 4000);
  };

  // Header scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fade-up intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Agent progress bars observer
  useEffect(() => {
    const section = agentsSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAgentBarsVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Escape key to close modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveModal(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = activeModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeModal]);

  // Auto welcome toast — inline to avoid unstable showToast dep
  useEffect(() => {
    const t = setTimeout(() => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ show: true, title: '👋 Welcome to Curaçao Connect Pro!', msg: 'Explore our AI Tourism Platform — click any section to learn more.' });
      toastTimerRef.current = setTimeout(() => setToast((p) => ({ ...p, show: false })), 4000);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  const openModal = (id: ModalId) => setActiveModal(id);
  const closeModal = () => setActiveModal(null);

  const showComingSoon = (feature: string) => {
    closeModal();
    const label = feature.charAt(0).toUpperCase() + feature.slice(1);
    showToast('🚀 Coming Soon!', `${label} — launching August 2026.`);
  };

  const showWAToast = () => {
    closeModal();
    showToast('💬 Opening WhatsApp...', 'Connecting to +5999 523 0683 — AI Concierge ready!');
  };

  const barWidth = (w: number) => ({ width: agentBarsVisible ? `${w}%` : '0%' });

  return (
    <>
      {/* ── HEADER ── */}
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="container">
          <a href="#" className="logo">
            <div className="logo-icon">🌊</div>
            <div className="logo-text">Curaçao <span>Connect</span> Pro</div>
          </a>
          <nav>
            <a href="#pillars">Services</a>
            <a href="#agents">Travel Agents</a>
            <a href="#pricing">Pricing</a>
            <a href="#stack">Platform</a>
          </nav>
          <div className="nav-cta">
            <button className="btn btn-secondary" onClick={() => openModal('partnerModal')}>Partner Login</button>
            <button className="btn btn-primary" onClick={() => openModal('getStartedModal')}>Get Started →</button>
          </div>
          <button className="hamburger" onClick={() => setMobileNavOpen((v) => !v)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile nav */}
      <div className={`mobile-nav${mobileNavOpen ? ' open' : ''}`}>
        <a href="#pillars" onClick={() => setMobileNavOpen(false)}>Services</a>
        <a href="#agents" onClick={() => setMobileNavOpen(false)}>Travel Agents</a>
        <a href="#pricing" onClick={() => setMobileNavOpen(false)}>Pricing</a>
        <a href="#stack" onClick={() => setMobileNavOpen(false)}>Platform</a>
        <button
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
          onClick={() => { openModal('getStartedModal'); setMobileNavOpen(false); }}
        >
          Get Started →
        </button>
      </div>

      {/* ── HERO ── */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-glow" />
        <div className="hero-glow-2" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-content">
            <div className="hero-badge fade-up">🌟 NOW IN BETA — CURAÇAO&apos;S FIRST AI TOURISM PLATFORM</div>
            <h1 className="fade-up fade-up-delay-1">
              Curaçao <em>Connect</em> Pro<br />
              <span style={{ fontSize: '0.6em', color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>AI Tourism Concierge Platform</span>
            </h1>
            <p className="subtitle fade-up fade-up-delay-2">
              Connecting visitors, local businesses, and travel agents through{' '}
              <strong style={{ color: '#25D366' }}>WhatsApp</strong> and the web. Discover, book, and experience the best of Curaçao.
            </p>
            <div className="hero-actions fade-up fade-up-delay-3">
              <button className="btn btn-primary" onClick={() => openModal('getStartedModal')} style={{ fontSize: '1rem', padding: '16px 36px' }}>
                🏨 List Your Business
              </button>
              <button className="btn btn-secondary" onClick={() => openModal('agentModal')} style={{ fontSize: '1rem', padding: '16px 36px' }}>
                🤝 I&apos;m a Travel Agent
              </button>
            </div>
            <div className="hero-stats fade-up fade-up-delay-4">
              <div className="stat">
                <div className="stat-number">4<span>+</span></div>
                <div className="stat-label">Business Categories</div>
              </div>
              <div className="stat">
                <div className="stat-number">12<span>–15%</span></div>
                <div className="stat-label">Agent Commission</div>
              </div>
              <div className="stat">
                <div className="stat-number">24<span>/7</span></div>
                <div className="stat-label">AI Concierge</div>
              </div>
              <div className="stat">
                <div className="stat-number">$49<span>/mo</span></div>
                <div className="stat-label">Starting Price</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll"><div className="scroll-line" /></div>
      </section>

      {/* Divider */}
      <div className="divider" style={{ background: '#0A192F' }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="#112240" />
        </svg>
      </div>

      {/* ── CARDS SECTION ── */}
      <section className="cards-section" id="audiences">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <span className="section-tag tag-teal">WHO IT&apos;S FOR</span>
            <h2 className="fade-up">Three sides of the <span className="gradient-text">same platform</span></h2>
            <p className="fade-up fade-up-delay-1" style={{ marginTop: '16px' }}>
              One unified platform that serves travelers, empowers local businesses, and rewards travel agents with automated commissions.
            </p>
          </div>
          <div className="cards-grid">
            <div className="audience-card travelers fade-up fade-up-delay-1">
              <div className="card-tag tag-blue">TRAVELERS</div>
              <div className="card-icon">📱</div>
              <h3 style={{ color: 'var(--teal)' }}>WhatsApp-First Discovery</h3>
              <p>Chat, ask, explore, and book instantly. No app downloads required — just message and go.</p>
              <div className="card-feature">Real-time availability &amp; pricing</div>
              <div className="card-feature">Natural language search</div>
              <div className="card-feature">Instant booking confirmation</div>
              <div className="card-feature">Multilingual support</div>
              <button className="btn btn-secondary" style={{ marginTop: '24px', width: '100%', justifyContent: 'center' }} onClick={() => openModal('waModal')}>
                💬 Try WhatsApp Demo
              </button>
            </div>
            <div className="audience-card web fade-up fade-up-delay-2">
              <div className="card-tag tag-blue">WEB BOOKING</div>
              <div className="card-icon">🌐</div>
              <h3 style={{ color: 'var(--teal)' }}>Browse, Compare &amp; Book</h3>
              <p>Full web experience with rich listings, photos, reviews, and seamless payment — on any device.</p>
              <div className="card-feature">Visual property galleries</div>
              <div className="card-feature">Side-by-side comparison</div>
              <div className="card-feature">Secure Stripe payments</div>
              <div className="card-feature">Instant booking receipts</div>
              <button className="btn btn-secondary" style={{ marginTop: '24px', width: '100%', justifyContent: 'center' }} onClick={() => openModal('webModal')}>
                🌐 Explore Web Platform
              </button>
            </div>
            <div className="audience-card partners fade-up fade-up-delay-3">
              <div className="card-tag tag-red">LOCAL BUSINESSES</div>
              <div className="card-icon">🏪</div>
              <h3 style={{ color: 'var(--orange)' }}>Powerful Business Dashboard</h3>
              <p>Manage your listings, promotions, and bookings from one beautiful dashboard. Go live in minutes.</p>
              <div className="card-feature orange">Real-time booking management</div>
              <div className="card-feature orange">Analytics &amp; revenue tracking</div>
              <div className="card-feature orange">AI-powered promotion tools</div>
              <div className="card-feature orange">Notion CRM integration</div>
              <button className="btn btn-orange" style={{ marginTop: '24px', width: '100%', justifyContent: 'center' }} onClick={() => openModal('partnerModal')}>
                🏪 List Your Business
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider" style={{ background: '#112240' }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,60 C360,0 1080,0 1440,60 L1440,0 L0,0 Z" fill="#0A192F" />
        </svg>
      </div>

      {/* ── AI CONCIERGE ── */}
      <section className="concierge-section" id="concierge">
        <div className="container">
          <div className="concierge-center fade-up">
            <div className="concierge-bot">🤖</div>
            <span className="section-tag tag-teal">AI CONCIERGE LAYER</span>
            <h2>Your <span className="gradient-text">intelligent guide</span> to Curaçao</h2>
            <p style={{ marginTop: '16px' }}>
              Powered by GPT-4 and Claude, our AI concierge understands natural language, makes smart recommendations, checks real-time availability, and guides visitors from discovery to booking — 24/7.
            </p>
            <div className="concierge-features">
              <div className="concierge-feature"><span>⚡</span> Natural Language Understanding</div>
              <div className="concierge-feature"><span>🎯</span> Smart Recommendations</div>
              <div className="concierge-feature"><span>⏱️</span> Real-Time Availability</div>
              <div className="concierge-feature"><span>🔒</span> Secure Transactions</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE PILLARS ── */}
      <section className="pillars-section" id="pillars">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <span className="section-tag tag-teal">SERVICES</span>
            <h2 className="fade-up">Four pillars, <span className="gradient-text">one platform</span></h2>
            <p className="fade-up fade-up-delay-1" style={{ marginTop: '16px' }}>Every category of Curaçao hospitality, intelligently connected through our AI concierge.</p>
          </div>
          <div className="pillars-grid">
            <div className="pillar-card hotels fade-up fade-up-delay-1" onClick={() => openModal('hotelsModal')}>
              <span className="pillar-icon">🏨</span>
              <div className="pillar-title">HOTELS</div>
              <p className="pillar-desc">From boutique to resort — every accommodation category, bookable in seconds.</p>
              <ul className="pillar-features">
                <li><span className="dot" />Real-time inventory sync</li>
                <li><span className="dot" />Smart traveler matching</li>
                <li><span className="dot" />Direct booking engine</li>
                <li><span className="dot" />24/7 guest support AI</li>
              </ul>
              <button className="btn btn-secondary" style={{ marginTop: '24px', width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>View Details →</button>
            </div>
            <div className="pillar-card restaurants fade-up fade-up-delay-2" onClick={() => openModal('restaurantsModal')}>
              <span className="pillar-icon">🍽️</span>
              <div className="pillar-title">RESTAURANTS</div>
              <p className="pillar-desc">From local seafood spots to fine dining — menus, reservations, and local specials.</p>
              <ul className="pillar-features">
                <li><span className="dot" />Live menus &amp; hours</li>
                <li><span className="dot" />Table reservation engine</li>
                <li><span className="dot" />Local specials &amp; promos</li>
                <li><span className="dot" />Reviews &amp; ratings</li>
              </ul>
              <button className="btn btn-secondary-orange" style={{ marginTop: '24px', width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>View Details →</button>
            </div>
            <div className="pillar-card cars fade-up fade-up-delay-3" onClick={() => openModal('carsModal')}>
              <span className="pillar-icon">🚗</span>
              <div className="pillar-title">CAR RENTALS</div>
              <p className="pillar-desc">Compare, book, and pick up — all major rental companies on one platform.</p>
              <ul className="pillar-features">
                <li><span className="dot" />Live vehicle availability</li>
                <li><span className="dot" />Competitive rate comparison</li>
                <li><span className="dot" />Insurance options included</li>
                <li><span className="dot" />Easy pickup / drop-off</li>
              </ul>
              <button className="btn btn-secondary" style={{ marginTop: '24px', width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>View Details →</button>
            </div>
            <div className="pillar-card bars fade-up fade-up-delay-4" onClick={() => openModal('barsModal')}>
              <span className="pillar-icon">🍹</span>
              <div className="pillar-title">BARS &amp; NIGHTLIFE</div>
              <p className="pillar-desc">Events, happy hours, VIP access — the full Curaçao nightlife experience.</p>
              <ul className="pillar-features">
                <li><span className="dot" />Events &amp; parties calendar</li>
                <li><span className="dot" />Happy hour alerts</li>
                <li><span className="dot" />VIP experience booking</li>
                <li><span className="dot" />Local insider guides</li>
              </ul>
              <button className="btn btn-secondary-orange" style={{ marginTop: '24px', width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>View Details →</button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider" style={{ background: '#112240' }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,60 C360,0 1080,0 1440,60 L1440,0 L0,0 Z" fill="#0A192F" />
        </svg>
      </div>

      {/* ── TRAVEL AGENTS ── */}
      <section className="agents-section" id="agents" ref={agentsSectionRef}>
        <div className="container">
          <div className="agents-content">
            <div className="agents-visual fade-up">
              <div className="commission-badge">💼 12–15% Commission</div>
              <h3 style={{ marginBottom: '20px', color: 'var(--white)' }}>Your earnings dashboard</h3>
              <div className="agent-metric">
                <div className="agent-metric-label">Hotels — 15% commission</div>
                <div className="agent-metric-bar">
                  <div className="agent-metric-fill" style={{ ...barWidth(85), background: 'linear-gradient(90deg,var(--teal),var(--teal-dark))' }} />
                </div>
              </div>
              <div className="agent-metric">
                <div className="agent-metric-label">Restaurants — 10% commission</div>
                <div className="agent-metric-bar">
                  <div className="agent-metric-fill" style={{ ...barWidth(60), background: 'linear-gradient(90deg,var(--orange),var(--orange-dark))' }} />
                </div>
              </div>
              <div className="agent-metric">
                <div className="agent-metric-label">Car Rentals — 12% commission</div>
                <div className="agent-metric-bar">
                  <div className="agent-metric-fill" style={{ ...barWidth(70), background: 'linear-gradient(90deg,#7B61FF,#5B41DF)' }} />
                </div>
              </div>
              <div className="agent-metric">
                <div className="agent-metric-label">Bars &amp; Nightlife — 8% commission</div>
                <div className="agent-metric-bar">
                  <div className="agent-metric-fill" style={{ ...barWidth(45), background: 'linear-gradient(90deg,#FF6B35,#CC4400)' }} />
                </div>
              </div>
              <div style={{ marginTop: '28px', padding: '16px', borderRadius: '12px', background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.15)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>This month&apos;s earnings</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--teal)' }}>$2,847 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}>USD</span></div>
                <div style={{ fontSize: '0.8rem', color: '#22c55e', marginTop: '4px' }}>↑ +23% vs last month</div>
              </div>
            </div>
            <div className="agents-info fade-up fade-up-delay-2">
              <span className="section-tag tag-orange">TRAVEL AGENT PORTAL</span>
              <h2>Earn while you <span className="gradient-text">recommend paradise</span></h2>
              <p style={{ marginTop: '16px', marginBottom: '24px' }}>
                Join our global travel agent network and earn automated commissions on every booking you generate. No invoicing, no chasing payments — just pure earnings.
              </p>
              <ul className="agent-feature-list">
                <li><span className="icon">💰</span>12–15% commission on all hotel bookings, auto-calculated and paid monthly</li>
                <li><span className="icon">📊</span>Real-time performance analytics and booking tracking dashboard</li>
                <li><span className="icon">🔗</span>Unique referral links and custom landing pages for your clients</li>
                <li><span className="icon">⚡</span>Instant payouts via Stripe Connect — no minimum threshold</li>
                <li><span className="icon">🌍</span>Serve clients globally; all bookings in USD with multi-currency display</li>
              </ul>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button className="btn btn-orange" onClick={() => openModal('agentModal')}>🤝 Join as Travel Agent</button>
                <button className="btn btn-secondary" onClick={() => openModal('agentModal')}>Learn About Commissions</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider" style={{ background: '#0A192F' }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,0 C360,60 1080,60 1440,0 L1440,60 L0,60 Z" fill="#112240" />
        </svg>
      </div>

      {/* ── PRICING ── */}
      <section className="pricing-section" id="pricing">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <span className="section-tag tag-orange">REVENUE ENGINE</span>
            <h2 className="fade-up">Simple, transparent <span className="gradient-text">pricing</span></h2>
            <p className="fade-up fade-up-delay-1" style={{ marginTop: '16px' }}>Local business subscriptions — go live in minutes. No hidden fees, cancel any time.</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card fade-up fade-up-delay-1">
              <div className="plan-name">BASIC</div>
              <div className="price">
                <span className="price-amount">$49</span>
                <span className="price-period"> / month</span>
              </div>
              <div className="price-desc">Perfect for starting businesses</div>
              <ul className="plan-features">
                <li><span className="check">✓</span> 1 business listing</li>
                <li><span className="check">✓</span> Basic AI chatbot responses</li>
                <li><span className="check">✓</span> Up to 50 bookings/month</li>
                <li><span className="check">✓</span> WhatsApp integration</li>
                <li><span className="check">✓</span> Analytics dashboard</li>
                <li className="disabled"><span className="cross">✗</span> Priority placement</li>
                <li className="disabled"><span className="cross">✗</span> Custom promotions</li>
                <li className="disabled"><span className="cross">✗</span> Travel agent visibility</li>
              </ul>
              <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('planBasicModal')}>Choose Basic</button>
            </div>
            <div className="pricing-card featured fade-up fade-up-delay-2">
              <div className="plan-name">PRO</div>
              <div className="price">
                <span className="price-amount">$149</span>
                <span className="price-period"> / month</span>
              </div>
              <div className="price-desc">For growing hospitality businesses</div>
              <ul className="plan-features">
                <li><span className="check">✓</span> Up to 5 listings</li>
                <li><span className="check">✓</span> Advanced AI concierge</li>
                <li><span className="check">✓</span> Unlimited bookings</li>
                <li><span className="check">✓</span> WhatsApp + Web</li>
                <li><span className="check">✓</span> Advanced analytics</li>
                <li><span className="check">✓</span> Priority placement</li>
                <li><span className="check">✓</span> Custom promotions</li>
                <li><span className="check">✓</span> Travel agent visibility</li>
              </ul>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('planProModal')}>Choose Pro</button>
            </div>
            <div className="pricing-card fade-up fade-up-delay-3">
              <div className="plan-name">ENTERPRISE</div>
              <div className="price">
                <span className="price-amount">$399</span>
                <span className="price-period"> / month</span>
              </div>
              <div className="price-desc">For hotel groups &amp; resort chains</div>
              <ul className="plan-features">
                <li><span className="check">✓</span> Unlimited listings</li>
                <li><span className="check">✓</span> Custom AI persona</li>
                <li><span className="check">✓</span> Unlimited bookings</li>
                <li><span className="check">✓</span> All channels + API</li>
                <li><span className="check">✓</span> White-label options</li>
                <li><span className="check">✓</span> Top priority placement</li>
                <li><span className="check">✓</span> Dedicated account manager</li>
                <li><span className="check">✓</span> Custom commission rates</li>
              </ul>
              <button className="btn btn-orange" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('planEnterpriseModal')}>Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider" style={{ background: '#112240' }}>
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,60 C360,0 1080,0 1440,60 L1440,0 L0,0 Z" fill="#0A192F" />
        </svg>
      </div>

      {/* ── PLATFORM STACK ── */}
      <section className="stack-section" id="stack">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <span className="section-tag tag-teal">PLATFORM STACK</span>
            <h2 className="fade-up">Built on <span className="gradient-text">world-class infrastructure</span></h2>
            <p className="fade-up fade-up-delay-1" style={{ marginTop: '16px' }}>Enterprise-grade reliability powered by the best tools in the industry.</p>
          </div>
          <div className="stack-grid">
            <div className="stack-card fade-up fade-up-delay-1" onClick={() => openModal('stackModal')}>
              <div className="stack-icon" style={{ background: 'rgba(0,229,255,0.1)', color: 'var(--teal)' }}>🗂️</div>
              <div className="stack-name">Notion CRM</div>
              <div className="stack-desc">Centralize leads, contacts, and partner relationships with two-way sync</div>
            </div>
            <div className="stack-card fade-up fade-up-delay-2" onClick={() => openModal('stackModal')}>
              <div className="stack-icon" style={{ background: 'rgba(255,255,255,0.08)' }}>▲</div>
              <div className="stack-name">Vercel Web App</div>
              <div className="stack-desc">Fast, scalable, SEO-optimized Next.js frontend with global CDN</div>
            </div>
            <div className="stack-card fade-up fade-up-delay-3" onClick={() => openModal('stackModal')}>
              <div className="stack-icon" style={{ background: 'rgba(255,107,53,0.1)' }}>☁️</div>
              <div className="stack-name">Cloudflare Workers</div>
              <div className="stack-desc">Edge-powered APIs for speed, security, and sub-millisecond reliability</div>
            </div>
            <div className="stack-card fade-up fade-up-delay-4" onClick={() => openModal('stackModal')}>
              <div className="stack-icon" style={{ background: 'rgba(0,229,255,0.1)' }}>🐘</div>
              <div className="stack-name">Neon Postgres</div>
              <div className="stack-desc">Serverless PostgreSQL database built for scale and zero cold starts</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CALLOUT ── */}
      <section className="callout-section">
        <div className="container">
          <div className="callout-grid">
            <div className="callout-item fade-up">
              <div className="callout-icon">💬</div>
              <div>
                <h4>AI-Powered Conversations</h4>
                <p>GPT-4 + Claude AI handles traveler queries 24/7 in multiple languages — English, Dutch, Papiamentu, and Spanish.</p>
              </div>
            </div>
            <div className="callout-item fade-up fade-up-delay-1">
              <div className="callout-icon">🔒</div>
              <div>
                <h4>Secure Payments &amp; Data</h4>
                <p>Stripe Connect for subscriptions and commissions. All data encrypted in transit and at rest. GDPR compliant.</p>
              </div>
            </div>
            <div className="callout-item fade-up fade-up-delay-2">
              <div className="callout-icon">🌴</div>
              <div>
                <h4>Built for Curaçao by Curaçao</h4>
                <p>Deep local knowledge baked into every recommendation. We know the best spots because we live here.</p>
              </div>
            </div>
            <div className="callout-item fade-up fade-up-delay-3">
              <div className="callout-icon">❤️</div>
              <div>
                <h4>Local Heart. Global Reach.</h4>
                <p>Serving global travel agents and international visitors while keeping every ANG spent in the local economy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag tag-teal fade-up">READY TO CONNECT?</span>
          <h2 className="fade-up fade-up-delay-1">Start today. <span className="gradient-text">Go live this week.</span></h2>
          <p className="fade-up fade-up-delay-2" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Join Curaçao&apos;s first AI tourism platform. List your business, join as a travel agent, or explore as a traveler.
          </p>
          <div className="cta-actions fade-up fade-up-delay-3">
            <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }} onClick={() => openModal('getStartedModal')}>
              🏨 List My Business — Free Trial
            </button>
            <button className="btn btn-secondary" style={{ fontSize: '1rem', padding: '16px 36px' }} onClick={() => openModal('agentModal')}>
              🤝 Become a Travel Agent
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="logo" style={{ marginBottom: '16px', display: 'inline-flex' }}>
                <div className="logo-icon">🌊</div>
                <div className="logo-text" style={{ marginLeft: '12px' }}>Curaçao <span>Connect</span> Pro</div>
              </a>
              <p>Curaçao&apos;s first AI-powered tourism concierge platform. Connecting travelers, local businesses, and global travel agents through WhatsApp and the web.</p>
              <div className="social-links" style={{ marginTop: '16px' }}>
                <a href="#" className="social-link" title="Instagram">📸</a>
                <a href="#" className="social-link" title="WhatsApp" onClick={(e) => { e.preventDefault(); openModal('waModal'); }}>💬</a>
                <a href="#" className="social-link" title="LinkedIn">💼</a>
                <a href="https://github.com/curacao-connect/curacao-connect-pro" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">⌨️</a>
              </div>
            </div>
            <div className="footer-links">
              <h5>Platform</h5>
              <ul>
                <li><a href="#pillars">Hotels</a></li>
                <li><a href="#pillars">Restaurants</a></li>
                <li><a href="#pillars">Car Rentals</a></li>
                <li><a href="#pillars">Bars &amp; Nightlife</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h5>Business</h5>
              <ul>
                <li><a href="#pricing">Pricing Plans</a></li>
                <li><a href="#agents">Travel Agents</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); openModal('partnerModal'); }}>Partner Portal</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); openModal('getStartedModal'); }}>Get Started</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h5>Company</h5>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Curaçao Connect Pro. All rights reserved. Built with ❤️ in Curaçao.</p>
            <div className="footer-tagline">
              <div className="big">CONNECT • DISCOVER • EXPERIENCE</div>
              <div className="small">The best of Curaçao, connected. — Local heart. Global reach.</div>
            </div>
          </div>
        </div>
      </footer>

      {/* ── WHATSAPP FLOAT ── */}
      <button className="whatsapp-float" onClick={() => openModal('waModal')} title="Chat on WhatsApp">
        <div className="whatsapp-pulse" />
        💬
        <div className="whatsapp-tooltip">Chat with AI Concierge</div>
      </button>

      {/* ── TOAST ── */}
      <div className={`toast${toast.show ? ' show' : ''}`}>
        <div className="toast-icon">💬</div>
        <div>
          <div className="toast-title">{toast.title}</div>
          <div className="toast-msg">{toast.msg}</div>
        </div>
      </div>

      {/* ══════════════════ MODALS ══════════════════ */}

      {/* Get Started */}
      <div className={`modal-overlay${activeModal === 'getStartedModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🏨</div>
          <h3>List Your Business on Curaçao Connect Pro</h3>
          <p>Join <span className="highlight">Curaçao&apos;s first AI tourism platform</span> and start receiving bookings from travelers and global travel agents.</p>
          <ul className="modal-list">
            <li>14-day free trial — no credit card required</li>
            <li>Go live in under 10 minutes with our setup wizard</li>
            <li>AI concierge handles inquiries 24/7 automatically</li>
            <li>Receive bookings via WhatsApp + your web listing</li>
            <li>Track revenue and analytics in your dashboard</li>
          </ul>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>🎁 <em>Beta launch — first 50 businesses get 3 months free on the Pro plan.</em></p>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => showComingSoon('business signup')}>Start Free Trial →</button>
            <button className="btn btn-secondary" onClick={closeModal}>View Pricing First</button>
          </div>
        </div>
      </div>

      {/* Travel Agent */}
      <div className={`modal-overlay${activeModal === 'agentModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🤝</div>
          <h3>Travel Agent Commission Program</h3>
          <p>Earn <span className="highlight">12–15% commission</span> on every booking you refer — paid automatically via Stripe Connect, no invoicing needed.</p>
          <ul className="modal-list">
            <li><strong>Hotels:</strong> 15% per booking (highest in the market)</li>
            <li><strong>Car Rentals:</strong> 12% per booking</li>
            <li><strong>Restaurants:</strong> 10% per reservation value</li>
            <li><strong>Bars &amp; Nightlife:</strong> 8% on VIP packages</li>
            <li>Monthly automatic payouts, no minimum threshold</li>
            <li>Unique referral links + branded client landing pages</li>
            <li>Real-time dashboard showing all bookings &amp; earnings</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-orange" onClick={() => showComingSoon('travel agent portal')}>Join Agent Network →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* WhatsApp Demo */}
      <div className={`modal-overlay${activeModal === 'waModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">💬</div>
          <h3>WhatsApp AI Concierge Demo</h3>
          <p>This is how your travelers experience Curaçao Connect Pro — through a natural WhatsApp conversation.</p>
          <div className="wa-chat">
            <div className="wa-header">
              <div className="wa-avatar">🤖</div>
              <div>
                <div className="wa-name">Curaçao Connect Pro</div>
                <div className="wa-status">● Online</div>
              </div>
            </div>
            <div className="wa-messages">
              <div className="wa-msg received">Hi! I&apos;m your AI guide to Curaçao 🌊 Where are you staying and what are you looking for?<div className="time">09:42</div></div>
              <div className="wa-msg sent">We arrive next Friday, 2 adults, looking for a boutique hotel near Willemstad and a good seafood restaurant nearby<div className="time">09:43</div></div>
              <div className="wa-msg received">Perfect! I found 3 boutique hotels in Pietermaai with availability: 1) Kura Hulanda (from $189/night ⭐4.8) 2) Avila Beach Hotel (from $155/night ⭐4.6) 3) Scuba Lodge (from $129/night ⭐4.5). Which interests you?<div className="time">09:43</div></div>
              <div className="wa-msg sent">Kura Hulanda sounds great! And yes please for the restaurant 🍽️<div className="time">09:44</div></div>
              <div className="wa-msg received">✅ Checking availability for Kura Hulanda... Available! Shall I book it? And I&apos;ll reserve a table at Gouverneur de Rouville — the best harbor-view seafood in the city!<div className="time">09:44</div></div>
            </div>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '12px' }}>🚀 This is a demo flow. Live soon at <strong style={{ color: 'var(--teal)' }}>+5999 523 0683</strong></p>
          <div className="modal-actions" style={{ marginTop: '20px' }}>
            <button className="btn btn-primary" onClick={showWAToast}>📱 Message on WhatsApp</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Partner Portal */}
      <div className={`modal-overlay${activeModal === 'partnerModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🏪</div>
          <h3>Business Partner Dashboard</h3>
          <p>Your <span className="highlight">all-in-one control center</span> for managing your Curaçao business on the platform.</p>
          <ul className="modal-list">
            <li>Real-time booking notifications and management</li>
            <li>Revenue and performance analytics</li>
            <li>AI-generated promotional content creation</li>
            <li>Travel agent referral tracking</li>
            <li>Guest communication via AI concierge</li>
            <li>Notion CRM sync for lead management</li>
          </ul>
          <p style={{ fontSize: '0.85rem', padding: '12px', background: 'rgba(0,229,255,0.05)', borderRadius: '8px', borderLeft: '3px solid var(--teal)' }}>
            🔔 Partner portal launching <strong style={{ color: 'var(--teal)' }}>August 2026</strong>. Beta partners get 3 months free.
          </p>
          <div className="modal-actions" style={{ marginTop: '20px' }}>
            <button className="btn btn-orange" onClick={() => showComingSoon('partner portal')}>Join Beta Waitlist →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Plan — Basic */}
      <div className={`modal-overlay${activeModal === 'planBasicModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🌱</div>
          <h3>Basic Plan — $49/month</h3>
          <p>Perfect for independent hotels, restaurants, and bars just getting started on the platform.</p>
          <ul className="modal-list">
            <li>1 business listing with photos and description</li>
            <li>Up to 50 bookings per month</li>
            <li>WhatsApp AI concierge integration</li>
            <li>Basic analytics and revenue dashboard</li>
            <li>14-day free trial — cancel anytime</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => showComingSoon('Basic plan checkout')}>Start 14-Day Free Trial →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Compare Plans</button>
          </div>
        </div>
      </div>

      {/* Plan — Pro */}
      <div className={`modal-overlay${activeModal === 'planProModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">⭐</div>
          <h3>Pro Plan — $149/month</h3>
          <p>The <span className="highlight">most popular</span> plan for growing hospitality businesses ready to scale.</p>
          <ul className="modal-list">
            <li>Up to 5 listings across different categories</li>
            <li>Unlimited bookings — no caps, no overages</li>
            <li>Advanced AI concierge with custom personality</li>
            <li>Priority placement in search results</li>
            <li>Full travel agent visibility &amp; commissions</li>
            <li>Custom promotions, deals, and seasonal offers</li>
            <li>Advanced analytics with revenue forecasting</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => showComingSoon('Pro plan checkout')}>Start 14-Day Free Trial →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Talk to Sales</button>
          </div>
        </div>
      </div>

      {/* Plan — Enterprise */}
      <div className={`modal-overlay${activeModal === 'planEnterpriseModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🏢</div>
          <h3>Enterprise Plan — $399/month</h3>
          <p>For hotel groups, resort chains, and tourism boards managing multiple properties at scale.</p>
          <ul className="modal-list">
            <li>Unlimited listings across all categories</li>
            <li>Custom AI persona with your brand voice</li>
            <li>White-label booking portal option</li>
            <li>Dedicated account manager and priority support</li>
            <li>Custom commission rates for your agent network</li>
            <li>API access for CRM and PMS integration</li>
            <li>Custom SLA and data residency options</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-orange" onClick={() => showComingSoon('Enterprise sales contact')}>Contact Sales Team →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Hotels Modal */}
      <div className={`modal-overlay${activeModal === 'hotelsModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🏨</div>
          <h3>Hotels — Full Feature Set</h3>
          <p>Connect your hotel to the AI concierge and start receiving bookings from travelers and global agents.</p>
          <ul className="modal-list">
            <li>Real-time inventory sync via channel manager API</li>
            <li>Smart matching — AI recommends your hotel to ideal guests</li>
            <li>Direct booking engine embedded in WhatsApp &amp; web</li>
            <li>Automated guest pre-arrival communication</li>
            <li>Travel agent commission tracking — 15% per booking</li>
            <li>Review management and response automation</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => showComingSoon('hotel onboarding')}>List My Hotel →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Restaurants Modal */}
      <div className={`modal-overlay${activeModal === 'restaurantsModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🍽️</div>
          <h3>Restaurants — Full Feature Set</h3>
          <p>Turn your restaurant into a bookable destination for every traveler who arrives on the island.</p>
          <ul className="modal-list">
            <li>Live menu management — update dishes and prices instantly</li>
            <li>Table reservation engine with WhatsApp confirmation</li>
            <li>Local specials and promotions calendar</li>
            <li>Automated review aggregation and response</li>
            <li>Travel agent referral tracking — 10% commission</li>
            <li>Happy hour and event promotion tools</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-orange" onClick={() => showComingSoon('restaurant onboarding')}>List My Restaurant →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Cars Modal */}
      <div className={`modal-overlay${activeModal === 'carsModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🚗</div>
          <h3>Car Rentals — Full Feature Set</h3>
          <p>Let the AI concierge recommend and book your vehicles for travelers the moment they land.</p>
          <ul className="modal-list">
            <li>Live fleet availability and pricing management</li>
            <li>Competitive rate comparison display</li>
            <li>Insurance options and add-ons at checkout</li>
            <li>Pickup/drop-off scheduling and coordination</li>
            <li>Travel agent visibility — 12% commission per booking</li>
            <li>Automated booking confirmations and reminders</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => showComingSoon('car rental onboarding')}>List My Fleet →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Bars Modal */}
      <div className={`modal-overlay${activeModal === 'barsModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🍹</div>
          <h3>Bars &amp; Nightlife — Full Feature Set</h3>
          <p>Put your venue on the map for every traveler looking for the best of Curaçao after dark.</p>
          <ul className="modal-list">
            <li>Events and parties calendar — synced to AI recommendations</li>
            <li>Happy hour alerts pushed to nearby travelers via WhatsApp</li>
            <li>VIP experience and table booking management</li>
            <li>Local guide and insider tip content creation</li>
            <li>Travel agent visibility — 8% on VIP package bookings</li>
            <li>Geo-targeted promotions for travelers near your venue</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-orange" onClick={() => showComingSoon('bar & nightlife onboarding')}>List My Venue →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Web Platform Modal */}
      <div className={`modal-overlay${activeModal === 'webModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">🌐</div>
          <h3>Web Booking Platform</h3>
          <p>The full web experience — browse, compare, and book everything Curaçao has to offer.</p>
          <ul className="modal-list">
            <li>Beautiful property pages with high-res galleries</li>
            <li>Side-by-side comparison for hotels and car rentals</li>
            <li>Secure checkout powered by Stripe — all major cards</li>
            <li>Instant booking confirmation by email and WhatsApp</li>
            <li>Trip itinerary builder with AI suggestions</li>
            <li>Multi-language support — EN, NL, Papiamentu, ES</li>
          </ul>
          <p style={{ fontSize: '0.85rem', padding: '12px', background: 'rgba(0,229,255,0.05)', borderRadius: '8px', borderLeft: '3px solid var(--teal)' }}>
            🔔 Web platform launching <strong style={{ color: 'var(--teal)' }}>August 2026</strong>.
          </p>
          <div className="modal-actions" style={{ marginTop: '20px' }}>
            <button className="btn btn-primary" onClick={() => showComingSoon('web platform beta')}>Join Beta Waitlist →</button>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>

      {/* Stack Modal */}
      <div className={`modal-overlay${activeModal === 'stackModal' ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="modal">
          <button className="modal-close" onClick={closeModal}>✕</button>
          <div className="modal-icon">☁️</div>
          <h3>Our Technology Stack</h3>
          <p>Built on enterprise-grade infrastructure designed for the scale of global tourism.</p>
          <ul className="modal-list">
            <li><strong>Frontend:</strong> Next.js 16 + TailwindCSS on Vercel — sub-second loads globally</li>
            <li><strong>Backend:</strong> Cloudflare Workers — 275+ edge locations, zero cold starts</li>
            <li><strong>Database:</strong> Neon Postgres — serverless, auto-scaling, GDPR compliant</li>
            <li><strong>AI:</strong> OpenAI GPT-4o + Anthropic Claude for chat</li>
            <li><strong>Payments:</strong> Stripe Connect for subscriptions + commissions</li>
            <li><strong>CRM:</strong> Notion API — two-way sync for business management</li>
          </ul>
          <div className="modal-actions">
            <a href="https://github.com/curacao-connect/curacao-connect-pro" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">View on GitHub →</a>
            <button className="btn btn-secondary" onClick={closeModal}>Close</button>
          </div>
        </div>
      </div>
    </>
  );
}
