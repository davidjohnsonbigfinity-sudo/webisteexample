import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: '01',
    title: 'Foundations of Twi',
    description: 'Master the alphabet, basic sounds, and pronunciation rules.',
    duration: '12 videos · 2h 30m',
    thumbnail: '/images/chapter-thumb-1.jpg',
    tint: 'rgba(199, 91, 42, 0.08)',
  },
  {
    number: '02',
    title: 'Everyday Greetings & Expressions',
    description: 'Learn essential greetings, introductions, and daily phrases.',
    duration: '10 videos · 2h 15m',
    thumbnail: '/images/chapter-thumb-2.jpg',
    tint: 'rgba(212, 160, 23, 0.08)',
  },
  {
    number: '03',
    title: 'Family & Relationships',
    description: 'Vocabulary for family members, social bonds, and connections.',
    duration: '8 videos · 1h 45m',
    thumbnail: '/images/chapter-thumb-3.jpg',
    tint: 'rgba(26, 46, 38, 0.05)',
  },
  {
    number: '04',
    title: 'Food & Culture',
    description: 'Explore cuisine, dining customs, and cultural traditions.',
    duration: '9 videos · 2h',
    thumbnail: '/images/chapter-thumb-4.jpg',
    tint: 'rgba(199, 91, 42, 0.08)',
  },
  {
    number: '05',
    title: 'Travel & Directions',
    description: 'Navigate confidently with location and transportation vocabulary.',
    duration: '7 videos · 1h 30m',
    thumbnail: '/images/chapter-thumb-5.jpg',
    tint: 'rgba(212, 160, 23, 0.08)',
  },
  {
    number: '06',
    title: 'Deep Conversations',
    description: 'Express opinions, emotions, and engage in meaningful dialogue.',
    duration: '11 videos · 2h 45m',
    thumbnail: '/images/chapter-thumb-6.jpg',
    tint: 'rgba(26, 46, 38, 0.05)',
  },
];

export default function Chapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards with stagger
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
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
    <section ref={sectionRef} id="chapters" className="bg-parchment py-[100px]">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-12">
          <p className="label-tag mb-4">Course Content</p>
          <h2 className="font-display text-[36px] sm:text-[40px] font-normal text-deep-forest">
            Your Path to Twi Fluency
          </h2>
          <p className="font-body text-base text-deep-forest/60 mt-3 max-w-[600px]">
            Each chapter includes video explanations, vocabulary practice, and
            cultural insights.
          </p>
        </div>

        {/* Chapter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.number}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group bg-parchment border border-warm-sand rounded-2xl overflow-hidden cursor-pointer opacity-0
                hover:-translate-y-1 hover:shadow-card hover:border-akan-gold/30 transition-all duration-300"
            >
              {/* Thumbnail */}
              <div
                className="relative aspect-video overflow-hidden"
                style={{ backgroundColor: chapter.tint }}
              >
                <img
                  src={chapter.thumbnail}
                  alt={chapter.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-400"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-deep-forest/10 group-hover:bg-deep-forest/20 transition-colors duration-300">
                  <div className="w-14 h-14 rounded-full bg-terracotta flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Play size={22} fill="white" className="text-white ml-1" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="font-accent text-sm italic text-terracotta">
                  Chapter {chapter.number}
                </p>
                <h3 className="font-body text-lg font-medium text-deep-forest mt-1">
                  {chapter.title}
                </h3>
                <p className="font-body text-sm text-deep-forest/60 mt-2">
                  {chapter.description}
                </p>
                <p className="font-body text-xs text-deep-forest/40 mt-3">
                  {chapter.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
