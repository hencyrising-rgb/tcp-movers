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
    "Tailored Solutions|We customize moving plans to fit your specific needs, whether you're relocating locally or internationally.",
    "Secure Packing|High-quality materials and expert techniques keep your valuables safe throughout the moving process.",
    "Timely Service|We ensure punctuality and efficiency, making your move quick, seamless, and hassle-free.",
    "Fair Pricing|Transparent rates with no hidden fees, offering the best value for high-quality moving services.",
    "Complete Support|From planning to unpacking, we handle every detail to make your transition effortless.",
  ],
  procTitle: "Our Home Moving Process",
  steps: [
    "Free Estimate|Free consultation to assess needs and provide a fair estimate.",
    "Pack & Prep|Expert packing with quality materials for stress-free moving.",
    "Safe Transit|Expert loading, secure transport, modern trucks, safe delivery.",
    "Drop & Set|Unloading, placement, and furniture assembly for easy settling.",
    "After Support|We ensure satisfaction with seamless support after moving.",
  ],
  related: [1, 2, 3],
},
 "office-relocation": {
  h: "Effortless Office Relocation!",

  intro:
    "Smooth, secure & hassle-free office moves with minimal downtime.",

  aboutTitle: "Moving Made Easy with TPC Movers",

  about: [
    "At TPC Movers, we offer a comprehensive range of office relocation services designed to ensure a smooth and efficient move for your business. Whether you're relocating within Cyprus or internationally, our expert team is equipped to handle every aspect of the move. From careful packing and transport of office furniture, equipment, and documents to furniture disassembly and reassembly, we take care of all the logistics. We also specialize in IT and equipment relocation, ensuring your valuable technology and servers are safely transported and set up in your new office space.",

    "In addition to our packing and transport services, we provide secure storage solutions to accommodate any items that may need to be temporarily stored during the move. Our team works quickly and efficiently to minimize downtime and disruption to your operations, ensuring your office is up and running as soon as possible."
  ],

  whyTitle: "Why Choose TPC Movers for Your Office Move?",

  why: [
    "Expertise & Experience|With 10 years of experience, we specialize in office relocations, ensuring professionalism and care.",
    "Minimized Disruption|We work efficiently to minimize downtime, allowing your business to continue operations smoothly.",
    "Tailored Solutions|We tailor our services to meet your unique needs, ensuring a smooth, efficient office move.",
    "Comprehensive Services|We handle all aspects of your office move, providing a complete relocation solution.",
    "Moving Coordinator|A dedicated coordinator will manage every detail, ensuring a smooth office move.",
    "International Expertise|TPC Movers expertly handles local and international office relocations, ensuring safe transport."
  ],

  procTitle: "Our Office Relocation Process",

  steps: [
    "Plan & Quote|On-site assessment, free estimate, and smooth relocation.",
    "Tailored Plan|Customized move plan for efficient, organized relocation.",
    "Pack & Move|Secure packing, safe transport, and timely office relocation.",
    "Quick Setup|We quickly set up furniture, equipment, and IT.",
    "After Support|Ongoing support to ensure a smooth office transition."
  ],

  list: {
    title: "A Trusted Office Relocation Service",

    intro: "",

    items: [
      "Minimal Downtime: No business can afford to be out of operation for long. Our highly efficient teams work fast to ensure our clients get back to full throttle as close to immediately as possible.",

      "Flexible scheduling: It can be difficult for a business to find the right time to make the move. We work with our clients on a schedule that matches when they can, not when we want.",

      "Straightforward Pricing: No hidden charges, no unexpected additions."
    ]
  },

  related: [2, 3, 4],
},
 "commercial-moves": {
  h: "Seamless & Stress-Free Commercial Moves",

  intro:
    "Relocating your business? From offices and retail spaces to warehouses and restaurants, TPC Movers ensures a smooth, efficient, and hassle-free transition—locally or internationally.",

  aboutTitle: "Seamless & Efficient Business Relocation with TPC Movers",

  about: [
    "Relocating a business, whether a small workshop or a large showroom, requires careful planning, expertise, and efficiency to minimize downtime and ensure a smooth transition. At TPC Movers, we specialize in national and international commercial moves, aligning our logistics knowledge, resources, and industry expertise to accommodate your unique business needs.",

    "Whether you're moving a shop, office, restaurant, warehouse, exhibition, or even a kindergarten, our experienced team ensures a stress-free relocation with minimal disruption to your operations."
  ],

  whyTitle: "Comprehensive Commercial Moving Services",

  why: [
    "Decade of Expertise|With over 10 years of experience, we ensure seamless commercial relocations for all businesses.",
    "Reduced Downtime|Our team relocates businesses quickly and efficiently, minimizing disruptions for fast operations.",
    "Tailored Moving Plans|Every business is unique; we customize moving plans to fit your needs perfectly.",
    "Secure Transport|We use quality packing and expert techniques for safely transporting all equipment.",
    "Move Manager|A dedicated coordinator manages your move, ensuring seamless communication and ease.",
    "Global Moves|We manage local and global logistics for seamless commercial relocations."
  ],

  procTitle: "Our Commercial Moves Process",

  steps: [
    "Office Move|Office moves made easy, from packing to setup.",
    "Showroom Moves|Expert retail relocation for shops, showrooms, and merchandise.",
    "Hospitality Moves|Safe transport of equipment, furniture, and fragile items.",
    "Warehouse Move|Expert warehouse relocation with heavy lifting & logistics.",
    "Edu & Health|We move schools, clinics, furniture, and equipment."
  ],

  related: [3, 4, 5],
},
 "international-relocation": {
  h: "Hassle-Free International Relocation with TPC Movers",

  intro:
    "Moving abroad? Let us handle the logistics! From packing and customs clearance to secure shipping and delivery, we ensure a smooth transition anywhere in the world.",

  aboutTitle: "Seamless Global Moving Solutions with TPC Movers",

  about: [
    "Relocating internationally? Whether you're moving for work, family, or a fresh start, TPC Movers ensures a smooth and stress-free transition. We handle everything—from packing and customs clearance to shipping and delivery—so you can focus on settling into your new home.",
    "Moving across borders requires expert planning, compliance with international regulations, and careful handling of your belongings. With over 10 years of experience, our dedicated team and global network of trusted partners provide a reliable, hassle-free moving experience."
  ],

  whyTitle: "Why Choose TPC Movers for Your International Move?",

  why: [
    "Full Management|We handle everything—packing, shipping, customs, and delivery—for a seamless relocation.",
    "Dedicated Coordinator|A single point of contact guides you through each step of your move.",
    "Secure Packing|We use high-quality materials to protect fragile and valuable items during transit.",
    "Customs Support|Expert assistance with paperwork, import/export regulations, and compliance procedures.",
    "Global Network|Reliable shipping partners ensure safe and timely international transportation.",
    "Storage Solutions|Short- and long-term secure storage options available for your belongings."
  ],

  procTitle: "Our International Relocation Process",

  steps: [
    "Plan Setup|We assess needs, plan timelines, and ensure smooth moving.",
    "Safe Packing|Experts use premium materials to protect valuables in transit.",
    "Ship & Clear|We handle logistics, documentation, customs for smooth relocation.",
    "Secure Storage|Safe, secure storage solutions for short- or long-term needs.",
    "Move & Settle|We handle delivery, assembly unpacking for a smooth move."
  ],

  related: [4, 5, 6],
},
 storage: {
  h: "Safe & Secure Storage Solutions in Limassol",

  intro:
    "Need extra space? Our climate-controlled, secure storage units protect your belongings, whether for short-term or long-term storage.",

  aboutTitle: "Seamless Storage Services with TPC Movers",

  about: [
    "At TPC Movers, we offer secure, flexible, and hassle-free storage solutions tailored to meet your needs. Whether you require short-term storage during a move or long-term solutions for household or business items, our climate-controlled facilities in Limassol ensure maximum protection for your belongings. With 24/7 surveillance, advanced security systems, and controlled access, you can trust that your possessions are stored in a safe and monitored environment.",
    "Our team of experts handles packing, transportation, and storage, making the process completely stress-free. From furniture and personal belongings to office equipment, archives, and delicate valuables, we provide customized storage solutions for every requirement."
  ],

  whyTitle: "Why Choose TPC Movers for Storage Services?",

  why: [
    "Secure Storage|24/7 surveillance, climate control, and high-security facilities for maximum protection.",
    "Flexible Options|Short-term or long-term storage solutions tailored to your unique needs.",
    "Professional Handling|Expert packing and transportation ensure safe storage of your belongings.",
    "Easy Access|Convenient retrieval and delivery options for hassle-free storage management.",
    "Affordable Pricing|Cost-effective storage plans with no hidden fees or extra charges.",
    "Customized Solutions|Storage for furniture, documents, valuables, and business inventory of any size."
  ],

  procTitle: "Our Simple Storage Services Process",

  steps: [
    "Request Quote|Get a free estimate tailored to your storage needs.",
    "Pack Items|Our experts pack and prepare your belongings for storage.",
    "Secure Transport|We safely transport your items to our storage facility.",
    "Safe Storage|Your belongings are stored securely in a climate-controlled unit.",
    "Easy Retrieval|Access your items anytime with flexible pickup and delivery."
  ],

  extra: {
    title: "The key features of our professional storage service",

    items: [
      "Secure|All of our storage facilities are locked securely and access is only granted to our clients.",
      "Safe|CCTV surveilled, our storage spaces are fire and flood proof, ensuring maximum protection against damage during unexpected events.",
      "Controlled Environment|Possessions are stored in controlled environments, protecting them from either overly humid or dry conditions.",
      "Insured Contents|Our facilities are insured, providing your possessions with our insurance policy benefit, just in case."
    ]
  },

  related: [4, 5, 7],
},
  packing: {
    h: "Stress-Free Packing & Quality Supplies for a Safe Move",
    intro:
      "Protect your belongings with expert packing services and durable moving materials.",
    aboutTitle: "Professional Packing for a Stress-Free Move",
    about: [
      "At TPC Movers, we understand that packing is one of the most crucial aspects of any move. Whether you're relocating your home, office, or valuable items, our expert packing services ensure that your belongings are protected throughout the journey. Our high-quality packing materials and trained professionals guarantee the safety of everything from delicate glassware to heavy furniture.",
      "We offer customizable packing solutions, allowing you to choose the level of assistance you need. Whether you want full packing, fragile-only packing, or crating for artwork and antiques, we provide tailored solutions that fit your requirements.",
    ],
    whyTitle: "Why Choose TPC Movers for Packing Services?",
    why: [
      "Expert Handling|Our trained professionals use the best techniques to ensure your items are packed securely.",
      "Premium Materials|We use high-quality packing materials designed to protect your belongings during transit.",
      "Custom Solutions|Choose from full packing, partial packing, or fragile-item packing based on your needs.",
      "Specialized Protection|Delicate items like artwork, glassware, and furniture are packed with specialized cushioning.",
      "Efficient Process|Our team ensures a smooth and organized packing experience, saving you time and stress.",
      "Packing Supplies|We provide packing boxes, bubble wrap, paper, tape, and other materials for those who prefer self-packing.",
    ],
    procTitle: "Our Packing Services & Supplies Process",
    steps: [
      "Select Service|Choose full packing, partial packing, or supplies.",
      "Expert Packing|Our professionals pack items with precision and care.",
      "Fragile Safety|Special protection ensures delicate items remain undamaged.",
      "Safe Transport|Securely loaded items reach their destination safely.",
      "Easy Unpack|We help unpack, organize, and arrange items at your location.",
    ],
    related: [0, 1, 8],
  },
  "local-transport": {
    h: "Fast & Reliable Small Transport in Cyprus",
    intro:
      "Swift, secure, and hassle-free delivery for your small moving needs!",
    aboutTitle: "Reliable & Affordable Small Transport Solutions",
    about: [
      "At TPC Movers, we understand that not every move requires a full-scale relocation service. Whether you need to transport a single item, relocate a small apartment, or move office essentials, our local small transport solutions provide a hassle-free and budget-friendly option. With a team of skilled professionals and a well-maintained fleet, we ensure your belongings are handled with care and delivered on time.",
      "Our commitment to transparency and customer satisfaction sets us apart. With real-time tracking, no hidden fees, and flexible scheduling, you can trust us to deliver a smooth and efficient transport experience. No matter the size of your move, we offer tailored solutions to fit your needs, ensuring that your items arrive safely and securely at their destination.",
    ],
    whyTitle: "Why Choose TPC Movers for Small Transport?",
    why: [
      "Flexible Service|Choose same-day or scheduled transport with flexible pickup & delivery options.",
      "Safe Handling|Your items are packed securely and handled with care during transit.",
      "Door Service|Enjoy hassle-free pickup and delivery right at your preferred location.",
      "Affordable Rates|Cost-effective transport solutions designed for small moves & urgent deliveries.",
      "Versatile Moves|Move small furniture, appliances, office equipment, and personal belongings effortlessly.",
      "Reliable Tracking|Trust our experienced movers to transport your items safely & efficiently.",
    ],
    procTitle: "Our Local Small Transport Services Process",
    steps: [
      "Choose Service|Choose full moving help or transport-only service.",
      "Book Online|Get an instant quote & schedule your pickup.",
      "Move Safely|Our professional movers collect & transport your items.",
      "Deliver & Unload|We ensure safe arrival at your chosen location.",
      "Unload & Assist|Need help unloading? Our team can assist upon arrival.",
    ],
    extra: {
      title: "What Can We Transport?",
      items: [
        "Furniture & Appliances|Safe transport of small furniture, home essentials, and electronics.",
        "Parcels & Packages|Fast delivery of parcels, boxes, and personal shipments.",
        "Tools & Equipment|Secure handling of workshop tools, construction materials, and machinery.",
        "Fragile & Special Items|Careful transport of artwork, antiques, musical instruments, and collectibles.",
      ],
    },
    list: {
      title: "Unrivalled Man & Van Service Guarantee",
      intro:
        "We guarantee the highest quality of man and van services that you could ever ask for. With our dedicated team, we’ll ensure your move is as smooth and stress-free as possible. Whether you need something moved across Limassol or further afield, our experienced drivers will take the utmost care in getting your items safely from A to B. We also promise outstanding customer service so any questions or queries are addressed immediately with knowledgeable answers.",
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
      "Help To Get Help With Small Moves?|You can book Man & Van services online for assistance with local small transport needs. Professional movers and vans are available to help with packing, loading, unloading and transportation of belongings. The service provider will handle all aspects of the move for you.",
      "Why To Hire A Small Moves Service?|A small moves service is an affordable way to move a few items without booking a full relocation. Our movers and vans handle pickup, safe transport and delivery, saving you time and effort.",
    ],
    related: [1, 2, 3],
  },
  "vehicle-transport": {
    h: "Reliable Global Vehicle Shipping – Safe, Fast & Hassle-Free",
    intro:
      "Moving a vehicle across borders? TPC Movers provides secure, efficient, and affordable worldwide vehicle transport. Whether it's a car, motorcycle, boat, or RV, we ensure a smooth and stress-free shipping experience.",
    aboutTitle: "Secure & Reliable Worldwide Vehicle Shipping",
    about: [
      "Shipping your vehicle internationally requires a trusted partner who ensures safety, efficiency, and compliance at every step. At TPC Movers, we specialize in secure and hassle-free global vehicle transport, providing seamless shipping solutions for individuals and businesses. Whether you're moving overseas, buying a vehicle abroad, or need commercial fleet relocation, our comprehensive logistics network and expert handling guarantee a smooth experience from pickup to delivery.",
      "With our advanced shipping options, including containerized transport, Roll-on/Roll-off (RoRo), and air freight, your vehicle is securely transported across borders with the highest safety standards. We manage customs clearance, documentation, and insurance coverage, so you can have complete peace of mind. From luxury cars and motorcycles to boats, caravans, and specialized vehicles, TPC Movers ensures timely and cost-effective delivery worldwide.",
    ],
    whyTitle: "Why Choose TPC Movers for Vehicle Transport?",
    why: [
      "Worldwide Coverage|We safely ship vehicles to and from nearly any country worldwide with reliable service.",
      "Safe & Secure|Advanced loading techniques & secure transport ensure your vehicle's safety.",
      "Flexible Options|Choose from different shipping methods based on your needs & budget.",
      "Customs Assistance|We handle documentation, clearance, and compliance for a stress-free process.",
      "Door Service|We handle everything from pickup to final delivery, ensuring a smooth and stress-free move.",
      "Expert Movers|Years of expertise in vehicle shipping for a smooth, reliable process.",
    ],
    extra: {
      title: "What We Transport",
      items: [
        "Cars & SUVs|We safely transport all vehicle types, from luxury cars to family vehicles, with expert care.",
        "Motorcycles|Fast delivery of parcels, boxes, and personal shipments.",
        "Classic & Exotic Cars|Specialized care for vintage, sports, and high-value vehicles.",
        "Caravans & RVs|We handle recreational vehicles, fast-food trucks, and mobile homes.",
      ],
    },
    procTitle: "Our Local Small Transport Services Process",
    steps: [
      "Get Quote|Share vehicle details, destination, and shipping preference.",
      "Pick & Prep|We securely pick up and prepare your vehicle.",
      "Safe Transport|Your vehicle is safely transported via sea, air, or land routes.",
      "Clear Customs|We manage customs paperwork for a seamless process.",
      "Final Delivery|Your vehicle arrives, ready for pickup or delivery.",
    ],
    list: {
      title: "TPC Movers can offer",
      intro:
        "Door-to-door vehicle shipping and transport services - meaning that all you have to do is schedule a time for your vehicle to be picked up, mark down your desired destination, give us the authorizations, and then arrive to reacquire your delivered vehicle from the destination point. Or you can select different segments as needed:",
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
    "Moving involves more than just transporting boxes-it requires expert handling of installations, repairs, and specialty services. ",

  aboutTitle: "Expert Support for a Smooth Moving Experience",

  about: [
    "Moving involves more than just transporting boxes—it requires expert handling of installations, repairs, and specialty services. At TPC Movers, we provide access to trusted third-party professionals who ensure every aspect of your move is seamless and stress-free. Whether you need furniture assembly, appliance installation, or home renovations, our handyman and specialist services have you covered.",
    "From custom crating for fragile items to painting, renovation, and last-minute repairs, our specialists are here to help. We work only with certified professionals who meet strict quality standards, ensuring reliable, efficient, and safe services. With TPC Movers, you don’t have to juggle multiple service providers—we coordinate everything for you, giving you peace of mind while you settle into your new space."
  ],

  whyTitle: "Why Choose TPC Movers for Handyman & Specialist Services?",

  why: [
    "Trusted Professionals|Our technicians are licensed, fully insured, and background-checked to ensure safety and reliability.",
    "Comprehensive Solutions|Furniture assembly, crating, plumbing, electrical work, and home repair services.",
    "Seamless Coordination|We coordinate and oversee third-party services, ensuring a smooth and hassle-free experience.",
    "Reliable & Efficient|We deliver high-quality work efficiently, meeting deadlines and staying within your budget.",
    "Guaranteed Satisfaction|Customer-focused services tailored to your unique moving and specialty requirements.",
    "Fast & Efficient|Fast and reliable service delivery for both urgent requests and scheduled tasks."
  ],

  procTitle: "Our Handyman & Specialist Services Process",

  steps: [
    "Request Service|Tell us what you need, and we'll handle the rest.",
    "Expert Matching|We connect you with the best professionals for your job.",
    "Swift Move|Our specialists complete the required tasks quickly and professionally.",
    "Assured Quality|We ensure every service meets high industry standards.",
    "Effortless Move|Stress-free moving with seamless, hassle-free services."
  ],

  list: {
    title: "What Role Does A Third-Party Have?",

    intro:
      "We look for certain criteria in our third-party service providers to ensure reliable and professional assistance:",

    items: [
      "Strong customer service values",
      "Background checks on technicians",
      "Valid licensing",
      "Insurance",
      "ISO certification – this demonstrates the ability to provide products and services that meet customer and regulatory requirements."
    ]
  },

  extra: {
    title: "What Specialty Services Do Our Third-Party Providers Offer?",

    items: [
      "Handyman|Furniture assembly, custom crating, painting, renovation, and general repair services.",
      "Plumber|Appliance connections, sanitary installations, plumbing repairs, and unclogging pipes.",
      "Electrician|Electrical installations, socket and lighting repairs, appliance connections, and air conditioning services.",
      "Cleaners|House and office cleaning, window cleaning, upholstery cleaning, and carpet cleaning.",
      "Insurance|Goods in Transit and Storage insurance to protect your belongings during the moving process."
    ]
  },

  related: [3, 4, 5],
},
};
