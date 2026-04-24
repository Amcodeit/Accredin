// Centralized content data for the Accredian Enterprise landing page
// All text, labels, and structured content defined here for easy maintenance

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const heroData = {
  heading: {
    line1: "Next-Gen",
    highlight1: "Expertise",
    line2: "For Your",
    highlight2: "Enterprise",
  },
  subheading: "Cultivate high-performance teams through expert learning.",
  features: [
    "Tailored Solutions",
    "Industry Insights",
    "Expert Guidance",
  ],
  cta: "Enquire Now",
};

export const statsData = {
  heading: "Our Track Record",
  items: [
    {
      number: 10000,
      suffix: "+",
      display: "10K+",
      label: "Professionals trained for exceptional career success",
    },
    {
      number: 200,
      suffix: "+",
      display: "200+",
      label: "Sessions delivered with unmatched learning excellence",
    },
    {
      number: 5000,
      suffix: "+",
      display: "5K+",
      label: "Active learners engaged in dynamic courses",
    },
  ],
};

export const clientsData = {
  heading: "Our Proven",
  highlight: "Partnerships",
  logos: [
    "Reliance Industries",
    "HCL",
    "IBM",
    "CRIF",
    "ADP",
    "BAYER",
  ],
};

export const edgeData = {
  heading: "The Accredian",
  highlight: "Edge",
  items: [
    {
      icon: "guidance",
      title: "Expert Guidance",
      description: "Learn from industry leaders with real-world success and deep domain expertise.",
    },
    {
      icon: "technology",
      title: "Advanced Technology",
      description: "State-of-the-art LMS platform for seamless and interactive learning experiences.",
    },
    {
      icon: "impact",
      title: "Proven Impact",
      description: "Trusted by leading organizations for measurable ROI and lasting transformation.",
    },
  ],
};

export const domainData = {
  heading: "Specialized",
  highlight: "Programs",
  subheading: "Explore our domain expertise across key business areas",
  items: [
    {
      title: "Product & Innovation Hub",
      description: "Build next-gen products with design thinking and agile methodologies.",
      icon: "💡",
    },
    {
      title: "Gen-AI Mastery",
      description: "Master generative AI tools and techniques for enterprise transformation.",
      icon: "🤖",
    },
    {
      title: "Leadership Elevation",
      description: "Develop strategic leadership skills for C-suite and senior management.",
      icon: "🎯",
    },
    {
      title: "Tech & Data Insights",
      description: "Harness data analytics and modern tech stacks for informed decision-making.",
      icon: "📊",
    },
    {
      title: "Operations Excellence",
      description: "Optimize processes and supply chains with lean and six sigma principles.",
      icon: "⚙️",
    },
    {
      title: "Digital Enterprise",
      description: "Drive digital transformation across your organization with proven frameworks.",
      icon: "🌐",
    },
    {
      title: "Fintech Innovation Lab",
      description: "Explore cutting-edge financial technology solutions and blockchain applications.",
      icon: "💳",
    },
  ],
};

export const courseSegmentData = {
  heading: "Tailored Course",
  highlight: "Segmentation",
  cards: [
    {
      title: "Program Specific",
      items: ["Certificate", "Executive", "Post Graduate Certificate"],
      color: "blue",
    },
    {
      title: "Industry Specific",
      items: ["IT", "Healthcare", "Retail", "Finance", "Education", "Manufacturing"],
      color: "indigo",
    },
    {
      title: "Topic Specific",
      items: ["Machine Learning", "Design", "Analytics", "Cybersecurity", "Cloud"],
      color: "violet",
    },
    {
      title: "Level Specific",
      items: ["Senior Leadership", "Mid-Career Professionals", "Freshers"],
      color: "purple",
    },
  ],
};

export const whoShouldJoinData = {
  heading: "Strategic Skill",
  highlight: "Enhancement",
  subheading: "Who Should Join?",
  audiences: [
    {
      title: "Tech Professionals",
      description: "Engineers, developers, and architects looking to upskill in cutting-edge technologies.",
      icon: "💻",
    },
    {
      title: "Non-Tech Professionals",
      description: "Business leaders and managers seeking digital fluency and data-driven decision making.",
      icon: "📋",
    },
    {
      title: "Emerging Professionals",
      description: "Early-career talent ready to build a strong foundation in technology and business.",
      icon: "🚀",
    },
    {
      title: "Senior Professionals",
      description: "Executives and directors aiming to lead digital transformation initiatives.",
      icon: "👔",
    },
  ],
};

export const catData = {
  heading: "The",
  highlight: "CAT",
  suffix: "Framework",
  description: "Our proprietary learning methodology that ensures comprehensive skill development.",
  pillars: [
    {
      letter: "C",
      title: "Concept",
      description: "Foundational knowledge for deep subject understanding through structured learning.",
      color: "#1A73E8",
    },
    {
      letter: "A",
      title: "Application",
      description: "Practical implementation through real-world scenarios and hands-on projects.",
      color: "#0D47A1",
    },
    {
      letter: "T",
      title: "Tools",
      description: "Resources and techniques for effective skill mastery and industry readiness.",
      color: "#1565C0",
    },
  ],
};

