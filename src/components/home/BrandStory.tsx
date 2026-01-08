import { useEffect, useRef, useState } from 'react';
import { Shield, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Swiss Precision',
    description: 'Every timepiece is crafted with meticulous attention to detail and Swiss-standard movements.',
  },
  {
    icon: Shield,
    title: 'Timeless Design',
    description: 'Contemporary aesthetics rooted in classic elegance that transcends fleeting trends.',
  },
  {
    icon: Award,
    title: 'Heritage Quality',
    description: 'Built to last generations with only the finest materials and master craftsmanship.',
  },
];

export const BrandStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-charcoal">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline */}
          <p
            className={`font-body text-xs tracking-[0.4em] uppercase text-primary mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Our Philosophy
          </p>

          {/* Title */}
          <h2
            className={`font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            The Art of Refined Luxury
          </h2>

          {/* Description */}
          <p
            className={`font-body text-lg text-muted-foreground font-light leading-relaxed mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            At Erricsson Dorra, we believe that true luxury lies in the details. Every piece in our 
            collection represents a commitment to excellence—from the selection of the finest materials 
            to the precision of our master craftsmen. We create more than timepieces and jewellery; 
            we craft heirlooms that tell your story.
          </p>

          {/* Decorative Line */}
          <div
            className={`mx-auto h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-16 transition-all duration-1000 ${
              isVisible ? 'w-32 opacity-100' : 'w-0 opacity-0'
            }`}
            style={{ transitionDelay: '500ms' }}
          />

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`text-center transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${600 + index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 mb-6 border border-primary/30 bg-primary/5">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg text-foreground mb-3">{feature.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
