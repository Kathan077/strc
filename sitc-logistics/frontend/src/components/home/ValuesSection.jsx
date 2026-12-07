'use client';

import React from 'react';
import './ValuesSection.css';

const DEFAULT_PILLARS = [
  { id: 'experience', title: 'Years of Logistic Experience', metric: '23+' },
  { id: 'active-clients', title: 'Active Clients', metric: '300+' },
  { id: 'daily-transportation', title: 'Daily Transportation', metric: '1,100+ MT' },
  { id: 'daily-vehicles', title: 'Vehicles in Daily Operations', metric: '44+' },
  { id: 'operational-locations', title: 'Operational Locations', metric: '15+' },
  { id: 'on-time-delivery', title: 'Commitment to On-Time Delivery', metric: '100%' },
  { id: 'safe-goods-movement', title: 'Focus on Safe Goods Movement', metric: '100%' },
];

const ORBIT_POS_CLASSES = [
  'sitc-orbit-pos--1',
  'sitc-orbit-pos--2',
  'sitc-orbit-pos--3',
  'sitc-orbit-pos--4',
  'sitc-orbit-pos--5',
  'sitc-orbit-pos--6',
  'sitc-orbit-pos--7',
];

function ValuesSection({ data }) {
  const rawPillars =
    Array.isArray(data?.pillars) && data.pillars.length >= 7
      ? data.pillars
      : DEFAULT_PILLARS;

  const byId = Object.fromEntries(rawPillars.map((p) => [p.id, p]));
  const orderedPillars = DEFAULT_PILLARS.map((def, idx) => byId[def.id] || rawPillars[idx] || def);

  const kicker = data?.kicker || 'SRTC SUPPLY CHAIN PVT. LTD.';
  const title = data?.title || 'Our Strength in Numbers';
  const subtitle =
    data?.subtitle ||
    'Numbers that reflect our experience, operational capabilities and commitment to excellence.';

  return (
    <section
      id="our-values"
      data-section-name="OUR STRENGTH IN NUMBERS"
      className="sitc-trust-section-wrapper"
      aria-label="Our Strength in Numbers"
    >
      <div className="sitc-trust-sticky-viewport">
        {/* Ambient Subtle Background Mesh & Atmospheric Halos */}
        <div className="sitc-trust-bg" aria-hidden="true">
          <div className="sitc-trust-bg__grid" />
          <div className="sitc-trust-bg__glow sitc-trust-bg__glow--center" />
          <div className="sitc-trust-bg__glow sitc-trust-bg__glow--top" />
          <div className="sitc-trust-bg__glow sitc-trust-bg__glow--bottom" />

          <div className="sitc-mesh-dots sitc-mesh-dots--top-left" />
          <div className="sitc-mesh-dots sitc-mesh-dots--bot-left" />
          <div className="sitc-mesh-dots sitc-mesh-dots--bot-right" />
        </div>

        <div className="sitc-trust-container">
          {/* Header */}
          <header className="sitc-trust-header" data-reveal="up">
            <div className="sitc-trust-kicker-row">
              <span className="sitc-trust-kicker-line" aria-hidden="true" />
              <span className="sitc-trust-kicker">{kicker}</span>
              <span className="sitc-trust-kicker-line" aria-hidden="true" />
            </div>

            <h2 className="sitc-trust-title">
              {title === 'Our Strength in Numbers' ? (
                <>
                  Our Strength in{' '}
                  <span className="sitc-trust-title--blue">Numbers</span>
                </>
              ) : (
                title
              )}
            </h2>

            <p className="sitc-trust-desc">{subtitle}</p>
          </header>

          {/* 7-Point Radial Orbital Constellation */}
          <div className="sitc-orbit-stage sitc-orbit-stage--seven" data-reveal="scale" style={{ '--reveal-delay': '100ms' }}>
            <svg
              className="sitc-orbit-svg"
              viewBox="0 0 1220 630"
              fill="none"
              aria-hidden="true"
            >
              {/* Concentric Orbit Rings (100% visible, clear of all 7 capsules) */}
              <circle
                cx="610"
                cy="265"
                r="132"
                stroke="#0B2F4A"
                strokeWidth="1"
                strokeDasharray="4 6"
                opacity="0.35"
              />
              <circle
                cx="610"
                cy="265"
                r="190"
                stroke="#D4A543"
                strokeWidth="1.2"
                opacity="0.45"
              />
              <circle
                cx="610"
                cy="265"
                r="248"
                stroke="#0B2F4A"
                strokeWidth="1"
                strokeDasharray="6 8"
                opacity="0.25"
              />

              {/* Exact Radial Connector Spokes Aligned to Each Capsule */}
              <line x1="501" y1="190" x2="324" y2="68" stroke="#D4A543" strokeWidth="1.15" strokeDasharray="3 5" opacity="0.5" />
              <line x1="719" y1="190" x2="896" y2="68" stroke="#D4A543" strokeWidth="1.15" strokeDasharray="3 5" opacity="0.5" />
              <line x1="478" y1="265" x2="270" y2="265" stroke="#0B2F4A" strokeWidth="1.15" strokeDasharray="3 5" opacity="0.32" />
              <line x1="742" y1="265" x2="950" y2="265" stroke="#0B2F4A" strokeWidth="1.15" strokeDasharray="3 5" opacity="0.32" />
              <line x1="522" y1="363" x2="334" y2="574" stroke="#D4A543" strokeWidth="1.15" strokeDasharray="3 5" opacity="0.5" />
              <line x1="698" y1="363" x2="886" y2="574" stroke="#D4A543" strokeWidth="1.15" strokeDasharray="3 5" opacity="0.5" />
              <line x1="610" y1="377" x2="610" y2="534" stroke="#D4A543" strokeWidth="1.25" strokeDasharray="3 5" opacity="0.6" />
            </svg>

            {/* Central Circular Truck */}
            <div className="sitc-central-circle-truck sitc-central-circle-truck--constellation" aria-label="SRTC Fleet Transportation">
              <div className="sitc-circle-halo" aria-hidden="true" />
              <div className="sitc-circle-frame">
                <img
                  src={data?.image || '/images/values/srtc-blue-linehaul-truck.jpg'}
                  alt="SRTC Dedicated Fleet Truck in Motion"
                  className="sitc-circle-img"
                  loading="lazy"
                />
                <div className="sitc-circle-vignette" aria-hidden="true" />
              </div>
            </div>

            {/* All 7 Sculpted Capsule Stat Pods */}
            <div className="sitc-orbit-cards-container">
              {orderedPillars.map((pillar, idx) => (
                <article
                  key={pillar.id || idx}
                  className={`sitc-orbit-pod ${ORBIT_POS_CLASSES[idx]}`}
                >
                  <span className="sitc-orbit-pod__num">{pillar.metric}</span>
                  <h3 className="sitc-orbit-pod__label">{pillar.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ValuesSection);
