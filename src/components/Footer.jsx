import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">⚙ Cycle<strong>Works</strong></div>
            <p className="footer__tagline">Your local expert bike repair shop.<br />We keep your wheels turning.</p>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Hours</h4>
            <ul className="footer__hours">
              <li><span>Mon – Fri</span><span>8am – 7pm</span></li>
              <li><span>Saturday</span><span>9am – 5pm</span></li>
              <li><span>Sunday</span><span>Closed</span></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact">
              <li>📍 247 Chain Ring Ave, Ottawa, ON</li>
              <li>📞 (613) 555-0192</li>
              <li>✉ hello@cycleworks.ca</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__legal">© 2026 CycleWorks Bike Repair. All rights reserved.</p>
          <p className="footer__credit">Designed by <span>Jack</span></p>
        </div>
      </div>
    </footer>
  )
}