export const howWeDeliverData = {
  heading: "How It",
  highlight: "Works",
  subheading: "Our streamlined process ensures maximum impact for your organization.",
  steps: [
    {
      step: 1,
      title: "Skill Gap Analysis",
      description: "We assess your team's current competencies and identify critical skill gaps that need addressing.",
    },
    {
      step: 2,
      title: "Customized Training Plan",
      description: "We design a targeted learning pathway tailored to your organization's unique needs and goals.",
    },
    {
      step: 3,
      title: "Flexible Program Delivery",
      description: "We deliver engaging programs through a blend of online, in-person, and hybrid formats.",
    },
  ],
};

export const faqData = {
  heading: "Frequently Asked",
  highlight: "Questions",
  categories: ["About the Course", "About the Delivery", "Miscellaneous"],
  items: {
    "About the Course": [
      {
        question: "What types of corporate training programs does Accredian offer?",
        answer: "Accredian provides industry-specific, customizable training programs tailored to meet your organization's unique needs. From data science and AI to leadership and digital transformation, our programs cover a wide range of domains.",
      },
      {
        question: "Are the programs customizable for our organization?",
        answer: "Absolutely! We work closely with your L&D team to understand your specific requirements and design programs that align with your business objectives and skill gaps.",
      },
      {
        question: "What certifications do participants receive upon completion?",
        answer: "Participants receive industry-recognized certificates from Accredian and our partner institutions. The type of certificate depends on the program level — Certificate, Executive, or Post Graduate Certificate.",
      },
      {
        question: "How are the training programs structured?",
        answer: "Our programs follow the proprietary CAT (Concept, Application, Tools) framework, ensuring a balanced mix of theoretical knowledge, practical application, and hands-on tool experience.",
      },
    ],
    "About the Delivery": [
      {
        question: "What delivery formats are available?",
        answer: "We offer flexible delivery options including fully online, in-person, and hybrid formats. Programs can be scheduled to accommodate your team's availability and timezone requirements.",
      },
      {
        question: "How long are the training programs?",
        answer: "Program duration varies from 2-week intensive bootcamps to 6-month comprehensive courses. We can customize the duration based on your organization's scheduling needs.",
      },
      {
        question: "Is there post-training support available?",
        answer: "Yes, we provide post-training support including mentorship sessions, access to learning materials, community forums, and periodic knowledge refresher sessions.",
      },
    ],
    "Miscellaneous": [
      {
        question: "How do we measure the ROI of the training programs?",
        answer: "We provide comprehensive analytics and assessment reports that track skill development, engagement metrics, and learning outcomes. Our team works with you to define KPIs before the program begins.",
      },
      {
        question: "Can we request a demo or pilot program?",
        answer: "Yes! We encourage organizations to start with a pilot program. Contact our enterprise team to schedule a demo and discuss pilot options tailored to your needs.",
      },
      {
        question: "What industries do you specialize in?",
        answer: "We have deep expertise across IT, Healthcare, Retail, Finance, Education, and Manufacturing sectors. Our programs are designed to be relevant to industry-specific challenges and opportunities.",
      },
    ],
  },
};

export const testimonialsData = {
  heading: "What Our",
  highlight: "Partners Say",
  items: [
    {
      quote: "Accredian's corporate training program transformed our data analytics team. The practical approach and expert mentorship resulted in measurable improvements in our team's productivity.",
      author: "Sarah Johnson",
      role: "Head of L&D",
      company: "ADP",
    },
    {
      quote: "The customized curriculum was perfectly aligned with our industry needs. Accredian's CAT framework ensured that our team could immediately apply what they learned to real-world projects.",
      author: "Michael Chen",
      role: "VP of Engineering",
      company: "Bayer",
    },
    {
      quote: "Working with Accredian has been an exceptional experience. Their flexible delivery model and deep domain expertise made the training seamless and highly impactful for our global teams.",
      author: "Priya Sharma",
      role: "Director of Training",
      company: "IBM",
    },
    {
      quote: "The quality of instruction and the relevance of the content exceeded our expectations. Accredian truly understands what enterprises need to build future-ready talent.",
      author: "David Wilson",
      role: "Chief Learning Officer",
      company: "HCL",
    },
  ],
};

export const footerData = {
  tagline: "Empowering enterprises with next-gen talent development.",
  links: {
    Company: ["About", "Blog", "Careers", "Why Accredian"],
    Programs: ["Data Science", "AI & ML", "Leadership", "Digital Transformation"],
    Resources: ["Case Studies", "Whitepapers", "Webinars", "FAQs"],
  },
  contact: {
    email: "enterprise@accredian.com",
    phone: "+91 9019-020-020",
  },
  social: ["Facebook", "LinkedIn", "Twitter", "Instagram", "YouTube"],
  copyright: `© ${new Date().getFullYear()} Accredian. All rights reserved.`,
};
