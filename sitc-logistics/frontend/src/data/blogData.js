export const BLOG_POSTS = [
  {
    slug: 'srtc-journey-of-trust-since-2003',
    title: 'SRTC: A Journey of Trust, Experience & Growth Since 2003',
    kicker: 'Company Story · Since 2003',
    category: 'Company Journey',
    publishedDate: 'December 4, 2026',
    isoDate: '2026-12-04T09:00:00+05:30',
    readTime: '4 min read',
    featured: true,
    coverImage: '/images/blog/blog-container-expressway.jpg',
    containerId: 'SRTC-2003-2025',
    containerType: 'INTEGRATED LOGISTICS',
    corridor: 'AHMEDABAD · PAN-INDIA',
    maxGross: '300+ CLIENTS',
    excerpt:
      'From a small transportation office in Ahmedabad in 2003 to SRTC Supply Chain Pvt. Ltd. in 2025 — a journey built on trust, customer relationships, continuous growth and over two decades of industry experience.',
    author: {
      name: 'Menand Balubhai Odedara',
      role: 'Founder & Managing Director',
      avatar: '/images/about/menand-odedara-founder.jpg',
    },
    metrics: [
      { label: 'Founded', value: '2003' },
      { label: 'Active Customers', value: '300+' },
      { label: 'Years Experience', value: '23+' },
    ],
    tags: ['SRTC Journey', 'Since 2003', 'Integrated Logistics', '3PL Warehousing', 'FTL & PTL'],
    content: `
## From a Small Transportation Office to an Integrated Logistics & Supply Chain Partner.

Every successful business has a story. Some begin with big investments, while others begin with a vision, determination and a commitment to serve customers.

The journey of SRTC is one such story — a journey built on trust, customer relationships, continuous growth and over two decades of industry experience.

---

## The Beginning: A Vision That Started in 2003

The journey began in 2003 in Ahmedabad, Gujarat, when Mr. Menand Balubhai Odedara established Shree Ram Transport Corporation.

What started as a small office with humble beginnings gradually became a growing name in the transportation industry.

In its initial years, Shree Ram Transport Corporation operated as a commission agent, connecting customers with transportation services and helping them meet their logistics requirements.

The focus was simple: understand customer requirements, provide dependable service and build lasting business relationships.

---

## Building Trust Through Customer Relationships

The transportation and logistics industry requires more than simply moving goods from one location to another. It demands coordination, commitment, understanding and reliability.

As Shree Ram Transport Corporation continued working with customers across different industries, it developed a deeper understanding of their transportation and logistics requirements.

With time, customer confidence grew.

This trust opened new opportunities, and the company gradually moved beyond commission-based operations into contract-based transportation services.

It was an important step in the company's growth journey.

---

## A Major Milestone: Expanding Contract-Based Operations

By 2010, Shree Ram Transport Corporation had established contract-based working relationships with more than 15 companies.

Its business associations included well-known names such as **IOCL (Indian Oil Corporation)** and **Shree Bhagawati Flour & Foods Pvt Ltd**.

This milestone reflected the growing confidence of businesses in the company's transportation services.

Rather than focusing only on individual assignments, the company was steadily developing long-term business relationships and expanding its operational capabilities.

---

## Expanding Beyond Ahmedabad

With increasing customer relationships and business opportunities, Shree Ram Transport Corporation gradually expanded its operations towards Rajkot and other parts of Saurashtra.

As business requirements evolved, the company also began purchasing its own trucks.

This marked another important stage in its journey — gradually strengthening its transportation capabilities and building a stronger operational foundation.

The focus remained consistent: understand the changing needs of customers and grow alongside their businesses.

---

## 2025: A New Chapter – SRTC Supply Chain Pvt. Ltd.

The year 2025 marked a significant milestone in the company's journey.

Building upon the experience and foundation developed through Shree Ram Transport Corporation since 2003, SRTC Supply Chain Pvt. Ltd. was established in 2025.

This development represented an important step towards expanding beyond traditional transportation services.

Along with transportation, the company entered warehouse management, broadening its service capabilities and moving towards more integrated logistics solutions.

The objective was to support customers with a wider range of logistics requirements under one business relationship.

---

## Growing With Our Customers

Over the years, the logistics industry has continued to evolve, and so have customer expectations.

SRTC Supply Chain Pvt. Ltd. has continued to focus on understanding these changing requirements and developing its services accordingly.

Today, SRTC Supply Chain Pvt. Ltd. serves more than 300 customers, supporting diverse business requirements through its logistics and supply chain services.

Its service portfolio includes:

- Full Truck Load (FTL) Transportation
- Part Truck Load (PTL) Transportation
- Superfast Cargo Services
- 3PL Warehousing
- Multimodal Freight Services
- Supply Chain Solutions

Each service reflects the company's commitment to addressing different business and logistics requirements.

---

## Our Philosophy: Customer Needs Come First

At SRTC Supply Chain Pvt. Ltd., we believe that successful logistics is not just about transporting goods. It is about understanding business requirements, maintaining strong coordination and building relationships that last.

Every customer has different operational needs. Our approach is to understand those requirements and work towards suitable logistics solutions.

We believe that long-term relationships are built through consistent efforts, mutual trust and a commitment to service.

---

## Looking Ahead: The Journey Continues

From a small office in Ahmedabad in 2003 to the establishment of SRTC Supply Chain Pvt. Ltd. in 2025, our journey has been shaped by experience, customer confidence and continuous development.

With more than 23 years of logistics experience and relationships with over 300 customers, we look forward to strengthening our capabilities, expanding our service network and building lasting relationships with businesses across India.

Because for us, growth is not just about expanding our business — it is about growing together with the customers who trust us.

**SRTC Supply Chain Pvt. Ltd.**  
Experience. Reliability. Commitment.  
Moving Business Forward.
    `,
  },
];

export function getAllPosts() {
  return BLOG_POSTS;
}

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getFeaturedPost() {
  return BLOG_POSTS.find((post) => post.featured) || BLOG_POSTS[0];
}

export function getRelatedPosts(currentSlug, limit = 3) {
  return BLOG_POSTS.filter((post) => post.slug !== currentSlug).slice(0, limit);
}
