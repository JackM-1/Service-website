import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import './Home.css';

const FEATURED_SERVICES = [
  { icon: '🔧', title: 'Full Tune-Up', description: 'Complete drivetrain clean, brake & gear adjustment, safety check, and lubrication.', price: 79, duration: '2–3 hrs' },
  { icon: '🛞', title: 'Wheel Truing', description: 'Spoke tension balancing to eliminate wobble and maximize rolling efficiency.', price: 35, duration: '45 min' },
  { icon: '⛓', title: 'Drivetrain Service', description: 'Chain, cassette, and derailleur deep clean and adjustment for smooth shifting.', price: 55, duration: '1–2 hrs' },
];

const STATS = [
  { value: '12+', label: 'Years of Service' },
  { value: '8,000+', label: 'Bikes Repaired' },
  { value: '98%', label: 'Happy Customers' },
  { value: '1 Day', label: 'Avg. Turnaround' },
];

export default function Home() {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg-grid"></div>
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="tag">Ottawa's Trusted Bike Shop</div>
            <h1 className="hero__heading">
              We Fix<br />
              <span className="hero__heading-accent">Every Ride.</span>
            </h1>
            <p className="hero__sub">
              CycleWorks is Ottawa's go-to shop for expert bike repairs, tune-ups, and parts.
              Walk-ins welcome. Most repairs done same day.
            </p>
            <div className="hero__actions">
              <Link to="/booking" className="btn-primary">Book a Repair</Link>
              <Link to="/services" className="btn-outline">Our Services</Link>
            </div>
            <div className="hero__hours">
              <span>Open Today: Mon–Fri 8am–7pm · Sat 9am–5pm</span>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__wheel">
              <div className="hero__wheel-ring"></div>
              <div className="hero__wheel-ring hero__wheel-ring--2"></div>
              <div className="hero__wheel-spoke"></div>
              <div className="hero__wheel-spoke hero__wheel-spoke--2"></div>
              <div className="hero__wheel-spoke hero__wheel-spoke--3"></div>
              <div className="hero__wheel-hub"></div>
              <div className="hero__wheel-label">⚙</div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          <div className="container stats-bar__inner">
            {STATS.map(({ value, label }) => (
              <div key={label} className="stats-bar__item">
                <span className="stats-bar__value">{value}</span>
                <span className="stats-bar__label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section why-us">
        <div className="container">
          <div className="tag">Why CycleWorks</div>
          <h2 className="section-heading">Built For Cyclists,<br />By Cyclists</h2>
          <div className="why-us__grid">
            {[
              { icon: '🏅', title: 'Certified Mechanics', text: 'Our technicians are certified by the United Bicycle Institute with years of hands-on experience.' },
              { icon: '⚡', title: 'Fast Turnaround', text: 'Most repairs are done same-day. We respect your time — and your wheels.' },
              { icon: '🔩', title: 'All Brands Welcome', text: 'Road, mountain, gravel, e-bike — we service every make and model without hesitation.' },
              { icon: '💬', title: 'Transparent Pricing', text: 'We quote before we wrench. No surprises, no hidden fees. Just honest service.' },
            ].map(({ icon, title, text }) => (
              <div key={title} className="why-card">
                <div className="why-card__icon">{icon}</div>
                <h3 className="why-card__title">{title}</h3>
                <p className="why-card__text">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section className="section featured-services">
        <div className="container">
          <div className="tag">Popular Services</div>
          <div className="section-header">
            <h2 className="section-heading">What We Do Best</h2>
            <Link to="/services" className="btn-outline">All Services →</Link>
          </div>
          <div className="featured-services__grid">
            {FEATURED_SERVICES.map((s) => <ServiceCard key={s.title} {...s} />)}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__heading">Ready to ride smooth again?</h2>
            <p className="cta-banner__sub">Book your repair online — takes less than 2 minutes.</p>
          </div>
          <Link to="/booking" className="btn-primary">Book Now →</Link>
        </div>
      </section>
    </div>
  );
}
