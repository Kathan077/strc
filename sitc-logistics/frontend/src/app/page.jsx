import Hero from '../components/home/Hero';
import AboutSection from '../components/home/AboutSection';
import ServicesSection from '../components/home/ServicesSection';
import OperationalSystemsSection from '../components/home/OperationalSystemsSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FAQSection from '../components/home/FAQSection';
import ValuesSection from '../components/home/ValuesSection';
import TruckContactCTA from '../components/home/TruckContactCTA';
import LazySection from '../components/common/LazySection';
import HomeScrollReveal from '../components/home/HomeScrollReveal';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'SRTC – Logistics & Transportation | FTL, PTL, Warehousing & Supply Chain',
  description:
    'Established in 2003, SRTC Supply Chain Pvt. Ltd. delivers 1,100+ MT daily FTL & PTL transportation, warehousing, and end-to-end industrial logistics for 300+ active clients across India.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SRTC – Logistics & Transportation | FTL, PTL, Warehousing & Supply Chain',
    description:
      '23+ years of trusted commercial road transport, warehousing, and supply chain solutions across Gujarat and national highway corridors.',
    url: '/',
    type: 'website',
    images: [
      {
        url: '/images/about/srtc-blue-container-truck.jpg',
        width: 1200,
        height: 630,
        alt: 'SRTC Supply Chain Heavy Freight Fleet',
      },
    ],
  },
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

async function getHomepageContent() {
  try {
    const res = await fetch(`${API_BASE}/api/homepage`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error('[API Fetch Error] Homepage endpoint responded with status:', res.status);
      return null;
    }
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    console.error('[API Fetch Error] Backend unreachable:', err.message);
    return null;
  }
}

export default async function HomePage() {
  const content = await getHomepageContent();
  const faqItems = Array.isArray(content?.faq?.items) ? content.faq.items : [];
  const faqSchema =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems
            .filter((item) => item?.question && item?.answer)
            .map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
        }
      : null;

  return (
    <HomeScrollReveal>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {/* 1. Ultra Pro-Level Animated Hero Showcase — Kept Eager for instant FCP */}
      <Hero data={content?.hero} />

      {/* 2. Signature Sculpted Bento About Section — Progressive Chunk Loading */}
      <LazySection minHeight="720px">
        <AboutSection data={content?.about} />
      </LazySection>

      {/* 3. Why Choose SRTC Supply Chain (A Logistics Partner You Can Rely On.) */}
      <LazySection minHeight="560px">
        <WhyChooseUs data={content?.whyChooseUs} />
      </LazySection>

      {/* 4. Ultra-Unique Multi-Modal Services Command Console */}
      <LazySection minHeight="850px">
        <ServicesSection data={content?.services} />
      </LazySection>

      {/* 5. Bespoke Solutions & End-to-End Operational System Integrations */}
      <LazySection minHeight="800px">
        <OperationalSystemsSection data={content?.operationalSystems} />
      </LazySection>

      {/* 6. Our Strength in Numbers */}
      <LazySection minHeight="700px">
        <ValuesSection data={content?.values} />
      </LazySection>

      {/* 7. Commercial Freight & Linehaul FAQ Console (Container & Truck Themed) */}
      <LazySection minHeight="650px">
        <FAQSection data={content?.faq} />
      </LazySection>

      {/* 8. Grand Finale Truck & Container Contact Us Showcase with Interactive Headlights */}
      <LazySection minHeight="580px">
        <TruckContactCTA data={content?.truckContactCTA} />
      </LazySection>
    </HomeScrollReveal>
  );
}
