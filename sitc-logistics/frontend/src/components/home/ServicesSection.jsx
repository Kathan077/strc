'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  Truck,
  Warehouse,
  Layers,
  ShieldCheck,
  Package,
  Gauge,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import './ServicesSection.css';

// Exact 5 Active Services synchronized with the Services Page
const UNIFIED_FIVE_SERVICES = [
  {
    id: 'transportation-freight',
    badge: 'SERVICE 01',
    icon: 'Truck',
    title: 'Transportation & Freight Services',
    description:
      'Reliable and flexible transportation solutions tailored to your cargo requirements, ensuring efficient movement from origin to destination. Built on more than two decades of on-road experience and supported by our own fleet, every dispatch is carefully planned, closely coordinated and handled with complete responsibility.',
    specs: ['Full Truck Load (FTL)', 'Part Truck Load (PTL)', 'Dedicated Fleet'],
    image: '/images/services/service-truck-1.jpg',
    ctaLink: '/services',
  },
  {
    id: 'warehousing-storage',
    badge: 'SERVICE 02',
    icon: 'Warehouse',
    title: 'Warehousing & Storage',
    description:
      'Efficient warehousing and storage solutions designed to support smooth inventory management, cargo handling and distribution operations. With organized storage, accurate stock control and disciplined dispatch processes, SRTC keeps your goods secure, well-documented and ready to move whenever your business needs them.',
    specs: ['Warehouse Management', 'Inventory Handling', 'Storage & Dispatch'],
    image: '/images/services/service-truck-3.jpg',
    ctaLink: '/services',
  },
  {
    id: 'supply-chain-management',
    badge: 'SERVICE 03',
    icon: 'Layers',
    title: 'End-to-End Supply Chain Management',
    description:
      'Integrated supply chain solutions that connect transportation, warehousing and distribution through coordinated logistics operations. By managing every stage under one accountable partner, SRTC reduces handovers, improves visibility and helps your business run a leaner, more dependable supply chain.',
    specs: ['Logistics Planning', 'Material Movement', 'End-to-End Logistics'],
    image: '/images/services/service-supply-chain.jpg',
    ctaLink: '/services',
  },
  {
    id: 'industrial-logistics',
    badge: 'SERVICE 04',
    icon: 'ShieldCheck',
    title: 'Industrial Logistics',
    description:
      'Specialized logistics solutions designed to support industrial operations, manufacturing facilities and bulk cargo movement. Having served major industrial clients since our early years, SRTC understands production schedules, safety requirements and the precision that industrial cargo demands.',
    specs: ['Factory Transport', 'Contract Logistics', 'Project & Heavy Cargo'],
    image: '/images/services/service-industrial.jpg',
    ctaLink: '/services',
  },
  {
    id: 'distribution-delivery',
    badge: 'SERVICE 05',
    icon: 'Package',
    title: 'Distribution & Delivery Solutions',
    description:
      'Reliable distribution and delivery coordination to ensure smooth cargo movement and efficient delivery management. From dispatch to final destination, SRTC handles every delivery with care, confirms completion through proof of delivery and supports customers with prompt, responsive communication.',
    specs: ['Dispatch Coordination', 'Destination Delivery', 'Proof of Delivery'],
    image: '/images/services/service-truck-2.jpg',
    ctaLink: '/services',
  },
];

const SERVICE_ICONS = {
  Truck,
  Warehouse,
  Layers,
  ShieldCheck,
  Package,
  Gauge,
};

function getCircularOffset(index, activeIndex, total) {
  let diff = (index - activeIndex + total) % total;
  if (diff > Math.floor(total / 2)) {
    diff -= total;
  }
  return diff;
}

