'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const DEFAULT_TRUST_POINTS = [
  { id: 'years', emphasis: '23+ Years', rest: 'of Trusted Service' },
  { id: 'network', emphasis: 'Strong Fleet Network', rest: 'Across Gujarat' },
  { id: 'clients', prefix: 'Backbone of', emphasis: '300+ Trusted Clients' },
];

function Hero({ data }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  const videoSrc = data?.videoUrl || '/videos/video_no_logo_clean.mp4';
  const watermarkText = data?.watermarkText || 'SRTC';
  const badgeText = data?.badgeText || 'A Commitment to Reliability Since 2003';
  const headlineLine1 = data?.headlineLine1 || 'A Logistics Partner';
  const headlineLine2 = data?.headlineLine2 || 'You Can Rely On';
  const ctaPrimary = data?.ctaPrimary || { text: 'Request a Quote', link: '/contact' };
  const ctaSecondary = data?.ctaSecondary || { text: 'Explore Services', link: '/services' };

  const customTrustPoints =
    Array.isArray(data?.trustPoints) && data.trustPoints.length > 0
      ? data.trustPoints.map((point, index) => ({
          id: point?.id || `point-${index}`,
          raw: typeof point === 'string' ? point : point?.label || '',
        }))
      : null;

  // Resilient Mobile & Desktop Autoplay Handlers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startPlayback = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          const handleFirstInteraction = () => {
            if (videoRef.current) {
              videoRef.current.play().catch(() => {});
            }
          };

          window.addEventListener('touchstart', handleFirstInteraction, { passive: true, once: true });
          window.addEventListener('click', handleFirstInteraction, { passive: true, once: true });
          window.addEventListener('scroll', handleFirstInteraction, { passive: true, once: true });
        });
      }
    };

    startPlayback();
  }, [videoSrc]);

  return (
    <section
      ref={containerRef}
      className="srtc-video-hero-wrapper"
      aria-label="SRTC Logistics Hero"
    >
      <div className="srtc-video-hero-container">
        {/* Full-Bleed Video Canvas */}
        <div className="srtc-video-canvas">
          <video
            ref={videoRef}
            className="srtc-hero-video-player"
            autoPlay
            loop
            muted
            playsInline
            webkit-playsinline="true"
            disablePictureInPicture
            preload="auto"
          >
            <source src={videoSrc} type="video/mp4" />
            {videoSrc !== '/videos/video_no_logo_clean.mp4' && (
              <source src="/videos/video_no_logo_clean.mp4" type="video/mp4" />
            )}
            Your browser does not support HTML5 video.
          </video>

          {/* Oxford-Navy Editorial Shadow Grading */}
          <div className="srtc-hero-shadow-vertical" aria-hidden="true" />
          <div className="srtc-video-vignette" aria-hidden="true" />
        </div>

        {/* Foreground Editorial Composition */}
        <div className="srtc-hero-overlay">
          {/* Monumental Architectural Wordmark */}
          <div className="srtc-hero-wordmark-wrap" aria-hidden="true">
            <span className="srtc-hero-wordmark">{watermarkText}</span>
          </div>

          {/* Lower-Center Editorial Stack */}
          <div className="srtc-hero-content">
            <div className="srtc-hero-badge">{badgeText}</div>

            <h1 className="srtc-hero-headline">
              <span>{headlineLine1}</span>
              <span>{headlineLine2}</span>
            </h1>

            <div className="srtc-hero-actions">
              <Link
                href={ctaPrimary.link || '/contact'}
                className="srtc-hero-btn srtc-hero-btn--primary"
              >
                <span className="srtc-hero-btn__label">{ctaPrimary.text || 'Request a Quote'}</span>
                <ArrowRight size={15} strokeWidth={1.65} className="srtc-hero-btn__arrow" aria-hidden="true" />
              </Link>

              <Link
                href={ctaSecondary.link || '/services'}
                className="srtc-hero-btn srtc-hero-btn--secondary"
              >
                <span className="srtc-hero-btn__label">{ctaSecondary.text || 'Explore Services'}</span>
              </Link>
            </div>

            {/* Open Hairline-Divided Credential Row */}
            <ul className="srtc-hero-trust-strip" aria-label="Company Highlights">
              {customTrustPoints
                ? customTrustPoints.map((item) => (
                    <li key={item.id} className="srtc-hero-trust-item">
                      <span>{item.raw}</span>
                    </li>
                  ))
                : DEFAULT_TRUST_POINTS.map((item) => (
                    <li key={item.id} className="srtc-hero-trust-item">
                      <span>
                        {item.prefix ? <>{item.prefix} </> : null}
                        <strong className="srtc-hero-trust-item__accent">{item.emphasis}</strong>
                        {item.rest ? <> {item.rest}</> : null}
                      </span>
                    </li>
                  ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(Hero);
