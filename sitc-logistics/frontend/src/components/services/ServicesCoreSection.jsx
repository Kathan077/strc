'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './ServicesCoreSection.css';

// Exact 5 Active Services from Client Document (Item #05 Fleet Management & Tracking excluded)
const DOCUMENT_SERVICES = [
  {
    id: 'transportation-freight',
    serviceIndex: '01',
    title: 'Transportation & Freight Services',
    description:
      'Reliable and flexible transportation solutions tailored to your cargo requirements, ensuring efficient movement from origin to destination. Built on more than two decades of on-road experience and supported by our own fleet, every dispatch is carefully planned, closely coordinated and handled with complete responsibility.',
    capabilities: [
      'Full Truck Load (FTL)',
      'Part Truck Load (PTL)',
      'Dedicated Vehicle Transportation',
      'Trailer & Special Cargo',
    ],
    image: '/images/services/service-truck-1.jpg',
    imageAlt: 'SRTC Royal Blue Multi-Axle Container Truck on Highway Corridor',
    ctaText: 'Inquire Transport Services',
    ctaHref: '/contact',
  },
  {
    id: 'warehousing-storage',
    serviceIndex: '02',
    title: 'Warehousing & Storage',
    description:
      'Efficient warehousing and storage solutions designed to support smooth inventory management, cargo handling and distribution operations. With organized storage, accurate stock control and disciplined dispatch processes, SRTC keeps your goods secure, well-documented and ready to move whenever your business needs them.',
    capabilities: [
      'Warehouse Management',
      'Inventory Handling',
      'Storage & Dispatch Operations',
      'Loading & Unloading',
    ],
    image: '/images/services/service-truck-3.jpg',
    imageAlt: 'SRTC Modern Industrial Warehouse and Blue Container Fleet Yard',
    ctaText: 'Inquire Warehouse Space',
    ctaHref: '/contact',
  },
  {
    id: 'supply-chain-management',
    serviceIndex: '03',
    title: 'End-to-End Supply Chain Management',
    description:
      'Integrated supply chain solutions that connect transportation, warehousing and distribution through coordinated logistics operations. By managing every stage under one accountable partner, SRTC reduces handovers, improves visibility and helps your business run a leaner, more dependable supply chain.',
    capabilities: [
      'Logistics Planning',
      'Material Movement',
      'Supply Chain Coordination',
      'Distribution Management',
    ],
    image: '/images/services/service-supply-chain.jpg',
    imageAlt: 'SRTC Integrated Supply Chain Port Hub and Blue Container Truck',
    ctaText: 'Discuss Supply Chain',
    ctaHref: '/contact',
  },
  {
    id: 'industrial-logistics',
    serviceIndex: '04',
    title: 'Industrial Logistics',
    description:
      'Specialized logistics solutions designed to support industrial operations, manufacturing facilities and bulk cargo movement. Having served major industrial clients since our early years, SRTC understands production schedules, safety requirements and the precision that industrial cargo demands.',
    capabilities: [
      'Factory Transportation',
      'Industrial Cargo Handling',
      'Contract Logistics',
      'Project & Heavy Cargo',
    ],
    image: '/images/services/service-industrial.jpg',
    imageAlt: 'SRTC Heavy Industrial Logistics Blue Container Truck at Plant Corridor',
    ctaText: 'Inquire Industrial Logistics',
    ctaHref: '/contact',
  },
  {
    id: 'distribution-delivery',
    serviceIndex: '05',
    title: 'Distribution & Delivery Solutions',
    description:
      'Reliable distribution and delivery coordination to ensure smooth cargo movement and efficient delivery management. From dispatch to final destination, SRTC handles every delivery with care, confirms completion through proof of delivery and supports customers with prompt, responsive communication.',
    capabilities: [
      'Dispatch Coordination',
      'Destination Delivery',
      'Proof of Delivery (POD)',
      'Customer Support',
    ],
    image: '/images/services/service-truck-2.jpg',
    imageAlt: 'SRTC Royal Blue Distribution Truck at Express Loading Bay',
    ctaText: 'Book Distribution',
    ctaHref: '/contact',
  },
];

