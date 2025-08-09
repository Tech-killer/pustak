import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Header from './components/Header';
import Features from './components/Features';
import About from './components/About';
import Reviews from './components/Reviews';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });

    // Load external scripts
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const loadStyles = (href) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    };

    // Load external CSS and JS
    loadStyles('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css');
    
    // Load particles.js
    loadScript('https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js')
      .then(() => {
        console.log('Particles.js loaded');
      })
      .catch(console.error)
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Header />
      <main>
        <About />
        <Features />
        <Reviews />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}