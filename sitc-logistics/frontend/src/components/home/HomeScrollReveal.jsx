'use client';

import React, { useEffect, useRef } from 'react';
import './HomeScrollReveal.css';

/**
 * HomeScrollReveal
 * Applies the exact scroll-triggered reveal behavior from the Blog section
 * across all Home page sections, including dynamically hydrated LazySections.
 */
export default function HomeScrollReveal({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined') return;

    const revealImmediatelyIfInView = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    };

    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-inview'));
      return;
    }

    const observed = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    const scanAndObserve = () => {
      const targets = root.querySelectorAll('[data-reveal]:not(.is-inview)');
      targets.forEach((el) => {
        if (observed.has(el)) return;
        if (revealImmediatelyIfInView(el)) {
          el.classList.add('is-inview');
          observed.add(el);
        } else {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    scanAndObserve();

    // Watch for LazySection hydrations adding new [data-reveal] nodes
    const mutationObserver = new MutationObserver(() => {
      scanAndObserve();
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="srtc-home-scroll-root">
      {children}
    </div>
  );
}
