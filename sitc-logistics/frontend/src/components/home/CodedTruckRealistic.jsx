'use client';

import React, { useState, useEffect, useRef, memo } from 'react';

// Helper to prevent floating-point SSR hydration mismatch
const r2 = (num) => Math.round(num * 100) / 100;

function CodedTruckRealistic({ isDipper = false }) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);

  // Pause GPU animations when offscreen
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '120px' }
    );
    const el = containerRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  // 28 Vertical 3D corrugated steel ribs across 40ft container
  const containerRibs = Array.from({ length: 28 }, (_, i) => 106 + i * 28);

  // 6 Heavy Commercial Axles (3 Trailer + 2 Drive + 1 Steer)
  const wheelPositions = [
    { cx: 158, cy: 368, r: 36 },
    { cx: 244, cy: 368, r: 36 },
    { cx: 330, cy: 368, r: 36 },
    { cx: 970, cy: 368, r: 36 },
    { cx: 1058, cy: 368, r: 36 },
    { cx: 1226, cy: 368, r: 36 },
  ];

  return (
    <div
      ref={containerRef}
      className={`sitc-coded-truck-wrap ${isDipper ? 'is-dipper-active' : ''} ${!isInView ? 'is-truck-paused' : ''}`}
    >
      <svg
        viewBox="0 0 1440 445"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sitc-truck-svg"
        aria-label="SRTC Logistics Heavy Commercial Highway Container Truck"
      >
        <defs>
          <style>{`
            .is-truck-paused * {
              animation-play-state: paused !important;
            }
            @keyframes srtcWheelSpin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            .srtc-wheel-rotator {
              animation: srtcWheelSpin 0.85s linear infinite;
              transform-box: view-box;
            }
            @keyframes srtcAsphaltDash {
              0% { stroke-dashoffset: 0; }
              100% { stroke-dashoffset: 220px; }
            }
            .srtc-road-markings {
              animation: srtcAsphaltDash 0.85s linear infinite;
            }
            @keyframes srtcChassisBreath {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-0.35px); }
            }
            .srtc-truck-sprung-body {
              animation: srtcChassisBreath 0.28s ease-in-out infinite;
            }
          `}</style>

          {/* ===============================================================
              AUTOMOTIVE STUDIO GRADIENTS & OPTICAL SHADERS
              =============================================================== */}

          {/* Studio Asphalt Road Ribbon Fade at Edges */}
          <linearGradient id="asphaltRoadGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#08131E" stopOpacity="0" />
            <stop offset="8%" stopColor="#0B1928" stopOpacity="0.96" />
            <stop offset="50%" stopColor="#0F2033" stopOpacity="1" />
            <stop offset="92%" stopColor="#0B1928" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#08131E" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="asphaltSurfaceDepth" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E2D3D" />
            <stop offset="22%" stopColor="#0F1B29" />
            <stop offset="75%" stopColor="#08121C" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Soft Contact Ambient Occlusion Filters */}
          <filter id="heavyAOBlur" x="-15%" y="-80%" width="130%" height="260%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
          <filter id="tireContactBlur" x="-30%" y="-80%" width="160%" height="260%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <filter id="beamSoftBlur" x="-25%" y="-35%" width="150%" height="170%">
            <feGaussianBlur stdDeviation={isDipper ? '14' : '9'} />
          </filter>
          <filter id="ledCoreGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation={isDipper ? '6' : '3'} result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Royal Deep Navy Automotive Clearcoat Paint (3-Tone Metallic Sky-to-Horizon) */}
          <linearGradient id="containerRoyalNavy" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1D507A" />
            <stop offset="14%" stopColor="#103B60" />
            <stop offset="52%" stopColor="#0B2F4A" />
            <stop offset="86%" stopColor="#072136" />
            <stop offset="100%" stopColor="#041422" />
          </linearGradient>

          {/* Specular Clearcoat Reflection Sheen Across Container & Cab */}
          <linearGradient id="clearcoatSkySheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="35%" stopColor="#BAE6FD" stopOpacity="0.06" />
            <stop offset="65%" stopColor="#071F33" stopOpacity="0" />
            <stop offset="100%" stopColor="#E8B94F" stopOpacity="0.05" />
          </linearGradient>

          {/* Soft Contrast Scrim Behind Container Typography */}
          <radialGradient id="containerTextScrim" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#041524" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#051B2E" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#051B2E" stopOpacity="0" />
          </radialGradient>

          {/* Prime Mover Sculpted Clearcoat Body */}
          <linearGradient id="volvoCabClearcoat" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#266191" />
            <stop offset="18%" stopColor="#16466F" />
            <stop offset="50%" stopColor="#0B2F4A" />
            <stop offset="82%" stopColor="#061D30" />
            <stop offset="100%" stopColor="#03101B" />
          </linearGradient>

          {/* Aerodynamic Roof Crown Specular Highlight */}
          <linearGradient id="roofCrownGloss" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
            <stop offset="28%" stopColor="#1D5482" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#0B2F4A" />
            <stop offset="100%" stopColor="#051726" />
          </linearGradient>

          {/* Sculpted Side Skirt & Lower Trim Graphite */}
          <linearGradient id="aeroSkirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#133F63" />
            <stop offset="30%" stopColor="#09263D" />
            <stop offset="85%" stopColor="#041320" />
            <stop offset="100%" stopColor="#020A12" />
          </linearGradient>

          {/* Smoked Automotive Acoustic Glass */}
          <linearGradient id="automotiveGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10293D" />
            <stop offset="40%" stopColor="#071826" />
            <stop offset="85%" stopColor="#030C14" />
            <stop offset="100%" stopColor="#010508" />
          </linearGradient>

          {/* Soft Glass Sky Reflection Gradient */}
          <linearGradient id="glassSkyReflection" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.34" />
            <stop offset="35%" stopColor="#7DD3FC" stopOpacity="0.14" />
            <stop offset="75%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Brushed Metallic Gold Gradient (Matching srtc-logo.png) */}
          <linearGradient id="srtcBrushedGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3B8" />
            <stop offset="32%" stopColor="#E8B94F" />
            <stop offset="68%" stopColor="#C9962B" />
            <stop offset="100%" stopColor="#F5D77F" />
          </linearGradient>

          {/* Satin Chrome Hardware */}
          <linearGradient id="satinChrome" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="30%" stopColor="#CBD5E1" />
            <stop offset="55%" stopColor="#64748B" />
            <stop offset="80%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Cylindrical Polished Aluminum Fuel Tank */}
          <linearGradient id="aluminumCylinder" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="18%" stopColor="#E2E8F0" />
            <stop offset="32%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="82%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          {/* Industrial Bumper Graphite */}
          <linearGradient id="bumperGraphite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#263445" />
            <stop offset="28%" stopColor="#121C27" />
            <stop offset="80%" stopColor="#091018" />
            <stop offset="100%" stopColor="#03060A" />
          </linearGradient>

          {/* 3D Tire Rubber Depth */}
          <radialGradient id="rubberTireSidewall" cx="50%" cy="50%" r="50%">
            <stop offset="58%" stopColor="#18222F" />
            <stop offset="78%" stopColor="#0F1722" />
            <stop offset="93%" stopColor="#070B11" />
            <stop offset="100%" stopColor="#020407" />
          </radialGradient>

          {/* Forged Alcoa Deep-Dish Wheel Alloy */}
          <radialGradient id="alcoaDishOuter" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="48%" stopColor="#94A3B8" />
            <stop offset="76%" stopColor="#E2E8F0" />
            <stop offset="90%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </radialGradient>

          <radialGradient id="alcoaCenterCap" cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="85%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#334155" />
          </radialGradient>

          {/* Static Overhead Lighting Rim Overlay (Stays Stationary While Tire Spins) */}
          <linearGradient id="wheelArchShadowOverlay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#02060B" stopOpacity="0.88" />
            <stop offset="32%" stopColor="#02060B" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#02060B" stopOpacity="0.22" />
          </linearGradient>

          {/* Volumetric Headlight Beam Cone */}
          <linearGradient id="ledBeamSoftCone" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor={isDipper ? '#FFFBEB' : '#E0F2FE'} stopOpacity={isDipper ? '0.92' : '0.62'} />
            <stop offset="28%" stopColor={isDipper ? '#FDE68A' : '#7DD3FC'} stopOpacity={isDipper ? '0.45' : '0.24'} />
            <stop offset="70%" stopColor="#38BDF8" stopOpacity={isDipper ? '0.14' : '0.06'} />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="roadHeadlightReflection" cx="15%" cy="50%" r="85%">
            <stop offset="0%" stopColor={isDipper ? '#FEF3C7' : '#BAE6FD'} stopOpacity={isDipper ? '0.55' : '0.28'} />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity={isDipper ? '0.2' : '0.08'} />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          {/* ClipPaths for Clean Glass & Cabin Reflections */}
          <clipPath id="windshieldClip">
            <path d="M 1236,105 L 1258,106 L 1291,214 C 1292,219 1287,222 1279,222 L 1250,222 C 1245,182 1240,144 1236,105 Z" />
          </clipPath>
          <clipPath id="sideDoorWindowClip">
            <path d="M 1036,112 L 1196,112 L 1208,186 C 1208,191 1203,194 1193,194 L 1162,194 L 1146,182 L 1036,182 Z" />
          </clipPath>
          <clipPath id="containerBodyClip">
            <rect x="64" y="92" width="846" height="236" rx="3" />
          </clipPath>
          <clipPath id="cabBodyClip">
            <path d="M 914,94 C 955,80 1045,76 1148,76 L 1228,78 C 1248,80 1258,88 1265,104 L 1294,208 C 1300,226 1303,246 1303,268 L 1303,320 L 1286,358 L 1276,358 L 1272,334 C 1268,304 1249,294 1226,294 C 1202,294 1184,306 1179,334 L 1174,326 L 914,326 Z" />
          </clipPath>
        </defs>

        {/* ===================================================================
            LAYER 0: GROUNDED STUDIO ASPHALT STAGE & WET REFLECTIONS
            =================================================================== */}
        <g id="studio-asphalt-stage">
          {/* Smooth Asphalt Road Strip */}
          <mask id="roadRibbonMask">
            <rect x="0" y="394" width="1440" height="50" fill="url(#asphaltRoadGrad)" />
          </mask>
          <g mask="url(#roadRibbonMask)">
            <rect x="0" y="398" width="1440" height="46" fill="url(#asphaltSurfaceDepth)" />
            {/* Horizon Curb Specular Highlight */}
            <line x1="0" y1="398.5" x2="1440" y2="398.5" stroke="#334155" strokeWidth="1" opacity="0.7" />
            {/* Animated Highway Lane Markings */}
            <line
              x1="-120"
              y1="416"
              x2="1560"
              y2="416"
              stroke="#64748B"
              strokeWidth="2"
              strokeDasharray="48 42"
              strokeLinecap="round"
              className="srtc-road-markings"
              opacity="0.55"
            />
          </g>

          {/* Soft Road Surface Headlight Puddle */}
          <ellipse cx="1335" cy="404" rx="125" ry="11" fill="url(#roadHeadlightReflection)" />

          {/* Heavy Chassis Ambient Occlusion Shadow */}
          <ellipse cx="685" cy="404" rx="615" ry="9" fill="#020810" opacity="0.78" filter="url(#heavyAOBlur)" />
          <ellipse cx="1095" cy="404" rx="210" ry="11" fill="#020810" opacity="0.88" filter="url(#heavyAOBlur)" />

          {/* Individual Tire Contact Patches */}
          {wheelPositions.map((pos, idx) => (
            <ellipse
              key={`contact-${idx}`}
              cx={pos.cx}
              cy="404.5"
              rx="40"
              ry="4.5"
              fill="#010408"
              opacity="0.95"
              filter="url(#tireContactBlur)"
            />
          ))}
        </g>

        {/* ===================================================================
            LAYER 1: VOLUMETRIC SOFT-FEATHERED HEADLIGHT CONE
            =================================================================== */}
        <g id="volumetric-headlight-beams" filter="url(#beamSoftBlur)">
          <polygon
            points="1298,328 1448,262 1448,408 1298,346"
            fill="url(#ledBeamSoftCone)"
          />
          {isDipper && (
            <polygon
              points="1298,322 1452,212 1452,425 1298,350"
              fill="url(#ledBeamSoftCone)"
            />
          )}
        </g>

        {/* ===================================================================
            LAYER 2, 3, 4: CHASSIS, 40FT SRTC CONTAINER & VOLVO FH CABIN
            =================================================================== */}
        <g id="truck-sprung-chassis" className="srtc-truck-sprung-body">
          {/* ---------------------------------------------------------------
              A. HEAVY TRAILER CHASSIS, LANDING GEAR & POLISHED TANKS
              --------------------------------------------------------------- */}
          {/* Steel Chassis I-Beam Rail */}
          <rect x="68" y="324" width="852" height="12" fill="#04111D" rx="1.5" />
          <line x1="70" y1="327" x2="918" y2="327" stroke="#1E496E" strokeWidth="1" opacity="0.6" />

          {/* Trailer Rear Underrun Guard & Mudguard */}
          <path
            d="M 102,368 C 102,320 140,316 176,316 L 314,316 C 350,316 386,320 386,368 L 376,368 C 376,328 346,324 314,324 L 176,324 C 144,324 112,328 112,368 Z"
            fill="#040D16"
            stroke="#0F2D46"
            strokeWidth="1"
          />
          <rect x="96" y="346" width="5" height="32" fill="#02060B" rx="1" />
          <rect x="96" y="368" width="5" height="5" fill="#DC2626" />

          {/* Dual Heavy Jost Landing Gear Legs */}
          <g id="jost-landing-gear">
            <rect x="442" y="334" width="9" height="44" fill="#06192B" rx="1.5" />
            <rect x="462" y="334" width="9" height="44" fill="#09243B" rx="1.5" />
            <line x1="444" y1="340" x2="469" y2="368" stroke="#163E5F" strokeWidth="2.5" />
            <rect x="436" y="376" width="20" height="5" fill="#0E1722" rx="1" />
            <rect x="456" y="376" width="20" height="5" fill="#182433" rx="1" />
          </g>

          {/* Twin Brushed Aluminum Cylindrical Fuel Tanks */}
          <g id="aluminum-fuel-tanks">
            <rect x="515" y="330" width="142" height="38" rx="10" fill="url(#aluminumCylinder)" stroke="#334155" strokeWidth="1" />
            <ellipse cx="525" cy="349" rx="7" ry="17" fill="#CBD5E1" stroke="#475569" strokeWidth="0.8" />
            <rect x="546" y="329" width="4.5" height="40" fill="#071B2C" rx="1" />
            <rect x="618" y="329" width="4.5" height="40" fill="#071B2C" rx="1" />
            <rect x="580" y="326" width="10" height="5" rx="1.5" fill="url(#satinChrome)" />

            {/* Secondary Air Reservoir */}
            <rect x="676" y="334" width="68" height="20" rx="8" fill="url(#aluminumCylinder)" stroke="#334155" strokeWidth="0.8" />
            <rect x="692" y="333" width="3.5" height="22" fill="#071B2C" />
            <rect x="722" y="333" width="3.5" height="22" fill="#071B2C" />
          </g>

          {/* ---------------------------------------------------------------
              B. 40FT ROYAL-NAVY ISO STEEL CONTAINER WITH SRTC FALCON LIVERY
              --------------------------------------------------------------- */}
          <g id="srtc-40ft-container" clipPath="url(#containerBodyClip)">
            {/* Base Deep Royal Navy Container Body */}
            <rect x="64" y="92" width="846" height="236" fill="url(#containerRoyalNavy)" />

            {/* 28 Realistic 3D Corrugated Steel Panel Ribs (Light Edge + Shadow Trough) */}
            {containerRibs.map((xPos, idx) => (
              <g key={`rib-${idx}`}>
                <rect x={xPos} y="106" width="10" height="206" fill="#03121E" opacity="0.28" />
                <line x1={xPos + 10.5} y1="106" x2={xPos + 10.5} y2="312" stroke="#60A5FA" strokeWidth="1" opacity="0.16" />
              </g>
            ))}

            {/* Clearcoat Sky-to-Horizon Sheen Across Steel Ribs */}
            <rect x="64" y="92" width="846" height="236" fill="url(#clearcoatSkySheen)" />

            {/* Top & Bottom Structural Container Frame Rails */}
            <rect x="64" y="92" width="846" height="14" fill="#051828" />
            <line x1="64" y1="93" x2="910" y2="93" stroke="#3B82F6" strokeWidth="1" opacity="0.32" />
            <rect x="64" y="312" width="846" height="16" fill="#041422" />
            <line x1="64" y1="312.5" x2="910" y2="312.5" stroke="#E8B94F" strokeWidth="1.2" opacity="0.55" />

            {/* Rear ISO Door Locking Rods (Satin Chrome) */}
            <g id="container-door-rods">
              <rect x="80" y="100" width="3.5" height="218" fill="url(#satinChrome)" rx="1" />
              <rect x="77" y="196" width="9.5" height="14" fill="#051624" rx="1.5" />
              <rect x="92" y="100" width="3.5" height="218" fill="url(#satinChrome)" rx="1" />
              <rect x="89" y="196" width="9.5" height="14" fill="#051624" rx="1.5" />
            </g>

            {/* 4 Corner ISO Castings */}
            <rect x="64" y="92" width="20" height="20" fill="#04111D" />
            <ellipse cx="74" cy="102" rx="3.8" ry="5.5" fill="#0B2338" stroke="#1E496E" strokeWidth="1" />
            <rect x="890" y="92" width="20" height="20" fill="#04111D" />
            <ellipse cx="900" cy="102" rx="3.8" ry="5.5" fill="#0B2338" stroke="#1E496E" strokeWidth="1" />
            <rect x="64" y="308" width="20" height="20" fill="#04111D" />
            <ellipse cx="74" cy="318" rx="3.8" ry="5.5" fill="#0B2338" stroke="#1E496E" strokeWidth="1" />
            <rect x="890" y="308" width="20" height="20" fill="#04111D" />
            <ellipse cx="900" cy="318" rx="3.8" ry="5.5" fill="#0B2338" stroke="#1E496E" strokeWidth="1" />

            {/* Soft Contrast Halo So Typography Reads Cleanly Over Ribs */}
            <ellipse cx="496" cy="202" rx="310" ry="78" fill="url(#containerTextScrim)" />

            {/* Centered Editorial Dispatch Callout on 40ft Container */}
            <g id="srtc-container-cta-livery" transform="translate(496, 136)">
              <line x1="-220" y1="4" x2="-138" y2="4" stroke="#E8B94F" strokeWidth="1.1" opacity="0.6" />
              <line x1="138" y1="4" x2="220" y2="4" stroke="#E8B94F" strokeWidth="1.1" opacity="0.6" />
              <text
                x="0"
                y="8"
                fontFamily="var(--font-primary), 'Plus Jakarta Sans', system-ui, sans-serif"
                fontSize="11.5"
                fontWeight="700"
                letterSpacing="0.24em"
                fill="#F3CA62"
                textAnchor="middle"
              >
                CENTRAL DISPATCH &bull; 24/7
              </text>

              <text
                x="0"
                y="58"
                fontFamily="var(--font-primary), 'Plus Jakarta Sans', system-ui, sans-serif"
                fontSize="48"
                fontWeight="800"
                letterSpacing="0.06em"
                fill="#020B14"
                opacity="0.65"
                textAnchor="middle"
                aria-hidden="true"
              >
                CONTACT US
              </text>
              <text
                x="0"
                y="56"
                fontFamily="var(--font-primary), 'Plus Jakarta Sans', system-ui, sans-serif"
                fontSize="48"
                fontWeight="800"
                letterSpacing="0.06em"
                fill="#FFFFFF"
                textAnchor="middle"
              >
                CONTACT US
              </text>

              <text
                x="0"
                y="79"
                fontFamily="var(--font-secondary), 'Inter', sans-serif"
                fontSize="14.5"
                fontWeight="500"
                letterSpacing="0.025em"
                fill="#E2E8F0"
                textAnchor="middle"
              >
                Dedicated Linehaul &amp; Instant Fleet Allocation
              </text>

              {/* Refined Soft-Square Champagne Button Badge */}
              <rect x="-116" y="98" width="232" height="36" rx="5.5" fill="#020A12" opacity="0.45" />
              <rect x="-116" y="96" width="232" height="36" rx="5.5" fill="url(#srtcBrushedGold)" />
              <rect
                x="-115"
                y="97"
                width="230"
                height="34"
                rx="5"
                fill="none"
                stroke="#FFF8D6"
                strokeOpacity="0.45"
                strokeWidth="0.85"
              />
              <text
                x="-9"
                y="118.5"
                fontFamily="var(--font-primary), 'Plus Jakarta Sans', system-ui, sans-serif"
                fontSize="12.5"
                fontWeight="800"
                letterSpacing="0.1em"
                fill="#051624"
                textAnchor="middle"
              >
                REQUEST QUOTE
              </text>
              <path
                d="M 62,114 L 74,114 M 69.5,109.5 L 74,114 L 69.5,118.5"
                stroke="#051624"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>

            {/* Continuous Satin Gold Fleet Accent Line */}
            <line x1="96" y1="298" x2="910" y2="298" stroke="url(#srtcBrushedGold)" strokeWidth="1.5" opacity="0.7" />
          </g>
          {/* Container Crisp Perimeter Rim */}
          <rect x="64" y="92" width="846" height="236" rx="3" stroke="#1E496E" strokeWidth="1" />

          {/* ---------------------------------------------------------------
              C. SCULPTED EUROPEAN PRIME MOVER CABIN (Volvo FH Spec)
              --------------------------------------------------------------- */}
          <g id="volvo-fh-cabin">
            {/* Dark Inner Wheel Well Cavities (Zero White Bleed) */}
            <path
              d="M 924,368 L 924,332 C 924,308 946,302 970,302 C 994,302 1014,312 1014,334 C 1014,312 1034,302 1058,302 C 1082,302 1104,308 1104,332 L 1104,368 Z"
              fill="#02070C"
            />
            <path
              d="M 1172,368 L 1172,334 C 1172,300 1198,294 1226,294 C 1254,294 1278,300 1278,334 L 1278,368 Z"
              fill="#02070C"
            />

            {/* Gapless Rubber Collar Between Container & Cab */}
            <rect x="908" y="96" width="10" height="232" fill="#030A11" />

            {/* Sculpted Master Cab Body Shell */}
            <g clipPath="url(#cabBodyClip)">
              <rect x="910" y="72" width="402" height="296" fill="url(#volvoCabClearcoat)" />

              {/* Aerodynamic Roof Wind Deflector Crown & Smooth Globetrotter Brow */}
              <path
                d="M 914,94 C 955,80 1045,76 1148,76 L 1228,78 C 1248,80 1258,88 1265,104 L 1250,108 L 914,108 Z"
                fill="url(#roofCrownGloss)"
              />
              <path
                d="M 922,93 C 964,81 1048,78 1148,78 L 1226,79.5 C 1243,81 1253,87 1259,98"
                stroke="#93C5FD"
                strokeWidth="1.2"
                opacity="0.48"
                fill="none"
              />

              {/* Upper Shoulder Clearcoat Specular Reflection */}
              <path
                d="M 914,196 L 1296,204 L 1296,226 L 914,220 Z"
                fill="#FFFFFF"
                opacity="0.06"
              />

              {/* Sleek Flush Narrow Sleeper Quarter Glass (Clean Realistic Proportion) */}
              <rect
                x="964"
                y="120"
                width="42"
                height="56"
                rx="5"
                fill="#061420"
                stroke="#0F2C44"
                strokeWidth="1"
              />
              <polygon points="967,122 1002,122 988,174 966,174" fill="url(#glassSkyReflection)" opacity="0.4" />

              {/* Lower Aerodynamic Sculpted Swage Crease */}
              <path
                d="M 914,250 L 1272,250"
                stroke="#030D16"
                strokeWidth="1.8"
                opacity="0.85"
              />
              <path
                d="M 914,252 L 1272,252"
                stroke="#38BDF8"
                strokeWidth="0.7"
                opacity="0.2"
              />

              {/* Continuous Gold Speedline Flowing From Container */}
              <path
                d="M 914,298 L 1185,298"
                stroke="url(#srtcBrushedGold)"
                strokeWidth="1.5"
                opacity="0.85"
              />

              {/* Door Shutline */}
              <path
                d="M 1030,104 L 1202,104 L 1216,222 L 1208,318 L 1174,318 L 1174,326 L 1030,326 Z"
                fill="none"
                stroke="#030D16"
                strokeWidth="1.5"
              />
              <path
                d="M 1031.5,105.5 L 1200.5,105.5"
                stroke="#60A5FA"
                strokeWidth="0.8"
                opacity="0.22"
              />

              {/* Front Corner Sculpted Cheek Air-Curtain Vent (Above Bumper) */}
              <path
                d="M 1244,228 C 1252,246 1252,272 1246,294 L 1238,294 C 1244,272 1244,246 1236,228 Z"
                fill="#04111D"
              />
              <path
                d="M 1245,228 C 1253,246 1253,272 1247,294"
                stroke="#38BDF8"
                strokeWidth="0.7"
                opacity="0.25"
                fill="none"
              />

              {/* Painted Upper Nose Hood Section with Subtle Chrome Molding (y: 222..250) */}
              <path
                d="M 1258,222 L 1296,222 L 1301,248 L 1262,248 Z"
                fill="url(#volvoCabClearcoat)"
              />
              <line x1="1264" y1="227" x2="1297" y2="227" stroke="url(#satinChrome)" strokeWidth="1.6" />
              <line x1="1266" y1="238" x2="1299" y2="238" stroke="url(#srtcBrushedGold)" strokeWidth="1.2" opacity="0.85" />
            </g>

            {/* Driver Side Window (Iconic Volvo Dipped Mirror Notch) */}
            <path
              d="M 1036,112 L 1196,112 L 1208,186 C 1208,191 1203,194 1193,194 L 1162,194 L 1146,182 L 1036,182 Z"
              fill="url(#automotiveGlass)"
              stroke="#030B12"
              strokeWidth="2"
            />
            {/* Interior Seat & Steering Wheel Silhouette */}
            <g clipPath="url(#sideDoorWindowClip)" opacity="0.72">
              <rect x="1060" y="122" width="16" height="24" rx="5" fill="#02080E" />
              <path d="M 1050,186 C 1050,156 1066,148 1088,148 C 1108,148 1120,158 1120,186 Z" fill="#030D16" />
              <ellipse cx="1174" cy="170" rx="5" ry="11" fill="none" stroke="#092136" strokeWidth="2.5" transform="rotate(-18 1174 170)" />
              <polygon points="1042,112 1170,112 1136,186 1036,186" fill="url(#glassSkyReflection)" />
            </g>

            {/* Flush Brushed Door Handle */}
            <rect x="1044" y="216" width="22" height="5.5" rx="2.5" fill="url(#satinChrome)" />
            <rect x="1059" y="217.2" width="4.5" height="3" rx="1" fill="#0F172A" />

            {/* Restrained Door Fleet Badge */}
            <text
              x="1044"
              y="237"
              fontFamily="var(--font-primary), sans-serif"
              fontSize="6.8"
              fontWeight="800"
              letterSpacing="0.12em"
              fill="#E8B94F"
            >
              SRTC FH16 &bull; 540
            </text>

            {/* Sculpted Mid-Chassis Aero Side Skirt Fairing */}
            <path
              d="M 1106,326 L 1172,326 L 1172,366 L 1108,366 C 1106,366 1106,362 1106,356 Z"
              fill="url(#aeroSkirtGrad)"
              stroke="#0D2F4C"
              strokeWidth="1"
            />
            <line x1="1110" y1="334" x2="1168" y2="334" stroke="#E8B94F" strokeWidth="1" opacity="0.45" />
            <rect x="1122" y="344" width="34" height="10" rx="2" fill="#04111D" stroke="#133B5C" strokeWidth="0.8" />

            {/* Clean Integrated Lower Door Ingress Pocket (Subtle Recessed Dark Steps) */}
            <g id="driver-ingress-steps">
              <path d="M 1172,276 L 1204,276 L 1204,316 L 1172,316 Z" fill="#04111D" stroke="#0B2A45" strokeWidth="0.8" />
              <rect x="1175" y="283" width="26" height="3.2" rx="1" fill="#1E3A54" />
              <rect x="1175" y="295" width="26" height="3.2" rx="1" fill="#1E3A54" />
              <rect x="1175" y="307" width="26" height="3.2" rx="1" fill="#1E3A54" />
            </g>

            {/* Panoramic Raked Windshield (Sleek 3/4 Side-Profile Proportions) */}
            <path
              d="M 1236,105 L 1258,106 L 1291,214 C 1292,219 1287,222 1279,222 L 1250,222 C 1245,182 1240,144 1236,105 Z"
              fill="url(#automotiveGlass)"
              stroke="#030A11"
              strokeWidth="1.8"
            />
            <g clipPath="url(#windshieldClip)">
              <polygon points="1244,105 1262,106 1292,218 1262,222" fill="url(#glassSkyReflection)" />
              {/* Wiper Blades */}
              <line x1="1256" y1="220" x2="1276" y2="178" stroke="#02060B" strokeWidth="2" strokeLinecap="round" />
              <line x1="1268" y1="220" x2="1285" y2="184" stroke="#02060B" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Flush Contoured Upper Brow Sun-Visor */}
            <path
              d="M 1228,94 C 1242,95 1256,98 1266,103 L 1268,111 C 1256,106 1242,105 1229,105 Z"
              fill="#040E17"
              stroke="#143D5E"
              strokeWidth="0.8"
            />
            <ellipse cx="1250" cy="102" rx="2.4" ry="1.1" fill="#F59E0B" />
            <ellipse cx="1261" cy="105" rx="2" ry="1.1" fill="#F59E0B" />

            {/* Roof Amber Marker Lights */}
            <ellipse cx="1146" cy="79" rx="3" ry="1.4" fill="#F59E0B" opacity="0.9" />
            <ellipse cx="1178" cy="79" rx="3" ry="1.4" fill="#F59E0B" opacity="0.9" />
            <ellipse cx="1210" cy="80" rx="3" ry="1.4" fill="#F59E0B" opacity="0.9" />

            {/* Painted Royal-Navy Aerodynamic Dual-Mirror Cap & Slim Stalks */}
            <g id="aerodynamic-wing-mirror">
              <path d="M 1204,126 L 1226,130 L 1226,133.5 L 1204,130 Z" fill="#030A11" />
              <path d="M 1208,186 L 1228,179 L 1228,182.5 L 1209,189.5 Z" fill="#030A11" />
              <rect x="1222" y="122" width="15" height="64" rx="6" fill="url(#volvoCabClearcoat)" stroke="#030B12" strokeWidth="1.2" />
              <line x1="1235" y1="128" x2="1235" y2="180" stroke="#93C5FD" strokeWidth="0.9" opacity="0.4" />
              <rect x="1224" y="127" width="3.8" height="36" rx="1.4" fill="#1E3A54" />
              <rect x="1224" y="167" width="3.8" height="14" rx="1.4" fill="#162E44" />
              <rect x="1234" y="144" width="2" height="16" rx="1" fill="#F59E0B" />
            </g>

            {/* Sculpted Flagship Upper Hood, Diagonal Slash & Recessed Radiator Grille */}
            <g id="front-grille-fascia">
              {/* Windshield Base Cowl Strip */}
              <path d="M 1250,222 L 1294,222 L 1296,228 L 1252,228 Z" fill="#030A11" />
              {/* Upper Sculpted Nose Panel + Gold Brand Crest */}
              <path
                d="M 1272,228 L 1298,228 L 1301,250 L 1270,250 Z"
                fill="#0B2E4B"
                stroke="#184C75"
                strokeWidth="0.9"
              />
              {/* Satin Gold Signature Diagonal Slash */}
              <line x1="1276" y1="247" x2="1297" y2="231" stroke="#E8B94F" strokeWidth="2" strokeLinecap="round" />
              <rect x="1283" y="234.5" width="9" height="8" rx="1.5" fill="#051624" stroke="#E8B94F" strokeWidth="1" />
              <circle cx="1287.5" cy="238.5" r="1.8" fill="#E8B94F" />

              {/* Recessed Trapezoidal Radiator Grille (Sleek Foreshortened Width) */}
              <path
                d="M 1276,252 L 1301,252 L 1303,315 L 1274,315 Z"
                fill="#02080E"
                stroke="#123856"
                strokeWidth="1.1"
              />
              {/* Satin Chrome Horizontal Aero Slats */}
              <line x1="1279" y1="264" x2="1300" y2="264" stroke="url(#satinChrome)" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="1278" y1="276" x2="1301" y2="276" stroke="url(#satinChrome)" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="1278" y1="288" x2="1301" y2="288" stroke="url(#satinChrome)" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="1277" y1="300" x2="1302" y2="300" stroke="url(#satinChrome)" strokeWidth="2.2" strokeLinecap="round" />
              {/* Sleek Painted Outer Corner Framing */}
              <path d="M 1265,250 L 1277,250 L 1275,316 L 1262,316 Z" fill="#0D385B" />
            </g>

            {/* Sculpted Matte-Graphite Flared Wheel Arches */}
            <path
              d="M 922,366 C 922,312 944,304 970,304 C 994,304 1012,316 1014,340 C 1016,316 1034,304 1058,304 C 1084,304 1106,312 1106,366 L 1100,366 C 1100,320 1080,312 1058,312 C 1036,312 1020,322 1020,348 L 1008,348 C 1008,322 992,312 970,312 C 948,312 928,320 928,366 Z"
              fill="#071B2C"
              stroke="#123856"
              strokeWidth="1"
            />
            <rect x="918" y="346" width="5" height="30" fill="#02060B" rx="1" />
            <rect x="918" y="368" width="5" height="4" fill="#DC2626" />

            <path
              d="M 1170,366 C 1170,308 1196,298 1226,298 C 1256,298 1282,308 1282,366 L 1276,366 C 1276,316 1252,306 1226,306 C 1200,306 1176,316 1176,366 Z"
              fill="#0C2D49"
              stroke="#184C75"
              strokeWidth="1"
            />
            <rect x="1165" y="346" width="4.5" height="24" fill="#02060B" rx="1" />

            {/* Wrap-Around Sculpted Bumper & Swept Volvo V-DRL LED Headlamp */}
            <g id="bumper-and-headlamps">
              <path
                d="M 1262,316 L 1303,316 C 1308,318 1310,324 1308,334 L 1304,356 C 1302,363 1296,366 1288,366 L 1266,366 Z"
                fill="url(#bumperGraphite)"
                stroke="#15324B"
                strokeWidth="1.2"
              />
              {/* Lower Chin Spoiler */}
              <path d="M 1268,362 L 1302,362 L 1300,367 L 1268,367 Z" fill="#02060B" />

              {/* Swept-Back Angled LED Headlamp Housing Hugging Bumper Corner */}
              <path
                d="M 1274,322 L 1306,321 C 1308,326 1306,338 1301,346 L 1278,346 C 1275,338 1274,330 1274,322 Z"
                fill="#02070C"
                stroke="#16324A"
                strokeWidth="1"
              />
              {/* Iconic Swept V-DRL Light Tube */}
              <path
                d="M 1279,325 L 1302,324 L 1295,343"
                fill="none"
                stroke={isDipper ? '#FFFFFF' : '#BAE6FD'}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#ledCoreGlow)"
              />
              {/* Dual Projector Optics */}
              <circle
                cx="1296"
                cy="334"
                r="4.2"
                fill={isDipper ? '#FFFFFF' : '#E0F2FE'}
                filter="url(#ledCoreGlow)"
              />
              <circle cx="1296" cy="334" r="2" fill="#FFFFFF" />
              <circle cx="1285" cy="338" r="2.2" fill="#7DD3FC" opacity="0.85" />

              {/* Integrated Front Number Plate */}
              <rect x="1280" y="351" width="21" height="8.5" rx="1.2" fill="#F8FAFC" />
              <rect x="1280.6" y="351.6" width="2.2" height="7.3" fill="#0284C7" />
              <text
                x="1291.5"
                y="357.8"
                fontFamily="var(--font-primary), sans-serif"
                fontSize="4.6"
                fontWeight="800"
                fill="#0F172A"
                textAnchor="middle"
              >
                GJ-06
              </text>
            </g>
          </g>
        </g>

        {/* ===================================================================
            LAYER 5: 6 DEEP-DISH ALCOA ALLOY WHEELS (Spinning Inner + Static Lighting)
            =================================================================== */}
        <g id="alcoa-multi-axle-wheels">
          {wheelPositions.map((wh, idx) => (
            <g key={`wheel-unit-${idx}`}>
              {/* Spinning Tire & Forged Rim */}
              <g
                className="srtc-wheel-rotator"
                style={{ transformOrigin: `${wh.cx}px ${wh.cy}px` }}
              >
                {/* Heavy Rubber Tire */}
                <circle cx={wh.cx} cy={wh.cy} r={wh.r} fill="url(#rubberTireSidewall)" />
                {/* Subtle Dark Tread Pattern */}
                <circle
                  cx={wh.cx}
                  cy={wh.cy}
                  r={wh.r - 1.5}
                  fill="none"
                  stroke="#04080E"
                  strokeWidth="2.5"
                  strokeDasharray="3.5 3"
                />
                {/* Tire Bead Lip */}
                <circle cx={wh.cx} cy={wh.cy} r="25.5" fill="none" stroke="#060B12" strokeWidth="2" />

                {/* Deep-Dish Forged Alcoa Rim */}
                <circle cx={wh.cx} cy={wh.cy} r="23.5" fill="url(#alcoaDishOuter)" stroke="#475569" strokeWidth="1" />
                {/* Recessed Inner Brake Barrel Shadow */}
                <circle cx={wh.cx} cy={wh.cy} r="19" fill="#0B131E" opacity="0.35" />
                <circle cx={wh.cx} cy={wh.cy} r="18.2" fill="url(#alcoaDishOuter)" />

                {/* 10 Chamfered Alcoa Ventilation Holes with Inner Bevel */}
                {Array.from({ length: 10 }).map((_, hIdx) => {
                  const angle = (hIdx * 36 * Math.PI) / 180;
                  const holeX = r2(wh.cx + 14.5 * Math.cos(angle));
                  const holeY = r2(wh.cy + 14.5 * Math.sin(angle));
                  return (
                    <circle
                      key={`vent-${idx}-${hIdx}`}
                      cx={holeX}
                      cy={holeY}
                      r="2.4"
                      fill="#070D14"
                      stroke="#64748B"
                      strokeWidth="0.6"
                    />
                  );
                })}

                {/* Raised Center Hub Barrel & 8 Lug Nuts */}
                <circle cx={wh.cx} cy={wh.cy} r="9.8" fill="url(#alcoaCenterCap)" stroke="#475569" strokeWidth="0.8" />
                {Array.from({ length: 8 }).map((_, nIdx) => {
                  const nutAngle = (nIdx * 45 * Math.PI) / 180;
                  const nutX = r2(wh.cx + 7.2 * Math.cos(nutAngle));
                  const nutY = r2(wh.cy + 7.2 * Math.sin(nutAngle));
                  return (
                    <circle
                      key={`lug-${idx}-${nIdx}`}
                      cx={nutX}
                      cy={nutY}
                      r="1.15"
                      fill="#E2E8F0"
                      stroke="#334155"
                      strokeWidth="0.4"
                    />
                  );
                })}
                {/* Gold SRTC Hub Emblem */}
                <circle cx={wh.cx} cy={wh.cy} r="3.6" fill="#071F33" />
                <circle cx={wh.cx} cy={wh.cy} r="1.8" fill="#E8B94F" />
              </g>

              {/* Static Overhead Lighting & Fender Arch Cast Shadow (Does NOT rotate) */}
              <circle
                cx={wh.cx}
                cy={wh.cy}
                r={wh.r}
                fill="url(#wheelArchShadowOverlay)"
                pointerEvents="none"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default memo(CodedTruckRealistic);
