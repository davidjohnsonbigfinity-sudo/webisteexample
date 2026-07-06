import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column elements stagger in
      const leftElements = leftRef.current?.querySelectorAll('.animate-in');
      if (leftElements) {
        gsap.fromTo(
          leftElements,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.2,
          }
        );
      }

      // Book cover fades in and scales
      if (bookRef.current) {
        gsap.fromTo(
          bookRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            delay: 0.3,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-[72px]"
      style={{
        background:
          'linear-gradient(135deg, rgba(212,160,23,0.04) 0%, transparent 50%, transparent 100%)',
      }}
    >
      <div className="section-container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-8 items-center min-h-[calc(100dvh-72px)] py-12">
          {/* Left Column */}
          <div ref={leftRef} className="flex flex-col justify-center order-2 lg:order-1">
            <p className="label-tag mb-5 animate-in opacity-0">
              Learn. Speak. Connect.
            </p>

            <h1 className="font-display text-[48px] sm:text-[56px] lg:text-[64px] font-normal text-deep-forest leading-[1.1] animate-in opacity-0">
              THE MODERN
              <br />
              TWI GUIDE
            </h1>

            <p className="font-accent text-xl sm:text-2xl font-light italic text-deep-forest/70 mt-4 animate-in opacity-0">
              A Practical Approach to Learning the Akan Language
            </p>

            <p className="font-body text-base text-deep-forest/80 leading-[1.7] mt-6 max-w-[480px] animate-in opacity-0">
              Build essential vocabulary, gain confidence in pronunciation, and
              connect with Akan culture through practical, culturally-grounded
              lessons.
            </p>

            <div className="flex flex-wrap gap-4 mt-8 animate-in opacity-0">
              <a
                href="#chapters"
                onClick={(e) => handleScrollTo(e, '#chapters')}
                className="font-body text-sm font-medium bg-terracotta text-white px-8 py-[14px] rounded-full hover:scale-[1.03] transition-transform duration-300"
              >
                Explore Chapters
              </a>
              <a
                href="#sessions"
                onClick={(e) => handleScrollTo(e, '#sessions')}
                className="font-body text-sm font-medium border border-deep-forest text-deep-forest px-8 py-[14px] rounded-full hover:bg-deep-forest hover:text-parchment transition-all duration-300"
              >
                Book a Live Session
              </a>
            </div>

            <p className="font-body text-[13px] text-deep-forest/50 mt-8 animate-in opacity-0">
              By Michael Obie Balfour I
            </p>
          </div>

          {/* Right Column - Book Cover */}
          <div className="flex items-center justify-center order-1 lg:order-2">
            <div className="relative">
              {/* Decorative halo */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full bg-akan-gold/[0.08] -z-10"
                style={{ filter: 'blur(40px)' }}
              />
              {/* Book cover */}
              <div
                ref={bookRef}
                className="animate-float opacity-0"
                style={{ perspective: '1000px' }}
              >
                <img
                  src="/images/hero-book.jpg"
                  alt="The Modern Twi Guide - Book Cover"
                  className="w-[280px] sm:w-[340px] lg:w-[380px] rounded-lg shadow-book hover:scale-[1.02] transition-transform duration-400"
                  style={{
                    boxShadow:
                      '0 20px 60px rgba(26, 46, 38, 0.15), 0 4px 12px rgba(26, 46, 38, 0.1)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
