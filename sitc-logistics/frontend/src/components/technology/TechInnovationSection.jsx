'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Route,
  Warehouse,
  FileCheck2,
  Activity,
  BarChart3,
  Cpu,
} from 'lucide-react';
import './TechInnovationSection.css';

const INNOVATION_ITEMS = [
  {
    id: 'gps-tracking',
    number: '01',
    shortLabel: 'GPS Tracking',
    title: 'GPS & Real-Time Vehicle Tracking',
    description:
      'Our GPS-enabled vehicles give clients live visibility of shipment location and movement, supporting accurate arrival updates from dispatch to delivery.',
    icon: MapPin,
  },
  {
    id: 'tms',
    number: '02',
    shortLabel: 'TMS',
    title: 'Transport Management System (TMS)',
    description:
      'Our Transport Management System helps plan routes, assign vehicles and schedule trips efficiently, reducing delays and keeping every consignment on a controlled path.',
    icon: Route,
  },
  {
    id: 'wms',
    number: '03',
    shortLabel: 'WMS',
    title: 'Warehouse Management System (WMS)',
    description:
      'A structured Warehouse Management System tracks inbound, storage and outbound stock, ensuring accurate inventory records, faster order handling and fewer errors.',
    icon: Warehouse,
  },
  {
    id: 'digital-documentation',
    number: '04',
    shortLabel: 'Digital Docs',
    title: 'Digital Documentation',
    description:
      'Invoices, e-way bills, PODs and shipment records are managed digitally, reducing paperwork, speeding up approvals and keeping every transaction transparent and easy to retrieve.',
    icon: FileCheck2,
  },
  {
    id: 'operational-monitoring',
    number: '05',
    shortLabel: 'Monitoring',
    title: 'Real-Time Operational Monitoring',
    description:
      'Our operations team monitors shipments and warehouse activity as they happen, identifying issues early and responding quickly to keep schedules on track.',
    icon: Activity,
  },
  {
    id: 'data-analysis',
    number: '06',
    shortLabel: 'Analytics',
    title: 'Data & Performance Analysis',
    description:
      'We analyse delivery times, vehicle utilisation and warehouse performance to identify gaps, improve efficiency and make informed decisions that benefit our clients.',
    icon: BarChart3,
  },
  {
    id: 'tech-driven-supply-chain',
    number: '07',
    shortLabel: 'Supply Chain',
    title: 'Technology-Driven Supply Chain',
    description:
      'By combining tracking, digital systems and data insights, SRTC delivers a connected, transparent and reliable supply chain that grows with your business.',
    icon: Cpu,
  },
];

// Asymmetric hysteresis thresholds across 7 dwell zones
const FORWARD_THRESHOLDS = [0.13, 0.27, 0.41, 0.55, 0.69, 0.83];
const REVERSE_THRESHOLDS = [0.10, 0.24, 0.38, 0.52, 0.66, 0.80];
const DWELL_CENTERS = [0.06, 0.20, 0.34, 0.48, 0.62, 0.76, 0.91];

const clamp01 = (v) => Math.min(1, Math.max(0, v));

function resolveIndexWithHysteresis(progress, currentIdx, maxIdx) {
  let idx = currentIdx;
  while (idx < maxIdx && progress >= FORWARD_THRESHOLDS[idx]) {
    idx += 1;
  }
  while (idx > 0 && progress <= REVERSE_THRESHOLDS[idx - 1]) {
    idx -= 1;
  }
  return idx;
}

