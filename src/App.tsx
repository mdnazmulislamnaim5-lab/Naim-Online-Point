/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { AboutAndProof } from './components/AboutAndProof';
import { ApplicationSection } from './components/ApplicationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SERVICES } from './data/services';

export default function App() {
  const [selectedServiceName, setSelectedServiceName] = useState<string>(SERVICES[0].name);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToApply = () => {
    const applySection = document.getElementById('apply');
    if (applySection) {
      applySection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 400);
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedServiceName(serviceName);
    scrollToApply();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onApplyClick={scrollToApply} />
      <main>
        <Hero onApplyClick={scrollToApply} />
        <ServicesSection
          selectedServiceName={selectedServiceName}
          onSelectService={handleSelectService}
        />
        <AboutAndProof />
        <ApplicationSection
          selectedServiceName={selectedServiceName}
          onServiceChange={setSelectedServiceName}
          nameInputRef={nameInputRef}
        />
        <ContactSection />
      </main>
      <Footer onSelectService={handleSelectService} />
    </div>
  );
}
