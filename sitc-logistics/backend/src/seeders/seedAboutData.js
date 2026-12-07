require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const AboutPageContent = require('../models/AboutPageContent');

const aboutSeedData = {
  hero: {
    backgroundImage: '/images/hero/hero-truck-cinematic.jpg',
    title: 'About',
    titleGold: 'SRTC Logistics',
    subtitle:
      'Two Decades of Heavy Freight Mastery, One of India’s Largest Privately Owned Fleets & Guaranteed Transit Integrity.',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'About Us',
  },
  stats: {
    kicker: '',
    title: 'Digital & Trusted Transport Logistic Company',
    description:
      'Delivering high-quality, end-to-end logistics solutions to corporates and industrial enterprises with guaranteed on-time delivery.',
    image: '/images/about/srtc-dryport-terminal.jpg',
    imageAlt: 'SRTC Logistics Terminal Hub',
    ctaText: 'Contact Us',
    ctaLink: '/contact',
    statCards: [
      {
        id: 'experience',
        title: 'Years Of Experience',
        number: '23+',
        icon: 'History',
        description: 'Established in 2003 with over two decades of highway transport trust.',
        variant: 'white',
        delay: '80ms',
      },
      {
        id: 'clients',
        title: 'Active Clients',
        number: '300+',
        icon: 'Users',
        description: 'Trusted by 300+ corporates and industrial enterprises across India.',
        variant: 'gold',
        delay: '160ms',
      },
      {
        id: 'services',
        title: 'Specialized Offerings',
        number: '6 Core',
        icon: 'Route',
        description: 'FTL, PTL, small packages, superfast cargo, warehousing & contract logistics.',
        variant: 'navy',
        delay: '240ms',
      },
      {
        id: 'safety',
        title: 'Compliance & Safety',
        number: '100%',
        icon: 'ShieldCheck',
        description: 'Full traffic rule compliance with trained professional driver staff.',
        variant: 'white',
        delay: '320ms',
      },
    ],
  },
  company: {
    eyebrowText: '',
    title: 'Delivering reliability, speed, and value',
    titleAccent: 'every single time',
    titleSuffix: 'our trucks hit the highway.',
    leadText:
      'Shree Ram Transportation Corporation, established in 2003 by Mr. Menandbhai Odedara, has been a trusted name in commercial road transport for over two decades. Building on this strong foundation and legacy of reliability, SRTC Supply Chain Pvt. Ltd. was formed as a new venture to meet the growing demand for modern, technology-driven, and scalable logistics & warehouse solutions. Today, SRTC Supply Chain Pvt. Ltd. delivers high-quality, end-to-end logistics solutions to corporates and industrial enterprises.',
    imgSupervisor: '/images/about/founder-menandbhai.jpg',
    ribbonTag: 'ESTD. 2003',
    ribbonText: '23+ Years Experience',
    imgTruck: '/images/about/srtc-highway-truck.jpg',
    sealLabel: 'TRUSTED BRAND',
    sealSub: 'SRTC FLEET',
    imgDetail: '/images/about/highway-truck-detail.jpg',
    milestones: [
      {
        year: '2003',
        title: 'Visionary Inception',
        icon: 'Calendar',
        highlight: 'Founded by Mr. Menandbhai Odedara',
        description:
          'Started as Shree Ram Transportation Corporation in Gujarat, establishing an unshakeable benchmark in road logistics.',
        delay: '220ms',
      },
      {
        year: '23+ Yrs',
        title: 'Expansive Corridor Reach',
        icon: 'Truck',
        highlight: 'Privately Owned Fleet',
        description:
          'Expanded operations with specialized FTL, PTL, superfast cargo, and modern warehousing facilities.',
        delay: '300ms',
      },
      {
        year: '100%',
        title: 'Customer Trust',
        icon: 'ShieldCheck',
        highlight: 'Esteemed Corporate Partners',
        description:
          'Proudly serving Indian Oil (IOCL), Nayara Energy, HPCL, Reliance, ONGC, OPaL, HMEL, and Gaay Chhap Besan.',
        delay: '380ms',
      },
    ],
    topClients: [
      'Indian Oil (IOCL)',
      'Nayara Energy',
      'HPCL',
      'Reliance Industries',
      'ONGC',
      'OPaL',
      'HMEL',
      'Gaay Chhap Besan',
    ],
    actionBtnText: 'Explore Our Services',
    actionBtnLink: '/services',
    phoneLabel: 'Direct Linehaul Hotline:',
    phoneNumber: '+91 9426646095',
    phoneTel: 'tel:+919426646095',
  },
  visionMission: {
    kicker: 'STRATEGIC PURPOSE & CORPORATE VALUES',
    title: 'Driven by Mission, Powered by Vision',
    subtitle:
      'Rooted in two decades of leadership, dedicated to revolutionizing transportation through eco-friendly, technology-driven solutions.',
    mission: {
      docId: 'DOC: SRTC-MISSION-2003',
      barcodeText: '||||||| 2003 SRTC 2026',
      badge: 'OUR MISSION',
      seal: 'SEAL: SRTC-MISSION',
      title: 'Our Mission',
      tagline: 'Delivering Seamless, Eco-Friendly & Tech-Advanced Solutions',
      paragraph:
        'Our mission is to revolutionize the transportation landscape by delivering seamless, eco-friendly, and technology-advanced transport solutions. We are dedicated to enhancing mobility, reducing environmental impact, and providing exceptional service across all our operations. We ensure the ability to transport in full compliance with traffic rules, supported by a team of well-trained and professional driver staff.',
      pillars: [
        {
          icon: 'Leaf',
          title: 'Eco-Friendly Transport Solutions',
          desc: 'Dedicated to reducing environmental impact through optimized vehicle routing and modern high-efficiency equipment.',
        },
        {
          icon: 'ShieldCheck',
          title: '100% Traffic & Regulatory Compliance',
          desc: 'Ensuring safe, accident-free transit in full compliance with road and highway safety rules nationwide.',
        },
        {
          icon: 'Users',
          title: 'Professional & Trained Driver Staff',
          desc: 'Supported by a dedicated team of rigorously trained, professional commercial pilots ensuring cargo integrity.',
        },
      ],
      specs: {
        compliance: '100% TRAFFIC COMPLIANT',
        safety: 'ZERO-HARM MANDATE',
        drivers: 'PROFESSIONAL STAFF',
      },
    },
    vision: {
      docId: 'DOC: SRTC-VISION-2026',
      barcodeText: '||||||| SRTC VISION GUJARAT',
      badge: 'OUR VISION',
      seal: 'SEAL: SRTC-VISION',
      title: 'Our Vision',
      tagline: 'Gujarat’s Foremost & Most Preferred Transportation Partner',
      paragraph:
        'Our vision and Dream to become Gujarat’s Foremost and promising Transport Service, with cutting edge and Digital Technology. But core visionis to Enlighted Customer and become most preferred Transportation',
      pillars: [
        {
          icon: 'Award',
          title: 'Gujarat’s Foremost Transport Service',
          desc: 'Pioneering road freight excellence across Gujarat and expanding reliable connections to industrial hubs nationwide.',
        },
        {
          icon: 'Cpu',
          title: 'Cutting-Edge & Digital Technology',
          desc: 'Deploying modern digital tools, real-time tracking, and automated logistics execution to eliminate transit delays.',
        },
        {
          icon: 'HeartHandshake',
          title: 'Enlightened Customers & Preferred Partner',
          desc: 'Building enduring enterprise trust by delivering value, speed, and bespoke logistics solutions every single time.',
        },
      ],
      specs: {
        position: 'GUJARAT FOREMOST',
        tech: 'DIGITAL LOGISTICS',
        trust: 'PREFERRED PARTNER',
      },
    },
    chassisCommitments: [
      {
        icon: 'Truck',
        label: 'Commercial Road Fleet',
        sub: 'One of India’s Largest Privately Owned Fleets',
      },
      {
        icon: 'ShieldCheck',
        label: 'Full Traffic Compliance',
        sub: 'Well-Trained & Professional Driver Staff',
      },
    ],
    founderStrip: {
      avatar: '/images/about/founder-menandbhai.jpg',
      badge: 'FOUNDER',
      quote:
        '“At SRTC, we believe every business deserves tailored logistics solutions — and we’re driven by our commitment to deliver reliability, speed, and value every single time.”',
      name: 'MENAND BALUBHAI ODEDARA',
      role: 'Founder — Shree Ram Transportation Corporation',
      btnText: 'Contact Dispatch Desk',
      btnLink: '/contact',
    },
  },
  process: {
    kicker: '',
    title: 'Simple, Transparent &',
    titleGold: 'Precision-Driven.',
    description:
      'From verified consignment booking to scheduled dock delivery, our dedicated company-owned fleet ensures safe, compliant, and punctual freight transit across Gujarat and national highway corridors.',
    steps: [
      {
        number: '01',
        stepNum: '01',
        km: 'ORIGIN HUB',
        terminal: 'ALLOCATION',
        icon: 'CalendarCheck',
        badge: 'Guaranteed Allocation',
        title: 'Consignment Booking',
        tagline: 'Freight Scheduling & Fleet Allocation',
        desc: 'Consignment specifications and cargo weight are verified, followed by prompt allocation of dedicated company-owned trucks.',
        tireModel: 'SRTC LINEHAUL 295/80 R22.5',
        tireSpec: 'STEEL BELTED RADIAL • TUBELESS • 152/148M',
      },
      {
        number: '02',
        stepNum: '02',
        km: 'TRANSIT CORRIDOR',
        terminal: 'PRE-CHECK',
        icon: 'Route',
        badge: 'Full Traffic Compliance',
        title: 'Safety & Route Planning',
        tagline: 'Pre-Trip Inspection & Compliance',
        desc: 'Comprehensive multi-point vehicle safety inspection, toll mapping, and driver safety protocol compliance before rollout.',
        tireModel: 'SRTC EXPRESS 295/80 R22.5',
        tireSpec: 'DUAL DRIVE AXLE • HIGHWAY SPEED RATED',
      },
      {
        number: '03',
        stepNum: '03',
        km: 'HIGHWAY TRANSIT',
        terminal: 'LINEHAUL',
        icon: 'Navigation',
        badge: '24/7 Live GPS Tracking',
        title: 'Continuous Linehaul',
        tagline: '24/7 GPS Tracking & Telematics',
        desc: '24/7 en-route GPS tracking with trained, professional commercial drivers ensuring secure, punctual, and non-stop highway haulage.',
        tireModel: 'SRTC HAULAGE 295/80 R22.5',
        tireSpec: 'MAX LOAD 3750 KG • HEAVY DUTY HIGHWAY RATED',
      },
      {
        number: '04',
        stepNum: '04',
        km: 'DESTINATION DOCK',
        terminal: 'HANDOVER',
        icon: 'CheckCircle2',
        badge: 'Verified e-POD Handover',
        title: 'Dock Delivery & Handover',
        tagline: 'Zero-Demurrage Arrival & Delivery',
        desc: 'On-time arrival at receiving plant or warehouse dock, verified consignment unloading, and immediate digital Proof of Delivery (e-POD).',
        tireModel: 'SRTC TERMINAL MASTER',
        tireSpec: 'ZERO TRANSIT LOSS • SLA COMPLIANT',
      },
    ],
  },
  truckContactCTA: {
    statusText: '24/7 NATIONWIDE LINEHAUL FLEET READY FOR DISPATCH',
    buttonText: 'Contact Dispatch / Book Linehaul',
    buttonLink: '/contact',
  },
  challenges: {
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
        shortTitle: 'Urgent Shipment Requirements',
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
  },
};

async function seedAbout() {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) throw new Error('MONGODB_URI not set');

    console.log('Connecting to MongoDB Atlas for About...');
    await mongoose.connect(mongoUri);

    let doc = await AboutPageContent.findOne();
    if (!doc) {
      doc = new AboutPageContent(aboutSeedData);
      await doc.save();
      console.log('AboutPageContent created successfully!');
    } else {
      Object.assign(doc, aboutSeedData);
      await doc.save();
      console.log('AboutPageContent updated with 100% brochure-aligned data!');
    }

    await mongoose.disconnect();
    console.log('About seeding complete.');
    process.exit(0);
  } catch (err) {
    console.error('About seeding failed:', err.message);
    process.exit(1);
  }
}

seedAbout();
