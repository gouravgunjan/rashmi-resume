import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import CaseStudy from './components/CaseStudy';
import Timeline from './components/Timeline';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-white font-sans text-slate-700">
      <Header />
      <main>
        <Hero />
        <Skills />
        <CaseStudy />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
}
