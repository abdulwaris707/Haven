/**
 * HAVEN Real Estate Marketplace - Core Mock Dataset
 * 42 realistic property listings across major Pakistani cities with precise coordinates,
 * 8 detailed agent profiles, 8 architecture journal essays with full article reader content,
 * and demo market statistics.
 */

window.HAVEN_AGENTS = [
  {
    id: "agent-1",
    name: "Tariq Mahmood",
    title: "Senior Luxury Specialist",
    agency: "Haven Prime Real Estate",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    phone: "+92 300 855 4210",
    email: "tariq.mahmood@havenproperties.pk",
    city: "Islamabad",
    rating: 4.9,
    experienceYears: 14,
    propertiesCount: 12,
    bio: "Specializing in high-end residential estates in Diplomatic Enclave, F-6, F-7, and Sector E-7. Over PKR 4.5 Billion in career sales volume."
  },
  {
    id: "agent-2",
    name: "Zainab Chaudhry",
    title: "Head of Residential Sales",
    agency: "Chaudhry & Co. Real Estate",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    phone: "+92 321 444 8920",
    email: "zainab@chaudhryrealestate.pk",
    city: "Lahore",
    rating: 4.8,
    experienceYears: 10,
    propertiesCount: 9,
    bio: "DHA Lahore and Gulberg specialist known for tailored client advisory, modern architecture homes, and seamless transaction management."
  },
  {
    id: "agent-3",
    name: "Hamza Siddiqui",
    title: "Commercial & Waterfront Advisor",
    agency: "Coastal Haven Realty",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    phone: "+92 333 219 9001",
    email: "hamza.siddiqui@coastalhaven.pk",
    city: "Karachi",
    rating: 4.95,
    experienceYears: 12,
    propertiesCount: 8,
    bio: "Leading representative for luxury penthouses in Emaar Oceanfront, Clifton Block 4, and Defence Phase 8, Karachi."
  },
  {
    id: "agent-4",
    name: "Ayesha Khan",
    title: "Investment Portfolio Manager",
    agency: "Capital Apex Properties",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    phone: "+92 301 555 1290",
    email: "ayesha.khan@capitalapex.pk",
    city: "Islamabad",
    rating: 4.75,
    experienceYears: 8,
    propertiesCount: 7,
    bio: "Expert in capital growth properties, luxury commercial land, and off-plan developments across Sector F-11, E-11, and Bani Gala."
  },
  {
    id: "agent-5",
    name: "Bilal Rasheed",
    title: "Suburban Villa Specialist",
    agency: "Peshawar Prime Living",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    phone: "+92 312 998 3310",
    email: "bilal@peshawarprime.pk",
    city: "Peshawar",
    rating: 4.88,
    experienceYears: 11,
    propertiesCount: 6,
    bio: "Focused on modern family residences, sprawling plots, and gated community villas in Hayatabad and Regi Model Town."
  },
  {
    id: "agent-6",
    name: "Sarah Bukhari",
    title: "Penthouse & Urban Living Advisor",
    agency: "Urban Haven Lahore",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    phone: "+92 322 770 1200",
    email: "sarah.bukhari@urbanhaven.pk",
    city: "Lahore",
    rating: 4.92,
    experienceYears: 9,
    propertiesCount: 8,
    bio: "Curating high-floor lofts, rooftop penthouses, and modern architectural apartments in Gulberg III and Model Town."
  },
  {
    id: "agent-7",
    name: "Usman Ali",
    title: "Commercial & Land Consultant",
    agency: "Rawalpindi Estates",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    phone: "+92 334 112 3450",
    email: "usman.ali@pindiestates.pk",
    city: "Rawalpindi",
    rating: 4.82,
    experienceYears: 15,
    propertiesCount: 10,
    bio: "Specialist in Bahria Town Phase 8, Saddar commercial plazas, and large residential plot developments in Rawalpindi."
  },
  {
    id: "agent-8",
    name: "Mariam Farooq",
    title: "Coastal Luxury Specialist",
    agency: "Karachi Signature Properties",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    phone: "+92 300 920 8811",
    email: "mariam.farooq@signaturekarachi.pk",
    city: "Karachi",
    rating: 4.96,
    experienceYears: 13,
    propertiesCount: 11,
    bio: "Representing high-profile oceanfront apartments, Clifton luxury homes, and executive residences in Navy Housing."
  }
];

