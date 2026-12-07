'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ClipboardCheck,
  Boxes,
  Truck,
  FileCheck2,
  Headphones,
  Check,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import './OperationalSystemsSection.css';

const PROCESS_STEPS = [
  {
    id: 'step-1',
    number: '01',
    category: 'CONSIGNMENT BOOKING',
    title: 'Freight Requirement & Vehicle Allocation',
    description:
      'Customers share their cargo requirements, delivery location and transportation specifications. We allocate suitable fleet vehicles (FTL, PTL or Trailers) with planned dispatch scheduling.',
    deliverable: 'Dedicated Vehicle Allocation & Confirmed Dispatch Schedule.',
    icon: 'ClipboardCheck',
  },
  {
    id: 'step-2',
    number: '02',
    category: 'LOADING & COMPLIANCE',
    title: 'Dock Loading, Securing & Documentation',
    description:
      'Cargo is carefully loaded and secured under supervision, with proper weight distribution, safety measures and necessary transportation documentation, including E-Way Bill and LR.',
    deliverable: 'Secure Cargo Loading & Verified Transport Documentation.',
    icon: 'Boxes',
  },
  {
    id: 'step-3',
    number: '03',
    category: 'HIGHWAY TRANSIT',
    title: 'Dedicated Transit & GPS Tracking',
    description:
      'Shipments move through planned transportation routes with continuous movement monitoring and GPS-based tracking to maintain visibility throughout the journey.',
    deliverable: 'Monitored Transit & Shipment Tracking Updates.',
    icon: 'Truck',
  },
  {
    id: 'step-4',
    number: '04',
    category: 'DESTINATION DELIVERY',
    title: 'Safe Dock Handover & Delivery Confirmation',
    description:
      'Upon reaching the destination, cargo is handed over under supervision with receiver verification and delivery confirmation through a signed Proof of Delivery (POD).',
    deliverable: 'Verified Delivery & Signed POD Confirmation.',
    icon: 'FileCheck2',
  },
  {
    id: 'step-5',
    number: '05',
    category: 'POST-DELIVERY & CUSTOMER SUPPORT',
    title: 'Documentation, Reporting & Customer Assistance',
    description:
      'After successful delivery, we complete delivery documentation, share POD records and coordinate with customers for any post-delivery requirements and feedback.',
    deliverable: 'Completed Delivery Records & Customer Support.',
    icon: 'Headphones',
  },
];

const STAGE_ICONS = {
  ClipboardCheck,
  Boxes,
  Truck,
  FileCheck2,
  Headphones,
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
    'From initial vehicle allocation to final delivery confirmation, every consignment moves through a structured and transparent process, backed by over two decades of logistics and transportation experience.';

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

    const revealFallback = setTimeout(() => {
      setHasRevealed(true);
    }, 550);

    return () => {
      clearTimeout(revealFallback);
      observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasRevealed || !isInView || isPaused || steps.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [hasRevealed, isInView, isPaused, steps.length]);

  const activeStep = steps[activeIndex] || steps[0];
  const ActiveIcon = STAGE_ICONS[activeStep?.icon] || ClipboardCheck;
  const progressRatio = steps.length > 1 ? activeIndex / (steps.length - 1) : 1;

  const handleSelectStep = (idx) => {
    setActiveIndex(idx);
    setIsPaused(true);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length);
    setIsPaused(true);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % steps.length);
    setIsPaused(true);
  };

  return (
    <section
      ref={sectionRef}
      id="operational-systems"
      className={`srtc-process-section ${hasRevealed ? 'is-revealed' : ''}`}
      aria-label="Our Step-by-Step Logistics Process"
    >
      <div className="srtc-process-ambient srtc-process-ambient--top" aria-hidden="true" />
      <div className="srtc-process-ambient srtc-process-ambient--bottom" aria-hidden="true" />

      <div className="srtc-process-container">
        {/* Editorial Section Header */}
        <header className="srtc-process-header" data-reveal="up">
          <div className="srtc-process-kicker-row">
            <span className="srtc-process-kicker-line" aria-hidden="true" />
            <span className="srtc-process-kicker">{kicker}</span>
            <span className="srtc-process-kicker-line" aria-hidden="true" />
          </div>
          <h2 className="srtc-process-title">{title}</h2>
          <p className="srtc-process-subtitle">{subtitle}</p>
        </header>

        <div
          className="srtc-process-interactive"
          data-reveal="scale"
          style={{ '--reveal-delay': '100ms' }}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Top 5-Node Horizontal Route Stepper */}
          <div className="srtc-process-rail-wrap">
            <div className="srtc-process-rail-track" aria-hidden="true">
              <div
                className="srtc-process-rail-fill"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>

            <div className="srtc-process-rail-nodes" role="tablist" aria-label="Process steps">
              {steps.map((step, idx) => {
                const isCurrent = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                return (
                  <button
                    key={`node-${step.id || idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Step ${step.number}: ${step.title}`}
                    className={`srtc-rail-node ${isCurrent ? 'is-current' : ''} ${
                      isCompleted ? 'is-completed' : ''
                    }`}
                    onClick={() => handleSelectStep(idx)}
                  >
                    <span className="srtc-rail-node__dot" aria-hidden="true">
                      {isCompleted ? <Check size={12} strokeWidth={2.75} /> : <span>{step.number}</span>}
                    </span>
                    <span className="srtc-rail-node__label">{step.category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Centered Executive Spotlight Stage */}
          <div className="srtc-process-stage">
            <article className="srtc-process-spotlight" key={activeStep.id || activeIndex}>
              <span className="srtc-process-spotlight__watermark" aria-hidden="true">
                {activeStep.number}
              </span>

              <div className="srtc-process-spotlight__top">
                <div className="srtc-process-spotlight__badge">
                  <span className="srtc-process-spotlight__icon" aria-hidden="true">
                    <ActiveIcon size={20} strokeWidth={1.85} />
                  </span>
                  <span className="srtc-process-spotlight__step-tag">
                    STEP {activeStep.number} — {activeStep.category}
                  </span>
                </div>

                <div className="srtc-process-spotlight__nav">
                  <span className="srtc-step-counter">
                    {activeStep.number} / 0{steps.length}
                  </span>
                  <button
                    type="button"
                    className="srtc-step-nav-btn"
                    onClick={handlePrev}
                    aria-label="Previous step"
                  >
                    <ArrowLeft size={16} strokeWidth={1.9} />
                  </button>
                  <button
                    type="button"
                    className="srtc-step-nav-btn"
                    onClick={handleNext}
                    aria-label="Next step"
                  >
                    <ArrowRight size={16} strokeWidth={1.9} />
                  </button>
                </div>
              </div>

              <h3 className="srtc-process-spotlight__title">{activeStep.title}</h3>
              <p className="srtc-process-spotlight__desc">{activeStep.description}</p>

              <footer className="srtc-process-spotlight__output">
                <div className="srtc-spotlight-output-kicker">
                  <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                  <span>KEY OUTPUT</span>
                </div>
                <p className="srtc-spotlight-output-text">{activeStep.deliverable}</p>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(OperationalSystemsSection);
