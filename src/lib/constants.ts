import type { MeetingType } from "@/src/components/sections/appointment/AppointmentBookingProvider";

import type {
  MeetingType as ContactMeetingType,
} from "@/src/components/sections/contact/ContactBookingProvider";
export const WHY_HEAL_BY_NATURE = {
  title: "Why Homeopathic Clinic?",
  subtitle:
    "Discover the intersection of natural wisdom and medical precision.",

  features: [
    {
      id: 1,
      type: "holistic",
      title: "Holistic Approach",
      description:
        "We treat the individual, not just the symptoms, ensuring complete well-being.",
      linkText: "Explore",
      linkHref: "/treatments",
    },
    {
      id: 2,
      type: "natural",
      title: "100% Natural",
      description:
        "Botanical and mineral-based medicine with zero side effects.",
      linkText: "Explore",
      linkHref: "/treatments",
    },
    {
      id: 3,
      type: "doctors",
      title: "Expert Doctors",
      description:
        "Highly qualified practitioners with over a decade of clinical experience.",
      linkText: "Explore Treatment",
      linkHref: "/doctors",
    },
    {
      id: 4,
      type: "personalized",
      title: "Personalized Care",
      description:
        "Customized constitutional remedies tailored to your unique biology.",
      linkText: "Explore Treatment",
      linkHref: "/treatments",
    },
  ],
};

export const FOOTER = {
  description: "Experience personalized homeopathic treatment tailored to your genetic blueprint. We blend traditional wisdom with modern science to restore your body's natural balance.",
  tagline: "Homeopathic Clinic",
  copyright: "©2026 | Privacy Policies @homeopathicclinic",
};
export const CONTACT_APPOINTMENT = {
  title: "How would you like to meet?",

 meetingTypes: [
  {
    id: "video",
    title: "Video Consultation",
    description:
      "Speak with our specialist through a private video call.",
    type: "video",
  },
  {
    id: "voice",
    title: "Voice Consultation",
    description:
      "Speak directly with our specialist through a private voice call.",
    type: "voice",
  },
  {
    id: "clinic",
    title: "Clinic Visit",
    description:
      "Visit our clinic for an in-person consultation.",
    type: "clinic",
  },
] satisfies {
  id: ContactMeetingType;
  title: string;
  description: string;
  type: string;
}[],

  specialist: {
    name: "Dr. Elena Vane",
    qualification: "Botanical Medicine Specialist",
    experience: "15 years experience in Phytotherapy",
    image: "/images/doctors/doctor-1.png",
  },

  slots: [
    "09:00 AM",
    "11:45 AM",
    "02:30 PM",
    "7:50 PM",
    "8:35 PM",
    "9:14 PM" ,
    "10:47 PM"
  ],

  form: {
    namePlaceholder: "John Doe",
    emailPlaceholder: "john@example.com",
    concernsPlaceholder:
      "I have been experiencing persistent fatigue and would like to explore herbal remedies...",
  },
};
export const CONTACT_CONNECTION = {
  title: "How would you like to connect?",
  subtitle: "Choose your preferred consultation method. All platforms are fully encrypted and secure.",

  methods: [
    {
      id: "livekit",
      title: "LiveKit Video",
      description: "Direct browser-based video call.",
      type: "video",
    },
    {
      id: "zoom",
      title: "Zoom",
      description: "Professional conferencing.",
      type: "zoom",
    },
    {
      id: "google_meet",
      title: "Google Meet",
      description: "Direct browser access.",
      type: "video",
    },
    {
      id: "phone",
      title: "Voice Call",
      description: "Clear audio-only session.",
      type: "phone",
    },
  ],
};
// Main navigation links
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/treatments', label: 'Treatments' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/contact', label: 'Contact Us' },
];

