import React from 'react';
import ExperienceLayout from '../components/ExperienceLayout';
import BlurZoomReveal from '../components/BlurZoomReveal';

const experiences = [
  {
    id: 'usa-1',
    companyName: 'The Labor Bunch Corp.',
    role: 'Product Designer & Developer',
    duration: 'Jul 2021 - Dec 2022',
    location: 'Austin, TX (Remote)',
    focus: 'UI/UX & Frontend',
    description: (
      <div className="space-y-6">
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Bridging Design & Engineering</h3>
          <p className="text-slate-400">Spearheaded the end-to-end product lifecycle for the core LaborBunch application, acting as the critical nexus between visual design phases and technical execution.</p>
        </div>
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Collaborative Architecture</h3>
          <p className="text-slate-400">Established a seamless workflow merging intuitive UI/UX principles with robust, scalable frontend development, elevating the overall direction and user presentation.</p>
        </div>
        <div className="pt-2">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="text-2xl font-black text-white">40%</span> 
            Faster Time-to-Market through unified design/dev handoffs.
          </div>
          <div className="flex items-center gap-4 text-slate-300 mt-3">
            <span className="text-2xl font-black text-white">100%</span> 
            Successful execution of core app architecture requirements.
          </div>
        </div>
      </div>
    ),
    logo: "/labor-bunch-logo.png",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    address: "701 Brazos St\nAustin, TX 78701",
    coords: "Product Strategy • Frontend Execution",
    headingRegular: "Architecting the core of",
    headingCompany: "Labor Bunch.",
    hasCredential: true,
    credentialLink: "/laborbunch-letter.pdf",
    industryLabel: "IT SERVICES & IT CONSULTING",
    testimonial: {
      quote: '"His ability to bridge highly intuitive UI/UX design with robust development practices significantly elevated the overall direction, user experience, and presentation of the application."',
      authorName: 'Kyle Glasser',
      authorTitle: 'Founder and CEO, The Labor Bunch',
      authorImage: '/kyle-glasser.png'
    }
  },
  {
    id: 'germany',
    companyName: 'Nordblick Agentur',
    role: 'Senior Product Designer & Developer',
    duration: 'Feb 2023 - Feb 2024',
    location: 'Verden, Germany (Remote)',
    focus: 'UI/UX & Technical Implementation',
    description: (
      <div className="space-y-6">
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Bridging the Gap</h3>
          <p className="text-slate-400">Acted as the driving force behind digital product initiatives, successfully bridging the gap between highly intuitive UI/UX design and technical development.</p>
        </div>
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Wireframes to Implementation</h3>
          <p className="text-slate-400">Oversaw features from initial wireframes through to technical implementation, ensuring high-quality results without compromising the original design vision.</p>
        </div>
      </div>
    ),
    logo: "/nordblick-logo.jpeg",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1400&auto=format&fit=crop",
    address: "Clärenore-Stinnes-Straße 15\n27283 Verden (Aller)",
    coords: "52.9231° N • 9.2319° E",
    headingRegular: "Translating Visual Concepts into",
    headingCompany: "Scalable Code.",
    industryLabel: "DIGITAL AGENCY & BRANDING",
    hasCredential: true,
    credentialLink: "/nordblick-letter.pdf",
    testimonial: {
      quote: '"He successfully bridged the gap between design and development, translating complex visual concepts into clean, responsive, and scalable code."',
      authorName: 'Benjamin Schwanecke',
      authorTitle: 'CEO, Nordblick Agentur',
      authorImage: '/nordblick-ceo.png'
    }
  },
  {
    id: 'hong-kong',
    companyName: 'Sophia Digital',
    role: 'Senior Product Designer & Developer',
    duration: 'May 2024 - May 2026',
    location: 'North Point, Hong Kong (Remote)',
    focus: 'UI/UX & Client Collaboration',
    description: (
      <div className="space-y-6">
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Exceptional Communication</h3>
          <p className="text-slate-400">Possessed a natural ability to connect at all levels, seamlessly collaborating with team members and presenting complex UI/UX ideas to management.</p>
        </div>
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Harmonious Workflow</h3>
          <p className="text-slate-400">Excelled at active listening and clear expression, building strong working relationships and effectively handling external client requirements for digital products.</p>
        </div>
      </div>
    ),
    logo: "/sophia-logo.png",
    image: "https://images.unsplash.com/photo-1572025442646-866d16c84a54?q=80&w=1400&auto=format&fit=crop",
    address: "Rm 85A, 7/F, Hong Lok Building\nMarble Road, North Point",
    coords: "22.2908° N • 114.1736° E",
    headingRegular: "Driving Synergy in",
    headingCompany: "Digital Tech.",
    industryLabel: "DIGITAL TECHNOLOGY",
    hasCredential: true,
    credentialLink: "/sophia-letter.pdf",
    testimonial: {
      quote: '"He possesses outstanding communication and interpersonal skills. He has a natural ability to connect with people at all levels, whether collaborating with team members, presenting ideas to management, or handling external clients."',
      authorName: 'Tommy CHU',
      authorTitle: 'Co-founder, Sophia Digital Technology',
      authorImage: '/sophia-ceo.png'
    }
  },
  {
    id: 'usa-2',
    companyName: 'Fiverr',
    role: 'UI/UX Designer & AI Integrator',
    duration: '6+ Years',
    location: 'Global (Sri Lanka Base)',
    focus: 'UI/UX & AI Chatbots',
    description: (
      <div className="space-y-6">
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">AI-Driven UI Architecture</h3>
          <p className="text-slate-400">Pioneering the integration of advanced AI chatbot capabilities within seamless, user-centric interfaces, bridging the gap between conversational AI and traditional UI design.</p>
        </div>
        <div>
          <h3 className="text-cyan-400 font-bold mb-2">Top-Tier Client Delivery</h3>
          <p className="text-slate-400">Operating as a high-level seller, delivering premium product design and development services to a diverse, global clientele.</p>
        </div>
      </div>
    ),
    logo: "/fiverr-logo.png",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop",
    address: "Remote\nGlobal",
    coords: "0.0000° N • 0.0000° E",
    headingRegular: "Transforming Complexity into",
    headingCompany: "Simplicity Globally.",
    industryLabel: "GLOBAL FREELANCE PLATFORM",
    hasCredential: true,
    credentialLink: "https://www.fiverr.com/s/wkRQzzB",
    credentialText: "View Fiverr Profile",
    globalFootprint: [{name: "United States", code: "us"}, {name: "United Kingdom", code: "gb"}, {name: "Australia", code: "au"}, {name: "Canada", code: "ca"}, {name: "Germany", code: "de"}, {name: "Switzerland", code: "ch"}, {name: "Singapore", code: "sg"}, {name: "UAE", code: "ae"}, {name: "Netherlands", code: "nl"}, {name: "France", code: "fr"}, {name: "Italy", code: "it"}, {name: "Spain", code: "es"}, {name: "Sweden", code: "se"}, {name: "Norway", code: "no"}, {name: "Denmark", code: "dk"}, {name: "New Zealand", code: "nz"}, {name: "Ireland", code: "ie"}, {name: "Austria", code: "at"}, {name: "Belgium", code: "be"}, {name: "Japan", code: "jp"}]
  }
];

export default function UXJourney() {
  return (
    <div className="w-full bg-transparent flex flex-col gap-12 lg:gap-24 py-12 relative z-10">
      {[...experiences].reverse().map((exp) => (
        <BlurZoomReveal key={exp.id}>
          <ExperienceLayout 
            companyName={exp.companyName}
          role={exp.role}
          duration={exp.duration}
          location={exp.location}
          focus={exp.focus}
          description={exp.description}
          logo={exp.logo}
          image={exp.image}
          address={exp.address}
          coords={exp.coords}
          headingRegular={exp.headingRegular}
          headingCompany={exp.headingCompany}
          headingAccent={exp.headingAccent}
          hasCredential={exp.hasCredential}
          credentialLink={exp.credentialLink}
          credentialText={exp.credentialText}
          industryLabel={exp.industryLabel}
          testimonial={exp.testimonial}
          globalFootprint={exp.globalFootprint}
        />
        </BlurZoomReveal>
      ))}
    </div>
  );
}
