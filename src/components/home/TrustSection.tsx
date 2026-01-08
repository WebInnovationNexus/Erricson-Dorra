import { useEffect, useRef, useState } from 'react';
import { Shield, Package, Truck, Award } from 'lucide-react';

const trustFeatures = [
  {
    icon: Shield,
    title: 'Secure Checkout',
    description: 'Bank-level encryption for all transactions',
  },
  {
    icon: Package,
    title: 'Premium Packaging',
    description: 'Luxury presentation boxes included',
  },
  {
    icon: Truck,
    title: 'Global Shipping',
    description: 'Insured delivery worldwide',
  },
  {
    icon: Award,
    title: 'Authenticity Guaranteed',
    description: 'Certificate with every purchase',
  },
];

export const TrustSection = () => {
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
    <section ref={sectionRef} className="py-16 lg:py-20 bg-charcoal border-y border-border/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {trustFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className={`text-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 mb-4 text-primary">
                <feature.icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-sm tracking-wide text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="font-body text-xs text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
