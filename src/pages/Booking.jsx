import React, { useState } from 'react';
import './Booking.css';

const SERVICES = [
  'Tune-Up',
  'Wheel Services',
  'Drivetrain Service',
  'Brake Service',
  'E-Bike Service',
  'Mobile Service (We Come To You)',
  'Other / Not Sure',
];

const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

// Generate next 14 days (excluding Sundays)
function getAvailableDates() {
  const dates = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (dates.length < 14) {
    if (d.getDay() !== 0) { // skip Sunday
      dates.push(new Date(d));
    }
    d.setDate(d.getDate() + 1);
  }
  return dates;
}

const AVAILABLE_DATES = getAvailableDates();

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const INITIAL = { name: '', email: '', phone: '', service: '', bike: '', selectedDate: null, selectedTime: '', notes: '' };

export default function Booking() {
  const [form, setForm] = useState(INITIAL);
  const [step, setStep] = useState(1); // 1 = details, 2 = schedule, 3 = confirm
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));
  const setVal = (field, val) => setForm(prev => ({ ...prev, [field]: val }));

  const validateStep1 = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.service) e.service = 'Please select a service';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    if (!form.selectedDate) e.date = 'Please select a date';
    if (!form.selectedTime) e.time = 'Please select a time';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="booking-page page-enter">
        <div className="booking-success">
          <div className="booking-success__icon">✅</div>
          <h2 className="booking-success__heading">You're Booked!</h2>
          <p className="booking-success__msg">
            Thanks, <strong>{form.name}</strong>! Your appointment for <strong>{form.service}</strong> has been requested for{' '}
            <strong>{MONTH_LABELS[form.selectedDate.getMonth()]} {form.selectedDate.getDate()}</strong> at <strong>{form.selectedTime}</strong>.
          </p>
          <p className="booking-success__note">We'll send a confirmation to <strong>{form.email}</strong> shortly.</p>
          <button className="btn-primary" onClick={() => { setForm(INITIAL); setStep(1); setSubmitted(false); }}>
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page page-enter">
      <section className="booking-hero">
        <div className="container">
          <div className="tag">Appointment</div>
          <h1 className="booking-hero__heading">Book a Repair</h1>
          <p className="booking-hero__sub">Quick, easy, no phone call needed. Most repairs are done same day.</p>
        </div>
      </section>

      <section className="section booking-section">
        <div className="container booking-layout">
          {/* Steps sidebar */}
          <div className="booking-steps">
            {[
              { n: 1, label: 'Your Details' },
              { n: 2, label: 'Pick a Time' },
              { n: 3, label: 'Confirm' },
            ].map(({ n, label }) => (
              <div key={n} className={`booking-step${step === n ? ' active' : ''}${step > n ? ' done' : ''}`}>
                <div className="booking-step__num">{step > n ? '✓' : n}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="booking-form">

            {/* STEP 1: Details */}
            {step === 1 && (
              <div className="booking-form__panel">
                <h2 className="booking-form__title">Your Details</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" value={form.name} onChange={set('name')} placeholder="Firstname Lastname" />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" value={form.email} onChange={set('email')} placeholder="name@email.com" />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number (optional)</label>
                    <input type="tel" value={form.phone} onChange={set('phone')} placeholder="(613) 000-0000" />
                  </div>
                  <div className="form-group">
                    <label>Bike Type (optional)</label>
                    <input type="text" value={form.bike} onChange={set('bike')} placeholder="e.g. Trek road bike, e-bike" />
                  </div>
                </div>

                <div className="form-group form-group--full">
                  <label>Service Needed *</label>
                  <select value={form.service} onChange={set('service')}>
                    <option value="">— Select a service —</option>
                    {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.service && <span className="form-error">{errors.service}</span>}
                </div>

                <div className="form-group form-group--full">
                  <label>Additional Notes (optional)</label>
                  <textarea value={form.notes} onChange={set('notes')} rows={3} placeholder="Describe the issue or anything we should know..." />
                </div>

                <div className="form-actions">
                  <button className="btn-primary" onClick={nextStep}>Continue →</button>
                </div>
              </div>
            )}

            {/* STEP 2: Schedule */}
            {step === 2 && (
              <div className="booking-form__panel">
                <h2 className="booking-form__title">Pick a Date & Time</h2>

                <div className="form-group">
                  <label>Select a Date *</label>
                  {errors.date && <span className="form-error">{errors.date}</span>}
                  <div className="date-grid">
                    {AVAILABLE_DATES.map((date, i) => {
                      const isSelected = form.selectedDate && date.toDateString() === form.selectedDate.toDateString();
                      return (
                        <button
                          key={i}
                          className={`date-cell${isSelected ? ' active' : ''}`}
                          onClick={() => setVal('selectedDate', date)}
                        >
                          <span className="date-cell__day">{DAY_LABELS[date.getDay() === 0 ? 6 : date.getDay() - 1]}</span>
                          <span className="date-cell__num">{date.getDate()}</span>
                          <span className="date-cell__month">{MONTH_LABELS[date.getMonth()]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-group">
                  <label>Select a Time Slot *</label>
                  {errors.time && <span className="form-error">{errors.time}</span>}
                  <div className="time-grid">
                    {TIME_SLOTS.map(t => (
                      <button
                        key={t}
                        className={`time-slot${form.selectedTime === t ? ' active' : ''}`}
                        onClick={() => setVal('selectedTime', t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-actions">
                  <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-primary" onClick={nextStep}>Review →</button>
                </div>
              </div>
            )}

            {/* STEP 3: Confirm */}
            {step === 3 && (
              <div className="booking-form__panel">
                <h2 className="booking-form__title">Confirm Your Booking</h2>

                <div className="confirm-card">
                  <div className="confirm-card__row">
                    <span>Name</span><strong>{form.name}</strong>
                  </div>
                  <div className="confirm-card__row">
                    <span>Email</span><strong>{form.email}</strong>
                  </div>
                  {form.phone && <div className="confirm-card__row"><span>Phone</span><strong>{form.phone}</strong></div>}
                  {form.bike && <div className="confirm-card__row"><span>Bike</span><strong>{form.bike}</strong></div>}
                  <div className="confirm-card__row">
                    <span>Service</span><strong>{form.service}</strong>
                  </div>
                  <div className="confirm-card__row">
                    <span>Date</span>
                    <strong>
                      {DAY_LABELS[form.selectedDate.getDay() === 0 ? 6 : form.selectedDate.getDay() - 1]},{' '}
                      {MONTH_LABELS[form.selectedDate.getMonth()]} {form.selectedDate.getDate()}, {form.selectedDate.getFullYear()}
                    </strong>
                  </div>
                  <div className="confirm-card__row">
                    <span>Time</span><strong>{form.selectedTime}</strong>
                  </div>
                  {form.notes && (
                    <div className="confirm-card__row confirm-card__row--notes">
                      <span>Notes</span><strong>{form.notes}</strong>
                    </div>
                  )}
                </div>

                <p className="confirm-note">
                  By confirming, you agree to drop off your bike at our shop at the selected time.
                  We'll send a confirmation email within a few minutes.
                </p>

                <div className="form-actions">
                  <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn-primary" onClick={handleSubmit}>Confirm Booking ✓</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
