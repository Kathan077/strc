require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const AdminUser = require('../models/AdminUser');
const HomepageContent = require('../models/HomepageContent');

const seedAdminUser = async () => {
  const email = (process.env.ADMIN_INITIAL_EMAIL || 'admin@srtclogistics.com').toLowerCase().trim();
  const password = process.env.ADMIN_INITIAL_PASSWORD || 'SRTC@Admin#2026!Secure';

  let user = await AdminUser.findOne({ email });
  if (!user) {
    user = new AdminUser({
      email,
      password, // Mongoose pre-save hook will hash this with bcrypt
      name: 'SRTC Super Administrator',
      role: 'superadmin',
    });
    await user.save();
    console.log(`[Seed] Default Admin User created: ${email}`);
  } else {
    // Ensure password matches initial password for easy login
    user.password = password;
    await user.save();
    console.log(`[Seed] Admin User exists, password refreshed for: ${email}`);
  }
};

const initialHomepageData = {
  hero: {
    videoUrl: '/videos/srtc-final-hero.mp4',
    slides: [
      {
        kicker: 'STRATEGIC LINEHAUL INFRASTRUCTURE · ESTD. 2003',
        titleLine1: 'ENGINEERED',
        titleLine2: 'SUPPLY CHAIN',
        titleLine3: 'EXCELLENCE',
        description:
          "High-density enterprise freight transit connecting India's critical industrial manufacturing corridors with zero-compromise precision and telemetry.",
        ctaPrimary: { text: 'Explore Transport Solutions', link: '/services' },
        ctaSecondary: { text: 'Request Linehaul Quote', link: '/contact' },
        image: '/images/hero/hero-slide-1.jpg',
        stats: [
          { num: '23+', label: 'Years Linehaul Dominance' },
          { num: '99.4%', label: 'On-Time Highway SLA' },
          { num: '100%', label: 'GPS Telematics Tracking' },
        ],
      },
      {
        kicker: 'HEAVY COMMERCIAL INFRASTRUCTURE · REGIONAL LINEHAUL',
        titleLine1: 'PRECISION',
        titleLine2: 'LINEHAUL',
        titleLine3: 'LOGISTICS',
        description:
          'Customized Full Truck Load and Part Truck Load transit designed for Polymers, Agro, Pharma, and Heavy Industrial enterprises across key industrial corridors.',
        ctaPrimary: { text: 'Explore Fleet & Routes', link: '/services' },
        ctaSecondary: { text: 'Book Highway Transit', link: '/contact' },
        image: '/images/hero/hero-slide-2.jpg',
        stats: [
          { num: '850+', label: 'Company-Managed Fleet' },
          { num: '28+', label: 'Operating Hubs' },
          { num: 'Zero', label: 'Loss Transit Mandate' },
        ],
      },
      {
        kicker: 'DIGITAL FLEET DISPATCH & TELEMATICS INTELLIGENCE',
        titleLine1: 'CONNECTED',
        titleLine2: 'COMMERCIAL',
        titleLine3: 'TRANSPORT',
        description:
          'Live geofenced lane tracking, digital proof of delivery, and proactive exception handling across 28+ regional transit hubs.',
        ctaPrimary: { text: 'Digital Fleet Intelligence', link: '/services' },
        ctaSecondary: { text: 'Get Instant Quote', link: '/contact' },
        image: '/images/hero/hero-slide-3.jpg',
        stats: [
          { num: '50K+', label: 'Loads Delivered Safely' },
          { num: '24/7', label: 'Central Command Room' },
          { num: '15 min', label: 'Quote Turnaround SLA' },
        ],
      },
    ],
  },
  about: {
    kicker: 'SRTC SUPPLY CHAIN PVT. LTD.',
    titleLine1: 'Reliable',
    highlightText: 'Logistics & Warehouse',
    titleLine2: 'Handling Services.',
    description:
      'SRTC Supply Chain Pvt. Ltd. delivers modern, technology-driven, end-to-end logistics and warehousing solutions across Gujarat and regional industrial corridors. Specializing in dedicated Full Truck Load (FTL), Part Truck Load (PTL), specialized container haulage, and scalable warehousing, we ensure secure, punctual, and transparent freight movement for industrial enterprises.',
    image: '/images/about/srtc-blue-container-truck.jpg',
    ctaText: 'Contact Us',
    ctaLink: '/contact',
    stats: {
      shipments: 1.2,
      corridors: 180,
      fleet: 840,
      sla: 99.4,
    },
    capabilities: [
      {
        id: '01',
        title: 'Full Truck Load (FTL)',
        detail:
          'Dedicated point-to-point heavy commercial transport across primary industrial corridors.',
        tag: 'FTL Freight',
      },
      {
        id: '02',
        title: 'Part Truck Load (PTL)',
        detail:
          'Scheduled, safe, and cost-effective freight movement ensuring reliable on-time delivery.',
        tag: 'PTL Express',
      },
      {
        id: '03',
        title: 'Warehousing & Storage',
        detail:
          'Scalable, secure storage and modern handling facilities designed to eliminate corporate bottlenecks.',
        tag: 'Secure Storage',
      },
    ],
  },
  services: {
    kicker: 'OUR SERVICES',
    title: 'Complete Logistics Solutions for Your Business',
    subtitle:
      'From transportation to warehousing, we deliver integrated logistics solutions designed to keep your business moving safely, efficiently and reliably.',
    backgroundImage:
      'https://res.cloudinary.com/jfikn4yf/image/upload/v1795418239/srtc_logistics/xktwnslisrdiqjzokwak.jpg',
    footerTagline: 'MOVING BUSINESS FORWARD SINCE 2003',
    serviceCards: [
      {
        id: 'transportation-freight',
        category: 'SERVICE 01',
        title: 'Transportation & Freight',
        description:
          'Full and part loads, plus express movement for urgent cargo. Every dispatch planned by a team on the road since 2003.',
        badge: 'SERVICE 01',
        icon: 'Truck',
        image: '/images/services/service-truck-1.jpg',
        specs: ['Full Truck Load (FTL)', 'Part Truck Load (PTL)', 'Dedicated Fleet', 'Special Cargo'],
        ctaText: 'Inquire Transport Services',
        ctaLink: '/services',
      },
      {
        id: 'warehousing-storage',
        category: 'SERVICE 02',
        title: 'Warehousing & Storage',
        description:
          'Secure space, accurate stock and fast turnaround. Your inventory, protected and always order-ready.',
        badge: 'SERVICE 02',
        icon: 'Warehouse',
        image: '/images/services/service-truck-3.jpg',
        specs: ['Warehouse Management', 'Inventory Handling', 'Storage & Dispatch', 'Loading & Unloading'],
        ctaText: 'Inquire Warehouse Space',
        ctaLink: '/services',
      },
      {
        id: 'supply-chain-management',
        category: 'SERVICE 03',
        title: 'End-to-End Supply Chain Management',
        description:
          'A single, joined-up operation from supplier to end customer. Fewer handovers, lower costs, total accountability.',
        badge: 'SERVICE 03',
        icon: 'Layers',
        image: '/images/services/service-supply-chain.jpg',
        specs: ['Logistics Planning', 'Material Movement', 'Supply Coordination', 'Distribution'],
        ctaText: 'Discuss Supply Chain',
        ctaLink: '/services',
      },
      {
        id: 'industrial-logistics',
        category: 'SERVICE 04',
        title: 'Industrial Logistics',
        description:
          'Comprehensive industrial logistics solutions ensuring smooth material movement, efficient handling and reliable supply chain operations.',
        badge: 'SERVICE 04',
        icon: 'ShieldCheck',
        image: '/images/services/service-industrial.jpg',
        specs: ['Factory Transport', 'Industrial Cargo', 'Contract Logistics', 'Heavy Cargo'],
        ctaText: 'Inquire Industrial Logistics',
        ctaLink: '/services',
      },
      {
        id: 'distribution-delivery',
        category: 'SERVICE 05',
        title: 'Distribution & Delivery Solutions',
        description:
          'Reliable distribution and delivery coordination to ensure smooth cargo movement and efficient delivery management. From dispatch to final destination, SRTC handles every delivery with care, confirms completion through proof of delivery and supports customers with prompt, responsive communication.',
        badge: 'SERVICE 05',
        icon: 'Package',
        image: '/images/services/service-truck-2.jpg',
        specs: ['Dispatch Coordination', 'Destination Delivery', 'Proof of Delivery (POD)', 'Customer Support'],
        ctaText: 'Book Distribution',
        ctaLink: '/services',
      },
    ],
  },
  operationalSystems: {
    kicker: 'HOW WE WORK • TRANSPARENT LOGISTICS PROCESS',
    title: 'Our Step-by-Step Freight & Transportation Process',
    subtitle:
      'From initial vehicle allocation to final delivery confirmation, every consignment moves through a structured and transparent process, backed by over two decades of logistics and transportation experience.',
    stages: [
      {
        id: 'stage-1',
        number: '01',
        stepTag: 'CONSIGNMENT BOOKING',
        category: 'CONSIGNMENT BOOKING',
        title: 'Freight Requirement & Vehicle Allocation',
        subtitle: 'Fast consignment assessment and direct vehicle assignment.',
        description:
          'Customers share their cargo requirements, delivery location and transportation specifications. We allocate suitable fleet vehicles (FTL, PTL or Trailers) with planned dispatch scheduling.',
        highlight: 'Dedicated Vehicle Allocation & Confirmed Dispatch Schedule.',
        icon: 'ClipboardCheck',
        meta: 'Dedicated Vehicle Allocation',
        specs: ['Vehicle Assignment: FTL, PTL or Trailers', 'Dispatch: Planned Scheduling'],
      },
      {
        id: 'stage-2',
        number: '02',
        stepTag: 'LOADING & COMPLIANCE',
        category: 'LOADING & COMPLIANCE',
        title: 'Dock Loading, Securing & Documentation',
        subtitle: 'Supervised dock loading and verified transport documentation.',
        description:
          'Cargo is carefully loaded and secured under supervision, with proper weight distribution, safety measures and necessary transportation documentation, including E-Way Bill and LR.',
        highlight: 'Secure Cargo Loading & Verified Transport Documentation.',
        icon: 'Boxes',
        meta: 'E-Way Bill & LR Verified',
        specs: ['Loading: Supervised Weight Distribution', 'Compliance: E-Way Bill & LR Ready'],
      },
      {
        id: 'stage-3',
        number: '03',
        stepTag: 'HIGHWAY TRANSIT',
        category: 'HIGHWAY TRANSIT',
        title: 'Dedicated Transit & GPS Tracking',
        subtitle: 'Planned transportation routes with continuous GPS-based tracking.',
        description:
          'Shipments move through planned transportation routes with continuous movement monitoring and GPS-based tracking to maintain visibility throughout the journey.',
        highlight: 'Monitored Transit & Shipment Tracking Updates.',
        icon: 'Truck',
        meta: 'GPS-Based Tracking',
        specs: ['Routes: Planned Transportation Corridors', 'Visibility: Continuous Movement Monitoring'],
      },
      {
        id: 'stage-4',
        number: '04',
        stepTag: 'DESTINATION DELIVERY',
        category: 'DESTINATION DELIVERY',
        title: 'Safe Dock Handover & Delivery Confirmation',
        subtitle: 'Supervised handover with receiver verification and signed POD.',
        description:
          'Upon reaching the destination, cargo is handed over under supervision with receiver verification and delivery confirmation through a signed Proof of Delivery (POD).',
        highlight: 'Verified Delivery & Signed POD Confirmation.',
        icon: 'FileCheck2',
        meta: 'Signed POD Confirmation',
        specs: ['Handover: Supervised Receiver Verification', 'Confirmation: Signed Proof of Delivery (POD)'],
      },
      {
        id: 'stage-5',
        number: '05',
        stepTag: 'POST-DELIVERY & CUSTOMER SUPPORT',
        category: 'POST-DELIVERY & CUSTOMER SUPPORT',
        title: 'Documentation, Reporting & Customer Assistance',
        subtitle: 'Completed delivery records, POD sharing, and customer support.',
        description:
          'After successful delivery, we complete delivery documentation, share POD records and coordinate with customers for any post-delivery requirements and feedback.',
        highlight: 'Completed Delivery Records & Customer Support.',
        icon: 'Headphones',
        meta: 'POD Records & Support',
        specs: ['Reporting: Completed Delivery Documentation', 'Support: Post-Delivery Assistance & Feedback'],
      },
    ],
  },
  process: {
    kicker: 'HOW WE DELIVER',
    title: 'Predictable Transit In 4 Simple Steps',
    subtitle:
      'A battle-tested operational workflow engineered to eliminate highway delays and ensure 99.4% SLA adherence.',
    steps: [
      {
        stepNum: '01',
        title: 'Request a Quote',
        desc: 'Share your shipment specifications, cargo requirements, and destination for an instant commercial quote.',
        pill: '15-MIN SLA',
      },
      {
        stepNum: '02',
        title: 'Plan the Shipment',
        desc: 'Route AI maps the most efficient highway corridor, balancing fuel efficiency, road safety, and fast transit.',
        pill: 'ROUTE AI',
      },
      {
        stepNum: '03',
        title: 'Direct Express Linehaul',
        desc: 'Continuous highway linehaul with pre-approved green corridors, dual-driver shifts, and proactive dispatch updates.',
        pill: 'DIRECT LINEHAUL',
      },
      {
        stepNum: '04',
        title: 'Deliver with Confidence',
        desc: 'Safe, punctual delivery backed by strict zero-loss handling protocols and instant digital proof of delivery (e-POD).',
        pill: 'ZERO LOSS',
      },
    ],
  },
  whyChooseUs: {
    kicker: 'WHY CHOOSE SRTC SUPPLY CHAIN?',
    title: 'A Logistics Partner You Can Rely On.',
    paragraphs: [
      'Choosing the right logistics partner means choosing reliability, experience, and long-term operational support.',
      'At SRTC Supply Chain Pvt. Ltd., we go beyond conventional logistics services. We believe in building lasting business relationships through consistent service, customer-focused solutions, and a deep understanding of industry requirements.',
    ],
    listHeading: 'Why Businesses Choose Us:',
    reasons: [
      {
        id: 'experience',
        title: '23+ Years of Experience',
        description:
          'More than two decades of industry knowledge and logistics expertise.',
        icon: 'Award',
      },
      {
        id: 'customer-focused',
        title: 'Customer-Focused Approach',
        description:
          'Solutions developed around individual business and operational requirements.',
        icon: 'Users',
      },
      {
        id: 'integrated-services',
        title: 'Integrated Services',
        description:
          'Transportation, warehousing, and supply chain solutions under one roof.',
        icon: 'Layers',
      },
      {
        id: 'industry-understanding',
        title: 'Industry Understanding',
        description:
          'Practical experience in managing diverse industrial logistics requirements.',
        icon: 'Factory',
      },
      {
        id: 'operational-reliability',
        title: 'Operational Reliability',
        description:
          'Focus on systematic planning, coordination, and dependable execution.',
        icon: 'ShieldCheck',
      },
      {
        id: 'long-term-partnerships',
        title: 'Long-Term Partnerships',
        description:
          'Building relationships through trust, commitment, and consistent service.',
        icon: 'Handshake',
      },
    ],
  },
  faq: {
    kicker: 'FREQUENTLY ASKED QUESTIONS',
    title: 'Commercial Freight & Logistics FAQs',
    subtitle:
      'Key answers to common questions about freight booking, fleet availability, cargo safety, and transit tracking.',
    items: [
      {
        id: 'faq-1',
        question: 'Which routes and industrial regions does SRTC primarily serve?',
        answer:
          'We provide direct point-to-point Full Truck Load (FTL) and Part Truck Load (PTL) transportation across Gujarat, Maharashtra, Rajasthan, and key regional industrial corridors connecting major manufacturing hubs, ICDs, and warehouses.',
        category: 'Routes & Network',
        badge: '',
      },
      {
        id: 'faq-2',
        question: 'What types of commercial vehicles and container sizes are available?',
        answer:
          'Our fleet includes 20ft, 32ft, and 40ft closed containers, heavy multi-axle trailers, and open trucks suitable for industrial machinery, FMCG, chemicals, polymers, and commercial goods.',
        category: 'Fleet & Capacity',
        badge: '',
      },
      {
        id: 'faq-3',
        question: 'How do you ensure cargo safety and damage prevention during transit?',
        answer:
          'Consignments are loaded under trained dock supervision with industrial strapping, lashing, and weather-proof container sealing. Shipments move directly via verified long-haul drivers with no mid-route transshipment.',
        category: 'Cargo Safety',
        badge: '',
      },
      {
        id: 'faq-4',
        question: 'How can shippers track consignment status during transit?',
        answer:
          'All fleet vehicles are GPS-equipped. Our 24/7 central dispatch desk provides regular milestone updates and location confirmation directly via phone and WhatsApp.',
        category: 'Transit Tracking',
        badge: '',
      },
      {
        id: 'faq-5',
        question: 'What is the procedure for Bilty (LR) and Proof of Delivery (POD)?',
        answer:
          'We issue verified Bilty (LR) and E-Way bills at dispatch. Upon destination dock unloading, duly signed physical and digital Proof of Delivery (POD) are handed over promptly.',
        category: 'Documentation & POD',
        badge: '',
      },
    ],
  },
  values: {
    image: '/images/values/srtc-tata-round-truck.jpg',
    kicker: 'SRTC SUPPLY CHAIN PVT. LTD.',
    title: 'Our Strength in Numbers',
    subtitle:
      'Numbers that reflect our experience, operational capabilities and commitment to excellence.',
    pillars: [
      {
        id: 'experience',
        stepNumber: 1,
        stepLabel: 'Experience',
        title: 'Years of Logistic Experience',
        badge: '',
        desc: '',
        metric: '23+',
      },
      {
        id: 'daily-transportation',
        stepNumber: 2,
        stepLabel: 'Transportation',
        title: 'Daily Transportation',
        badge: '',
        desc: '',
        metric: '1,100+ MT',
      },
      {
        id: 'operational-locations',
        stepNumber: 3,
        stepLabel: 'Locations',
        title: 'Operational Locations',
        badge: '',
        desc: '',
        metric: '15+',
      },
      {
        id: 'on-time-delivery',
        stepNumber: 4,
        stepLabel: 'Delivery',
        title: 'Commitment to On-Time Delivery',
        badge: '',
        desc: '',
        metric: '100%',
      },
      {
        id: 'active-clients',
        stepNumber: 5,
        stepLabel: 'Clients',
        title: 'Active Clients',
        badge: '',
        desc: '',
        metric: '300+',
      },
      {
        id: 'daily-vehicles',
        stepNumber: 6,
        stepLabel: 'Vehicles',
        title: 'Vehicles in Daily Operations',
        badge: '',
        desc: '',
        metric: '44+',
      },
      {
        id: 'safe-goods-movement',
        stepNumber: 7,
        stepLabel: 'Safety',
        title: 'Focus on Safe Goods Movement',
        badge: '',
        desc: '',
        metric: '100%',
      },
    ],
    establishment: {
      label: 'Company Establishment',
      year: '2003',
      sublabel: 'Established Since',
    },
  },
  truckContactCTA: {
    statusText: 'SRTC CENTRAL FREIGHT DISPATCH // ACTIVE FLEET',
    buttonText: 'Contact Dispatch / Book Linehaul',
    buttonLink: '/contact',
    contactInfo: {
      phone: '+91 9426646095 / +91 9825646095',
      email: 'srtcpvtltd09@gmail.com',
      tagline:
        '11, First Floor, Shivansh Plaza, Tankara–Latipar Road, Tankara, Morbi, Gujarat – 363650, India.',
    },
  },
  isActive: true,
};