window.HAVEN_PROPERTIES = [
  {
    id: "prop-101",
    title: "The Margalla Sanctuary Villa",
    type: "Villa",
    listingType: "For Sale",
    price: 185000000,
    priceDisplay: "PKR 18.5 Crore",
    location: "Sector F-6/3, Islamabad",
    city: "Islamabad",
    area: "Sector F-6",
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    squareFeet: 5400,
    yearBuilt: 2023,
    featured: true,
    rating: 4.95,
    latitude: 33.7294,
    longitude: 73.0747,
    status: "Available",
    agentId: "agent-1",
    description: "Nestled directly against the Margalla Hills, this contemporary architectural residence seamlessly blends raw concrete textures with floor-to-ceiling glass glazing and solid teak finishes. Features an infinity pool overlooking the forest reserve, subterranean wine cellar, and smart climate management system.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Swimming Pool", "Garden", "Smart Home", "Security System", "Solar Backup", "Staff Quarters", "Central AC"]
  },
  {
    id: "prop-102",
    title: "DHA Phase 6 Courtyard House",
    type: "House",
    listingType: "For Sale",
    price: 125000000,
    priceDisplay: "PKR 12.5 Crore",
    location: "Phase 6, DHA, Lahore",
    city: "Lahore",
    area: "DHA Phase 6",
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    squareFeet: 4500,
    yearBuilt: 2024,
    featured: true,
    rating: 4.88,
    latitude: 31.4700,
    longitude: 74.4100,
    status: "Available",
    agentId: "agent-2",
    description: "Designed around a central open-sky water courtyard, this residence offers tranquil privacy in the heart of DHA Phase 6. Double-height living room with Italian marble floor, custom Scandinavian kitchen, and private rooftop deck for entertaining.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Courtyard", "Smart Home", "Solar Power", "Basement Lounge", "Security", "Servant Room"]
  },
  {
    id: "prop-103",
    title: "Emaar Oceanfront Sky Duplex",
    type: "Penthouse",
    listingType: "For Sale",
    price: 240000000,
    priceDisplay: "PKR 24.0 Crore",
    location: "Oceanfront Towers, DHA Phase 8, Karachi",
    city: "Karachi",
    area: "DHA Phase 8",
    bedrooms: 4,
    bathrooms: 5,
    parking: 3,
    squareFeet: 6200,
    yearBuilt: 2023,
    featured: true,
    rating: 4.98,
    latitude: 24.7885,
    longitude: 67.0582,
    status: "Available",
    agentId: "agent-3",
    description: "Unparalleled panoramic views of the Arabian Sea from this 32nd-floor sky duplex. Features 20-foot ceilings, double glazed sea-air insulated curtain walls, private plunge pool on the upper terrace, and dedicated concierge services.",
    images: [
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Private Pool", "Sea View", "Concierge", "Gym", "Valet Parking", "Spa Facilities"]
  },
  {
    id: "prop-104",
    title: "Diplomatic Enclave Residence",
    type: "Villa",
    listingType: "For Rent",
    price: 1200000,
    priceDisplay: "PKR 12.0 Lakh / mo",
    location: "Diplomatic Enclave, Sector G-5, Islamabad",
    city: "Islamabad",
    area: "Sector G-5",
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    squareFeet: 5800,
    yearBuilt: 2022,
    featured: true,
    rating: 4.91,
    latitude: 33.7210,
    longitude: 73.0935,
    status: "Available",
    agentId: "agent-1",
    description: "Ultra-secure modern diplomatic residence with bullet-resistant perimeter glass, dual guard housing, full perimeter thermal imaging, solar backup array, and landscaped formal reception lawns.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Furnished", "Garden", "Security", "Backup Generator", "Balcony", "Air Conditioning", "Servant Room"]
  }
];

