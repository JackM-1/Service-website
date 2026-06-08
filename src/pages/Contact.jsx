import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <div className="contact-page page-enter">
      <section className="contact-hero">
        <div className="container">
          <div className="tag">Get In Touch</div>
          <h1 className="contact-hero__heading">Contact Us</h1>
          <p className="contact-hero__sub">Questions? Walk-in info? We're happy to help. Or just swing by the shop!</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-layout">
          {/* Info panel */}
          <div className="contact-info">
            <div className="contact-info__block">
              <h3 className="contact-info__heading">📍 Location</h3>
              <p>247 Chain Ring Ave<br />Ottawa, ON K1Y 2B4</p>
            </div>
            <div className="contact-info__block">
              <h3 className="contact-info__heading">📞 Phone</h3>
              <p>(613) 555-0192</p>
            </div>
            <div className="contact-info__block">
              <h3 className="contact-info__heading">✉ Email</h3>
              <p>hello@cycleworks.ca</p>
            </div>
            <div className="contact-info__block">
              <h3 className="contact-info__heading">🕐 Hours</h3>
              <table className="contact-hours">
                <tbody>
                  <tr><td>Mon – Fri</td><td>8:00 AM – 7:00 PM</td></tr>
                  <tr><td>Saturday</td><td>9:00 AM – 5:00 PM</td></tr>
                  <tr><td>Sunday</td><td>Closed</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Message form */}
          <div className="contact-form-wrapper">
            <h2 className="contact-form__title">Send a Message</h2>
            {sent ? (
              <div className="contact-thanks">
                <p>✅ Message sent! We'll get back to you within one business day.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" required value={form.name} onChange={set('name')} placeholder="Firstname Lastname" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" required value={form.email} onChange={set('email')} placeholder="name@email.com" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea required rows={5} value={form.message} onChange={set('message')} placeholder="Ask us anything about your bike or our services..." />
                </div>
                <button type="submit" className="btn-primary">Send Message →</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
