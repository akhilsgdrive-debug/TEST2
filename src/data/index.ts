import {
  Palette,
  Video,
  Smartphone,
  FileText,
  Box,
  Calendar,
  Clapperboard,
  Printer
} from 'lucide-react';

export const personalInfo = {
  name: "Akhil Alladi",
  title: "Senior Graphic Designer | Branding Specialist | Motion Artist",
  location: "Hyderabad, India",
  email: "akhilalladi@gmail.com",
  phone: "+91 9676952373",
  linkedin: "https://www.linkedin.com/in/akhil-alladi",
  behance: "https://www.behance.net/akhil_alladi",
  resumeUrl: "/akhil-alladi-portfolio/resume.pdf"
};

export const stats = [
  { label: "Years Experience", value: "4+" },
  { label: "Designs Delivered", value: "100+" },
  { label: "Branding Projects", value: "20+" },
  { label: "Industries Served", value: "3" }
];

export const services = [
  {
    title: "Brand Identity Design",
    description: "Creating comprehensive visual systems that tell your brand's unique story and resonate with your audience.",
    icon: Palette
  },
  {
    title: "Motion Graphics",
    description: "Bringing static designs to life through cinematic animation, show stings, and promotional videos.",
    icon: Video
  },
  {
    title: "Social Media Creatives",
    description: "Engaging digital content optimized for performance across all major social platforms.",
    icon: Smartphone
  },
  {
    title: "Corporate Brochures",
    description: "Professional, high-impact print and digital collateral that effectively communicates business value.",
    icon: FileText
  },
  {
    title: "Product Branding",
    description: "Strategic packaging and visual identity for products that stand out on the shelf and in the digital marketplace.",
    icon: Box
  },
  {
    title: "Event Branding",
    description: "Full-scale visual experiences for corporate events, global summits, and exhibitions.",
    icon: Calendar
  },
  {
    title: "Video Editing",
    description: "Professional post-production, corporate films, and promotional advertisements.",
    icon: Clapperboard
  },
  {
    title: "Print Design",
    description: "Precision-crafted designs for outdoor advertising, large format prints, and marketing materials.",
    icon: Printer
  }
];

export const projects = [
  {
    slug: "solar-branding-campaign",
    title: "Indosol Solar Branding",
    category: "Branding",
    thumbnail: "https://images.unsplash.com/photo-1509391366360-fe5bb6058826?auto=format&fit=crop&q=80&w=800",
    description: "Full-scale corporate identity and marketing strategy for a leading solar energy company.",
    tools: ["Photoshop", "Illustrator", "Premiere Pro"],
    details: {
      objective: "To establish a modern, trust-evoking brand identity for Indosol Solar that resonates with global stakeholders.",
      challenge: "The renewable energy sector is highly competitive; the brand needed to look both innovative and established while maintaining clarity across diverse applications.",
      solution: "Developed a cohesive visual system using a bold blue and green palette, representing energy and sustainability. Created comprehensive branding guidelines and marketing collateral.",
      outcome: "Successfully launched the new identity across all corporate films, brochures, and global event materials, resulting in increased brand recognition."
    }
  },
  {
    slug: "tv-graphics-package",
    title: "BIG TV On-Air Graphics",
    category: "Motion Graphics",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    description: "Dynamic news and election campaign graphics package for a regional television network.",
    tools: ["After Effects", "Viz Artist", "Photoshop"],
    details: {
      objective: "Design a comprehensive on-air graphics system for news broadcasts and election coverage.",
      challenge: "Real-time data integration with VizRT required high-performance assets that didn't compromise on visual quality.",
      solution: "Created a modular graphics kit including show stings, lower thirds, and interactive election maps using Viz Artist and After Effects.",
      outcome: "Elevated the channel's production value, resulting in higher viewer engagement during peak election cycles."
    }
  },
  {
    slug: "corporate-profile-brochure",
    title: "Indira TV Marketing Collateral",
    category: "Print Design",
    thumbnail: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800",
    description: "Premium large-format advertising and marketing collateral for a broadcasting giant.",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    details: {
      objective: "Create high-impact marketing materials for large-format outdoor advertising and corporate presentations.",
      challenge: "Translating dynamic motion graphics into static print media while maintaining the brand's energetic feel.",
      solution: "Designed a series of large-format ads and a premium corporate profile brochure that utilized high-resolution imagery and minimalist layouts.",
      outcome: "Improved brand visibility across major cities and provided the sales team with professional tools for high-level meetings."
    }
  },
  {
    slug: "product-branding-system",
    title: "Indosol Product Branding",
    category: "Branding",
    thumbnail: "https://images.unsplash.com/photo-1558444479-c86e10556382?auto=format&fit=crop&q=80&w=800",
    description: "Comprehensive branding system for new renewable energy products.",
    tools: ["Illustrator", "Dimension", "Photoshop"],
    details: {
      objective: "Develop a unique visual identity for Indosol's latest line of solar products.",
      challenge: "The products needed to be easily identifiable within the existing corporate brand architecture while having their own character.",
      solution: "Implemented a secondary color system and icon set that distinguishes different product lines while adhering to core brand values.",
      outcome: "Streamlined the product catalog and enhanced the user's ability to navigate the company's complex offerings."
    }
  },
  {
    slug: "motion-graphics-explainer",
    title: "Election Campaign Visuals",
    category: "Motion Graphics",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800",
    description: "Freelance motion graphics work for political campaign advertisements and explainers.",
    tools: ["After Effects", "Illustrator", "Premiere Pro"],
    details: {
      objective: "Create engaging promotional videos for political campaigns within extremely tight deadlines.",
      challenge: "Complex political messages needed to be simplified into digestible, visually compelling 30-second clips.",
      solution: "Utilized character animation and dynamic typography to highlight key campaign promises and achievements.",
      outcome: "Campaign videos achieved over 1M+ views across social media platforms, significantly boosting candidate visibility."
    }
  },
  {
    slug: "outdoor-advertising-campaign",
    title: "Broadcasting Giant Campaign",
    category: "Outdoor Advertising",
    thumbnail: "https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?auto=format&fit=crop&q=80&w=800",
    description: "Large-scale billboard and outdoor marketing campaign for television show launches.",
    tools: ["Photoshop", "Illustrator"],
    details: {
      objective: "Drive viewership for new show launches through high-visibility outdoor advertising.",
      challenge: "Creating designs that are legible and impactful at high speeds and from great distances.",
      solution: "Focused on high-contrast color palettes and oversized typography to ensure the message was clear and immediate.",
      outcome: "Recorded a 25% increase in viewership for premiered shows compared to previous seasons without outdoor support."
    }
  }
];

