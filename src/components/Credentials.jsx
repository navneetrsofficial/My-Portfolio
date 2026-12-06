import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Credentials = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <section className="bg-[#050505] text-white py-12 md:py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-xs md:text-sm font-bold tracking-widest text-[#ccff00] uppercase mb-8">
          EDUCATION, EXPERIENCE &amp; CERTIFICATIONS
        </h3>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Education */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-[#ccff00]/40 transition-colors">
            <span className="text-xs uppercase tracking-widest text-[#ccff00] font-semibold">
              Education
            </span>
            <h4 className="text-xl font-bold text-white mt-3">JSPM University, Pune</h4>
            <p className="text-gray-300 text-sm mt-1 font-light">
              Bachelor of Technology in Computer Science Engineering
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="bg-[#ccff00]/10 text-[#ccff00] text-xs font-semibold px-3 py-1 rounded-full border border-[#ccff00]/20">
                CGPA: 8.9 (through Sem 4)
              </span>
              <span className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full border border-white/10">
                Expected 2028
              </span>
            </div>
            <p className="text-gray-400 text-xs mt-4">Pune, India</p>
          </div>

          {/* Experience */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-[#ccff00]/40 transition-colors">
            <span className="text-xs uppercase tracking-widest text-[#ccff00] font-semibold">
              Experience
            </span>
            <h4 className="text-xl font-bold text-white mt-3">
              Virtual Intern — AWS Cloud GenAI
            </h4>
            <p className="text-gray-300 text-sm mt-1 font-light">
              AICTE &amp; EduSkills Foundation (supported by AWS Academy) · Remote
            </p>
            <p className="text-gray-400 text-sm mt-4 font-light leading-relaxed">
              Completed an eight-week program spanning machine learning on Amazon SageMaker (XGBoost),
              natural language processing, generative AI, prompt engineering, and responsible AI practices.
            </p>
          </div>

          {/* Certifications */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-[#ccff00]/40 transition-colors">
            <span className="text-xs uppercase tracking-widest text-[#ccff00] font-semibold">
              Certifications
            </span>
            <ul className="mt-4 space-y-4 text-sm text-gray-300 font-light">
              <li className="flex items-start gap-3">
                <span className="text-[#ccff00] text-[10px] mt-1.5">■</span>
                <div>
                  <p className="text-white font-medium">AWS Academy Training Badges</p>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                    Generative AI Foundations, Machine Learning for NLP, Machine Learning Foundations
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#ccff00] text-[10px] mt-1.5">■</span>
                <div>
                  <p className="text-white font-medium">Microsoft Project Management Course</p>
                  <p className="text-gray-400 text-xs mt-1">
                    Simplilearn SkillUP (completion certificate)
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
