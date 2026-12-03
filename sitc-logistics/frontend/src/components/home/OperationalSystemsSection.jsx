'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ClipboardCheck,
  Boxes,
  Truck,
  FileCheck2,
  Check,
} from 'lucide-react';
import './OperationalSystemsSection.css';

const PROCESS_STEPS = [
  {
    id: 'step-1',
    number: '01',
    category: 'CONSIGNMENT BOOKING',
    title: 'Freight Requirement & Vehicle Allocation',
    description:
      'Consignor shares cargo specifications; we allocate dedicated fleet vehicles (FTL, PTL, or trailers) with prompt dispatch scheduling.',
    deliverable: 'Immediate vehicle allocation & confirmed reporting schedule',
    icon: 'ClipboardCheck',
  },
  {
    id: 'step-2',
    number: '02',
    category: 'LOADING & COMPLIANCE',
    title: 'Dock Loading, Securing & Documentation',
    description:
      'Supervised dock loading with industrial lashing, weight distribution, weather-proof sealing, and full E-Way bill & LR compliance.',
    deliverable: 'Zero-damage lashing & 100% transit paperwork clearance',
    icon: 'Boxes',
  },
  {
    id: 'step-3',
    number: '03',
    category: 'HIGHWAY TRANSIT',
    title: 'Dedicated Corridor Transit & GPS Tracking',
    description:
      'Direct point-to-point transit via key industrial corridors with zero mid-route transshipment and continuous 24/7 route tracking.',
    deliverable: 'Direct highway linehaul with continuous 24/7 route tracking',
    icon: 'Truck',
  },
  {
    id: 'step-4',
    number: '04',
    category: 'DESTINATION DELIVERY',
    title: 'Safe Dock Handover & Signed POD',
    description:
      'Supervised dock arrival and cargo verification in receiver presence, followed by prompt signed Proof of Delivery (e-POD).',
    deliverable: 'Verified physical cargo handover & same-day signed POD',
    icon: 'FileCheck2',
  },
];

const STAGE_ICONS = {
  ClipboardCheck,
  Boxes,
  Truck,
  FileCheck2,
};