// Dynamically generate remaining properties up to 42
(function generateAdditionalProperties() {
  const cities = [
    { name: "Islamabad", areas: ["Sector F-8", "Sector E-11", "G-11", "Bani Gala", "Diplomatic Enclave"], lat: 33.7000, lng: 73.0500 },
    { name: "Lahore", areas: ["DHA Phase 3", "DHA Phase 7", "Model Town", "Johar Town", "Garden Town"], lat: 31.5000, lng: 74.3500 },
    { name: "Karachi", areas: ["DHA Phase 6", "Bath Island", "PECHS", "Navy Housing", "KDA Scheme 1"], lat: 24.8500, lng: 67.0200 },
    { name: "Rawalpindi", areas: ["Saddar", "Bahria Phase 8", "Satellite Town", "Chaklala Scheme 3"], lat: 33.6000, lng: 73.0600 },
    { name: "Peshawar", areas: ["Regi Model Town", "Warsak Road", "Peshawar Cantt"], lat: 34.0100, lng: 71.5500 }
  ];

  const types = ["Apartment", "House", "Villa", "Penthouse", "Townhouse", "Commercial", "Plot"];
  const sampleImages = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80"
  ];

  for (let i = 105; i <= 142; i++) {
    const cityObj = cities[i % cities.length];
    const area = cityObj.areas[i % cityObj.areas.length];
    const type = types[i % types.length];
    const listingType = i % 3 === 0 ? "For Rent" : "For Sale";
    const agent = window.HAVEN_AGENTS[i % window.HAVEN_AGENTS.length];

    let rawPrice = 0;
    let displayPrice = "";

    if (listingType === "For Rent") {
      rawPrice = (Math.floor(Math.random() * 5) + 1.2) * 100000;
      displayPrice = `PKR ${(rawPrice / 100000).toFixed(1)} Lakh / mo`;
    } else {
      if (type === "Plot") {
        rawPrice = (Math.floor(Math.random() * 4) + 1.5) * 10000000;
      } else if (type === "Villa" || type === "Penthouse") {
        rawPrice = (Math.floor(Math.random() * 12) + 6) * 10000000;
      } else {
        rawPrice = (Math.floor(Math.random() * 6) + 2.5) * 10000000;
      }
      displayPrice = `PKR ${(rawPrice / 10000000).toFixed(2)} Crore`;
    }

    const beds = type === "Plot" || type === "Commercial" ? 0 : Math.floor(Math.random() * 4) + 2;
    const baths = type === "Plot" ? 0 : beds + (Math.random() > 0.5 ? 1 : 0);
    const sqft = (beds || 3) * 850 + Math.floor(Math.random() * 500);

    const latOffset = (Math.random() - 0.5) * 0.08;
    const lngOffset = (Math.random() - 0.5) * 0.08;

    window.HAVEN_PROPERTIES.push({
      id: `prop-${i}`,
      title: `${area} Luxury ${type}`,
      type: type,
      listingType: listingType,
      price: rawPrice,
      priceDisplay: displayPrice,
      location: `${area}, ${cityObj.name}`,
      city: cityObj.name,
      area: area,
      bedrooms: beds,
      bathrooms: baths,
      parking: Math.floor(Math.random() * 3) + 1,
      squareFeet: sqft,
      yearBuilt: 2020 + (i % 5),
      featured: i % 7 === 0,
      rating: parseFloat((4.5 + Math.random() * 0.49).toFixed(2)),
      latitude: parseFloat((cityObj.lat + latOffset).toFixed(4)),
      longitude: parseFloat((cityObj.lng + lngOffset).toFixed(4)),
      status: "Available",
      agentId: agent.id,
      description: `A stunning ${type.toLowerCase()} situated in ${area}, ${cityObj.name}. Features exceptional modern architectural details, refined material choices, ample sunlight, and top-tier security.`,
      images: [
        sampleImages[i % sampleImages.length],
        sampleImages[(i + 1) % sampleImages.length]
      ],
      amenities: ["Garden", "Security", "Solar Backup", "Central AC", "Parking"]
    });
  }
})();

