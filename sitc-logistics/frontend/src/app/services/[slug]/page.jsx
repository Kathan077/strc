export async function generateMetadata({ params }) {
  const { slug } = await params;
  const readableTitle = slug
    ? slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : 'Service Overview';

  return {
    title: `${readableTitle} | SRTC Logistics`,
    description: `Dedicated ${readableTitle.toLowerCase()} commercial transport and supply chain logistics engineered by SRTC Supply Chain Pvt. Ltd.`,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default function ServiceDetailPage({ params }) {
  return (
    <div style={{ minHeight: '70vh', padding: '6rem 1.5rem', textAlign: 'center', backgroundColor: '#FFFFFF' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: '#0B2F4A', fontSize: '2.5rem', marginBottom: '1rem' }}>
          Service Overview
        </h1>
        <p style={{ color: '#263746', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Dedicated commercial transport logistics solutions engineered by SRTC.
        </p>
      </div>
    </div>
  );
}

