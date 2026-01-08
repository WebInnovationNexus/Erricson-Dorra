import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-watch.jpg';

export const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className={`absolute inset-0 transition-transform duration-[2s] ease-out ${
          isLoaded ? 'scale-100' : 'scale-110'
        }`}
      >
        <img
          src={heroImage}
          alt="Erricsson Dorra Luxury Watch"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-background/30" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          {/* Subtitle */}
          <p
            className={`font-body text-xs tracking-[0.4em] uppercase text-primary mb-6 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            Luxury Timepieces & Jewellery
          </p>

          {/* Title */}
          <h1
            className={`font-display text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            ERRICSSON DORRA
          </h1>

          {/* Tagline */}
          <p
            className={`font-body text-lg md:text-xl text-foreground/70 font-light tracking-wide mb-10 max-w-2xl mx-auto transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '700ms' }}
          >
            Tailored for the Modern Classic
          </p>

          {/* CTA */}
          <div
            className={`transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1000ms' }}
          >
            <Link to="/watches">
              <Button variant="hero" size="xl">
                Discover Collection
              </Button>
            </Link>
          </div>

          {/* Decorative Line */}
          <div
            className={`mt-16 mx-auto h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent transition-all duration-1000 ${
              isLoaded ? 'w-24 opacity-100' : 'w-0 opacity-0'
            }`}
            style={{ transitionDelay: '1500ms' }}
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-foreground/40">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-primary/50 to-transparent animate-pulse" />
      </div>
    </section>
  );
};
