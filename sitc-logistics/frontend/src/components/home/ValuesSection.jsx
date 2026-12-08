'use client';

import React, { useState } from 'react';
import './ValuesSection.css';

const DEFAULT_PILLARS = [
  {
    id: 'experience',
    title: 'Years of Logistic Experience',
    metric: '23+',
    badge: 'ESTABLISHED 2003',
    description: 'Over two decades of ground-tested highway haulage across India.',
    detail:
      'Founded in 2003, SRTC Supply Chain Pvt. Ltd. brings 23+ years of operational discipline—navigating seasonal disruptions, refinery turnarounds, and high-priority industrial dispatches with accountability.',
  },
  {
    id: 'active-clients',
    title: 'Active Clients',
    metric: '300+',
    badge: 'ENTERPRISE TRUST',
    description: 'Serving leading petrochemical, energy, and manufacturing enterprises.',
    detail:
      'From Fortune-500 energy majors to regional manufacturing plants, 300+ active clients rely on our dedicated account teams for transparent communication and consistent service levels.',
  },
  {
    id: 'daily-transportation',
    title: 'Daily Transportation',
    metric: '1,100+ MT',
    badge: 'HIGH-VOLUME HAULAGE',
    description: 'Heavy-tonnage cargo moved reliably every single day.',
    detail:
      'Over 1,100 metric tonnes of industrial raw materials, polymers, packaged goods, and finished products are dispatched daily with strict weight verification and route monitoring.',
  },
  {
    id: 'daily-vehicles',
    title: 'Vehicles in Daily Operations',
    metric: '44+',
    badge: 'DEDICATED FLEET',
    description: 'Company-owned and GPS-tracked heavy commercial vehicles.',
    detail:
      '44+ active linehaul units on the road daily—maintained under preventive schedules and operated by trained commercial drivers for uninterrupted highway movement.',
  },
  {
    id: 'operational-locations',
    title: 'Operational Locations',
    metric: '15+',
    badge: 'PAN-INDIA NETWORK',
    description: 'Strategic hubs connecting Gujarat corridors to national markets.',
    detail:
      '15+ operational hubs and dispatch points positioned near key industrial belts, ports, and refinery zones—enabling faster vehicle placement and responsive ground coordination.',
  },
  {
    id: 'on-time-delivery',
    title: 'Commitment to On-Time Delivery',
    metric: '100%',
    badge: 'SCHEDULE INTEGRITY',
    description: 'Proactive route planning and live dispatch tracking at every step.',
    detail:
      'Every consignment is tracked from gate-in to dock arrival. When highway conditions shift, our operations desk reroutes early and keeps receiving teams informed.',
  },
  {
    id: 'safe-goods-movement',
    title: 'Focus on Safe Goods Movement',
    metric: '100%',
    badge: 'ZERO-COMPROMISE SAFETY',
    description: 'Full traffic compliance, weather-safe protocols, and cargo protection.',
    detail:
      'Safety is never traded for speed. Multi-point pre-trip inspections, moisture-safe tarpaulin protocols, and trained driver teams protect both people and high-value cargo.',
  },
];

function ValuesSection({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const rawPillars =
    Array.isArray(data?.pillars) && data.pillars.length > 0
      ? data.pillars
      : DEFAULT_PILLARS;

  const byId = Object.fromEntries(rawPillars.map((p) => [p.id, p]));
  const orderedPillars = DEFAULT_PILLARS.map((def, idx) => {
    const incoming = byId[def.id] || rawPillars[idx] || {};
    return {
      ...def,
      ...incoming,
      description: incoming.description || def.description,
      detail: incoming.detail || def.detail,
      badge: incoming.badge || def.badge,
    };
  });

  const kicker = data?.kicker || 'SRTC SUPPLY CHAIN PVT. LTD.';
  const title = data?.title || 'Our Strength in Numbers';
  const subtitle =
    data?.subtitle ||
    'Numbers that reflect our experience, operational capabilities and commitment to excellence.';
  const fleetImage = data?.image || '/images/values/srtc-blue-linehaul-truck.jpg';

  const activePillar = orderedPillars[activeIndex] || orderedPillars[0];
  const activeNum = `0${activeIndex + 1}`;

  return (
    <section
      id="our-values"
      data-section-name="OUR STRENGTH IN NUMBERS"
      className="srtc-values-open"
      aria-label="Our Strength in Numbers"
    >
      <div className="srtc-vo-ambient srtc-vo-ambient--left" aria-hidden="true" />
      <div className="srtc-vo-ambient srtc-vo-ambient--right" aria-hidden="true" />

      <div className="srtc-vo-container">
        {/* Editorial Header */}
        <header className="srtc-vo-header" data-reveal="up">
          <div className="srtc-vo-kicker-row">
            <span className="srtc-vo-kicker-line" aria-hidden="true" />
            <span className="srtc-vo-kicker">{kicker}</span>
            <span className="srtc-vo-kicker-line" aria-hidden="true" />
          </div>

          <h2 className="srtc-vo-title">
            {title === 'Our Strength in Numbers' ? (
              <>
                Our Strength in <span className="srtc-vo-title--gold">Numbers</span>
              </>
            ) : (
              title
            )}
          </h2>

          <p className="srtc-vo-subtitle">{subtitle}</p>
        </header>

        {/* Box-Free Split Stage */}
        <div className="srtc-vo-stage">
          {/* LEFT: Kinetic Circular Fleet Aperture + Open Typographic Story */}
          <div data-reveal="up" className="srtc-vo-left-wrap">
            <div className="srtc-vo-left">
              {/* Circular Kinetic Fleet Aperture */}
              <div className="srtc-vo-aperture">
                <div className="srtc-vo-ring srtc-vo-ring--outer" aria-hidden="true" />
                <div className="srtc-vo-ring srtc-vo-ring--inner" aria-hidden="true" />

                <div className="srtc-vo-photo-circle">
                  <img
                    src={fleetImage}
                    alt="SRTC Dedicated Fleet Truck in Motion"
                    className="srtc-vo-photo"
                    loading="lazy"
                  />
                  <div className="srtc-vo-photo-scrim" aria-hidden="true" />
                </div>
              </div>

              {/* Open Canvas Narrative (No Box, No Capsule) */}
              <div className="srtc-vo-story">
                <div className="srtc-vo-story-kicker">
                  <span>{activeNum}</span>
                  <span aria-hidden="true">•</span>
                  <span>{activePillar.badge}</span>
                </div>
                <div className="srtc-vo-story-metric">{activePillar.metric}</div>
                <h3 className="srtc-vo-story-title">{activePillar.title}</h3>
                <p className="srtc-vo-story-detail">{activePillar.detail}</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Open Architectural 7-Row Hairline Ledger (Zero Boxes) */}
          <div data-reveal="up" style={{ '--reveal-delay': '100ms' }} className="srtc-vo-right-wrap">
            <div className="srtc-vo-ledger" role="tablist" aria-label="Operational strength pillars">
              {orderedPillars.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                const rowNum = `0${idx + 1}`;

                return (
                  <button
                    key={pillar.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`srtc-vo-row ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="srtc-vo-row-bar" aria-hidden="true" />

                    <div className="srtc-vo-row-stat-col">
                      <span className="srtc-vo-row-index">{rowNum}</span>
                      <span className="srtc-vo-row-metric">{pillar.metric}</span>
                    </div>

                    <div className="srtc-vo-row-copy-col">
                      <h3 className="srtc-vo-row-title">{pillar.title}</h3>
                      <p className="srtc-vo-row-desc">{pillar.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ValuesSection);
