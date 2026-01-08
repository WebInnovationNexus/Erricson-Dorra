import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  shop: [
    { name: 'Watches', href: '/watches' },
    { name: 'Jewellery', href: '/jewellery' },
    { name: 'Limited Edition', href: '/limited-edition' },
    { name: 'New Arrivals', href: '/' },
  ],
  information: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Heritage', href: '/about' },
    { name: 'Craftsmanship', href: '/about' },
    { name: 'Press', href: '/contact' },
  ],
  customerCare: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'Shipping & Returns', href: '/contact' },
    { name: 'Care Guide', href: '/contact' },
    { name: 'Warranty', href: '/contact' },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-charcoal border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-display text-xl tracking-[0.15em] text-foreground">
                ERRICSSON <span className="text-primary">DORRA</span>
              </span>
            </Link>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Crafting timeless luxury for the modern classic. 
              Swiss precision meets exceptional design.
            </p>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@erricssondorra.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span>+27 21 123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Cape Town, South Africa</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase mb-6 text-foreground">
              Shop
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase mb-6 text-foreground">
              Information
            </h4>
            <ul className="space-y-3">
              {footerLinks.information.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase mb-6 text-foreground">
              Customer Care
            </h4>
            <ul className="space-y-3">
              {footerLinks.customerCare.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-muted-foreground tracking-wide">
            © 2024 Erricsson Dorra. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-body text-xs text-muted-foreground tracking-wide">
              Privacy Policy
            </span>
            <span className="font-body text-xs text-muted-foreground tracking-wide">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