export default function TechInnovationSection() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const activeIdxRef = useRef(0);

  const [slideState, setSlideState] = useState({
    activeIdx: 0,
    direction: 'forward',
    transitionKey: 0,
  });

  useEffect(() => {
    let rafId = null;

    const updateFromScroll = () => {
      rafId = null;
      const track = trackRef.current;
      if (!track || window.innerWidth < 768) return;

      const rect = track.getBoundingClientRect();
      const stickyOffset = 108;
      const scrollable = track.offsetHeight - (window.innerHeight - stickyOffset);
      if (scrollable <= 0) return;

      const raw = (stickyOffset - rect.top) / scrollable;
      const progress = clamp01(raw);

      if (stageRef.current) {
        stageRef.current.style.setProperty('--scroll-progress', String(progress));
        stageRef.current.style.setProperty('--scroll-rot', `${(progress * 360).toFixed(2)}deg`);
      }

      const nextIdx = resolveIndexWithHysteresis(
        progress,
        activeIdxRef.current,
        INNOVATION_ITEMS.length - 1
      );

      if (nextIdx !== activeIdxRef.current) {
        const direction = nextIdx > activeIdxRef.current ? 'forward' : 'reverse';
        activeIdxRef.current = nextIdx;
        setSlideState((prev) => ({
          activeIdx: nextIdx,
          direction,
          transitionKey: prev.transitionKey + 1,
        }));
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToStep = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const stickyOffset = 108;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = track.offsetHeight - (window.innerHeight - stickyOffset);
    const targetY = trackTop - stickyOffset + scrollable * (DWELL_CENTERS[idx] ?? 0);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activeItem = INNOVATION_ITEMS[slideState.activeIdx] || INNOVATION_ITEMS[0];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      ref={trackRef}
      id="technology-innovation"
      className="srtc-ti-track"
      aria-label="Technology and Innovation"
    >
      {/* Desktop Scroll-Linked Sticky Showcase (Pure White Ground) */}
      <div ref={stageRef} className="srtc-ti-sticky">
        <div className="srtc-ti-inner">
          {/* Top Editorial Header + Minimal Scroll Progress Bar */}
          <div className="srtc-ti-top-bar" data-reveal="up">
            <div className="srtc-ti-header-block">
              <div className="srtc-ti-kicker-row">
                <span className="srtc-ti-kicker-line" aria-hidden="true" />
                <span className="srtc-ti-kicker">SRTC SUPPLY CHAIN PVT. LTD.</span>
                <span className="srtc-ti-kicker-line" aria-hidden="true" />
              </div>
              <h2 className="srtc-ti-title">Technology &amp; Innovation</h2>
            </div>

            <nav className="srtc-ti-pills" aria-label="Technology capabilities">
              {INNOVATION_ITEMS.map((item, idx) => {
                const isActive = idx === slideState.activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    className={`srtc-ti-pill ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    <span className="srtc-ti-pill__label">{item.shortLabel}</span>
                  </button>
                );
              })}
            </nav>

            <div className="srtc-ti-progress-track" aria-hidden="true">
              <div className="srtc-ti-progress-fill" />
            </div>
          </div>

          {/* Main Kinetic Stage */}
          <div className="srtc-ti-stage" data-reveal="scale" style={{ '--reveal-delay': '90ms' }}>
            {/* Left: Animated Editorial Copy */}
            <article
              key={`panel-${slideState.transitionKey}-${activeItem.id}`}
              className={`srtc-ti-editorial dir-${slideState.direction}`}
            >
              <div className="srtc-ti-step-meta">
                <span>
                  {activeItem.number} / 0{INNOVATION_ITEMS.length}
                </span>
              </div>

              <h3 className="srtc-ti-item-title">{activeItem.title}</h3>

              <div className="srtc-ti-rule" aria-hidden="true">
                <span className="srtc-ti-rule__gold" />
              </div>

              <p className="srtc-ti-item-desc">{activeItem.description}</p>
            </article>

            {/* Right: Scroll-Driven Concentric Gold & Navy Kinetic Dial */}
            <div className="srtc-ti-dial-wrap" aria-hidden="true">
              <div className="srtc-ti-dial-outer" />
              <div className="srtc-ti-dial-middle" />
              <div className="srtc-ti-dial-inner" />

              <div
                key={`dial-core-${slideState.transitionKey}`}
                className={`srtc-ti-dial-core dir-${slideState.direction}`}
              >
                <ActiveIcon size={38} strokeWidth={1.65} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Vertical Stack (< 768px) */}
      <div className="srtc-ti-mobile-stack">
        <div className="srtc-ti-mobile-head" data-reveal="up">
          <span className="srtc-ti-kicker">SRTC SUPPLY CHAIN PVT. LTD.</span>
          <h2 className="srtc-ti-title">Technology &amp; Innovation</h2>
        </div>

        <div className="srtc-ti-mobile-list">
          {INNOVATION_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <article key={item.id} data-reveal="up" className="srtc-ti-mobile-item">
                <div className="srtc-ti-mobile-top">
                  <span className="srtc-ti-mobile-icon" aria-hidden="true">
                    <IconComponent size={20} strokeWidth={1.8} />
                  </span>
                  <span className="srtc-ti-mobile-num">{item.number}</span>
                </div>
                <h3 className="srtc-ti-mobile-title">{item.title}</h3>
                <p className="srtc-ti-mobile-desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
