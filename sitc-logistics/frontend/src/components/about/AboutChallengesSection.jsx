'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Clock,
  Wrench,
  CloudRain,
  Zap,
  Warehouse,
  Network,
  ShieldAlert,
  AlertTriangle,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import './AboutChallengesSection.css';

const DEFAULT_CHALLENGES_DATA = {
  kicker: 'SRTC SUPPLY CHAIN PVT. LTD.',
  title: 'CHALLENGES WE HANDLE, SOLUTIONS WE DELIVER',
  tagline:
    'Every Challenge Demands Experience, Every Situation Requires Action, and Every Delivery Deserves Responsibility.',
  introParagraphs: [
    "No logistics plan survives the road unchanged. Highways close, weather turns, vehicles break down and schedules shift. A dependable partner isn't one that never faces problems. It's one that handles them well.",
    "Since 2003, SRTC Supply Chain Pvt. Ltd. has learned through 23 years on the ground that every shipment carries our customer's commitment to their business. When something goes wrong, we act fast: we assess the situation, explore every practical option and keep customers informed at every step.",
    'Here are the challenges we face most often, and how we respond.',
  ],
  items: [
    {
      id: 'transportation-delays',
      number: '01',
      shortTitle: 'Transportation Delays',
      title: '01. Transportation Delays: Keeping Shipments Moving When Roads Stand Still',
      subtitle: 'When the route changes, our planning changes with it.',
      challenge:
        'A single accident on a national highway, an unannounced construction zone or a sudden entry restriction can hold a loaded truck for hours. Route diversions add distance and time, and a delivery window that looked comfortable in the morning can be at risk by afternoon. For the customer, a delayed truck can mean an idle production line, a missed retail slot or a disappointed end client.',
      response:
        'Our operations team stays in direct contact with drivers to understand exactly where the vehicle is held and why. We assess how long the hold is likely to last, evaluate alternative routes that are practical for the vehicle and the cargo, and guide the driver accordingly. Where the original schedule can no longer be met, we inform the customer early, share a realistic revised arrival time and coordinate with the receiving team so unloading can be planned around it.',
      commitment:
        'We cannot control traffic, but we take full responsibility for how a delay is managed: clear information, sensible decisions and steady progress towards safe delivery.',
      icon: 'Clock',
    },
    {
      id: 'vehicle-fleet-challenges',
      number: '02',
      shortTitle: 'Vehicle & Fleet Challenges',
      title: '02. Vehicle & Fleet Challenges: When the Truck Stops, the Response Begins',
      subtitle: 'A breakdown halts the vehicle, never our coordination.',
      challenge:
        "Even well-maintained vehicles face the unexpected: a tyre puncture on a remote stretch, a mechanical failure mid-journey or a vehicle unavailable at the time of loading. Each of these leaves cargo exposed and a delivery schedule uncertain. The longer a stranded vehicle waits without a plan, the greater the risk to the goods and to the customer's operations.",
      response:
        "The moment a driver reports a problem, our team establishes the vehicle's location, the nature of the fault and the condition of the cargo. We coordinate maintenance support to bring the vehicle back on the road wherever a quick repair is possible. If the repair will take too long, we evaluate alternative vehicle arrangements and plan a safe transfer of goods. Throughout, we focus on securing the cargo and keeping the customer updated on the expected recovery time.",
      commitment:
        'When a vehicle fails, the goods remain our responsibility. We act quickly, protect the load and work to keep the delay as short as possible.',
      icon: 'Wrench',
    },
    {
      id: 'weather-road-conditions',
      number: '03',
      shortTitle: 'Weather & Road Conditions',
      title: '03. Weather & Road Conditions: Safety First, in Every Season',
      subtitle: 'We respect the weather, and we plan around it.',
      challenge:
        "India's monsoon brings heavy rainfall, flooded underpasses and waterlogged highways. Winter fog cuts visibility to a few metres, and damaged or washed-out roads can make familiar routes unsafe overnight. In these conditions, pushing ahead at any cost puts drivers, vehicles and cargo at serious risk, while waiting without direction only adds to the uncertainty.",
      response:
        'Our team gathers information from drivers on the ground about current road and weather conditions before deciding how to proceed. Where a route is unsafe, we consider safer alternatives, even if they are longer. When travel must pause, we advise drivers to halt at secure locations until conditions improve. We review the transportation schedule, communicate revised timelines to the customer and take care that goods are protected from water and moisture during transit and halts.',
      commitment:
        'We will not trade safety for speed. Our decisions in bad weather are made to protect people and cargo, and to deliver as soon as it is responsible to do so.',
      icon: 'CloudRain',
    },
    {
      id: 'urgent-shipment-requirements',
      number: '04',
      shortTitle: 'Urgent Shipments',
      title: '04. Urgent Shipment Requirements: Responding When Time Is the Priority',
      subtitle: 'When your deadline is close, our response is closer.',
      challenge:
        'Some requests cannot wait for the next planned dispatch. A plant runs short of raw material, a production deadline moves forward, or a priority consignment must leave the same day. Last-minute requirements put pressure on vehicle availability, loading teams and documentation, and a slow response can cost the customer far more than the freight itself.',
      response:
        "We begin by understanding the real urgency: the quantity, the destination, the required arrival time and what is at stake if it slips. Our team then checks vehicle availability across our own resources and trusted transport partners, and selects an option suited to the cargo and the timeline. We coordinate loading, paperwork and dispatch closely with the customer's site so no time is lost at the gate, and we give an honest assessment of what can be achieved within the available window.",
      commitment:
        'We treat urgent requests with the seriousness they deserve, giving fast answers, realistic timelines and focused coordination from loading to arrival.',
      icon: 'Zap',
    },
    {
      id: 'warehouse-inventory-challenges',
      number: '05',
      shortTitle: 'Warehouse & Inventory',
      title: '05. Warehouse & Inventory Challenges: Order and Accuracy Behind Every Dispatch',
      subtitle: 'A well-run warehouse is where reliable delivery begins.',
      challenge:
        'Warehouse problems rarely announce themselves. A stock count that does not match the records, goods stored where they cannot be easily identified, limited space during peak inflow or a queue of trucks waiting to load can all slow the entire supply chain. Errors at this stage travel forward, turning into short shipments, wrong deliveries and lost time.',
      response:
        'Our warehousing approach is built on organised storage and disciplined verification. We arrange stock so it can be located and moved efficiently, and we check quantities at receipt and before dispatch to identify mismatches early. When discrepancies arise, our team investigates them with the customer instead of letting them pass downstream. We plan space around expected inflows, schedule loading and unloading to reduce waiting time, and make sure goods are handled with the care their nature requires.',
      commitment:
        "We treat the customer's inventory as if it were our own, keeping it accounted for, properly handled and ready to move when the business needs it.",
      icon: 'Warehouse',
    },
    {
      id: 'supply-chain-disruptions',
      number: '06',
      shortTitle: 'Supply Chain Disruptions',
      title: '06. Supply Chain Disruptions: Steady Coordination When the Chain Is Tested',
      subtitle: 'When one link weakens, we help strengthen the rest.',
      challenge:
        'Modern supply chains are tightly connected, so a problem in one place is quickly felt everywhere. A supplier misses a dispatch, raw material runs short, a production line stops, transport capacity tightens in peak season or a distribution route is interrupted. Customers are then left balancing competing priorities with limited information and limited time.',
      response:
        'Our team works alongside the customer to understand which shipments matter most and why. We coordinate with suppliers, transporters, warehouse teams and consignees to build a clear picture of what is available and when. Based on that picture, we help reorganise dispatch priorities, review transportation and warehousing options, and plan interim storage or phased movements where they make sense. Regular updates keep every stakeholder working from the same information.',
      commitment:
        "In a disruption, we act as an extension of the customer's own team, bringing structure, coordination and practical options to keep critical goods moving.",
      icon: 'Network',
    },
    {
      id: 'managing-unexpected-situations',
      number: '07',
      shortTitle: 'Unexpected Situations',
      title: '07. Managing Unexpected Situations: Prepared for What No Plan Predicts',
      subtitle: 'Experience is knowing what to do when nothing goes to plan.',
      challenge:
        'Some situations fit no checklist. A route closes without notice, a cargo-related issue appears mid-transit, the delivery location changes after dispatch, an emergency vehicle is needed within hours, or operations at a site are suddenly interrupted. These moments test a logistics partner more than any routine shipment ever will.',
      response:
        'We do not wait for a problem to resolve itself. Our operations team moves quickly to understand what has happened, what is at risk and who needs to be involved. We coordinate at ground level with drivers, transporters, warehouse staff and the customer, and make practical decisions based on the facts in front of us. Where needed, we put alternative arrangements in place, whether that means a revised route, a different vehicle or a new delivery plan. We keep the customer informed and follow up continuously until the situation is fully resolved.',
      commitment:
        'When the unexpected happens, SRTC takes ownership. We stay involved, stay accountable and stay with the shipment until it reaches the right hands.',
      icon: 'ShieldAlert',
    },
  ],
};

