const services = [
  ['🏨', 'Hotels', 'Real-time inventory, smart traveler matching, direct booking, and 24/7 guest support AI.'],
  ['🍽️', 'Restaurants', 'Live menus, reservations, local specials, reviews, and AI-powered recommendations.'],
  ['🚗', 'Car Rentals', 'Live fleet availability, rate comparison, insurance add-ons, and pickup scheduling.'],
  ['🍹', 'Bars & Nightlife', 'Event calendars, happy-hour alerts, VIP booking, and local insider guides.'],
];

const pricing = [
  ['Basic', '$49', 'Perfect for starting businesses', ['1 business listing', 'Basic AI responses', 'Up to 50 bookings/month', 'WhatsApp integration']],
  ['Pro', '$149', 'For growing hospitality businesses', ['Up to 5 listings', 'Advanced AI concierge', 'Unlimited bookings', 'Priority placement']],
  ['Enterprise', '$399', 'For hotel groups and tourism boards', ['Unlimited listings', 'Custom AI persona', 'White-label options', 'Dedicated account manager']],
];

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#top"><span>🌊</span>Curaçao <strong>Connect</strong> Pro</a>
        <nav>
          <a href="#services">Services</a>
          <a href="#agents">Travel Agents</a>
          <a href="#pricing">Pricing</a>
          <a href="#stack">Platform</a>
        </nav>
        <a className="btn primary" href="https://wa.me/59995230683?text=Hi%20Cura%C3%A7ao%20Connect%20Pro%2C%20I%20want%20to%20join%20the%20beta." target="_blank" rel="noreferrer">Get Started</a>
      </header>

      <section id="top" className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="badge">🚀 Now in beta — Curaçao's first AI tourism platform</p>
          <h1>Curaçao <span>Connect</span> Pro</h1>
          <h2>AI Tourism Concierge Platform</h2>
          <p className="lead">Connecting visitors, local businesses, and travel agents through WhatsApp and the web. Discover, book, and experience the best of Curaçao.</p>
          <div className="actions">
            <a className="btn primary" href="https://wa.me/59995230683?text=Hi%20Cura%C3%A7ao%20Connect%20Pro%2C%20I%20want%20to%20list%20my%20business." target="_blank" rel="noreferrer">🏨 List Your Business</a>
            <a className="btn secondary" href="https://wa.me/59995230683?text=Hi%20Cura%C3%A7ao%20Connect%20Pro%2C%20I%20am%20a%20travel%20agent." target="_blank" rel="noreferrer">🤝 I'm a Travel Agent</a>
          </div>
          <div className="stats">
            <div><strong>4+</strong><span>Business Categories</span></div>
            <div><strong>12–15%</strong><span>Agent Commission</span></div>
            <div><strong>24/7</strong><span>AI Concierge</span></div>
            <div><strong>$49/mo</strong><span>Starting Price</span></div>
          </div>
        </div>
      </section>

      <section className="section audience">
        <div className="container center">
          <p className="section-tag">Who it's for</p>
          <h2>Three sides of the <span>same platform</span></h2>
          <p>One unified platform serving travelers, local businesses, and travel agents with automated commissions.</p>
          <div className="cards three">
            <article><span>📱</span><h3>WhatsApp-First Discovery</h3><p>Travelers chat, ask, explore, and book instantly. No app download required.</p></article>
            <article><span>🌐</span><h3>Web Booking</h3><p>Rich listings, photos, reviews, secure payment, and trip planning on every device.</p></article>
            <article><span>🏪</span><h3>Business Dashboard</h3><p>Manage listings, promotions, bookings, analytics, and partner visibility.</p></article>
          </div>
        </div>
      </section>

      <section className="section concierge">
        <div className="container center narrow">
          <div className="bot">🤖</div>
          <p className="section-tag">AI Concierge Layer</p>
          <h2>Your intelligent guide to <span>Curaçao</span></h2>
          <p>Powered by modern AI, the concierge understands natural language, makes smart recommendations, checks availability, and guides visitors from discovery to booking.</p>
        </div>
      </section>

      <section id="services" className="section services">
        <div className="container center">
          <p className="section-tag">Services</p>
          <h2>Four pillars, <span>one platform</span></h2>
          <div className="cards four">
            {services.map(([icon, title, text]) => (
              <article key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="agents" className="section agents">
        <div className="container split">
          <div className="panel">
            <p className="commission">💼 12–15% Commission</p>
            <h3>Travel agent earnings dashboard</h3>
            <div className="bar"><span style={{ width: '85%' }} /></div>
            <div className="bar orange"><span style={{ width: '60%' }} /></div>
            <div className="earnings">$2,847 <small>USD this month</small></div>
          </div>
          <div>
            <p className="section-tag orange">Travel Agent Portal</p>
            <h2>Earn while you <span>recommend paradise</span></h2>
            <p>Join the global travel agent network and earn automated commissions on every booking you generate.</p>
            <a className="btn orange" href="https://wa.me/59995230683?text=Hi%20Cura%C3%A7ao%20Connect%20Pro%2C%20I%20want%20to%20join%20as%20a%20travel%20agent." target="_blank" rel="noreferrer">Join Agent Network</a>
          </div>
        </div>
      </section>

      <section id="pricing" className="section pricing">
        <div className="container center">
          <p className="section-tag orange">Revenue Engine</p>
          <h2>Simple, transparent <span>pricing</span></h2>
          <div className="cards three pricing-grid">
            {pricing.map(([name, price, desc, features]) => (
              <article key={name} className={name === 'Pro' ? 'featured' : ''}>
                <h3>{name}</h3><strong className="price">{price}<small>/month</small></strong><p>{desc}</p>
                <ul>{(features as string[]).map((feature) => <li key={feature}>✓ {feature}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="section stack">
        <div className="container center">
          <p className="section-tag">Platform Stack</p>
          <h2>Built on <span>world-class infrastructure</span></h2>
          <div className="cards four">
            <article><span>🗄️</span><h3>CRM</h3><p>Centralize leads, contacts, and partner relationships.</p></article>
            <article><span>▲</span><h3>Vercel</h3><p>Fast, scalable, SEO-optimized Next.js frontend.</p></article>
            <article><span>☁️</span><h3>Edge APIs</h3><p>Reliable APIs for speed, security, and scale.</p></article>
            <article><span>🐘</span><h3>Postgres</h3><p>Structured database for listings, bookings, and commissions.</p></article>
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="container center narrow">
          <p className="section-tag">Ready to connect?</p>
          <h2>Start today. <span>Go live this week.</span></h2>
          <p>Join Curaçao's first AI tourism platform.</p>
          <a className="btn primary" href="https://wa.me/59995230683?text=Hi%20Cura%C3%A7ao%20Connect%20Pro%2C%20I%20want%20to%20join%20the%20beta." target="_blank" rel="noreferrer">Join Beta</a>
        </div>
      </section>

      <footer>
        <div className="container footer-grid">
          <div><h3>Curaçao Connect Pro</h3><p>Curaçao's first AI-powered tourism concierge platform.</p></div>
          <div><strong>Platform</strong><a href="#services">Services</a><a href="#pricing">Pricing</a></div>
          <div><strong>Business</strong><a href="#agents">Travel Agents</a><a href="https://github.com/curacao-connect/curacao-connect-pro">GitHub</a></div>
        </div>
      </footer>
    </main>
  );
}