function OperationalSystemsSection({ data }) {
  const sectionRef = useRef(null);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const kicker = data?.kicker || 'HOW WE WORK • TRANSPARENT LOGISTICS PROCESS';
  const title = data?.title || 'Our Step-by-Step Freight & Transportation Process';
  const subtitle =
    data?.subtitle ||
    'From initial vehicle allocation to dock handover, every consignment moves through an accountable, verified operational workflow built on two decades of Gujarat linehaul excellence.';

  const steps =
    data?.stages && data.stages.length > 0
      ? data.stages.map((stg, i) => ({
          id: stg.id || `step-${i + 1}`,
          number: stg.number || `0${i + 1}`,
          category: stg.stepTag || stg.category || PROCESS_STEPS[i]?.category || `STEP 0${i + 1}`,
          title: stg.title || PROCESS_STEPS[i]?.title,
          description: stg.description || PROCESS_STEPS[i]?.description,
          deliverable: stg.highlight || PROCESS_STEPS[i]?.deliverable,
          icon: stg.icon || PROCESS_STEPS[i]?.icon || 'ClipboardCheck',
        }))
      : PROCESS_STEPS;

  // Reveal choreography + viewport tracking so ambient pulse runs only while visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setHasRevealed(true);
      setIsInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      setHasRevealed(true);
      setIsInView(true);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasRevealed(true);
        }
      },
      { threshold: 0.08, rootMargin: '60px 0px' }
    );

    observer.observe(el);

    // Ensure lazy-mounted content never stays unrevealed
    const revealFallback = setTimeout(() => {
      setHasRevealed(true);
    }, 550);

    return () => {
      clearTimeout(revealFallback);
      observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  // Subtle automated active-step progression while visible and not hovered
  useEffect(() => {
    if (!hasRevealed || !isInView || isPaused || steps.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 3400);

    return () => clearInterval(timer);
  }, [hasRevealed, isInView, isPaused, steps.length]);

  const progressRatio = steps.length > 1 ? activeIndex / (steps.length - 1) : 1;

  return (
    <section
      ref={sectionRef}
      id="operational-systems"
      className={`srtc-process-section ${hasRevealed ? 'is-revealed' : ''}`}
      aria-label="Our Step-by-Step Logistics Process"
    >
      {/* Whisper-Subtle Architectural Surface Glows */}
      <div className="srtc-process-ambient srtc-process-ambient--top" aria-hidden="true" />
      <div className="srtc-process-ambient srtc-process-ambient--bottom" aria-hidden="true" />

      <div className="srtc-process-container">
        {/* Editorial Section Header */}
        <header className="srtc-process-header">
          <div className="srtc-process-kicker-row">
            <span className="srtc-process-kicker-line" aria-hidden="true" />
            <span className="srtc-process-kicker">{kicker}</span>
            <span className="srtc-process-kicker-line" aria-hidden="true" />
          </div>
          <h2 className="srtc-process-title">{title}</h2>
          <p className="srtc-process-subtitle">{subtitle}</p>
        </header>

        {/* Desktop Precision Route Progress Spine */}
        <div className="srtc-process-rail-wrap">
          <div className="srtc-process-rail-track" aria-hidden="true">
            <div
              className="srtc-process-rail-fill"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
          <div className="srtc-process-rail-nodes">
            {steps.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={`node-${step.id || idx}`}
                  type="button"
                  aria-label={`Highlight step ${step.number}: ${step.title}`}
                  aria-pressed={isCurrent}
                  className={`srtc-rail-node ${isCurrent ? 'is-current' : ''} ${
                    isCompleted ? 'is-completed' : ''
                  }`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPaused(true);
                  }}
                >
                  <span className="srtc-rail-node__dot" aria-hidden="true">
                    {isCompleted ? <Check size={10} strokeWidth={3} /> : <span>{step.number}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Luxury Editorial Workflow Cards */}
        <div
          className="srtc-process-grid"
          onMouseLeave={() => setIsPaused(false)}
        >
          {steps.map((step, idx) => {
            const IconComponent = STAGE_ICONS[step.icon] || ClipboardCheck;
            const isActive = idx === activeIndex;

            return (
              <div
                key={step.id || idx}
                className="srtc-process-slot"
                style={{ '--stagger-delay': `${idx * 110}ms` }}
              >
                <article
                  className={`srtc-process-card ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => {
                    setActiveIndex(idx);
                    setIsPaused(true);
                  }}
                  onFocus={() => {
                    setActiveIndex(idx);
                    setIsPaused(true);
                  }}
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPaused(true);
                  }}
                  tabIndex={0}
                >
                {/* Animated Top Champagne-Gold Crown Bar */}
                <div className="srtc-process-card__crown" aria-hidden="true" />

                {/* Subtle Satin Specular Sweep */}
                <div className="srtc-process-card__sheen" aria-hidden="true" />

                <div className="srtc-process-card__inner">
                  {/* Card Top Meta Row: Step Numeral + Category + Sculpted Icon Badge */}
                  <div className="srtc-process-card__top">
                    <div className="srtc-process-card__meta">
                      <span className="srtc-process-card__num">{step.number}</span>
                      <span className="srtc-process-card__category">{step.category}</span>
                    </div>

                    <div className="srtc-process-card__icon-box" aria-hidden="true">
                      <IconComponent size={19} strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Editorial Headline & Description */}
                  <div className="srtc-process-card__body">
                    <h3 className="srtc-process-card__title">{step.title}</h3>
                    <p className="srtc-process-card__desc">{step.description}</p>
                  </div>

                  {/* Clean Grounded Key Output Block */}
                  <footer className="srtc-process-card__output">
                    <div className="srtc-output-meta">
                      <span className="srtc-output-label">KEY OUTPUT</span>
                      <span className="srtc-output-verified">
                        <span className="srtc-output-dot" aria-hidden="true" />
                        VERIFIED
                      </span>
                    </div>
                    <p className="srtc-output-value">{step.deliverable}</p>
                  </footer>
                </div>
              </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default React.memo(OperationalSystemsSection);