// Asymmetric hysteresis thresholds keep each service parked steadily while reading
const FORWARD_THRESHOLDS = [0.18, 0.38, 0.58, 0.78];
const REVERSE_THRESHOLDS = [0.14, 0.34, 0.54, 0.74];
const SERVICE_DWELL_CENTERS = [0.08, 0.28, 0.48, 0.68, 0.89];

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

function DiscImagePlane({ src, alt = '' }) {
  return (
    <div className="srtc-disc-canvas">
      {/* Primary 1:1 Aligned Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="srtc-disc-img srtc-disc-img--primary" decoding="async" />
      {/* Off-screen seamless edge buffers so physical disc rotation never clips */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="srtc-disc-img srtc-disc-img--right" aria-hidden="true" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="srtc-disc-img srtc-disc-img--top" aria-hidden="true" decoding="async" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="srtc-disc-img srtc-disc-img--bottom" aria-hidden="true" decoding="async" />
    </div>
  );
}

export default function ServicesCoreSection({ data }) {
  const hasUpdatedCmsServices =
    Array.isArray(data?.coreServices) &&
    data.coreServices.length >= 5 &&
    data.coreServices.some((s) => s.id === 'transportation-freight' || s.id === 'supply-chain-management');

  const services = hasUpdatedCmsServices
    ? data.coreServices.slice(0, 5).map((service, idx) => {
        const fallback = DOCUMENT_SERVICES[idx] || DOCUMENT_SERVICES[0];
        return {
          id: service.id || fallback.id,
          serviceIndex: String(idx + 1).padStart(2, '0'),
          title: service.title || fallback.title,
          description: service.description || fallback.description,
          capabilities:
            Array.isArray(service.features) && service.features.length > 0
              ? service.features
              : fallback.capabilities,
          image: service.image || fallback.image,
          imageAlt: service.title || fallback.imageAlt,
          ctaText: service.ctaText || fallback.ctaText,
          ctaHref: service.ctaHref || fallback.ctaHref,
        };
      })
    : DOCUMENT_SERVICES;

  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const activeIdxRef = useRef(0);

  const [slideState, setSlideState] = useState({
    activeIdx: 0,
    prevIdx: 0,
    transitionKey: 0,
    direction: 'forward',
  });

  // Preload & pre-decode all 5 service images on mount for zero transition stutter
  useEffect(() => {
    if (typeof window === 'undefined') return;
    services.forEach((srv) => {
      if (!srv.image) return;
      const img = new window.Image();
      img.src = srv.image;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, [services]);

  // Keep stage dimensions synced cleanly for 1:1 disc registration
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof ResizeObserver === 'undefined') return undefined;

    const updateStageDims = () => {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        stageEl.style.setProperty('--stage-w', `${rect.width}px`);
        stageEl.style.setProperty('--stage-h', `${rect.height}px`);
      }
    };

    updateStageDims();
    const ro = new ResizeObserver(updateStageDims);
    ro.observe(stageEl);
    return () => ro.disconnect();
  }, []);

  // Scroll-locked index updates with hysteresis dwell (zero CSS mutation during reading)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = null;

    const syncFromScroll = () => {
      rafId = null;
      if (!trackRef.current || !stageRef.current || window.innerWidth < 768) return;

      const trackRect = trackRef.current.getBoundingClientRect();
      const stickyOffset = window.innerWidth >= 1024 ? 96 : 68;
      const scrollableDistance = trackRef.current.offsetHeight - stageRef.current.offsetHeight;
      if (scrollableDistance <= 0) return;

      const progress = clamp01((stickyOffset - trackRect.top) / scrollableDistance);
      const nextIdx = resolveIndexWithHysteresis(
        progress,
        activeIdxRef.current,
        services.length - 1
      );

      if (nextIdx !== activeIdxRef.current) {
        const previous = activeIdxRef.current;
        activeIdxRef.current = nextIdx;
        setSlideState((prev) => ({
          activeIdx: nextIdx,
          prevIdx: previous,
          transitionKey: prev.transitionKey + 1,
          direction: nextIdx > previous ? 'forward' : 'reverse',
        }));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [services.length]);

  const scrollToService = (index) => {
    if (!trackRef.current || !stageRef.current || typeof window === 'undefined') return;
    const trackTop = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const stickyOffset = window.innerWidth >= 1024 ? 96 : 68;
    const scrollableDistance = trackRef.current.offsetHeight - stageRef.current.offsetHeight;
    const targetProgress = SERVICE_DWELL_CENTERS[index] ?? (index + 0.5) / services.length;
    const targetY = trackTop - stickyOffset + scrollableDistance * targetProgress;

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: 'smooth',
    });
  };

  const activeService = services[slideState.activeIdx] || services[0];
  const prevService = services[slideState.prevIdx] || activeService;
  const isAnimating = slideState.transitionKey > 0;

  return (
    <section
      className="srtc-core-rotary-track"
      id="core-logistics-solutions"
      ref={trackRef}
      aria-label="Core Logistics Services Showcase"
    >
      {/* Anchor targets for deep links */}
      {services.map((s) => (
        <span key={s.id} id={s.id} className="srtc-rotary-anchor" aria-hidden="true" />
      ))}

      {/* =====================================================================
          DESKTOP & TABLET STICKY STAGE (>= 768px)
          Pure GPU Dual-Disc Rotary Choreography + 1:1 Seamless Alignment
         ===================================================================== */}
      <div
        className="srtc-core-sticky-viewport"
        ref={stageRef}
        data-dir={slideState.direction}
      >
        {/* 1. Unified Stage Background + Pure-GPU Rotating Half-Circle Discs */}
        <div className="srtc-rotary-planes" aria-hidden="true">
          {/* LAYER A: Full-Bleed Background */}
          <div className="srtc-plane srtc-plane--bg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={prevService.image} alt="" className="srtc-plane-img" decoding="async" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={`bg-${slideState.transitionKey}-${activeService.id}`}
              src={activeService.image}
              alt=""
              decoding="async"
              className={`srtc-plane-img srtc-plane-img--incoming-bg ${
                isAnimating ? 'is-animating' : ''
              }`}
            />
            <div className="srtc-plane-scrim-bg" />
          </div>

          {/* LAYER B: Outer Rotating Half-Circle Disc */}
          <div className="srtc-disc srtc-disc--outer">
            <div className="srtc-disc-layer srtc-disc-layer--base">
              <DiscImagePlane src={prevService.image} />
            </div>

            <div
              key={`outer-rot-${slideState.transitionKey}`}
              className={`srtc-disc-layer srtc-disc-layer--incoming ${
                isAnimating ? `srtc-disc-layer--outer-spin dir-${slideState.direction}` : ''
              }`}
            >
              <DiscImagePlane src={activeService.image} />
            </div>

            {isAnimating && (
              <div
                key={`outer-sweep-${slideState.transitionKey}`}
                className={`srtc-light-sweep srtc-light-sweep--outer dir-${slideState.direction}`}
              />
            )}

            <div className="srtc-disc-scrim-outer" />
          </div>

          {/* LAYER C: Inner Counter-Rotating Half-Circle Disc */}
          <div className="srtc-disc srtc-disc--inner">
            <div className="srtc-disc-layer srtc-disc-layer--base">
              <DiscImagePlane src={prevService.image} />
            </div>

            <div
              key={`inner-rot-${slideState.transitionKey}`}
              className={`srtc-disc-layer srtc-disc-layer--incoming ${
                isAnimating ? `srtc-disc-layer--inner-spin dir-${slideState.direction}` : ''
              }`}
            >
              <DiscImagePlane src={activeService.image} alt={activeService.imageAlt} />
            </div>

            {isAnimating && (
              <div
                key={`inner-sweep-${slideState.transitionKey}`}
                className={`srtc-light-sweep srtc-light-sweep--inner dir-${slideState.direction}`}
              />
            )}
          </div>

          {/* Left Editorial Contrast Scrim */}
          <div className="srtc-left-contrast-scrim" />

          {/* Concentric Glass Rim Borders & Spinning Specular Arcs */}
          <div
            key={`rim-outer-${slideState.transitionKey}`}
            className={`srtc-ring-rim srtc-ring-rim--outer ${
              isAnimating ? `is-spinning dir-${slideState.direction}` : ''
            }`}
          />
          <div
            key={`rim-inner-${slideState.transitionKey}`}
            className={`srtc-ring-rim srtc-ring-rim--inner ${
              isAnimating ? `is-spinning dir-${slideState.direction}` : ''
            }`}
          />
        </div>

        {/* 2. Foreground Editorial Layout (01-05 Rail Preserved) */}
        <div className="srtc-rotary-foreground" data-reveal="up">
          <nav className="srtc-index-rail" aria-label="Services Step Index">
            {services.map((srv, idx) => {
              const isActive = idx === slideState.activeIdx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => scrollToService(idx)}
                  className={`srtc-index-rail__item ${isActive ? 'is-active' : ''}`}
                  aria-label={`Jump to ${srv.title}`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className="srtc-index-rail__num">{srv.serviceIndex}</span>
                  <span className="srtc-index-rail__tick" aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <div className="srtc-editorial-stage">
            <article
              key={`panel-${slideState.transitionKey}-${activeService.id}`}
              className={`srtc-editorial-panel ${
                isAnimating ? `is-entering dir-${slideState.direction}` : ''
              }`}
            >
              <div className="srtc-editorial-kicker">
                <span className="srtc-editorial-kicker__bar" aria-hidden="true" />
                <span className="srtc-editorial-step">
                  {activeService.serviceIndex} / {String(services.length).padStart(2, '0')}
                </span>
              </div>

              <h2 className="srtc-editorial-title">{activeService.title}</h2>
              <div className="srtc-editorial-rule" aria-hidden="true">
                <span className="srtc-editorial-rule__accent" />
              </div>
              <p className="srtc-editorial-desc">{activeService.description}</p>

              <div className="srtc-editorial-cap-block">
                <span className="srtc-editorial-cap-label">Our Capabilities</span>
                <ul className="srtc-editorial-cap-list">
                  {activeService.capabilities.map((cap, cIdx) => (
                    <li key={cIdx} className="srtc-editorial-cap-item">
                      <span className="srtc-editorial-cap-num" aria-hidden="true">
                        {String(cIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="srtc-editorial-cap-text">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="srtc-editorial-footer">
                <Link href={activeService.ctaHref} className="srtc-editorial-cta">
                  <span>{activeService.ctaText}</span>
                  <ArrowRight size={15} strokeWidth={1.65} className="srtc-editorial-cta__arrow" aria-hidden="true" />
                </Link>
                <span className="srtc-editorial-signature">
                  Moving Business Forward Since 2003
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE RESPONSIVE STACK (< 768px)
         ===================================================================== */}
      <div className="srtc-mobile-services-stack">
        {services.map((srv) => (
          <article key={srv.id} data-reveal="up" className="srtc-mobile-service-card">
            <div className="srtc-mobile-service-visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={srv.image} alt={srv.imageAlt} className="srtc-mobile-service-img" loading="lazy" />
              <div className="srtc-mobile-half-ring srtc-mobile-half-ring--outer" aria-hidden="true" />
              <div className="srtc-mobile-half-ring srtc-mobile-half-ring--inner" aria-hidden="true" />
              <div className="srtc-mobile-visual-scrim" aria-hidden="true" />
            </div>

            <div className="srtc-mobile-service-body">
              <div className="srtc-editorial-kicker">
                <span className="srtc-editorial-kicker__bar" aria-hidden="true" />
                <span className="srtc-editorial-step">{srv.serviceIndex} / 05</span>
              </div>
              <h2 className="srtc-editorial-title">{srv.title}</h2>
              <div className="srtc-editorial-rule" aria-hidden="true">
                <span className="srtc-editorial-rule__accent" />
              </div>
              <p className="srtc-editorial-desc">{srv.description}</p>

              <div className="srtc-editorial-cap-block">
                <span className="srtc-editorial-cap-label">Our Capabilities</span>
                <ul className="srtc-editorial-cap-list">
                  {srv.capabilities.map((cap, cIdx) => (
                    <li key={cIdx} className="srtc-editorial-cap-item">
                      <span className="srtc-editorial-cap-num" aria-hidden="true">
                        {String(cIdx + 1).padStart(2, '0')}
                      </span>
                      <span className="srtc-editorial-cap-text">{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={srv.ctaHref} className="srtc-editorial-cta">
                <span>{srv.ctaText}</span>
                <ArrowRight size={15} strokeWidth={1.65} className="srtc-editorial-cta__arrow" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
