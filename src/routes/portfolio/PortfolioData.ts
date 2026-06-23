import jireh1 from '@/assets/portfolio-projects-photos/jireh-funnel/1.webp';
import jireh2 from '@/assets/portfolio-projects-photos/jireh-funnel/2.webp';
import jireh3 from '@/assets/portfolio-projects-photos/jireh-funnel/3.webp';

export const projects = [
  {
    id: "jireh-hardware-funnel",
    title: "Jireh Hardware Funnel Website",
    desc: "A high-conversion funnel website designed for Jireh Hardware to capture leads and drive sales.",
    color: "bg-primary-container",
    text: "text-primary",
    client: "Jireh Hardware",
    role: "Web Development & UI/UX Design",
    duration: "1 Month",
    challenge: "The client needed a streamlined, high-converting funnel to effectively capture leads and drive sales for their specialized hardware products, moving away from a traditional, low-converting brochure website.",
    solution: "We designed a multi-step funnel with optimized landing pages, compelling calls-to-action, and a seamless checkout/inquiry process. The design focused heavily on user trust and clear product demonstrations.",
    results: [
      { label: "Conversion Rate", value: "+45%" },
      { label: "Bounce Rate", value: "-25%" },
      { label: "Lead Generation", value: "3x" }
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    features: [
      { title: "Optimized Landing Page", desc: "A high-converting landing page structured to guide the user towards the primary CTA." },
      { title: "Mobile Responsive", desc: "Fully responsive, mobile-first design tailored for users browsing on the go." },
      { title: "Trust Signals", desc: "Integrated testimonials and security badges to increase buyer confidence." }
    ],
    images: [jireh1, jireh2, jireh3]
  }
];