// About Us dropdown links
export const ABOUT_DROPDOWN_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/about/founderprofile', label: 'Founder Profile' },
  { href: '/about/ourteam', label: 'Our Team' },
  { href: '/about/testinomials', label: 'Testinomials' },
  { href: '/about/blogs', label: 'Blogs' },
];
export const ABOUT_HOME = {
  title: "About Us",
  subtitle: "Healing Naturally. Caring Completely.",
  description: `At Homeopathic Clinic, we are dedicated to transforming lives through the power of natural healing and personalized homeopathic care. We believe every individual is unique, which is why our treatments focus on addressing the underlying causes of illness rather than simply managing symptoms. By blending the wisdom of traditional homeopathy with modern medical understanding, we deliver safe, non-invasive, and holistic healthcare solutions tailored to each patient's needs. Our mission is to help individuals and families achieve lasting wellness, restore balance, and enjoy a healthier future through compassionate care and clinical excellence.`,
  stats: {
    years: "25+",
    label: "Years of Clinical Excellence in The Natural Medicine",
  },
  ctaText: "Online Consultation",
  ctaLink: "/online-consultation",
};
export const TESTIMONIALS = {
  title: "What Our Client Says",
  subtitle: "Personalized homeopathic treatments designed to restore health naturally.",
  testimonials: [
    {
      id: 1,
      name: "Saeed Al Maktoum",
      role: "Villa Owner, Jumeirah",
      rating: 5,
      content:
        "Oasis Elite transformed our backyard into a stunning resort-style oasis. Their attention to detail in the pool and pergola construction was impeccable.",
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      role: "Director, InvestGlobal",
      rating: 5,
      content:
        "The commercial landscaping they provided for our corporate HQ has significantly improved our brand image and employee wellbeing. Truly professional.",
    },
  ],
};
export const CONSULTATION = {
  title: "Get Online Consultation",
  form: {
    nameLabel: "YOUR NAME",
    namePlaceholder: "Full Name",
    emailLabel: "EMAIL ADDRESS",
    emailPlaceholder: "email@domain.com",
    treatmentLabel: "Treatment",
    treatmentPlaceholder: "Hair Fall",
    messageLabel: "MESSAGE",
    messagePlaceholder: "How can we help you?",
    buttonText: "Send Inquiry",
  },
  info: {
    title: "Reach Us Now",
    description: "Visit our design studio or reach out via our digital channels for immediate support.",
    address: {
      label: "Dubai Office",
      details: "Business Bay, Citadel Tower, UAE",
    },
    phone: {
      label: "Phone",
      numbers: ["+971 4 000 0000", "+971 50 000 0000"],
    },
    email: {
      label: "Email",
      address: "hello@homeopathicclinic.com",
    },
    whatsapp: {
      label: "WhatsApp",
      number: "+971 50 000 0000",
    },
  },
};
export const TREATMENTS_SECTION = {
  title: "Complete Treatment Solutions",
  subtitle: "Personalized homeopathic treatments designed to restore health naturally.",
  treatments: [
    {
      id: 1,
      title: "Diabetes",
      description: "Holistic diabetes treatment for the lasting wellness.",
      image: "/images/Home/Treatments/Diabates-Img.png",
      link: "/treatments/diabetes",
      ctaText: "Learn More",
    },
    {
      id: 2,
      title: "Blood Pressure",
      description: "Managing blood pressure through natural healing.",
      image: "/images/Home/Treatments/BloodPressure-Img.png",
      link: "/treatments/blood-pressure",
      ctaText: "Learn More",
    },
    {
      id: 3,
      title: "Skin Diseases",
      description: "Safe homeopathic treatment for skin conditions.",
      image: "/images/Home/Treatments/SkinDiseases-Img.png",
      link: "/treatments/skin-diseases",
      ctaText: "Learn More",
    },
    {
      id: 4,
      title: "Psoriasis",
      description: "Personalized care for the healthier psoriasis management.",
      image: "/images/Home/Treatments/Psoriasis-Img.png",
      link: "/treatments/psoriasis",
      ctaText: "Learn More",
    },
    {
      id: 5,
      title: "Hair Fall",
      description: "Natural solutions for stronger, healthier hair growth.",
      image: "/images/Home/Treatments/HairFall-Img.png",
      link: "/treatments/hair-fall",
      ctaText: "Learn More",
    },
    {
      id: 6,
      title: "Migraine",
      description: "Managing migraines through natural homeopathic treatment.",
      image: "/images/Home/Treatments/Migraine-Img.png",
      link: "/treatments/migraine",
      ctaText: "Learn More",
    },
  ],
  exploreAllText: "Explore All Treatments",
  exploreAllLink: "/treatments",
};
export const ABOUT_TRUSTED_CARE = {
  title: "About Us",
  subtitle: "Trusted Care.",
  subtitleHighlight: "Natural Results.",
  description:
    "At Heel By Nature, we believe true healing begins by treating the root cause, not just the symptoms. Through personalized homeopathic care and a holistic approach, we provide safe, natural, and effective treatment plans tailored to every individual. Our mission is to help patients restore balance, achieve lasting wellness, and enjoy healthier lives with compassionate care and clinical excellence.",
  stats: [
    { label: "Our Experience", value: "10+ Years" },
    { label: "Satisfaction Rate", value: "95%" },
  ],
  ctaText: "Online Consultation",
  ctaLink: "/online-consultation",
};

