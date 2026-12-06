import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: '01',
    title: 'Define',
    description:
      'Mapping domain rules, data relationships, and API contracts before writing a single line of backend logic.',
  },
  {
    number: '02',
    title: 'Architect',
    description:
      'Designing normalized PostgreSQL/MySQL schemas, modular Django REST endpoints, and JWT-secured access flows.',
  },
  {
    number: '03',
    title: 'Optimize',
    description:
      'Eliminating N+1 queries with ORM prefetching, composite indexes, response compression, and caching.',
  },
  {
    number: '04',
    title: 'Deploy',
    description:
      'Auditing API response times with Postman and shipping production-ready services on Render, Vercel, and Neon.',
  },
];

const servicesData = [
  {
    id: '01',
    title: 'BACKEND & REST API DEVELOPMENT',
    description:
      'I engineer modular, maintainable backend systems using Python, Django, and Django REST Framework — including domain rule engines, syllabus skill-matching APIs, and multi-user collaboration workflows.',
    capabilities: [
      'Python, Django & Django REST Framework',
      'Modular REST API Endpoints & Serializers',
      'Rule-Driven Business Logic (e.g., 13-Rule Compatibility Engine)',
      'Multi-User Workspaces, Streaks & Notifications',
      'API Documentation & Verification with Postman',
    ],
    buttonText: 'VIEW PROJECTS',
    buttonHref: '#project',
  },
  {
    id: '02',
    title: 'DATABASE DESIGN & OPTIMIZATION',
    description:
      'I design relational schemas in PostgreSQL and MySQL and profile slow queries with EXPLAIN ANALYZE to cut latency and shared-buffer reads at scale.',
    capabilities: [
      'PostgreSQL & MySQL Relational Schema Modeling',
      'Composite Indexing (Benchmarked Against 190K Records)',
      '91.9% Combined Query Latency Reduction (7.48 ms → 0.61 ms)',
      '99.2% Fewer Shared-Buffer Page Reads (5,318 → 45)',
      'Atomic Database Operations for Concurrent Activity',
    ],
  },
  {
    id: '03',
    title: 'API PERFORMANCE ENGINEERING',
    description:
      'I benchmark and tune backend endpoints end-to-end, reducing ORM overhead and payload latency across sequential load tests.',
    capabilities: [
      '33.8% Average API Response Reduction (480.9 ms → 318.6 ms)',
      'ORM Query Reduction from 14 to 2 via Prefetching',
      '96.3% Faster Category-Filter Execution Time',
      'Response Caching & Payload Compression',
      'Sequential Load Auditing in Postman Runner',
    ],
  },
  {
    id: '04',
    title: 'FULL-STACK & CLOUD DEPLOYMENT',
    description:
      'I take applications from local development to live cloud environments, connecting clean HTML5/CSS3 interfaces with production APIs and managed Postgres.',
    capabilities: [
      'Full-Stack Application Delivery & Integration',
      'Deployment on Render, Vercel & Neon PostgreSQL',
      'Environment Configuration & Clean Git Workflows',
      'Foundations in HTML5, CSS3, Java, C & C++',
    ],
  },
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const itemRefs = useRef([]);

  const titleRef = useRef(null);
  const processGridRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: -80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    if (processGridRef.current) {
      const cards = processGridRef.current.children;
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: processGridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    if (itemRefs.current.length > 0) {
      itemRefs.current.forEach((item, index) => {
        if (item) {
          gsap.fromTo(
            item,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              delay: index * 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }
  }, []);

  return (
    <section
      id="service"
      className="bg-[#050505] text-white pt-16 pb-0 px-6 md:px-16 flex flex-col relative overflow-hidden"
    >
      {/* Process Workflow Banner */}
      <div className="mb-16">
        <h3 className="text-xs md:text-sm font-bold tracking-widest text-[#ccff00] uppercase mb-8">
          MY ENGINEERING PROCESS
        </h3>
        <div ref={processGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#ccff00]/50 hover:bg-white/[0.08] transition-all duration-300 group"
            >
              <span className="text-3xl font-black text-[#ccff00] block mb-3 group-hover:scale-110 transition-transform origin-left">
                {step.number}
              </span>
              <h4 className="text-xl font-bold uppercase mb-2 tracking-tight text-white">
                {step.title}
              </h4>
              <p className="text-gray-400 text-sm font-light leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row items-end md:items-start justify-end w-full mt-0 z-0 pb-12">
        <div className="flex flex-col md:flex-row items-start justify-end gap-2 md:gap-4 lg:gap-8 pr-2 md:pr-0 text-right">
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[1.1] md:leading-[0.9] text-right"
          >
            WHAT I
            <br />
            CAN DO
          </h2>
        </div>
      </div>

      {/* Accordion List */}
      <div className="z-10 relative mt-0 -mx-6 md:-mx-16 border-t border-white/20">
        {servicesData.map((service, index) => {
          const isHighlighted = activeIndex === index || (!isMobile && hoveredIndex === index);

          return (
            <div
              key={service.id}
              ref={(el) => (itemRefs.current[index] = el)}
              data-index={index}
              className={`border-b border-white/20 py-5 md:py-7 px-6 md:px-16 cursor-pointer transition-all duration-300 ease-in-out ${
                isHighlighted ? 'bg-[#ccff00]' : ''
              }`}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-start">
                {/* Left Side */}
                <div className="flex items-start justify-between w-full lg:w-1/2 gap-2">
                  <div className="flex items-start gap-3 md:gap-16 w-full min-w-0">
                    <div className="h-7 flex items-center md:h-10 flex-shrink-0">
                      <span
                        className={`text-lg md:text-3xl font-medium transition-colors duration-300 ease-in-out leading-none ${
                          isHighlighted ? 'text-black' : 'text-white'
                        }`}
                      >
                        {service.id}
                      </span>
                    </div>
                    <div className="flex flex-col w-full min-w-0">
                      <div className="h-7 flex items-center md:h-10">
                        <h3
                          className={`text-[11px] sm:text-sm md:text-xl lg:text-2xl font-black uppercase tracking-wide leading-none transition-colors duration-300 ease-in-out whitespace-nowrap overflow-hidden text-ellipsis ${
                            isHighlighted ? 'text-black' : 'text-white'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      {/* Expanded Capabilities */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out w-full ${
                          activeIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="pt-6 lg:pt-8 flex flex-col gap-3">
                          <ul
                            className={`transition-colors duration-300 ease-in-out text-sm md:text-base font-light space-y-2 flex flex-col ${
                              isHighlighted ? 'text-black/80' : 'text-gray-300'
                            }`}
                          >
                            {service.capabilities.map((cap, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span
                                  className={`transition-colors duration-300 ease-in-out mt-1.5 opacity-70 text-[10px] ${
                                    isHighlighted ? 'text-black' : 'text-[#ccff00]'
                                  }`}
                                >
                                  ■
                                </span>
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Arrow Icon */}
                  <div className="h-7 flex items-center flex-shrink-0 lg:hidden">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`w-6 h-6 transition-all duration-300 ${
                        isHighlighted ? 'text-black' : 'text-[#ccff00]'
                      } ${activeIndex === index ? '-rotate-45' : 'rotate-45'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-row gap-6 w-full lg:w-1/2 justify-between lg:justify-end relative items-start">
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out flex flex-col items-start w-full ${
                      activeIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pt-4 md:pt-6 lg:pt-[72px] flex flex-col gap-6 w-full pr-0 lg:pr-12">
                      <p
                        className={`transition-colors duration-300 ease-in-out text-base md:text-lg leading-relaxed max-w-lg font-light ${
                          isHighlighted ? 'text-black/80' : 'text-gray-300'
                        }`}
                      >
                        {service.description}
                      </p>
                      {service.buttonText && (
                        <a
                          href={service.buttonHref || '#project'}
                          target={service.buttonHref?.startsWith('http') ? '_blank' : '_self'}
                          rel="noopener noreferrer"
                          className={`font-bold uppercase tracking-wider text-xs md:text-sm px-6 py-3 border transition-colors duration-300 ease-in-out inline-flex items-center gap-2 mt-4 cursor-pointer ${
                            isHighlighted
                              ? 'bg-black text-[#ccff00] border-black hover:bg-black/90'
                              : 'bg-[#ccff00] text-black border-[#ccff00] hover:bg-[#b3e600]'
                          }`}
                        >
                          <span className="w-2 h-2 border-t border-l border-current"></span>
                          {service.buttonText}
                          <span className="w-2 h-2 border-b border-r border-current"></span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Desktop Arrow Icon */}
                  <div className="hidden lg:flex flex-shrink-0 h-10 items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`w-10 h-10 transition-all duration-300 ${
                        isHighlighted ? 'text-black' : 'text-[#ccff00]'
                      } ${activeIndex === index ? '-rotate-45' : 'rotate-45'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
