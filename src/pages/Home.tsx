import React from 'react';
import Hero from '../components/home/Hero';
import TrustSection from '../components/home/TrustSection';
import ServicesPreview from '../components/home/ServicesPreview';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <div className="pt-20">
      <Hero />
      <TrustSection />
      <ServicesPreview />
      <CTABanner />
    </div>
  );
}
