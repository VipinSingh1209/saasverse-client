import Image from 'next/image';

import Hero from './components/Hero';

import Footer from './components/Footer';

import HeroMountainSection from './digital-services/HeroMountainSection';
import Section6 from './components/Journey/Section6';
import PremiumFAQSection from './components/PremiumFAQSection';

import PremiumNavbar from './digital-services/PremiumNavbar';
import BrandsStrip from './digital-services/BrandsStrip';
import AboutUsSection from './digital-services/AboutUsSection';

export default function Home() {
  return (
    <>
      <PremiumNavbar />
      <Hero light />

      <HeroMountainSection />
      <Section6 />
      <BrandsStrip />

      <AboutUsSection />
      <PremiumFAQSection />
      <Footer />
    </>
  );
}
