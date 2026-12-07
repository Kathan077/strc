'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Truck,
  Package,
  Zap,
  Warehouse,
  Layers,
  Network,
  Building2,
  MapPin,
  Sparkles,
  Quote,
} from 'lucide-react';
import './BlogStorySection.css';

const PORTFOLIO_ITEMS = [
  { label: 'Full Truck Load (FTL) Transportation', icon: Truck },
  { label: 'Part Truck Load (PTL) Transportation', icon: Package },
  { label: 'Superfast Cargo Services', icon: Zap },
  { label: '3PL Warehousing', icon: Warehouse },
  { label: 'Multimodal Freight Services', icon: Layers },
  { label: 'Supply Chain Solutions', icon: Network },
];

export default function BlogStorySection() {
  const wrapperRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const root = wrapperRef.current;
    if (!root || typeof window === 'undefined') return;

    let rafId = null;
    const updateScrollProgress = () => {
      rafId = null;
      const rect = root.getBoundingClientRect();
      const total = root.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      root.style.setProperty('--bs-scroll', progress.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateScrollProgress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollProgress();

    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-inview'));
      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
      };
    }

    const targets = root.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
        el.classList.add('is-inview');
      } else {
        observer.observe(el);
      }
    });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="srtc-bs-wrapper">
      <div className="srtc-bs-read-bar" aria-hidden="true">
        <div ref={progressRef} className="srtc-bs-read-bar__fill" />
      </div>
      <div className="srtc-bs-container">
        {/* 1. Centered Masthead & Opening Narrative (Zero Gaps) */}
        <header className="srtc-bs-masthead" data-reveal="up">
          <div className="srtc-bs-kicker-row">
            <span className="srtc-bs-kicker-line" aria-hidden="true" />
            <span className="srtc-bs-kicker">COMPANY STORY · SINCE 2003</span>
            <span className="srtc-bs-kicker-line" aria-hidden="true" />
          </div>

          <h2 className="srtc-bs-main-title">
            SRTC: A Journey of Trust, Experience &amp; Growth Since 2003
          </h2>
          <p className="srtc-bs-main-sub">
            From a Small Transportation Office to an Integrated Logistics &amp; Supply Chain Partner.
          </p>

          <div className="srtc-bs-lead-grid">
            <p className="srtc-bs-lead-box">
              Every successful business has a story. Some begin with big investments, while others
              begin with a vision, determination and a commitment to serve customers.
            </p>
            <p className="srtc-bs-lead-box srtc-bs-lead-box--gold">
              The journey of SRTC is one such story — a journey built on trust, customer
              relationships, continuous growth and over two decades of industry experience.
            </p>
          </div>
        </header>

        {/* 2. Chapter 01 — Monumental 2003 Block (Left) + Story (Right) */}
        <section className="srtc-bs-band srtc-bs-band--split" data-reveal="up">
          <div className="srtc-bs-visual-card srtc-bs-visual-card--navy">
            <span className="srtc-bs-visual-tag">CHAPTER 01</span>
            <div className="srtc-bs-visual-big">2003</div>
            <p className="srtc-bs-visual-cap">
              Founded in Ahmedabad, Gujarat by Mr. Menand Balubhai Odedara
            </p>
          </div>

          <div className="srtc-bs-text-col">
            <h3 className="srtc-bs-h3">The Beginning: A Vision That Started in 2003</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              The journey began in 2003 in Ahmedabad, Gujarat, when Mr. Menand Balubhai Odedara
              established Shree Ram Transport Corporation.
            </p>
            <p>
              What started as a small office with humble beginnings gradually became a growing name
              in the transportation industry.
            </p>
            <p>
              In its initial years, Shree Ram Transport Corporation operated as a commission agent,
              connecting customers with transportation services and helping them meet their
              logistics requirements.
            </p>
            <p>
              The focus was simple: understand customer requirements, provide dependable service
              and build lasting business relationships.
            </p>
          </div>
        </section>

        {/* 3. Chapter 02 — Story (Left) + Pull-Quote Feature (Right) */}
        <section className="srtc-bs-band srtc-bs-band--split-rev" data-reveal="up">
          <div className="srtc-bs-text-col">
            <h3 className="srtc-bs-h3">Building Trust Through Customer Relationships</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              The transportation and logistics industry requires more than simply moving goods from
              one location to another. It demands coordination, commitment, understanding and
              reliability.
            </p>
            <p>
              As Shree Ram Transport Corporation continued working with customers across different
              industries, it developed a deeper understanding of their transportation and logistics
              requirements.
            </p>
            <p>With time, customer confidence grew.</p>
            <p>
              This trust opened new opportunities, and the company gradually moved beyond
              commission-based operations into contract-based transportation services.
            </p>
            <p>It was an important step in the company&apos;s growth journey.</p>
          </div>

          <div className="srtc-bs-visual-card srtc-bs-visual-card--quote">
            <Quote size={28} className="srtc-bs-quote-icon" aria-hidden="true" />
            <p className="srtc-bs-quote-text">
              &ldquo;Coordination, commitment, understanding and reliability — turning everyday
              shipments into long-term customer confidence.&rdquo;
            </p>
            <span className="srtc-bs-quote-meta">COMMISSION TO CONTRACT OPERATIONS</span>
          </div>
        </section>

        {/* 4. Chapter 03 — 2010 Milestone & Partner Badges (Left) + Story (Right) */}
        <section className="srtc-bs-band srtc-bs-band--split" data-reveal="up">
          <div className="srtc-bs-visual-card srtc-bs-visual-card--light">
            <span className="srtc-bs-visual-tag srtc-bs-visual-tag--gold">2010 MILESTONE</span>
            <div className="srtc-bs-visual-big srtc-bs-visual-big--navy">15+</div>
            <p className="srtc-bs-visual-cap srtc-bs-visual-cap--dark">
              Contract-Based Corporate Relationships Established
            </p>
            <div className="srtc-bs-partner-list">
              <div className="srtc-bs-partner-chip">
                <Building2 size={16} strokeWidth={1.85} aria-hidden="true" />
                <span>IOCL (Indian Oil Corporation)</span>
              </div>
              <div className="srtc-bs-partner-chip">
                <Building2 size={16} strokeWidth={1.85} aria-hidden="true" />
                <span>Shree Bhagawati Flour &amp; Foods Pvt Ltd</span>
              </div>
            </div>
          </div>

          <div className="srtc-bs-text-col">
            <h3 className="srtc-bs-h3">A Major Milestone: Expanding Contract-Based Operations</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              By 2010, Shree Ram Transport Corporation had established contract-based working
              relationships with more than 15 companies.
            </p>
            <p>
              Its business associations included well-known names such as{' '}
              <strong>IOCL (Indian Oil Corporation)</strong> and{' '}
              <strong>Shree Bhagawati Flour &amp; Foods Pvt Ltd</strong>.
            </p>
            <p>
              This milestone reflected the growing confidence of businesses in the company&apos;s
              transportation services.
            </p>
            <p>
              Rather than focusing only on individual assignments, the company was steadily
              developing long-term business relationships and expanding its operational
              capabilities.
            </p>
          </div>
        </section>

        {/* 5. Chapter 04 — Story (Left) + Saurashtra & Fleet Expansion Card (Right) */}
        <section className="srtc-bs-band srtc-bs-band--split-rev" data-reveal="up">
          <div className="srtc-bs-text-col">
            <h3 className="srtc-bs-h3">Expanding Beyond Ahmedabad</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              With increasing customer relationships and business opportunities, Shree Ram Transport
              Corporation gradually expanded its operations towards Rajkot and other parts of
              Saurashtra.
            </p>
            <p>As business requirements evolved, the company also began purchasing its own trucks.</p>
            <p>
              This marked another important stage in its journey — gradually strengthening its
              transportation capabilities and building a stronger operational foundation.
            </p>
            <p>
              The focus remained consistent: understand the changing needs of customers and grow
              alongside their businesses.
            </p>
          </div>

          <div className="srtc-bs-visual-card srtc-bs-visual-card--light">
            <span className="srtc-bs-visual-tag srtc-bs-visual-tag--gold">REGIONAL GROWTH</span>
            <div className="srtc-bs-route-flow">
              <div className="srtc-bs-route-node">
                <MapPin size={16} aria-hidden="true" />
                <span>Ahmedabad</span>
              </div>
              <span className="srtc-bs-route-arrow" aria-hidden="true">→</span>
              <div className="srtc-bs-route-node">
                <MapPin size={16} aria-hidden="true" />
                <span>Rajkot &amp; Saurashtra</span>
              </div>
            </div>
            <div className="srtc-bs-fleet-pill">
              <Truck size={17} strokeWidth={1.85} aria-hidden="true" />
              <span>Owned Commercial Truck Fleet</span>
            </div>
          </div>
        </section>

        {/* 6. Chapter 05 — Full-Width Navy & Gold Cinematic Milestone Banner */}
        <section className="srtc-bs-banner-2025" data-reveal="scale">
          <div className="srtc-bs-banner-left">
            <span className="srtc-bs-banner-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>2025 MILESTONE</span>
            </span>
            <div className="srtc-bs-banner-year">2025</div>
            <h3 className="srtc-bs-banner-title">
              A New Chapter – SRTC Supply Chain Pvt. Ltd.
            </h3>
          </div>

          <div className="srtc-bs-banner-right">
            <p>The year 2025 marked a significant milestone in the company&apos;s journey.</p>
            <p>
              Building upon the experience and foundation developed through Shree Ram Transport
              Corporation since 2003, SRTC Supply Chain Pvt. Ltd. was established in 2025.
            </p>
            <p>
              This development represented an important step towards expanding beyond traditional
              transportation services.
            </p>
            <p>
              Along with transportation, the company entered warehouse management, broadening its
              service capabilities and moving towards more integrated logistics solutions.
            </p>
            <p>
              The objective was to support customers with a wider range of logistics requirements
              under one business relationship.
            </p>
          </div>
        </section>

        {/* 7. Chapter 06 — Growing With Our Customers + 6-Service Portfolio Grid */}
        <section className="srtc-bs-band srtc-bs-band--split" data-reveal="up">
          <div className="srtc-bs-text-col">
            <span className="srtc-bs-visual-tag srtc-bs-visual-tag--gold">300+ CUSTOMERS</span>
            <h3 className="srtc-bs-h3">Growing With Our Customers</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              Over the years, the logistics industry has continued to evolve, and so have customer
              expectations.
            </p>
            <p>
              SRTC Supply Chain Pvt. Ltd. has continued to focus on understanding these changing
              requirements and developing its services accordingly.
            </p>
            <p>
              Today, SRTC Supply Chain Pvt. Ltd. serves more than 300 customers, supporting diverse
              business requirements through its logistics and supply chain services.
            </p>
            <p>
              Each service reflects the company&apos;s commitment to addressing different business
              and logistics requirements.
            </p>
          </div>

          <div className="srtc-bs-portfolio-card">
            <p className="srtc-bs-portfolio-lead">Its service portfolio includes:</p>
            <ul className="srtc-bs-portfolio-grid">
              {PORTFOLIO_ITEMS.map(({ label, icon: IconComp }, pIdx) => (
                <li
                  key={label}
                  className="srtc-bs-portfolio-item"
                  style={{ '--item-delay': `${pIdx * 75}ms` }}
                >
                  <span className="srtc-bs-portfolio-icon" aria-hidden="true">
                    <IconComp size={18} strokeWidth={1.85} />
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Chapters 07 & 08 — Side-by-Side Balanced Dual Cards (Zero Gaps) */}
        <section className="srtc-bs-dual-grid" data-reveal="up">
          <article className="srtc-bs-dual-card">
            <span className="srtc-bs-visual-tag srtc-bs-visual-tag--gold">OUR PHILOSOPHY</span>
            <h3 className="srtc-bs-h3">Customer Needs Come First</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              At SRTC Supply Chain Pvt. Ltd., we believe that successful logistics is not just about
              transporting goods. It is about understanding business requirements, maintaining
              strong coordination and building relationships that last.
            </p>
            <p>
              Every customer has different operational needs. Our approach is to understand those
              requirements and work towards suitable logistics solutions.
            </p>
            <p>
              We believe that long-term relationships are built through consistent efforts, mutual
              trust and a commitment to service.
            </p>
          </article>

          <article className="srtc-bs-dual-card srtc-bs-dual-card--accent">
            <span className="srtc-bs-visual-tag srtc-bs-visual-tag--gold">LOOKING AHEAD</span>
            <h3 className="srtc-bs-h3">The Journey Continues</h3>
            <div className="srtc-bs-rule" aria-hidden="true" />
            <p>
              From a small office in Ahmedabad in 2003 to the establishment of SRTC Supply Chain Pvt.
              Ltd. in 2025, our journey has been shaped by experience, customer confidence and
              continuous development.
            </p>
            <p>
              With more than 23 years of logistics experience and relationships with over 300
              customers, we look forward to strengthening our capabilities, expanding our service
              network and building lasting relationships with businesses across India.
            </p>
            <p>
              Because for us, growth is not just about expanding our business — it is about growing
              together with the customers who trust us.
            </p>
          </article>
        </section>

        {/* 9. Corporate Sign-off & CTA Footer */}
        <footer className="srtc-bs-signoff" data-reveal="scale">
          <div className="srtc-bs-signoff-left">
            <h4>SRTC Supply Chain Pvt. Ltd.</h4>
            <p className="srtc-bs-signoff-motto">Experience. Reliability. Commitment.</p>
            <p className="srtc-bs-signoff-tagline">Moving Business Forward.</p>
          </div>

          <div className="srtc-bs-signoff-right">
            <p className="srtc-bs-cta-q">
              Looking for a dependable logistics partner for your business?
            </p>
            <p className="srtc-bs-cta-sub">
              Connect with SRTC to explore transportation, warehousing and supply chain solutions
              tailored to your business requirements.
            </p>
            <div className="srtc-bs-cta-actions">
              <Link href="/contact" className="srtc-bs-btn srtc-bs-btn--primary">
                <span>Contact SRTC</span>
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
              <Link href="/quote" className="srtc-bs-btn srtc-bs-btn--outline">
                <span>Get a Quote</span>
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