export const ABOUT_MISSION_VISION = {
  mission: {
    title: "Our Mission",
    description:
      "To restore the inherent vitality of our community by integrating clinical diagnostic precision with the restorative power of earth's natural pharmacopeia.",
  },
  vision: {
    title: "Our Vision",
    description:
      "A world where the first line of defense is a harmonious lifestyle, and where clinics are sanctuaries of education, empowerment, and natural clinical excellence.",
  },
};
export const DOCTORS_SECTION = {
  title: "Meet Our Specialists",
  subtitle:
    "Personalized homeopathic treatments designed to restore health naturally.",
  doctors: [
    {
      id: 1,
      name: "Micol Efigenio",
      qualification: "MD (HOM)",
      description:
        "Certified with 8 years of experience. Passionate about natural healing.",
      image: "/images/doctors/doctor-1.png",
    },
    {
      id: 2,
      name: "Irma Winnifred",
      qualification: "MD, GOLD MEDALIST",
      description:
        "Certified with 9 years of experience. Dedicated to patient-centered care.",
      image: "/images/doctors/doctor-2.png",
    },
    {
      id: 3,
      name: "Mnason Prabhakar",
      qualification: "DHM, CLINICAL EXPERT",
      description:
        "Experienced practitioner focused on holistic and personalized treatment.",
      image: "/images/doctors/doctor-3.png",
    },
    {
      id: 4,
      name: "Mnason Prabhakar",
      qualification: "DHM, CLINICAL EXPERT",
      description:
        "Experienced practitioner focused on holistic and personalized treatment.",
      image: "/images/doctors/doctor-3.png",
    },
    {
      id: 5,
      name: "Micol Efigenio",
      qualification: "MD (HOM)",
      description:
        "Certified with 8 years of experience. Passionate about natural healing.",
      image: "/images/doctors/doctor-1.png",
    },
    {
      id: 6,
      name: "Irma Winnifred",
      qualification: "MD, GOLD MEDALIST",
      description:
        "Certified with 9 years of experience. Dedicated to patient-centered care.",
      image: "/images/doctors/doctor-2.png",
    },
    {
      id: 7,
      name: "Irma Winnifred",
      qualification: "MD, GOLD MEDALIST",
      description:
        "Certified with 9 years of experience. Dedicated to patient-centered care.",
      image: "/images/doctors/doctor-2.png",
    },
    {
      id: 8,
      name: "Mnason Prabhakar",
      qualification: "DHM, CLINICAL EXPERT",
      description:
        "Experienced practitioner focused on holistic and personalized treatment.",
      image: "/images/doctors/doctor-3.png",
    },
    {
      id: 9,
      name: "Micol Efigenio",
      qualification: "MD (HOM)",
      description:
        "Certified with 8 years of experience. Passionate about natural healing.",
      image: "/images/doctors/doctor-1.png",
    },
  ],
};

export const PHARMACIES_SECTION = {
  title: "Our Trusted Pharmacies",
  subtitle:
    "Browse a trusted network of quality homeopathic pharmacies to support your healing journey.",
  pharmacies: [
    {
      id: 1,
      name: "Al-Shifa Homeopathic",
      description:
        "Trusted homeopathic medicines for complete wellness.",
      image: "/images/pharmacies/al-shifa.jpg",
    },
    {
      id: 2,
      name: "Hamdard Pharmacy",
      description:
        "Providing quality homeopathic solutions with trust and experience.",
      image: "/images/pharmacies/hamdard.jpg",
    },
    {
      id: 3,
      name: "Nature Cure",
      description:
        "Authentic natural medicines focused on safe healing.",
      image: "/images/pharmacies/nature-cure.jpg",
    },
    {
      id: 4,
      name: "Hamdard Pharmacy",
      description:
        "Providing quality homeopathic solutions with trust and experience.",
      image: "/images/pharmacies/hamdard.jpg",
    },
    {
      id: 5,
      name: "Nature Cure",
      description:
        "Authentic natural medicines focused on safe healing.",
      image: "/images/pharmacies/nature-cure.jpg",
    },
    {
      id: 6,
      name: "Al-Shifa Homeopathic",
      description:
        "Trusted homeopathic medicines for complete wellness.",
      image: "/images/pharmacies/al-shifa.jpg",
    },
  ],
};
export const ONLINE_CONSULTATION = {
  title: "Online Consultation",
  subtitle: "Professional care from the comfort of your home",
  description:
    "Connect with our homeopathic specialists online through a secure and convenient consultation. Choose your preferred platform and speak with your doctor from wherever you are.",

  methods: [
    {
      id: "livekit",
      title: "LiveKit Video",
      description: "Direct browser-based video consultation.",
      type: "video",
    },
    {
      id: "zoom",
      title: "Zoom",
      description: "Professional video conferencing.",
      type: "video",
    },
    {
      id: "google_meet",
      title: "Google Meet",
      description: "Simple and convenient video consultation.",
      type: "video",
    },
  ],
};

