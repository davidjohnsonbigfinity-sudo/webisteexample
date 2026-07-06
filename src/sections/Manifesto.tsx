import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-deep-forest py-[120px] lg:py-[140px]"
    >
      <div className="max-w-[800px] mx-auto px-6 text-center">
        {/* Decorative Adinkra-inspired pattern */}
        <svg
          className="mx-auto mb-10 w-[60px] h-[20px]"
          viewBox="0 0 60 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="0" y="8" width="12" height="4" rx="2" fill="#D4A017" fillOpacity="0.4" />
          <rect x="16" y="4" width="12" height="12" rx="2" fill="#D4A017" fillOpacity="0.4" />
          <rect x="32" y="8" width="12" height="4" rx="2" fill="#D4A017" fillOpacity="0.4" />
          <rect x="48" y="4" width="12" height="12" rx="2" fill="#D4A017" fillOpacity="0.4" />
        </svg>

        <blockquote ref={quoteRef} className="opacity-0">
          <p className="font-display text-2xl sm:text-[32px] font-normal text-white leading-[1.5]">
            "Learning Twi is more than learning a language — it is a doorway
            into family, heritage, identity, and one of West Africa's rich Akan
            traditions."
          </p>
          <cite className="block mt-8 font-accent text-base italic text-akan-gold not-italic">
            — Michael Obie Balfour I
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
