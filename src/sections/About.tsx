import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { x: 20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-parchment py-[100px]">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Portrait */}
          <div ref={imageRef} className="flex justify-center lg:justify-start opacity-0">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute top-5 left-5 w-full h-full border-2 border-akan-gold/20 rounded-2xl -z-10" />
              {/* Portrait */}
              <img
                src="/images/author-portrait.jpg"
                alt="Michael Obie Balfour I"
                className="w-[300px] sm:w-[360px] h-[380px] sm:h-[440px] object-cover rounded-2xl shadow-book hover:scale-[1.02] transition-transform duration-400"
              />
            </div>
          </div>

          {/* Right Column - Bio */}
          <div ref={textRef} className="opacity-0">
            <p className="label-tag mb-4">About the Author</p>
            <h2 className="font-display text-[32px] sm:text-[36px] font-normal text-deep-forest">
              Michael Obie Balfour I
            </h2>
            <p className="font-body text-base leading-[1.7] text-deep-forest/80 mt-5">
              Michael Obie Balfour I is an entrepreneur, educator, and cultural
              advocate passionate about preserving and sharing African language,
              culture, and heritage. Through his work, he seeks to make Twi more
              accessible to learners across the world, especially those
              reconnecting with their roots and identity.
            </p>
            <p className="font-accent text-base italic text-akan-gold mt-5">
              Foreword by Dr. Donita Barnett Amissah
            </p>
            <a
              href="#"
              className="inline-block mt-6 font-body text-sm text-terracotta underline underline-offset-4 hover:no-underline transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
