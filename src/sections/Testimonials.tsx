import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Michael's approach made Twi feel accessible for the first time. Within weeks, I was having real conversations with my grandmother.",
    name: 'Ama K.',
    location: 'Accra',
  },
  {
    quote:
      "The video lessons are beautifully structured. I love how each chapter weaves in cultural context — it makes the language come alive.",
    name: 'Kwesi M.',
    location: 'London',
  },
  {
    quote:
      "The 1-on-1 sessions transformed my confidence. Michael is patient, encouraging, and deeply knowledgeable about Akan culture.",
    name: 'Nia J.',
    location: 'Atlanta',
  },
  {
    quote:
      "I bought this course to reconnect with my heritage. Best decision I've made — the book and live sessions complement each other perfectly.",
    name: 'Yaw B.',
    location: 'Toronto',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (index === activeIndex || isFading) return;
      setIsFading(true);
      setTimeout(() => {
        setActiveIndex(index);
        setIsFading(false);
      }, 300);
    },
    [activeIndex, isFading]
  );

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        setIsFading(false);
      }, 300);
    }, 5000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = testimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="bg-deep-forest py-[100px] lg:py-[120px] opacity-0"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-akan-gold mb-4">
            Student Stories
          </p>
          <h2 className="font-display text-[32px] sm:text-[36px] font-normal text-white">
            What Our Learners Say
          </h2>
        </div>

        {/* Testimonial Content */}
        <div className="text-center min-h-[200px] flex flex-col items-center justify-center">
          <blockquote
            className={`transition-opacity duration-500 ${
              isFading ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <p className="font-display text-xl sm:text-2xl font-normal text-white leading-[1.6] max-w-[800px] mx-auto">
              "{current.quote}"
            </p>
            <footer className="mt-8">
              <p className="font-body text-[15px] font-medium text-akan-gold">
                {current.name}
              </p>
              <p className="font-body text-sm text-white/60 mt-1">
                {current.location}
              </p>
            </footer>
          </blockquote>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-terracotta scale-110'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
