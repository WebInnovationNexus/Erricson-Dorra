import { useEffect, useState } from 'react';
import { Clock, Gem, Heart } from 'lucide-react';
import heroImage from '@/assets/hero-watch.jpg';

const values = [
  {
    icon: Clock,
    title: 'Precision',
    description: 'Every detail is considered. Every mechanism is perfected. We obsess over the smallest elements because excellence lies in precision.',
  },
  {
    icon: Gem,
    title: 'Quality',
    description: 'We source only the finest materials—18k gold, Swiss movements, genuine leather, and precious stones of exceptional clarity.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Our master craftsmen bring decades of experience and genuine love for their craft to every piece they create.',
  },
];

const About = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <img
          src={heroImage}
          alt="Erricsson Dorra Craftsmanship"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <p
              className={`font-body text-xs tracking-[0.4em] uppercase text-primary mb-4 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Our Story
            </p>
            <h1
              className={`font-display text-4xl md:text-5xl lg:text-6xl text-foreground transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '150ms' }}
            >
              About Erricsson Dorra
            </h1>
          </div>
        </div>
      </section>

      {/* Heritage */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className={`font-display text-3xl md:text-4xl text-foreground mb-8 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              A Legacy of Excellence
            </h2>
            <p
              className={`font-body text-lg text-muted-foreground font-light leading-relaxed mb-6 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '450ms' }}
            >
              Founded with a vision to redefine luxury for the modern gentleman, Erricsson Dorra 
              represents the perfect union of Swiss precision and contemporary design. Our journey 
              began with a simple belief: that true luxury should be both timeless and personal.
            </p>
            <p
              className={`font-body text-lg text-muted-foreground font-light leading-relaxed transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              Today, we continue to honor that founding principle, creating timepieces and jewellery 
              that speak to those who appreciate the finer things—not for status, but for the quiet 
              confidence that comes from knowing you've chosen the best.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-charcoal">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4">
              What We Stand For
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`text-center transition-all duration-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${700 + index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-primary/30 bg-primary/5">
                  <value.icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-foreground mb-4">{value.title}</h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4">
              Our Promise
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8">
              A Commitment to You
            </h2>
            <p className="font-body text-lg text-muted-foreground font-light leading-relaxed">
              When you choose Erricsson Dorra, you're not just purchasing a product—you're investing 
              in a legacy. Each piece comes with our lifetime guarantee of authenticity, our commitment 
              to exceptional service, and the assurance that you own something truly special. 
              Welcome to the Erricsson Dorra family.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