export const APPOINTMENT_BOOKING: {
  title: string;
  meetingTypes: {
    id: MeetingType;
    title: string;
    description: string;
    type: string;
  }[];
  slots: string[];
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    concernsPlaceholder: string;
  };
} = {
  title: "How would you like to meet?",

  meetingTypes: [
    {
      id: "video",
      title: "Video Consultation",
      description:
        "Speak with our specialist through a private online video consultation.",
      type: "video",
    },
    {
      id: "clinic",
      title: "Clinic Visit",
      description:
        "Visit our clinic for a personalized in-person consultation.",
      type: "clinic",
    },
  ],

  slots: [
    "09:00 AM",
    "11:45 AM",
    "02:30 PM",
    "07:50 PM",
    "08:35 PM",
    "09:14 PM",
    "10:47 PM",
  ],

  form: {
    namePlaceholder: "John Doe",
    emailPlaceholder: "john@example.com",
    concernsPlaceholder:
      "Briefly describe your health concerns so our specialist can better understand your needs...",
  },
};

export const CONTACT_INFO = {
  location: {
    label: "Dubai Office",
    details: "Business Bay, Citadel Tower, UAE",
  },

  whatsapp: {
    label: "WhatsApp",
    details: "+971 50 000 0000",
  },

  email: {
    label: "Email",
    details: "hello@homeopathicclinic.com",
  },
};

export const EMERGENCY_CONTACT = {
  title: "Emergency Contact",
  subtitle: "We're here when you need us",
  description:
    "If you need urgent assistance, please contact our clinic directly by phone or WhatsApp.",

  phone: {
    label: "Call Us",
    number: "+971500000000",
    display: "+971 50 000 0000",
  },

  whatsapp: {
    label: "WhatsApp",
    number: "971500000000",
    display: "+971 50 000 0000",
  },
};
export const BLOGS_SECTION = {
  title: "Our Latest Blogs",
  subtitle: "Explore Our Latest Insights",
  description:
    "Discover expert insights, practical strategies, and fresh ideas to help you grow, create, and stay ahead in a fast-changing digital world.",
  featuredTitle: "Insights That Inspire. Ideas That Move You.",
  featuredDescription:
    "Discover expert insights, practical strategies, and fresh ideas to help you grow",
  blogs: [
    {
      id: 1,
      title: "Ultimate Guide to Solo Travel: Tips and Tricks for Adventurer",
      author: "Emily Foster",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-1.jpg",
      category: "Travel",
      slug: "ultimate-guide-to-solo-travel",
    },
    {
      id: 2,
      title: "A Food Lover's Journey: Top Culinary Destinations World",
      author: "Liam Taylor",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-2.jpg",
      category: "Food",
      slug: "food-lovers-journey",
    },
    {
      id: 3,
      title: "Adventure Awaits: The Best National Parks to Visit in 2025",
      author: "Clara Wilson",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-3.jpg",
      category: "Adventure",
      slug: "best-national-parks-2025",
    },
    {
      id: 4,
      title: "Island Escapes: The Most Beautiful Islands to Visit in 2025",
      author: "Sophia Turner",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-4.jpg",
      category: "Travel",
      slug: "beautiful-islands-2025",
    },
    {
      id: 5,
      title: "Cultural Journeys: Exploring the Rich Heritage of Asia",
      author: "Ethan Walker",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-5.jpg",
      category: "Culture",
      slug: "cultural-journeys-asia",
    },
    {
      id: 6,
      title: "Luxury on a Budget: Affordable High-End Travel Experiences",
      author: "Laura Martinez",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-6.jpg",
      category: "Luxury",
      slug: "luxury-on-budget",
    },
    {
      id: 7,
      title: "Adventure Awaits: The Best National Parks to Visit in 2025",
      author: "Clara Wilson",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-7.jpg",
      category: "Adventure",
      slug: "best-national-parks-2025-2",
    },
    {
      id: 8,
      title: "Ultimate Guide to Solo Travel: Tips and Tricks for Adventurer",
      author: "Emily Foster",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-8.jpg",
      category: "Travel",
      slug: "ultimate-guide-solo-travel-2",
    },
    {
      id: 9,
      title: "A Food Lover's Journey: Top Culinary Destinations World",
      author: "Liam Taylor",
      date: "Nov 29, 2024",
      image: "/images/blogs/blog-9.jpg",
      category: "Food",
      slug: "food-lovers-journey-2",
    },
  ],
};