const CHALLENGE_ICONS = {
  Clock,
  Wrench,
  CloudRain,
  Zap,
  Warehouse,
  Network,
  ShieldAlert,
};

function splitHeadline(text) {
  const commaIdx = text.indexOf(',');
  if (commaIdx === -1) {
    return { primary: '', secondary: text };
  }
  return {
    primary: text.slice(0, commaIdx + 1).trim(),
    secondary: text.slice(commaIdx + 1).trim(),
  };
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function AboutChallengesSection({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  const stageRef = useRef(null);
  const corridorRef = useRef(null);
  const truckRef = useRef(null);
  const itemRefs = useRef([]);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafIdRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const kicker = data?.kicker || DEFAULT_CHALLENGES_DATA.kicker;
  const title = data?.title || DEFAULT_CHALLENGES_DATA.title;
  const tagline = data?.tagline || DEFAULT_CHALLENGES_DATA.tagline;
  const introParagraphs =
    Array.isArray(data?.introParagraphs) && data.introParagraphs.length > 0
      ? data.introParagraphs
      : DEFAULT_CHALLENGES_DATA.introParagraphs;
  const items =
    Array.isArray(data?.items) && data.items.length > 0
      ? data.items
      : DEFAULT_CHALLENGES_DATA.items;

  const { primary: headlineMuted, secondary: headlineBold } = splitHeadline(title);
  const activeItem = items[activeIndex] || items[0];
  const progressPct = ((activeIndex + 1) / items.length) * 100;

  const computeTargetsAndItems = useCallback((immediate = false) => {
    const stageEl = stageRef.current;
    const corridorEl = corridorRef.current;
    if (!stageEl || !corridorEl) return;

    const stageRect = stageEl.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const focusY = vh * 0.46;

    // Normalized scroll progress across the stage
    const travelSpan = Math.max(stageRect.height - vh * 0.4, 1);
    const rawProgress = clamp((focusY - stageRect.top) / travelSpan, 0, 1);
    targetProgressRef.current = rawProgress;

    if (immediate) {
      currentProgressRef.current = rawProgress;
    }

    // Update max truck travel in px so transform3d stays GPU-composited
    const truckHeight = truckRef.current ? truckRef.current.offsetHeight : 88;
    const maxTravel = Math.max(corridorEl.clientHeight - truckHeight - 32, 0);
    corridorEl.style.setProperty('--max-travel', `${maxTravel}px`);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let closestIdx = 0;
    let minDist = Infinity;
    const falloffRange = Math.max(vh * 0.48, 320);

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const signedDist = centerY - focusY;
      const absDist = Math.abs(signedDist);

      if (absDist < minDist) {
        minDist = absDist;
        closestIdx = idx;
      }

      if (prefersReduced) {
        el.style.setProperty('--item-opacity', '1');
        el.style.setProperty('--item-scale', '1');
        el.style.setProperty('--item-y', '0px');
      } else {
        const norm = clamp(absDist / falloffRange, 0, 1);
        const eased = 1 - Math.pow(norm, 1.45);
        const opacity = 0.24 + eased * 0.76;
        const scale = 0.965 + eased * 0.035;
        const shiftY = clamp(signedDist / falloffRange, -1, 1) * 14;

        el.style.setProperty('--item-opacity', opacity.toFixed(3));
        el.style.setProperty('--item-scale', scale.toFixed(4));
        el.style.setProperty('--item-y', `${shiftY.toFixed(1)}px`);
      }
    });

    if (closestIdx !== activeIndexRef.current) {
      activeIndexRef.current = closestIdx;
      setActiveIndex(closestIdx);
    }
  }, []);

  const tickLerp = useCallback(() => {
    const corridorEl = corridorRef.current;
    if (!corridorEl) {
      isAnimatingRef.current = false;
      return;
    }

    const diff = targetProgressRef.current - currentProgressRef.current;
    if (Math.abs(diff) < 0.0005) {
      currentProgressRef.current = targetProgressRef.current;
      corridorEl.style.setProperty(
        '--truck-progress',
        currentProgressRef.current.toFixed(4)
      );
      isAnimatingRef.current = false;
      rafIdRef.current = null;
      return;
    }

    currentProgressRef.current += diff * 0.12;
    corridorEl.style.setProperty(
      '--truck-progress',
      currentProgressRef.current.toFixed(4)
    );
    rafIdRef.current = window.requestAnimationFrame(tickLerp);
  }, []);

  useEffect(() => {
    const startLoop = () => {
      if (!isAnimatingRef.current) {
        isAnimatingRef.current = true;
        rafIdRef.current = window.requestAnimationFrame(tickLerp);
      }
    };

    const onScroll = () => {
      computeTargetsAndItems(false);
      startLoop();
    };

    const onResize = () => {
      computeTargetsAndItems(true);
      if (corridorRef.current) {
        corridorRef.current.style.setProperty(
          '--truck-progress',
          currentProgressRef.current.toFixed(4)
        );
      }
    };

    // Initial sync
    computeTargetsAndItems(true);
    if (corridorRef.current) {
      corridorRef.current.style.setProperty(
        '--truck-progress',
        currentProgressRef.current.toFixed(4)
      );
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [computeTargetsAndItems, tickLerp]);

  const scrollToMilestone = (idx) => {
    const target = itemRefs.current[idx];
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const targetCenterOffset = rect.top + rect.height / 2 - window.innerHeight * 0.45;
    window.scrollTo({
      top: window.scrollY + targetCenterOffset,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="about-challenges"
      className="srtc-about-challenges"
      aria-label="Challenges We Handle, Solutions We Deliver"
    >
      <div className="srtc-ac-ambient srtc-ac-ambient--top" aria-hidden="true" />
      <div className="srtc-ac-ambient srtc-ac-ambient--bottom" aria-hidden="true" />

      <div className="srtc-ac-container">
        <div className="srtc-ac-stage" ref={stageRef}>
          {/* LEFT COLUMN: Clean, Airy Sticky Editorial Anchor */}
          <aside className="srtc-ac-sticky-col" aria-label="Challenges overview">
            <div className="srtc-ac-sticky-inner">
              <div className="srtc-ac-sticky-top">
                <div className="srtc-ac-kicker-row">
                  <span className="srtc-ac-kicker-line" aria-hidden="true" />
                  <span className="srtc-ac-kicker">{kicker}</span>
                </div>

                <h2 className="srtc-ac-title">
                  {headlineMuted && (
                    <span className="srtc-ac-title-muted">{headlineMuted}</span>
                  )}
                  <span className="srtc-ac-title-bold">{headlineBold}</span>
                </h2>

                <p className="srtc-ac-tagline">{tagline}</p>
              </div>

              <div className="srtc-ac-sticky-bottom">
                <div className="srtc-ac-intro-list">
                  {introParagraphs.map((para, idx) => (
                    <p key={idx} className="srtc-ac-intro-text">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Minimal Editorial Progress Hairline */}
                <div className="srtc-ac-minimal-hud">
                  <div className="srtc-ac-hud-row">
                    <span className="srtc-ac-hud-num">
                      {activeItem.number} / 0{items.length}
                    </span>
                    <span className="srtc-ac-hud-active-title">
                      {activeItem.shortTitle || activeItem.title}
                    </span>
                  </div>

                  <div className="srtc-ac-hairline-track" aria-hidden="true">
                    <div
                      className="srtc-ac-hairline-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <div
                    className="srtc-ac-dot-nav"
                    role="navigation"
                    aria-label="Jump to challenge milestone"
                  >
                    {items.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id || idx}
                          type="button"
                          onClick={() => scrollToMilestone(idx)}
                          className={`srtc-ac-dot-btn ${isActive ? 'is-active' : ''}`}
                          aria-label={`Jump to ${item.shortTitle || item.title}`}
                          aria-current={isActive ? 'step' : undefined}
                          title={`${item.number}. ${item.shortTitle || item.title}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* CENTER COLUMN: Edge-Faded Deep Navy Corridor + Lerp-Smoothed Truck */}
          <div className="srtc-ac-corridor-col" aria-hidden="true">
            <div className="srtc-ac-corridor-road" ref={corridorRef}>
              <div className="srtc-ac-corridor-dashes" />
              <div className="srtc-ac-corridor-beam" />

              <div className="srtc-ac-truck-runner" ref={truckRef}>
                <svg
                  className="srtc-ac-truck-svg"
                  viewBox="0 0 64 148"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Volumetric Headlight Cones */}
                    <linearGradient id="srtcHeadlightCone" x1="32" y1="126" x2="32" y2="148" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#FFF6CC" stopOpacity="0.85" />
                      <stop offset="0.45" stopColor="#FFE58F" stopOpacity="0.32" />
                      <stop offset="1" stopColor="#FFE58F" stopOpacity="0" />
                    </linearGradient>

                    {/* Brushed Metallic Trailer Roof */}
                    <linearGradient id="srtcTrailerBody" x1="11" y1="6" x2="53" y2="6" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#CBD5E1" />
                      <stop offset="0.14" stopColor="#F8FAFC" />
                      <stop offset="0.5" stopColor="#FFFFFF" />
                      <stop offset="0.86" stopColor="#F1F5F9" />
                      <stop offset="1" stopColor="#CBD5E1" />
                    </linearGradient>

                    {/* Sculpted Deep Navy Tractor Cab */}
                    <linearGradient id="srtcCabBody" x1="13" y1="90" x2="51" y2="90" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#061A2B" />
                      <stop offset="0.22" stopColor="#0B2F4A" />
                      <stop offset="0.5" stopColor="#0E4A6D" />
                      <stop offset="0.78" stopColor="#0B2F4A" />
                      <stop offset="1" stopColor="#061A2B" />
                    </linearGradient>

                    {/* Gold Brand Accent */}
                    <linearGradient id="srtcGoldTrim" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#FFF1A8" />
                      <stop offset="0.5" stopColor="#E8B94F" />
                      <stop offset="1" stopColor="#C49228" />
                    </linearGradient>

                    {/* Panoramic Windshield Sheen */}
                    <linearGradient id="srtcWindshield" x1="18" y1="108" x2="46" y2="118" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#04111D" />
                      <stop offset="0.5" stopColor="#123856" />
                      <stop offset="1" stopColor="#04111D" />
                    </linearGradient>
                  </defs>

                  {/* Soft Road Shadow Under Rig */}
                  <rect x="9" y="7" width="46" height="123" rx="7" fill="#020810" opacity="0.45" />

                  {/* Headlight Projection Cones */}
                  <path d="M16 125 L4 148 L29 148 L24 125 Z" fill="url(#srtcHeadlightCone)" />
                  <path d="M40 125 L35 148 L60 148 L48 125 Z" fill="url(#srtcHeadlightCone)" />

                  {/* Trailer Tandem Tires (Subtle Side Treads) */}
                  <rect x="8.5" y="16" width="3.5" height="9" rx="1.2" fill="#0F172A" />
                  <rect x="52" y="16" width="3.5" height="9" rx="1.2" fill="#0F172A" />
                  <rect x="8.5" y="28" width="3.5" height="9" rx="1.2" fill="#0F172A" />
                  <rect x="52" y="28" width="3.5" height="9" rx="1.2" fill="#0F172A" />

                  {/* Tractor Drive & Steer Tires */}
                  <rect x="9.5" y="88" width="3.5" height="8" rx="1.2" fill="#0F172A" />
                  <rect x="51" y="88" width="3.5" height="8" rx="1.2" fill="#0F172A" />
                  <rect x="10.5" y="113" width="3.5" height="8" rx="1.2" fill="#0F172A" />
                  <rect x="50" y="113" width="3.5" height="8" rx="1.2" fill="#0F172A" />

                  {/* 53ft Branded Box Trailer */}
                  <rect
                    x="11"
                    y="6"
                    width="42"
                    height="78"
                    rx="4"
                    fill="url(#srtcTrailerBody)"
                    stroke="#94A3B8"
                    strokeWidth="0.9"
                  />
                  {/* Metallic Side Roof Rails */}
                  <rect x="11.5" y="6.5" width="2.5" height="77" rx="1" fill="#E2E8F0" opacity="0.8" />
                  <rect x="50" y="6.5" width="2.5" height="77" rx="1" fill="#E2E8F0" opacity="0.8" />

                  {/* Trailer Roof Structural Ribs */}
                  <line x1="14.5" y1="16" x2="49.5" y2="16" stroke="#CBD5E1" strokeWidth="0.85" />
                  <line x1="14.5" y1="26" x2="49.5" y2="26" stroke="#CBD5E1" strokeWidth="0.85" />
                  <line x1="14.5" y1="36" x2="49.5" y2="36" stroke="#CBD5E1" strokeWidth="0.85" />
                  <line x1="14.5" y1="46" x2="49.5" y2="46" stroke="#CBD5E1" strokeWidth="0.85" />
                  <line x1="14.5" y1="56" x2="49.5" y2="56" stroke="#CBD5E1" strokeWidth="0.85" />
                  <line x1="14.5" y1="66" x2="49.5" y2="66" stroke="#CBD5E1" strokeWidth="0.85" />

                  {/* Champagne Gold Twin Center Racing Stripes */}
                  <rect x="28" y="10" width="2.6" height="70" rx="1" fill="url(#srtcGoldTrim)" />
                  <rect x="33.4" y="10" width="2.6" height="70" rx="1" fill="url(#srtcGoldTrim)" />

                  {/* Front Aero Reefer / Fairing Cap */}
                  <rect x="17" y="76" width="30" height="6" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.7" />

                  {/* Rear Trailer Tail Lights (Subtle Crimson Marker LEDs) */}
                  <rect x="13" y="5.5" width="5" height="1.8" rx="0.8" fill="#EF4444" />
                  <rect x="46" y="5.5" width="5" height="1.8" rx="0.8" fill="#EF4444" />

                  {/* Fifth-Wheel Hitch & Chassis Connector */}
                  <rect x="22" y="83" width="20" height="7" rx="1.5" fill="#0F172A" />
                  <line x1="27" y1="84" x2="27" y2="89" stroke="#E8B94F" strokeWidth="1" opacity="0.7" />
                  <line x1="37" y1="84" x2="37" y2="89" stroke="#E8B94F" strokeWidth="1" opacity="0.7" />

                  {/* Side Wing Mirrors */}
                  <path d="M13 108 L8 109.5 L8 113 L13 112 Z" fill="#0B2F4A" stroke="#E8B94F" strokeWidth="0.8" />
                  <path d="M51 108 L56 109.5 L56 113 L51 112 Z" fill="#0B2F4A" stroke="#E8B94F" strokeWidth="0.8" />

                  {/* Sculpted Tractor Cab */}
                  <path
                    d="M13 91 C13 88.5 15 87 18 87 L46 87 C49 87 51 88.5 51 91 L51 109 C51 111 49.5 113 48.5 115 L47.5 123 C47.2 125.5 45.2 127 42.5 127 L21.5 127 C18.8 127 16.8 125.5 16.5 123 L15.5 115 C14.5 113 13 111 13 109 Z"
                    fill="url(#srtcCabBody)"
                    stroke="#E8B94F"
                    strokeWidth="1.2"
                  />

                  {/* Sleeper Roof Fairing & Gold Pin-Stripe */}
                  <rect x="17" y="90" width="30" height="14" rx="3" fill="#092A42" stroke="#1E4E6E" strokeWidth="0.7" />
                  <line x1="32" y1="91" x2="32" y2="103" stroke="#E8B94F" strokeWidth="1.4" opacity="0.85" />

                  {/* Curved Panoramic Windshield */}
                  <path
                    d="M17.5 109.5 C17.5 106.5 46.5 106.5 46.5 109.5 L45.2 115.5 C45 116.8 19 116.8 18.8 115.5 Z"
                    fill="url(#srtcWindshield)"
                    stroke="#FFF1A8"
                    strokeWidth="0.7"
                    strokeOpacity="0.7"
                  />
                  {/* Windshield Specular Highlight */}
                  <path d="M21 109.2 L29 109.2 L27 114.2 L20 114.2 Z" fill="#FFFFFF" opacity="0.12" />

                  {/* Hood & Center Gold Grille Emblem */}
                  <path d="M20 117.5 L44 117.5 L42.5 125.5 L21.5 125.5 Z" fill="#0B2F4A" stroke="#1E4E6E" strokeWidth="0.6" />
                  <line x1="32" y1="118" x2="32" y2="125" stroke="#E8B94F" strokeWidth="1.4" />
                  <rect x="29.5" y="125.5" width="5" height="1.8" rx="0.8" fill="#E8B94F" />

                  {/* Twin LED Projector Headlights */}
                  <rect x="18" y="124.5" width="5.5" height="2.4" rx="1" fill="#FFFDF0" />
                  <rect x="40.5" y="124.5" width="5.5" height="2.4" rx="1" fill="#FFFDF0" />
                </svg>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Open-Canvas Scroll-Interpolated Milestones */}
          <div className="srtc-ac-milestones-col">
            {items.map((item, idx) => {
              const IconComponent = CHALLENGE_ICONS[item?.icon] || Clock;
              const isActive = idx === activeIndex;

              return (
                <article
                  key={item.id || idx}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`srtc-ac-milestone ${isActive ? 'is-active' : ''}`}
                >
                  <div className="srtc-ac-milestone-head">
                    <span className="srtc-ac-milestone-icon" aria-hidden="true">
                      <IconComponent size={20} strokeWidth={1.9} />
                    </span>
                    <div className="srtc-ac-milestone-meta">
                      <span className="srtc-ac-milestone-num">
                        MILESTONE {item.number} / 0{items.length}
                      </span>
                      <h3 className="srtc-ac-milestone-title">{item.title}</h3>
                    </div>
                  </div>

                  <p className="srtc-ac-milestone-subtitle">{item.subtitle}</p>

                  <div className="srtc-ac-beats">
                    <div className="srtc-ac-beat srtc-ac-beat--challenge">
                      <div className="srtc-ac-beat-label">
                        <AlertTriangle size={14} strokeWidth={2.1} aria-hidden="true" />
                        <span>The Challenge</span>
                      </div>
                      <p className="srtc-ac-beat-text">{item.challenge}</p>
                    </div>

                    <div className="srtc-ac-beat srtc-ac-beat--response">
                      <div className="srtc-ac-beat-label">
                        <Compass size={14} strokeWidth={2.1} aria-hidden="true" />
                        <span>How SRTC Responds</span>
                      </div>
                      <p className="srtc-ac-beat-text">{item.response}</p>
                    </div>

                    <div className="srtc-ac-beat srtc-ac-beat--commitment">
                      <div className="srtc-ac-beat-label">
                        <CheckCircle2 size={14} strokeWidth={2.1} aria-hidden="true" />
                        <span>Our Commitment</span>
                      </div>
                      <p className="srtc-ac-beat-text">{item.commitment}</p>
                    </div>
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

export default React.memo(AboutChallengesSection);
