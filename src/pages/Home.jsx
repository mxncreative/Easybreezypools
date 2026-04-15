import React from 'react';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import TrustBar from '@/components/landing/TrustBar';
import ValueProps from '@/components/landing/ValueProps';
import Services from '@/components/landing/Services';
import BrandDifferentiator from '@/components/landing/BrandDifferentiator';
import SocialProof from '@/components/landing/SocialProof';
import ServiceArea from '@/components/landing/ServiceArea';
import FinalCTA from '@/components/landing/FinalCTA';
import Footer from '@/components/landing/Footer';
import StickyMobileCTA from '@/components/landing/StickyMobileCTA';

const HERO_IMAGE = "https://media.base44.com/images/public/69ce9b45350d7129656d1580/816e6d6d4_generated_cf3afcb8.png";
const AREA_IMAGE = "https://media.base44.com/images/public/69ce9b45350d7129656d1580/3d8e9014e_generated_5323ad42.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body overflow-x-hidden">
      <Navbar />
      <HeroSection heroImage={HERO_IMAGE} />
      <TrustBar />
      <ValueProps />
      <Services />
      <BrandDifferentiator />
      <SocialProof />
      <ServiceArea areaImage={AREA_IMAGE} />
      <FinalCTA />
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}