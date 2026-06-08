import React, { useState } from 'react'
import ServiceCard from '../components/ServiceCard.jsx'
import './Services.css'
import bikeRepairVan from '../assets/bikeRepairVan.jpg'

const ALL_SERVICES = [
  {
    icon: '🔧',
    title: 'Tune-Up',
    description: 'Brake & gear adjustment, drivetrain clean, cable inspection, lubrication, and safety check. We offer basic and full overhaul options.',
    price: 45,
    duration: '1–3 hrs',
  },
  {
    icon: '🛞',
    title: 'Wheel Services',
    description: 'Wheel truing, tire & tube swaps, and custom wheel builds. We get you rolling straight and true.',
    price: 20,
    duration: '30 min – 1 day',
  },
  {
    icon: '⛓',
    title: 'Drivetrain Service',
    description: 'Chain, cassette, derailleur, and bottom bracket service. Full clean, adjustment, or replacement as needed.',
    price: 25,
    duration: '30 min – 2 hrs',
  },
  {
    icon: '🛑',
    title: 'Brake Service',
    description: 'Pad replacement, cable adjustment, and hydraulic disc brake bleeding. Reliable stopping power, every time.',
    price: 25,
    duration: '30 min – 1 hr',
  },
  {
    icon: '⚡',
    title: 'E-Bike Service',
    description: 'Full diagnostic, motor mount inspection, battery check, and mechanical tune-up tailored for electric bikes.',
    price: 65,
    duration: '1–3 hrs',
  },
]

export default function Services() {

  return (
    <div className="services-page page-enter">
      <section className="services-hero">
        <div className="container">
          <div className="tag">What We Offer</div>
          <h1 className="services-hero__heading">Our Services</h1>
          <p className="services-hero__sub">
            From quick fixes to full rebuilds — we handle every aspect of your bike's health.
            Walk-ins welcome for most services.
          </p>
        </div>
      </section>

      {/* Premium van section */}
      <section className="section van-section">
        <div className="container">
          <div className="van-banner">
            <div className="van-banner__left">
              <div className="van-banner__badge">Premium</div>
              <h2 className="van-banner__heading">We Come To You</h2>
              <p className="van-banner__sub">
                Don't feel like hauling your bike across town? Our mobile mechanic drives to your door,
                fully equipped to handle most repairs right in your driveway.
              </p>
              <div className="van-banner__price">
                Starting at <span>$30</span> travel fee + service cost
              </div>
              <a href="/booking?type=mobile" className="btn-primary">Book Mobile Service →</a>
            </div>
            <img src={bikeRepairVan} alt="Bike repair van" className="van-icon" />
          </div>
        </div>
      </section>

      {/* Standard services */}
      <section className="section services-list">
        <div className="container">

          <div className="services-grid">
            {ALL_SERVICES.map(s => <ServiceCard key={s.title} {...s} compact />)}
          </div>

          <div className="services-note">
            <p>💡 <strong>Walk-ins welcome</strong> for most services. For bigger jobs, we recommend booking ahead to guarantee same-day service.</p>
          </div>
        </div>
      </section>
    </div>
  )
}