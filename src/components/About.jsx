import React, { useEffect, useRef } from 'react';
import aboutImage from '../assets/about_section/about_section.png';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const languageSkills = ['Python', 'Java', 'C', 'C++', 'SQL', 'HTML5', 'CSS3'];
const backendSkills = [
  'Django',
  'Django REST Framework',
  'REST API Development',
  'JWT Authentication',
  'Braintree Sandbox',
  'Atomic Transactions',
];
const databaseSkills = [
  'PostgreSQL',
  'MySQL',
  'Composite Indexing',
  'ORM Prefetching',
  'Query Optimization',
  'Response Caching',
];
const toolingSkills = [
  'Git',
  'GitHub',
  'Postman',
  'Render',
  'Vercel',
  'Neon',
  'Amazon SageMaker',
  'Generative AI',
];

const aboutWords = [
  { text: "Hey," },
  { text: "I'm" },
  {
    text: 'Navneet Sharma.',
    className: 'font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300',
  },
  { text: 'A' },
  { text: 'Backend', className: 'text-[#ccff00] font-medium' },
  { text: 'Developer', className: 'text-[#ccff00] font-medium' },
  { text: 'and' },
  { text: 'Computer' },
  { text: 'Science' },
  { text: 'undergraduate' },
  { text: 'specializing' },
  { text: 'in' },
  { text: 'Python,', className: 'text-white font-medium' },
  { text: 'Django,', className: 'text-white font-medium' },
  { text: 'Django REST Framework,', className: 'text-white font-medium' },
  { text: 'and' },
  { text: 'PostgreSQL.', className: 'text-white font-medium' },
  { text: 'I' },
  { text: 'have' },
  { text: 'built' },
  { text: 'and' },
  { text: 'deployed' },
  { text: '3' },
  { text: 'full-stack' },
  { text: 'applications,' },
  { text: 'achieving' },
  { text: 'a' },
  { text: '33.8%', className: 'text-white font-medium' },
  { text: 'reduction' },
  { text: 'in' },
  { text: 'API' },
  { text: 'response' },
  { text: 'time' },
  { text: 'and' },
  { text: 'a' },
  { text: '91.9%', className: 'text-white font-medium' },
  { text: 'reduction' },
  { text: 'in' },
  { text: 'database' },
  { text: 'query' },
  { text: 'latency' },
  { text: 'in' },
  { text: 'performance' },
  { text: 'benchmarks.' },
];

const About = () => {
  const textRef = useRef(null);
  const introMobileRef = useRef(null);
  const introDesktopRef = useRef(null);
  const imageRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const headings = [introMobileRef.current, introDesktopRef.current];

    headings.forEach((heading) => {
      if (heading) {
        gsap.fromTo(
          heading,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    if (imageRef.current) {
      gsap.fromTo(
        imageRef.current,
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.to(imageRef.current, {
        y: -25,
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }

    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    if (textRef.current) {
      const words = textRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { color: '#52525b', opacity: 0.2 },
        {
          color: '#ffffff',
          opacity: 1,
          stagger: 0.08,
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen bg-[#050505] text-white pt-24 pb-0 px-6 md:px-16 flex flex-col justify-between relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full z-10 pb-14">
        {/* Mobile Intro Text */}
        <h2
          ref={introMobileRef}
          className="lg:hidden text-center text-[18vw] md:text-[8rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none mb-10 md:mb-14"
        >
          Intro
        </h2>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Left Column - Side-facing portrait */}
          <div ref={imageRef} className="lg:col-span-5 flex justify-center lg:justify-center">
            <img
              src={aboutImage}
              alt="Navneet Sharma"
              className="w-64 sm:w-72 md:w-80 lg:w-[340px] object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.8)] [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
            />
          </div>

          {/* Right Column - Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 z-10 w-full">
            <h2
              ref={introDesktopRef}
              className="hidden lg:block text-[9.5rem] xl:text-[11rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none"
            >
              Intro
            </h2>

            <div
              ref={cardRef}
              className="relative bg-white/5 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-white/[0.07] transition-colors duration-300 text-center lg:text-left"
            >
              <p ref={textRef} className="text-gray-300 text-base md:text-lg lg:text-xl leading-relaxed font-light">
                {aboutWords.map((wordObj, index) => (
                  <React.Fragment key={index}>
                    <span className={`word ${wordObj.className || ''}`}>{wordObj.text}</span>
                    {index < aboutWords.length - 1 && ' '}
                  </React.Fragment>
                ))}
              </p>

              {/* Verified Resume Highlights */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10 text-left">
                <div>
                  <p className="text-xl md:text-2xl font-black text-[#ccff00]">33.8%</p>
                  <p className="text-xs text-gray-400 mt-1">Faster Avg API Response</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-black text-[#ccff00]">91.9%</p>
                  <p className="text-xs text-gray-400 mt-1">Lower DB Query Latency</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-black text-[#ccff00]">8.9</p>
                  <p className="text-xs text-gray-400 mt-1">B.Tech CSE CGPA (Sem 4)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Skills Marquee */}
      <div className="flex flex-col border-t border-white/5 bg-[#030303] py-4 mt-auto -mx-6 md:-mx-16">
        <div className="flex overflow-hidden whitespace-nowrap mb-2">
          <div className="flex animate-marquee w-max">
            {[...languageSkills, ...languageSkills, ...languageSkills, ...languageSkills].map((item, i) => (
              <div key={`lang-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex animate-marquee-reverse w-max">
            {[...backendSkills, ...backendSkills, ...backendSkills, ...backendSkills].map((item, i) => (
              <div key={`back-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden whitespace-nowrap mt-2">
          <div className="flex animate-marquee w-max">
            {[...databaseSkills, ...databaseSkills, ...databaseSkills, ...databaseSkills].map((item, i) => (
              <div key={`db-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden whitespace-nowrap mt-2">
          <div className="flex animate-marquee-reverse w-max">
            {[...toolingSkills, ...toolingSkills, ...toolingSkills, ...toolingSkills].map((item, i) => (
              <div key={`tools-${i}`} className="flex items-center">
                <span className="text-gray-400 font-medium tracking-widest px-4 md:px-8 text-sm md:text-lg">{item}</span>
                <span className="text-gray-700 font-bold px-2 md:px-4">.</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