function ServicesSection({ data }) {
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);

  const hasUnifiedCmsCards =
    Array.isArray(data?.serviceCards) &&
    data.serviceCards.length > 0 &&
    data.serviceCards.some(
      (c) => c.id === 'transportation-freight' || c.id === 'supply-chain-management'
    );

  const services = hasUnifiedCmsCards
    ? data.serviceCards.map((card, idx) => {
        const fallback = UNIFIED_FIVE_SERVICES[idx] || UNIFIED_FIVE_SERVICES[0];
        return {
          id: card.id || fallback.id,
          badge: card.badge || `SERVICE ${String(idx + 1).padStart(2, '0')}`,
          icon: card.icon || fallback.icon,
          title: card.title || fallback.title,
          description: card.description || fallback.description,
          specs:
            Array.isArray(card.specs) && card.specs.length > 0
              ? card.specs.slice(0, 3)
              : fallback.specs,
          image: card.image && card.image.trim() !== '' ? card.image : fallback.image,
          ctaLink: card.ctaLink || '/services',
        };
      })
    : UNIFIED_FIVE_SERVICES;

  const kicker = hasUnifiedCmsCards ? data?.kicker || 'OUR SERVICES' : 'OUR SERVICES';
  const title = hasUnifiedCmsCards
    ? data?.title || 'Complete Logistics Solutions for Your Business'
    : 'Complete Logistics Solutions for Your Business';
  const subtitle = hasUnifiedCmsCards
    ? data?.subtitle ||
      'From transportation to warehousing, we deliver integrated logistics solutions designed to keep your business moving safely, efficiently and reliably.'
    : 'From transportation to warehousing, we deliver integrated logistics solutions designed to keep your business moving safely, efficiently and reliably.';
  const footerTagline = data?.footerTagline || 'MOVING BUSINESS FORWARD SINCE 2003';

  // Center Service 03 on load for balanced symmetric 5-card fan
  const initialIndex = services.length >= 3 ? 2 : 0;
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const prevIndexRef = useRef(initialIndex);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    prevIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => {
      observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  const total = services.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToIndex = useCallback((idx) => {
    setActiveIndex(idx);
  }, []);

  // Calm automatic coverflow progression while visible and unobstructed
  useEffect(() => {
    if (!isInView || isPaused || total <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = setInterval(goNext, 4200);
    return () => clearInterval(timer);
  }, [isInView, isPaused, total, goNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services-section"
      data-section-name="SERVICES SECTION"
      className={`srtc-svc-showcase ${isInView ? 'is-visible' : ''}`}
      aria-label="Our Logistics Services Showcase"
      onKeyDown={handleKeyDown}
    >
      <div className="srtc-svc-inner">
        {/* Clean Architectural Title Header (Zero Background Photo) */}
        <header className="srtc-svc-header">
          <span className="srtc-svc-kicker">{kicker}</span>
          <h2 className="srtc-svc-title">{title}</h2>
          <div className="srtc-svc-rule" aria-hidden="true" />
          <p className="srtc-svc-subtitle">{subtitle}</p>
        </header>

        {/* Reference-Styled 5-Card Luxury Coverflow Carousel (Larger & Taller Presence) */}
        <div
          className="srtc-cov-stage-wrap"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="srtc-cov-arrow srtc-cov-arrow--prev"
            onClick={goPrev}
            aria-label="Previous Service"
          >
            <ArrowLeft size={19} strokeWidth={1.9} />
          </button>

          <div className="srtc-cov-stage" role="region" aria-roledescription="carousel">
            {services.map((service, idx) => {
              const offset = getCircularOffset(idx, activeIndex, total);
              const prevOffset = getCircularOffset(idx, prevIndexRef.current, total);
              const isWrapping = Math.abs(offset - prevOffset) > 2;
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);
              const IconComponent = SERVICE_ICONS[service.icon] || Truck;

              return (
                <article
                  key={service.id || idx}
                  data-offset={offset}
                  className={`srtc-cov-card ${isCenter ? 'is-center' : ''} ${
                    absOffset === 1 ? 'is-flank' : ''
                  } ${absOffset >= 2 ? 'is-outer' : ''} ${isWrapping ? 'is-wrapping' : ''}`}
                  aria-current={isCenter ? 'true' : undefined}
                >
                  {/* Top Photo Frame */}
                  <div className="srtc-cov-card__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.title}
                      className="srtc-cov-card__img"
                      loading={isCenter || absOffset === 1 ? 'eager' : 'lazy'}
                    />
                    <div className="srtc-cov-card__media-edge" aria-hidden="true" />
                  </div>

                  {/* Clean Editorial Porcelain Card Body */}
                  <div className="srtc-cov-card__body">
                    <div className="srtc-cov-card__badge-row">
                      <span className="srtc-cov-card__icon" aria-hidden="true">
                        <IconComponent size={18} strokeWidth={1.85} />
                      </span>
                      <span className="srtc-cov-card__index">{service.badge}</span>
                    </div>

                    <h3 className="srtc-cov-card__title">{service.title}</h3>
                    <p className="srtc-cov-card__desc">{service.description}</p>

                    <div className="srtc-cov-card__footer">
                      <span className="srtc-cov-card__caps">
                        {service.specs.map((s) => s.toUpperCase()).join(' \u2022 ')}
                      </span>
                      {isCenter && (
                        <span className="srtc-cov-card__cta-icon" aria-hidden="true">
                          <ArrowUpRight size={15} strokeWidth={2} />
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Soft Side-Card Contrast Veil */}
                  {!isCenter && <div className="srtc-cov-card__dim" aria-hidden="true" />}

                  {/* Center Card Routes to /services; Side Cards Glide smoothly to Center */}
                  {isCenter ? (
                    <Link
                      href={service.ctaLink || '/services'}
                      className="srtc-cov-card__overlay-action"
                      aria-label={`Explore ${service.title}`}
                    />
                  ) : (
                    <button
                      type="button"
                      className="srtc-cov-card__overlay-action"
                      onClick={() => goToIndex(idx)}
                      aria-label={`Select ${service.title}`}
                    />
                  )}
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="srtc-cov-arrow srtc-cov-arrow--next"
            onClick={goNext}
            aria-label="Next Service"
          >
            <ArrowRight size={19} strokeWidth={1.9} />
          </button>
        </div>

        {/* Pagination Dots + Corporate Heritage Tagline */}
        <div className="srtc-svc-bottom-bar">
          <div className="srtc-svc-spacer" aria-hidden="true" />

          <div className="srtc-cov-dots" role="tablist" aria-label="Select a service">
            {services.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`dot-${service.id || idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View ${service.title}`}
                  className={`srtc-cov-dot ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    goToIndex(idx);
                    setIsPaused(true);
                  }}
                />
              );
            })}
          </div>

          <div className="srtc-svc-heritage" aria-hidden="true">
            <span className="srtc-svc-heritage__rule" />
            <span className="srtc-svc-heritage__text">{footerTagline}</span>
            <span className="srtc-svc-heritage__rule" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ServicesSection);
