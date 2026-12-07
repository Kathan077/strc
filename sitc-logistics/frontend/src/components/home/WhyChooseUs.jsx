'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Users,
  Layers,
  Factory,
  ShieldCheck,
  Handshake,
  ArrowUpRight,
} from 'lucide-react';
import './WhyChooseUs.css';

const DEFAULT_WHY_CHOOSE_US = {
  kicker: 'WHY CHOOSE SRTC SUPPLY CHAIN?',
  title: 'A Logistics Partner You Can Rely On.',
  paragraphs: [
    'Choosing the right logistics partner means choosing reliability, experience, and long-term operational support.',
    'At SRTC Supply Chain Pvt. Ltd., we go beyond conventional logistics services. We believe in building lasting business relationships through consistent service, customer-focused solutions, and a deep understanding of industry requirements.',
  ],
  listHeading: 'Why Businesses Choose Us:',
  reasons: [
    {
      id: 'experience',
      title: '23+ Years of Experience',
      description:
        'More than two decades of industry knowledge and logistics expertise.',
      icon: 'Award',
    },
    {
      id: 'customer-focused',
      title: 'Customer-Focused Approach',
      description:
        'Solutions developed around individual business and operational requirements.',
      icon: 'Users',
    },
    {
      id: 'integrated-services',
      title: 'Integrated Services',
      description:
        'Transportation, warehousing, and supply chain solutions under one roof.',
      icon: 'Layers',
    },
    {
      id: 'industry-understanding',
      title: 'Industry Understanding',
      description:
        'Practical experience in managing diverse industrial logistics requirements.',
      icon: 'Factory',
    },
    {
      id: 'operational-reliability',
      title: 'Operational Reliability',
      description:
        'Focus on systematic planning, coordination, and dependable execution.',
      icon: 'ShieldCheck',
    },
    {
      id: 'long-term-partnerships',
      title: 'Long-Term Partnerships',
      description:
        'Building relationships through trust, commitment, and consistent service.',
      icon: 'Handshake',
    },
  ],
};

const REASON_ICONS = {
  Award,
  Users,
  Layers,
  Factory,
  ShieldCheck,
  Handshake,
};

function WhyChooseUs({ data }) {
  const sectionRef = useRef(null);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const kicker = data?.kicker || DEFAULT_WHY_CHOOSE_US.kicker;
  const title = data?.title || DEFAULT_WHY_CHOOSE_US.title;
  const paragraphs =
    Array.isArray(data?.paragraphs) && data.paragraphs.length > 0
      ? data.paragraphs
      : DEFAULT_WHY_CHOOSE_US.paragraphs;
  const listHeading = data?.listHeading || DEFAULT_WHY_CHOOSE_US.listHeading;
  const reasons =
    Array.isArray(data?.reasons) && data.reasons.length > 0
      ? data.reasons
      : DEFAULT_WHY_CHOOSE_US.reasons;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setHasRevealed(true);
      setIsInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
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
    const fallback = setTimeout(() => setHasRevealed(true), 500);

    return () => {
      clearTimeout(fallback);
      observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasRevealed || !isInView || isPaused || reasons.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reasons.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [hasRevealed, isInView, isPaused, reasons.length]);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mx', `${x}%`);
    e.currentTarget.style.setProperty('--my', `${y}%`);
  };

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      data-section-name="WHY CHOOSE US"
      className={`srtc-why-section ${hasRevealed ? 'is-revealed' : ''}`}
      aria-label="Why Choose SRTC Supply Chain"
    >
      {/* Architectural Blueprint Grid & Ambient Gold Halos */}
      <div className="srtc-why-blueprint" aria-hidden="true" />
      <div className="srtc-why-ambient srtc-why-ambient--left" aria-hidden="true" />
      <div className="srtc-why-ambient srtc-why-ambient--right" aria-hidden="true" />

      <div className="srtc-why-container">
        {/* Left Column: Editorial Narrative + Heritage Crest */}
        <div className="srtc-why-narrative" data-reveal="up">
          <div className="srtc-why-kicker-row">
            <span className="srtc-why-kicker-rule" aria-hidden="true" />
            <span className="srtc-why-kicker">{kicker}</span>
          </div>

          <h2 className="srtc-why-title">
            {title === 'A Logistics Partner You Can Rely On.' ? (
              <>
                A Logistics Partner{' '}
                <span className="srtc-why-title--gold">You Can Rely On.</span>
              </>
            ) : (
              title
            )}
          </h2>

          <div className="srtc-why-paragraphs">
            {paragraphs.map((text, idx) => (
              <p key={idx} className="srtc-why-text">
                {text}
              </p>
            ))}
          </div>

          {/* Signature Monumental Crest & CTA */}
          <div className="srtc-why-crest">
            <div className="srtc-why-crest__stat">
              <span className="srtc-why-crest__num">23+</span>
              <div className="srtc-why-crest__meta">
                <span className="srtc-why-crest__label">YEARS OF PROVEN TRUST</span>
                <span className="srtc-why-crest__sub">Moving Business Forward Since 2003</span>
              </div>
            </div>

            <Link href="/contact" className="srtc-why-crest__cta">
              <span>Partner With Us</span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive Spotlight Grid */}
        <div
          className="srtc-why-reasons-panel"
          data-reveal="scale"
          style={{ '--reveal-delay': '100ms' }}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="srtc-why-panel-header">
            <h3 className="srtc-why-list-heading">{listHeading}</h3>
            <div className="srtc-why-dots" aria-hidden="true">
              {reasons.map((_, idx) => (
                <span
                  key={idx}
                  className={`srtc-why-dot ${idx === activeIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>

          <div className="srtc-why-grid">
            {reasons.map((item, idx) => {
              const IconComponent = REASON_ICONS[item.icon] || Award;
              const isActive = idx === activeIndex;
              const numLabel = String(idx + 1).padStart(2, '0');

              return (
                <article
                  key={item.id || idx}
                  className={`srtc-why-card ${isActive ? 'is-active' : ''}`}
                  style={{ '--why-delay': `${idx * 70}ms` }}
                  onMouseMove={handleCardMouseMove}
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
                  <div className="srtc-why-card__crown" aria-hidden="true" />
                  <div className="srtc-why-card__spotlight" aria-hidden="true" />
                  <span className="srtc-why-card__num" aria-hidden="true">
                    {numLabel}
                  </span>

                  <div className="srtc-why-card__icon" aria-hidden="true">
                    <IconComponent size={19} strokeWidth={1.85} />
                  </div>
                  <div className="srtc-why-card__content">
                    <h4 className="srtc-why-card__title">{item.title}</h4>
                    <p className="srtc-why-card__desc">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(WhyChooseUs);