const seedHomepageContent = async () => {
  let content = await HomepageContent.findOne({ isActive: true });
  if (!content) {
    content = new HomepageContent(initialHomepageData);
    await content.save();
    console.log('[Seed] Homepage Content created in MongoDB Atlas successfully!');
  } else {
    // Deep update homepage content with brochure data
    content.hero = initialHomepageData.hero;
    content.about = initialHomepageData.about;
    content.services = initialHomepageData.services;
    content.operationalSystems = initialHomepageData.operationalSystems;
    content.process = initialHomepageData.process;
    content.faq = initialHomepageData.faq;
    content.values = initialHomepageData.values;
    content.whyChooseUs = initialHomepageData.whyChooseUs;
    content.truckContactCTA = initialHomepageData.truckContactCTA;
    content.markModified('services');
    content.markModified('about');
    content.markModified('hero');
    content.markModified('faq');
    content.markModified('whyChooseUs');
    await content.save();
    console.log('[Seed] Homepage Content verified & refreshed in MongoDB Atlas.');
  }
};

const runSeeder = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('[Seed] Connected to Atlas successfully.');

    await seedAdminUser();
    await seedHomepageContent();

    console.log('[Seed] Database seeding completed 100%!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error] Failed to seed database:', error);
    process.exit(1);
  }
};

runSeeder();

