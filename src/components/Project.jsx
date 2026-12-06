import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import pcloomHero from '../assets/projects/pcloom_hero.jpg';
import pcloomBuilder from '../assets/projects/pcloom_builder.jpg';
import pcloomAuditAfter from '../assets/projects/pcloom_audit_after.jpg';
import pcloomAuditBefore from '../assets/projects/pcloom_audit_before.jpg';
import tasknestDashboard from '../assets/projects/tasknest_dashboard.jpg';
import tasknestExplain from '../assets/projects/tasknest_explain.png';
import curriculumOverview from '../assets/projects/curriculum_overview.jpg';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: 'PcLoom',
    title: (
      <>
        PC<span className="font-light italic text-gray-300 font-serif">Loom</span>
        <br />
        <span className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-300 tracking-normal">
          PC Build Configurator &amp; E-Commerce
        </span>
      </>
    ),
    category: 'Backend & E-Commerce Platform',
    tools: 'Django · Django REST Framework · PostgreSQL · JWT · Braintree',
    highlights: [
      '13-rule compatibility engine (0–100 score)',
      '33.8% lower avg API time (480.9 ms → 318.6 ms)',
      'ORM queries reduced from 14 → 2',
      '96.3% faster category-filter execution',
    ],
    description:
      'Modular REST backend for a PC build configurator featuring a 13-rule hardware compatibility engine, JWT authentication, and a Braintree Sandbox checkout workflow with server-side price validation, transactional row locking, and idempotent webhook handling.',
    views: [
      { label: 'Landing UI', src: pcloomHero, alt: 'PcLoom landing page' },
      { label: 'Builder UI', src: pcloomBuilder, alt: 'PcLoom PC build configurator dashboard' },
      { label: 'Audit: 319 ms', src: pcloomAuditAfter, alt: 'Postman performance audit after optimization (319 ms average)' },
      { label: 'Baseline: 481 ms', src: pcloomAuditBefore, alt: 'Postman performance audit baseline before optimization (481 ms average)' },
    ],
    githubLink: 'https://github.com/navneetrsofficial/PcLoom',
    liveDemoLink: 'https://pc-loom.vercel.app/',
  },
  {
    name: 'TaskNest',
    title: (
      <>
        TASK<span className="font-light italic text-gray-300 font-serif">Nest</span>
        <br />
        <span className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-300 tracking-normal">
          Gamified Productivity &amp; Collaboration
        </span>
      </>
    ),
    category: 'Productivity & Collaboration Backend',
    tools: 'Django · Django REST Framework · PostgreSQL · JWT',
    highlights: [
      '6 composite indexes benchmarked on 190K records',
      '91.9% lower query latency (7.48 ms → 0.61 ms)',
      '99.2% fewer buffer reads (5,318 → 45)',
      'Atomic DB ops for concurrent updates',
    ],
    description:
      'REST backend for a multi-user productivity platform featuring proof-verified tasks, daily streaks, team workspaces, notifications, and analytics. Secured with JWT authentication, atomic database operations, and 6 composite PostgreSQL indexes.',
    views: [
      { label: 'Dashboard UI', src: tasknestDashboard, alt: 'TaskNest gamified productivity dashboard' },
      { label: 'Query Plan (0.079 ms)', src: tasknestExplain, alt: 'PostgreSQL EXPLAIN ANALYZE index scan execution plan' },
    ],
    githubLink: 'https://github.com/navneetrsofficial/Tasknest',
    liveDemoLink: 'https://tasknest-n.vercel.app',
  },
  {
    name: 'AI Curriculum Gap Analyzer',
    title: (
      <>
        AI CURRICULUM <br />
        <span className="font-light italic text-gray-300 font-serif">Gap Analyzer</span>
      </>
    ),
    category: 'Academic Skill Gap Analysis Platform',
    tools: 'Python · PostgreSQL · SQL · REST APIs · Git',
    highlights: [
      'Automated academic syllabus parsing',
      'PostgreSQL schema for outcomes & skill maps',
      'Career-role skill-matching REST endpoints',
    ],
    description:
      'Platform that analyzes academic syllabi and identifies gaps between course content and industry-relevant skills. Built with Python syllabus processing, PostgreSQL schemas for course outcomes and skill mappings, and REST API endpoints for career-role matching.',
    views: [
      { label: 'Platform Overview', src: curriculumOverview, alt: 'AI Curriculum Gap Analyzer overview screen' },
    ],
    githubLink: 'https://github.com/navneetrsofficial/AI_Curriculum_Gap_Analyzer',
    liveDemoLink: 'https://ai-curriculum-frontend.onrender.com/',
  },
];

