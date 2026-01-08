import { Hero } from '@/components/home/Hero';
import LuxurySection from '@/components/home/LuxurySection';
import { FeaturedCollections } from '@/components/home/FeaturedCollections';
import { BrandStory } from '@/components/home/BrandStory';
import { Bestsellers } from '@/components/home/Bestsellers';
import { TrustSection } from '@/components/home/TrustSection';

const Index = () => {
  return (
    <main>
      <Hero />
      <FeaturedCollections />
      <LuxurySection />
      <BrandStory />
      <Bestsellers />
      <TrustSection />
    </main>
  );
};

export default Index;
