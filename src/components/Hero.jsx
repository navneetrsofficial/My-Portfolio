import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import centerImage from '../assets/hero_assets/hero_center.png';

const Hero = ({ onPreloadComplete }) => {
  const [text, setText] = useState('NAVNEET');
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const mobileSubtitleRef = useRef(null);
  const mobileButtonsRef = useRef(null);
  const desktopSubtitleRef = useRef(null);
  const desktopButtonsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const target = 'PORTFOLIO';
    const start = 'NAVNEET';
    let iterations = 0;
    let intervalId;
    let timeoutId;

    const imageLoadPromise = new Promise((resolve) => {
      const img = new window.Image();
      img.src = centerImage;
      if (img.complete) {
        resolve();
      } else {
        img.onload = resolve;
        img.onerror = resolve;
      }
    });

    const delayPromise = new Promise((resolve) => {
      timeoutId = setTimeout(resolve, 900);
    });

    let isMounted = true;

    Promise.all([imageLoadPromise, delayPromise]).then(() => {
      if (!isMounted) return;

      intervalId = setInterval(() => {
        setText(() =>
          target
            .split('')
            .map((_, index) => {
              if (index < Math.floor(iterations)) {
                return target[index];
              }
              if (index < start.length) {
                return start[index];
              }
              return '';
            })
            .join('')
        );

        if (iterations >= target.length) {
          clearInterval(intervalId);

          const tl = gsap.timeline({
            onComplete: () => {
              document.body.style.overflow = 'auto';
              if (onPreloadComplete) onPreloadComplete();
            },
          });

          const isMobile = window.innerWidth < 768;

          // 1. Move giant PORTFOLIO wordmark into its upper framing position
          tl.to(
            containerRef.current,
            {
              top: isMobile ? '18%' : '27%',
              duration: 1.4,
              ease: 'power3.inOut',
            },
            '+=0.2'
          );

          // 2. Slide portrait smoothly upward to anchor at bottom center
          tl.fromTo(
            imageRef.current,
            { y: '100vh' },
            { y: 0, duration: 1.4, ease: 'power3.out' },
            '-=1.15'
          );

          // 3. Reveal both mobile and desktop subtitle/button sets cleanly
          const fadeTargets = [
            mobileSubtitleRef.current,
            desktopSubtitleRef.current,
            mobileButtonsRef.current,
            desktopButtonsRef.current,
          ].filter(Boolean);

          tl.fromTo(
            fadeTargets,
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.0, stagger: 0.08, ease: 'power3.out' },
            '-=0.9'
          );
        }

        iterations += 1 / 3;
      }, 50);
    });

    return () => {
      isMounted = false;
      document.body.style.overflow = 'auto';
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [onPreloadComplete]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end items-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ background: 'radial-gradient(circle at 50% 42%, #242424 0%, #090909 55%, #000000 100%)' }}
    >
      {/* Subtle studio ambient glow */}
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[1px] pointer-events-none" />
      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[320px] h-[320px] md:w-[560px] md:h-[560px] rounded-full bg-[#ccff00]/[0.04] blur-3xl pointer-events-none" />

      {/* Center / Upper Giant Wordmark */}
      <div
        ref={containerRef}
        className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none flex flex-col items-center w-max max-w-[96vw]"
      >
        <h1
          ref={textRef}
          className="text-[14vw] sm:text-[14vw] md:text-[9.5rem] lg:text-[13rem] xl:text-[14.5rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl leading-none uppercase text-center"
        >
          {text}
        </h1>
      </div>

      {/* Mobile Subtitle & CTA (Positioned cleanly between wordmark and suit portrait) */}
      <div className="md:hidden relative z-20 flex flex-col items-center text-center px-6 mt-28 mb-4 pointer-events-auto">
        <div ref={mobileSubtitleRef} className="opacity-0 flex flex-col items-center">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#ccff00] font-semibold mb-1.5">
            Navneet Sharma
          </span>
          <p className="text-white text-xl sm:text-2xl tracking-wide leading-tight">
            <span className="font-bold">Backend</span>{' '}
            <span className="font-light italic text-gray-300">Developer</span>
          </p>
          <p className="text-gray-300 text-xs sm:text-sm tracking-wider mt-1.5 font-light">
            Python · Django · Django REST Framework
          </p>
        </div>

        <div ref={mobileButtonsRef} className="opacity-0 flex items-center gap-3 mt-4">
          <a
            href="#project"
            className="group w-9 h-9 rounded-full border border-gray-400/30 flex items-center justify-center backdrop-blur-md bg-black/50 hover:bg-[#ccff00] hover:border-[#ccff00] hover:text-black text-gray-200 transition-all duration-300"
            aria-label="View projects"
          >
            <svg
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-45"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 7L7 17M7 17H16M7 17V8" />
            </svg>
          </a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-full border border-[#ccff00]/60 flex items-center justify-center backdrop-blur-md bg-[#ccff00] hover:bg-[#b8e600] transition-all"
          >
            <span className="text-black text-xs font-semibold tracking-wider">Contact</span>
          </a>
        </div>
      </div>

      {/* Portrait Image (Anchored at bottom center) */}
      <div
        ref={imageRef}
        className="relative z-10 flex flex-col items-center justify-end w-full pointer-events-none translate-y-[100vh]"
      >
        <img
          src={centerImage}
          alt="Navneet Sharma in a three-piece suit"
          className="w-[78vw] max-w-[300px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[440px] max-h-[60vh] md:max-h-[72vh] object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
        />
      </div>

      {/* Bottom Fade into next section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent z-15 pointer-events-none" />

      {/* Desktop Editorial Bar (Flanking lower-left and lower-right cleanly outside the portrait) */}
      <div className="hidden md:flex absolute bottom-10 lg:bottom-12 inset-x-0 z-20 px-12 lg:px-16 items-end justify-between pointer-events-none">
        <div ref={desktopSubtitleRef} className="opacity-0 pointer-events-auto max-w-md">
          <p className="text-xs uppercase tracking-[0.28em] text-[#ccff00] font-semibold mb-2">
            Navneet Sharma · Pune, India
          </p>
          <p className="text-white text-3xl lg:text-4xl tracking-tight leading-none mb-2">
            <span className="font-bold">Backend</span>{' '}
            <span className="font-light italic text-gray-300">Developer</span>
          </p>
          <p className="text-gray-300 text-sm lg:text-base font-light tracking-wide">
            Python <span className="text-[#ccff00] mx-1">·</span> Django{' '}
            <span className="text-[#ccff00] mx-1">·</span> Django REST Framework
          </p>
        </div>

        <div ref={desktopButtonsRef} className="opacity-0 pointer-events-auto flex items-center gap-3 lg:gap-4">
          <a
            href="#project"
            className="group w-11 h-11 lg:w-12 lg:h-12 rounded-full border border-gray-400/30 flex items-center justify-center backdrop-blur-md bg-black/50 hover:bg-[#ccff00] hover:border-[#ccff00] text-gray-200 hover:text-black transition-all duration-300"
            aria-label="Explore Selected Work"
          >
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 7L7 17M7 17H16M7 17V8" />
            </svg>
          </a>

          <a
            href="#project"
            className="px-5 py-2.5 rounded-full border border-white/15 flex items-center justify-center backdrop-blur-md bg-black/50 hover:bg-white/10 hover:border-white/40 transition-all"
          >
            <span className="text-gray-200 text-sm lg:text-base font-light tracking-wider">
              Projects
            </span>
          </a>

          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full border border-[#ccff00]/60 flex items-center justify-center backdrop-blur-md bg-[#ccff00] hover:bg-[#b8e600] transition-all"
          >
            <span className="text-black text-sm lg:text-base font-semibold tracking-wider">
              Contact
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