export const experience = [
  {
    company: "Indosol Solar Pvt. Ltd.",
    role: "Graphic Designer",
    duration: "Nov 2024 – Present",
    description: "Leading corporate branding, motion graphics, and marketing creatives for the solar energy sector. Responsible for global event branding and rebranding initiatives.",
    skills: ["Corporate Branding", "Motion Graphics", "Solar Marketing", "Event Branding"]
  },
  {
    company: "Indira Television Limited",
    role: "Graphic Designer",
    duration: "Feb 2024 – Oct 2024",
    description: "Developed motion graphics standards and branding campaigns. Created packaging designs and large-format advertising for broadcasting media.",
    skills: ["Packaging Design", "Branding Campaigns", "Motion Graphics Standards", "Visual Communication"]
  },
  {
    company: "BIG TV / Pravasa Media LLP",
    role: "Graphic Designer",
    duration: "Mar 2022 – Aug 2023",
    description: "Specialized in on-air graphics, news graphics, and election campaign visuals using VizRT and After Effects.",
    skills: ["On-air Graphics", "VizRT", "Television Branding", "News Graphics"]
  },
  {
    company: "Freelance Motion Artist",
    role: "Motion Graphics Artist",
    duration: "Aug 2023 – Jan 2024",
    description: "Executed high-impact political campaign advertisements, promotional videos, and premium presentation designs.",
    skills: ["Campaign Branding", "Video Production", "Motion Graphics", "Storytelling"]
  }
];

export const testimonials = [
  {
    name: "Marketing Director",
    company: "Indosol Solar",
    text: "Akhil transformed our corporate branding and elevated our visual identity. His ability to translate complex energy concepts into stunning visuals is remarkable."
  },
  {
    name: "Creative Head",
    company: "Indira Television",
    text: "His motion graphics work consistently exceeded expectations. Akhil brings a level of professionalism and creativity that is hard to find."
  },
  {
    name: "Campaign Manager",
    company: "Pravasa Media",
    text: "Delivered high-quality creatives within tight deadlines. His news graphics and election campaign packages were instrumental to our broadcast success."
  }
];

export const education = [
  {
    institution: "Arena Animation",
    degree: "AAIP Program",
    duration: "2017 – 2020"
  },
  {
    institution: "SR Junior College, Karimnagar",
    degree: "Intermediate (MPC)",
    duration: "2012 – 2014"
  }
];

export const companies = [
  { name: "Indosol Solar", logo: "/logos/indosol.png" },
  { name: "Indira Television", logo: "/logos/indira.png" },
  { name: "BIG TV", logo: "/logos/bigtv.png" },
  { name: "Pravasa Media", logo: "/logos/pravasa.png" }
];

export const behanceProjects = [
  {
    title: "Brand Identity - Indosol",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2ea2f1e333e4?auto=format&fit=crop&q=80&w=400",
    url: "https://www.behance.net/akhil_alladi"
  },
  {
    title: "News Graphics Package",
    thumbnail: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80&w=400",
    url: "https://www.behance.net/akhil_alladi"
  },
  {
    title: "Motion Showreel",
    thumbnail: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=400",
    url: "https://www.behance.net/akhil_alladi"
  }
];