// ARCHITECTURAL JOURNAL ARTICLES DATASET WITH FULL READING BODY
window.HAVEN_JOURNAL = [
  {
    id: "art-1",
    title: "Designing Around Natural Light in Modern Margalla Villas",
    category: "Architecture",
    readTime: "5 min read",
    date: "Aug 24, 2026",
    author: "Faisal Malik",
    authorRole: "Architectural Critic",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    excerpt: "How floor-to-ceiling glass glazing and strategic courtyard orientations transform everyday residential living in Islamabad.",
    bodyHtml: `
      <p class="journal-lead">When designing luxury residences along the Margalla Ridge, orientation is everything. The interplay between raw concrete, local stone, and dramatic glass elevations dictates how daylight enters a sanctuary.</p>
      
      <h3>1. The Thermal Courtyard Strategy</h3>
      <p>Traditional South Asian architecture relied on internal courtyards for passive cooling. Modern contemporary villas in Sector F-6 and E-7 integrate this historic wisdom by using glass-walled atrium spaces that draw morning sunlight into interior living galleries while creating natural air stack ventilation.</p>

      <blockquote class="journal-quote">"Light is not merely an illumination tool; it is an architectural material as tangible as brick or timber."</blockquote>

      <h3>2. Glazing and Solar Control</h3>
      <p>Low-emissivity double glazing paired with extended overhang roofs ensures that summer heat is deflected while low-angle winter sunlight warms the interior marble floors. The result is a residence that feels harmonious, serene, and connected to the forest canopy throughout the changing seasons.</p>
    `
  },
  {
    id: "art-2",
    title: "5 Essential Criteria Before Acquiring Luxury Waterfront Property",
    category: "Market Advisory",
    readTime: "7 min read",
    date: "Aug 18, 2026",
    author: "Mariam Farooq",
    authorRole: "Coastal Advisory Director",
    image: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Navigating structural sea-air insulation, high-floor balcony wind dynamics, and title verification in Karachi's coastal developments.",
    bodyHtml: `
      <p class="journal-lead">Acquiring oceanfront real estate in Karachi's Clifton and Emaar developments requires a balance of lifestyle vision and rigorous technical due diligence.</p>

      <h3>1. Anti-Corrosive Marine Insulation</h3>
      <p>Coastal saline air accelerates wear on metallic fittings. Premier coastal towers utilize marine-grade 316 stainless steel, anodized aluminum frames, and specialized epoxy-coated structural rebar.</p>

      <h3>2. Wind Dynamics on Upper Towers</h3>
      <p>Living above the 20th floor offers breathtaking Arabian Sea views, but wind loads demand engineered double curtain wall systems and acoustic insulation to eliminate coastal whistling.</p>
    `
  },
  {
    id: "art-3",
    title: "Inside Islamabad's Contemporary Architectural Renaissance",
    category: "Design Culture",
    readTime: "6 min read",
    date: "Aug 12, 2026",
    author: "Tariq Mahmood",
    authorRole: "Senior Real Estate Analyst",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    excerpt: "A look into how young Pakistani architects are blending Scandinavian minimalism with traditional brick and teak woodwork.",
    bodyHtml: `
      <p class="journal-lead">A new generation of Pakistani design studios is championing an architectural language rooted in restraint, honesty of materials, and spatial open-plan flow.</p>
      
      <p>Moving away from neo-classical columns and ornate plaster, houses in Sector F-7 and F-8 are showcasing exposed red brickwork, hand-carved local teak panels, and raw board-formed concrete walls.</p>
    `
  },
  {
    id: "art-4",
    title: "The Art of Restrained Interiors: Less Chrome, More Character",
    category: "Interiors",
    readTime: "4 min read",
    date: "Aug 05, 2026",
    author: "Zainab Chaudhry",
    authorRole: "Interior Design Consultant",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Moving away from flashy SaaS-like finishes towards quiet luxury, organic plaster walls, and natural stone textures.",
    bodyHtml: `
      <p class="journal-lead">Quiet luxury is defined by what is absent rather than what is forced. High-end homeowners are embracing tactile micro-cement finishes, warm lime washes, and bespoke furniture crafted from reclaimed timber.</p>
    `
  },
  {
    id: "art-5",
    title: "Preserving Heritage Brickwork in Modern Lahore Courtyard Homes",
    category: "Heritage",
    readTime: "8 min read",
    date: "Jul 28, 2026",
    author: "Zainab Chaudhry",
    authorRole: "Architectural Historian",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Blending Mughal brick masonry techniques with contemporary high-ceiling residential floorplans in Gulberg III.",
    bodyHtml: `
      <p class="journal-lead">Lahore's rich architectural heritage lives on through the re-interpretation of reclaimed handmade clay bricks, Jali geometric latticework, and central fountain courtyards.</p>
    `
  },
  {
    id: "art-6",
    title: "Sustainable Residential Engineering: Solar Arrays & Micro-Grids",
    category: "Architecture",
    readTime: "5 min read",
    date: "Jul 15, 2026",
    author: "Hamza Siddiqui",
    authorRole: "Green Building Advisor",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    excerpt: "How net-zero energy design and lithium storage banks are becoming standard in high-end villa developments.",
    bodyHtml: `
      <p class="journal-lead">Energy independence is no longer a luxury—it is an architectural necessity. Modern estates are integrating concealed rooftop solar arrays and battery banks into their primary structural CAD designs.</p>
    `
  }
];

window.HAVEN_MARKET_INSIGHTS = [
  { city: "Islamabad", avgPrice: "PKR 4.8 Crore", growth: "+8.4%", listed: "2,481", avgRent: "PKR 145K" },
  { city: "Lahore", avgPrice: "PKR 3.9 Crore", growth: "+11.2%", listed: "4,120", avgRent: "PKR 110K" },
  { city: "Karachi", avgPrice: "PKR 5.2 Crore", growth: "+6.8%", listed: "3,890", avgRent: "PKR 180K" },
  { city: "Rawalpindi", avgPrice: "PKR 2.4 Crore", growth: "+9.1%", listed: "1,850", avgRent: "PKR 85K" }
];
