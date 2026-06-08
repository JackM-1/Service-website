import React from 'react';
import './ServiceCard.css';

export default function ServiceCard({ icon, title, description, price, duration, compact }) {
  if (compact) {
    return (
      <div className="service-card service-card--compact">
        <div className="service-card__icon">{icon}</div>
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__desc">{description}</p>
        <div className="service-card__meta">
          <span className="service-card__price">From ${price}</span>
          <span className="service-card__duration">⏱ {duration}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="service-card">
      <div className="service-card__icon">{icon}</div>
      <div className="service-card__body">
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__desc">{description}</p>
        <div className="service-card__meta">
          <span className="service-card__price">From ${price}</span>
          <span className="service-card__duration">⏱ {duration}</span>
        </div>
      </div>
    </div>
  );
}
