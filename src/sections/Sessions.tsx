import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const sessionTypes = [
  {
    icon: User,
    title: '1-on-1 Private Session',
    description:
      "A personalized 45-minute video call focused on your specific learning goals. Perfect for pronunciation practice, conversation drills, or cultural Q&A.",
    features: [
      '45 minutes',
      'Personalized curriculum',
      'Video recording included',
      'Flexible scheduling',
    ],
    price: '$75',
    cta: 'Book Session',
    accent: 'terracotta',
  },
  {
    icon: Users,
    title: 'Group Twi Class',
    description:
      'Join a small group of 4-6 learners for a 60-minute interactive session. Practice conversations, learn from peers, and build community.',
    features: [
      '60 minutes',
      '4-6 learners',
      'Interactive exercises',
      'Community access',
    ],
    price: '$35',
    cta: 'Join a Class',
    accent: 'akan-gold',
  },
];

export default function Sessions() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [bookingModal, setBookingModal] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards[0],
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
        gsap.fromTo(
          validCards[1],
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="sessions" className="bg-warm-sand py-[100px]">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-12">
          <p className="label-tag mb-4">Live Learning</p>
          <h2 className="font-display text-[36px] sm:text-[40px] font-normal text-deep-forest">
            Practice Twi with Michael
          </h2>
          <p className="font-body text-base text-deep-forest/70 mt-3 max-w-[600px]">
            Book a live video session to practice conversation, get personalized
            feedback, or dive deeper into any chapter.
          </p>
        </div>

        {/* Booking Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sessionTypes.map((session, index) => {
            const Icon = session.icon;
            const isTerracotta = session.accent === 'terracotta';
            return (
              <div
                key={session.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-booking hover:scale-[1.02] hover:shadow-card transition-all duration-300 opacity-0"
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isTerracotta ? 'bg-terracotta/10' : 'bg-akan-gold/10'
                  }`}
                >
                  <Icon
                    size={24}
                    className={isTerracotta ? 'text-terracotta' : 'text-akan-gold'}
                  />
                </div>

                {/* Title */}
                <h3 className="font-body text-[22px] font-medium text-deep-forest mt-5">
                  {session.title}
                </h3>

                {/* Description */}
                <p className="font-body text-[15px] leading-[1.6] text-deep-forest/70 mt-3">
                  {session.description}
                </p>

                {/* Features */}
                <ul className="mt-5 space-y-2">
                  {session.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 font-body text-sm text-deep-forest/60"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isTerracotta ? 'bg-terracotta' : 'bg-akan-gold'
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="flex items-baseline gap-1 mt-8">
                  <span className="font-display text-4xl font-semibold text-terracotta">
                    {session.price}
                  </span>
                  <span className="font-body text-sm text-deep-forest/50">
                    /session
                  </span>
                </div>

                {/* CTA */}
                <button
                  onClick={() => setBookingModal(session.title)}
                  className="w-full mt-6 font-body text-[15px] font-medium bg-terracotta text-white py-4 rounded-full hover:scale-[1.03] transition-transform duration-300"
                >
                  {session.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Booking Modal */}
      {bookingModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-forest/40 backdrop-blur-sm p-4"
          onClick={() => setBookingModal(null)}
        >
          <div
            className="bg-parchment rounded-2xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl text-deep-forest">
              Book {bookingModal}
            </h3>
            <p className="font-body text-sm text-deep-forest/70 mt-2">
              This feature will be available soon. Enter your email to be
              notified when booking opens.
            </p>
            <div className="mt-6 flex gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 font-body text-sm px-4 py-3 rounded-full border border-warm-sand bg-white focus:outline-none focus:border-terracotta transition-colors"
              />
              <button className="font-body text-sm font-medium bg-terracotta text-white px-6 py-3 rounded-full hover:scale-[1.03] transition-transform">
                Notify Me
              </button>
            </div>
            <button
              onClick={() => setBookingModal(null)}
              className="mt-4 font-body text-sm text-deep-forest/50 hover:text-deep-forest transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
