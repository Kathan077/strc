import React from 'react';
import Link from 'next/link';
import BlogStorySection from '@/components/blog/BlogStorySection';
import './blog.css';

export const revalidate = 60;

export const metadata = {
  title: 'SRTC: A Journey of Trust, Experience & Growth Since 2003 | SRTC Logistics',
  description:
    'From a small transportation office in Ahmedabad in 2003 to SRTC Supply Chain Pvt. Ltd. in 2025 — our journey of trust, experience, and growth.',
};

export default function BlogPage() {
  return (
    <main className="srtc-blog-page">
      {/* 1. Header Hero Banner */}
      <header className="srtc-blog-hero">
        <div className="srtc-blog-hero__container">
          <nav className="srtc-blog-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">HOME</Link>
            <span className="srtc-blog-breadcrumb__sep">/</span>
            <span>OUR BLOGS</span>
          </nav>

          <h1 className="srtc-blog-hero__title">
            Our <span>Blogs</span>
          </h1>

          <p className="srtc-blog-hero__subtitle">
            SRTC: A Journey of Trust, Experience &amp; Growth Since 2003
          </p>
        </div>
      </header>

      {/* 2. Flagship Company Story */}
      <BlogStorySection />
    </main>
  );
}