const Project = () => {
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const [selectedViews, setSelectedViews] = useState(() => projects.map(() => 0));

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    cardRefs.current.forEach((card) => {
      if (card) {
        const imageBox = card.querySelector('.project-image-box');
        const textBox = card.querySelector('.project-text-box');

        if (imageBox) {
          gsap.fromTo(
            imageBox,
            { y: 50, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        if (textBox) {
          gsap.fromTo(
            textBox,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              delay: 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      }
    });
  }, []);

  const handleSelectView = (projIndex, viewIndex) => {
    setSelectedViews((prev) => prev.map((v, idx) => (idx === projIndex ? viewIndex : v)));
  };

  return (
    <div id="project" className="bg-[#050505] w-full text-white pt-10 md:pt-20 pb-24 px-6 md:px-16">
      {/* Top Header Section */}
      <div
        ref={headerRef}
        className="flex flex-col lg:flex-row justify-between items-start w-full z-10 gap-8 lg:gap-0 mb-16 lg:mb-28"
      >
        <div className="w-full lg:w-7/12 overflow-visible">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-[0.9] uppercase flex items-center gap-2 sm:gap-3 flex-wrap">
            Selected
            <span className="font-light italic text-gray-300 lowercase font-serif pr-2 pt-1 md:pt-4">
              work
            </span>
          </h2>
        </div>

        <div className="w-full lg:w-4/12 flex flex-col items-start lg:mt-4">
          <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-6 md:mb-8">
            Three deployed applications built with Python, Django, REST APIs, and PostgreSQL — focused on
            clean architecture, transactional reliability, and measurable latency gains.
          </p>
          <a
            href="https://github.com/navneetrsofficial?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer px-6 py-2.5 rounded-full border border-[#ccff00] bg-[#ccff00] text-black font-medium text-xs md:text-sm hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors inline-flex items-center gap-2"
          >
            Explore GitHub
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>
        </div>
      </div>

      {/* Projects List */}
      <div className="flex flex-col gap-16 md:gap-24 lg:gap-36 w-full">
        {projects.map((proj, idx) => {
          const isEven = idx % 2 === 0;
          const activeViewIndex = selectedViews[idx] || 0;
          const activeView = proj.views[activeViewIndex];

          return (
            <div
              key={proj.name}
              ref={(el) => (cardRefs.current[idx] = el)}
              className={`flex flex-col ${
                isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } items-center justify-between gap-8 md:gap-12 lg:gap-16 w-full group`}
            >
              {/* Image Side */}
              <div className="project-image-box w-full lg:w-6/12 flex flex-col gap-3">
                <div className="overflow-hidden relative aspect-[16/10] bg-[#111] rounded-xl border border-white/10">
                  <img
                    src={activeView.src}
                    alt={activeView.alt}
                    className="project-image w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] opacity-95 group-hover:opacity-100"
                  />
                </div>

                {/* Valid UI & Benchmark View Switcher */}
                {proj.views.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {proj.views.map((view, vIdx) => (
                      <button
                        key={view.label}
                        type="button"
                        onClick={() => handleSelectView(idx, vIdx)}
                        className={`cursor-pointer px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
                          activeViewIndex === vIdx
                            ? 'bg-[#ccff00] text-black border-[#ccff00]'
                            : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {view.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Text Side */}
              <div className="project-text-box w-full lg:w-5/12 flex flex-col items-start">
                <span className="text-[#ccff00] text-xs md:text-sm font-bold tracking-widest uppercase mb-3 md:mb-4">
                  0{idx + 1}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-white leading-[1.1] uppercase mb-4 md:mb-6">
                  {proj.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-[#ccff00]/10 text-[#ccff00] text-xs font-semibold px-3 py-1 rounded-full border border-[#ccff00]/20">
                    {proj.category}
                  </span>
                  <span className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full border border-white/10">
                    {proj.tools}
                  </span>
                </div>

                <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-5">
                  {proj.description}
                </p>

                {/* Verified Benchmark / Feature Highlights */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full mb-7">
                  {proj.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-gray-300 bg-white/[0.03] border border-white/10 rounded-lg px-3 py-2 flex items-start gap-2"
                    >
                      <span className="text-[#ccff00] text-[9px] mt-1">■</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full">
                  <a
                    href={proj.liveDemoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer px-6 py-3 rounded-full border border-[#ccff00] bg-[#ccff00] text-black text-xs md:text-sm font-medium hover:bg-[#b3e600] hover:border-[#b3e600] transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    Live Site
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-3 h-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
                  <a
                    href={proj.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer px-6 py-3 rounded-full border border-white/30 text-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2 text-center"
                  >
                    GitHub Code
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Project;
