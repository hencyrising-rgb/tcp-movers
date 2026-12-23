type P = {
  h: string;
  intro: string;
  aboutTitle: string;
  about: string[];
  whyTitle: string;
  why: string[];
  procTitle?: string;
  steps?: string[];
  extra?: { title: string; items: string[] };
  list?: { title: string; intro: string; items: string[] };
  faq?: string[];
  related: number[];
};
// "Title|text"
export const pages: Record<string, P> = {
  "home-moving": {
    h: "Stress-Free Home Moving – We Make It Easy!",
    intro:
      "Moving to a new home? Let us handle everything from packing to unpacking so you can relax and enjoy the journey.",
    aboutTitle: "Moving Made Easy with TPC Movers",
    about: [
      "At TPC Movers, we know that moving to a new home is a major life event, filled with both excitement and stress. That’s why we provide expert home moving services in Cyprus and internationally, ensuring a hassle-free experience from start to finish. With nearly a decade of experience, we have helped countless families and individuals relocate smoothly, handling every aspect of the move with care, professionalism, and efficiency.",
      "From meticulous packing to secure transportation, our dedicated team is committed to delivering top-tier moving services. We treat your belongings as if they were our own, ensuring they arrive at your new home safely and on time. No matter the size or complexity of your move, our expertise guarantees a seamless transition so you can focus on settling into your new space with peace of mind.",
    ],
    whyTitle: "Why Choose TPC Movers for Your Home Move?",
    why: [
      "Expert Movers|Skilled professionals ensure safe, efficient transportation of belongings.",
      "Tailored Solutions|We customize moving plans to fit your specific needs.",
      "Secure Packing|High-quality materials and expert techniques keep your valuables safe.",
      "Timely Service|We ensure punctuality and efficiency.",
      "Fair Pricing|Transparent rates with no hidden fees.",
      "Complete Support|From planning to unpacking, we handle every detail.",
    ],
    procTitle: "Our Home Moving Process",
    steps: [
  'Free Estimate|Free consultation to assess needs and provide a fair estimate.',
  'Pack & Prep|Expert packing with quality materials for stress-free moving.',
  'Safe Transit|Expert loading, secure transport, modern trucks, safe delivery.',
  'Drop & Set|Unloading, placement, and furniture assembly for easy settling.',
  'After Support|We ensure satisfaction with seamless support after moving.',
],
    related: [1, 2, 3],
  },
  "office-relocation": {
    h: "Effortless Office Relocation!",
    intro: "Smooth, secure & hassle-free office moves with minimal downtime.",
    aboutTitle: "Moving Made Easy with TPC Movers",
    about: [
      "At TPC Movers, we offer a comprehensive range of office relocation services designed to ensure a smooth and efficient move for your business.",
      "We also provide secure storage solutions for items that need to be temporarily stored during the move.",
    ],
    whyTitle: "Why Choose TPC Movers for Your Office Move?",
    why: [
      "Expertise & Experience|10 years of experience in office relocations.",
      "Minimized Disruption|We work efficiently to minimize downtime.",
      "Tailored Solutions|Services that meet your unique needs.",
      "Comprehensive Services|A complete relocation solution.",
      "Moving Coordinator|A dedicated coordinator manages every detail.",
      "International Expertise|Local and international office relocations.",
    ],
    procTitle: "Our Office Relocation Process",
    steps: [
      "Plan & Quote|On-site assessment, free estimate.",
      "Tailored Plan|Customized move plan.",
      "Pack & Move|Secure packing, safe transport.",
      "Quick Setup|We quickly set up furniture, equipment, and IT.",
      "After Support|Ongoing support.",
    ],
    list: {
      title: "A Trusted Office Relocation Service",
      intro: "",
      items: [
        "Minimal Downtime: our teams work fast to get you back to full throttle.",
        "Flexible scheduling: we work on a schedule that matches yours.",
        "Straightforward Pricing: no hidden charges, no unexpected additions.",
      ],
    },
    related: [2, 3, 4],
  },
  "commercial-moves": {
    h: "Seamless & Stress-Free Commercial Moves",
    intro:
      "Relocating your business? From offices and retail spaces to warehouses and restaurants, we ensure a smooth transition.",
    aboutTitle: "Seamless & Efficient Business Relocation with TPC Movers",
    about: [
      "Relocating a business requires careful planning, expertise, and efficiency to minimize downtime.",
      "Whether you’re moving a shop, office, restaurant, warehouse or kindergarten, our team ensures minimal disruption.",
    ],
    whyTitle: "Comprehensive Commercial Moving Services",
    why: [
      "Decade of Expertise|Over 10 years of commercial relocations.",
      "Reduced Downtime|Quick and efficient relocation.",
      "Tailored Moving Plans|Plans that fit your needs.",
      "Secure Transport|Quality packing and safe transport.",
      "Move Manager|A dedicated coordinator manages your move.",
      "Global Moves|Local and global logistics.",
    ],
    procTitle: "Our Commercial Moves Process",
    steps: [
      "Office Move|From packing to setup.",
      "Showroom Moves|Retail relocation for shops and showrooms.",
      "Hospitality Moves|Safe transport of equipment and fragile items.",
      "Warehouse Move|Heavy lifting & logistics.",
      "Edu & Health|We move schools and clinics.",
    ],
    related: [3, 4, 5],
  },
  "international-relocation": {
    h: "Hassle-Free International Relocation with TPC Movers",
    intro:
      "Moving abroad? Let us handle the logistics, from packing and customs clearance to shipping and delivery.",
    aboutTitle: "Seamless Global Moving Solutions with TPC Movers",
    about: [
      "Whether you’re moving for work, family, or a fresh start, TPC Movers ensures a smooth and stress-free transition.",
      "With over 10 years of experience, our team and global partners provide a reliable moving experience.",
    ],
    whyTitle: "Why Choose TPC Movers for Your International Move?",
    why: [
      "Full Management|Packing, shipping, customs, and delivery.",
      "Dedicated Coordinator|A single point of contact.",
      "Secure Packing|High-quality materials.",
      "Customs Support|Help with paperwork and regulations.",
      "Global Network|Reliable shipping partners.",
      "Storage Solutions|Short- and long-term storage.",
    ],
    procTitle: "Our International Relocation Process",
    steps: [
      "Plan Setup|We assess needs and plan timelines.",
      "Safe Packing|Premium materials protect valuables.",
      "Ship & Clear|Logistics, documentation, customs.",
      "Secure Storage|Short- or long-term storage.",
      "Move & Settle|Delivery, assembly, unpacking.",
    ],
    related: [4, 5, 6],
  },
  storage: {
    h: "Safe & Secure Storage Solutions in Limassol",
    intro:
      "Need extra space? Our climate-controlled, secure storage units protect your belongings.",
    aboutTitle: "Seamless Storage Services with TPC Movers",
    about: [
      "We offer secure, flexible, and hassle-free storage solutions with 24/7 surveillance and controlled access.",
      "Our experts handle packing, transportation, and storage.",
    ],
    whyTitle: "Why Choose TPC Movers for Storage Services?",
    why: [
      "Secure Storage|24/7 surveillance and climate control.",
      "Flexible Options|Short-term or long-term.",
      "Professional Handling|Expert packing and transportation.",
      "Easy Access|Convenient retrieval and delivery.",
      "Affordable Pricing|No hidden fees.",
      "Customized Solutions|Storage for any size.",
    ],
    procTitle: "Our Simple Storage Services Process",
    steps: [
      "Request Quote|Get a free estimate.",
      "Pack Items|We pack your belongings.",
      "Secure Transport|Safe transport to our facility.",
      "Safe Storage|Climate-controlled unit.",
      "Easy Retrieval|Flexible pickup and delivery.",
    ],
    extra: {
      title: "The key features of our professional storage service",
      items: [
        "Secure|Facilities are locked and access is only granted to clients.",
        "Safe|CCTV surveilled, fire and flood proof.",
        "Controlled Environment|Protected from humid or dry conditions.",
        "Insured Contents|Our facilities are insured.",
      ],
    },
    related: [4, 5, 7],
  },
  packing: {
    h: "Stress-Free Packing & Quality Supplies for a Safe Move",
    intro:
      "Protect your belongings with expert packing services and durable moving materials.",
    aboutTitle: "Professional Packing for a Stress-Free Move",
    about: [
      "Our expert packing services ensure your belongings are protected throughout the journey.",
      "Choose full packing, fragile-only packing, or crating for artwork and antiques.",
    ],
    whyTitle: "Why Choose TPC Movers for Packing Services?",
    why: [
      "Expert Handling|Trained professionals pack securely.",
      "Premium Materials|High-quality packing materials.",
      "Custom Solutions|Full, partial, or fragile-item packing.",
      "Specialized Protection|Cushioning for delicate items.",
      "Efficient Process|Smooth and organized.",
      "Packing Supplies|Boxes, bubble wrap, tape and more.",
    ],
    procTitle: "Our Packing Services & Supplies Process",
    steps: [
      "Select Service|Full packing, partial packing, or supplies.",
      "Expert Packing|Precision and care.",
      "Fragile Safety|Special protection.",
      "Safe Transport|Securely loaded items.",
      "Easy Unpack|We help unpack and arrange.",
    ],
    related: [0, 1, 8],
  },
  "local-transport": {
    h: "Fast & Reliable Small Transport in Cyprus",
    intro:
      "Swift, secure, and hassle-free delivery for your small moving needs!",
    aboutTitle: "Reliable & Affordable Small Transport Solutions",
    about: [
      "Whether you need to transport a single item or move office essentials, we provide a budget-friendly option.",
      "Real-time tracking, no hidden fees, and flexible scheduling.",
    ],
    whyTitle: "Why Choose TPC Movers for Small Transport?",
    why: [
      "Flexible Service|Same-day or scheduled.",
      "Safe Handling|Packed securely, handled with care.",
      "Door Service|Pickup and delivery at your location.",
      "Affordable Rates|Cost-effective solutions.",
      "Versatile Moves|Furniture, appliances, equipment.",
      "Reliable Tracking|Safe and efficient transport.",
    ],
    procTitle: "Our Local Small Transport Services Process",
    steps: [
      "Choose Service|Full help or transport-only.",
      "Book Online|Instant quote and pickup.",
      "Move Safely|Movers collect your items.",
      "Deliver & Unload|Safe arrival.",
      "Unload & Assist|Help unloading.",
    ],
    extra: {
      title: "What Can We Transport?",
      items: [
        "Furniture & Appliances|Small furniture and electronics.",
        "Parcels & Packages|Parcels, boxes and shipments.",
        "Tools & Equipment|Workshop tools and machinery.",
        "Fragile & Special Items|Artwork, antiques and instruments.",
      ],
    },
    list: {
      title: "Unrivalled Man & Van Service Guarantee",
      intro: "We guarantee the highest quality of man and van services.",
      items: [
        "Suitable for Small Scale or Partial Moves",
        "Reliable Services at Affordable Prices",
        "Instant Quote Online & Book Man with Van Service Today",
        "Same Price as Renting a Moving Truck",
        "Saving Time & Money",
        "Top Rated Removals Service",
        "Competitive Rates on Local, Nationwide & International Moves",
        "Professional Help While Moving Furniture and Home",
      ],
    },
    faq: [
      "Help To Get Help With Small Moves?|You can book Man & Van services online. Movers and vans help with packing, loading, unloading and transportation.",
      "Why To Hire A Small Moves Service?|Add the answer here.",
    ],
    related: [1, 2, 3],
  },
  "vehicle-transport": {
    h: "Reliable Global Vehicle Shipping – Safe, Fast & Hassle-Free",
    intro:
      "Moving a vehicle across borders? We provide secure, efficient, and affordable worldwide transport.",
    aboutTitle: "Secure & Reliable Worldwide Vehicle Shipping",
    about: [
      "We specialize in secure global vehicle transport for individuals and businesses.",
      "Containerized, RoRo and air freight options, with customs, documentation and insurance.",
    ],
    whyTitle: "Why Choose TPC Movers for Vehicle Transport?",
    why: [
      "Worldwide Coverage|Shipping to and from nearly any country.",
      "Safe & Secure|Advanced loading techniques.",
      "Flexible Options|Methods for your budget.",
      "Customs Assistance|Documentation and clearance.",
      "Door Service|Pickup to final delivery.",
      "Expert Movers|Years of expertise.",
    ],
    extra: {
      title: "What We Transport",
      items: [
        "Cars & SUVs|Luxury cars to family vehicles.",
        "Motorcycles|Fast delivery of parcels, boxes, and personal shipments.",
        "Classic & Exotic Cars|Vintage, sports, and high-value vehicles.",
        "Caravans & RVs|Recreational vehicles and mobile homes.",
      ],
    },
    procTitle: "Our Local Small Transport Services Process",
    steps: [
      "Get Quote|Share vehicle details.",
      "Pick & Prep|We pick up and prepare.",
      "Safe Transport|Sea, air, or land routes.",
      "Clear Customs|We manage paperwork.",
      "Final Delivery|Ready for pickup.",
    ],
    list: {
      title: "TPC Movers can offer",
      intro: "Door-to-door vehicle shipping, or select segments as needed:",
      items: [
        "Inland transportation",
        "Secure loading/unloading",
        "Storage",
        "Different shipping choices and routes",
        "Custom clearance",
        "Insurance",
      ],
    },
    related: [2, 3, 4],
  },
  handyman: {
    h: "Expert Support for a Smooth Moving Experience",
    intro:
      "Moving involves more than transporting boxes; it requires expert installations, repairs, and specialty services.",
    aboutTitle: "Expert Support for a Smooth Moving Experience",
    about: [
      "We provide access to trusted third-party professionals for furniture assembly, appliance installation and renovations.",
      "We work only with certified professionals and coordinate everything for you.",
    ],
    whyTitle: "Why Choose TPC Movers for Vehicle Transport?",
    why: [
      "Trusted Professionals|Licensed, insured, and background-checked.",
      "Comprehensive Solutions|Assembly, crating, plumbing, electrical work.",
      "Seamless Coordination|We oversee third-party services.",
      "Reliable & Efficient|On time and within budget.",
      "Guaranteed Satisfaction|Services tailored to you.",
      "Fast & Efficient|For urgent and scheduled tasks.",
    ],
    procTitle: "Our Local Small Transport Services Process",
    steps: [
      "Request Service|Tell us what you need.",
      "Expert Matching|We connect you with professionals.",
      "Swift Move|Tasks done quickly.",
      "Assured Quality|High industry standards.",
      "Effortless Move|Stress-free moving.",
    ],
    list: {
      title: "What Role Does A Third-Party Have?",
      intro: "We look for certain criteria in third-party providers:",
      items: [
        "Strong customer service values",
        "Background checks on technicians",
        "Valid licensing",
        "Insurance",
        "ISO certification",
      ],
    },
    extra: {
      title: "What Specialty Service Does Our Third-Party Providers?",
      items: [
        "Handyman|Furniture assembly, custom crating, painting and renovation.",
        "Plumber|Appliance connection, sanitary installation, unclogging pipes.",
        "Electrician|Appliances, sockets, lights, air conditioning.",
        "Cleaners|House/office, window, upholstery and carpet cleaning.",
        "Insurance|Goods in Transit and Storage insurance.",
      ],
    },
    related: [3, 4, 5],
  },
};
