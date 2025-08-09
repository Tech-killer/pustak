import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1a1a4d]/80 backdrop-blur-md text-purple-300 py-12 sm:py-16 lg:py-20 mt-16 sm:mt-20 lg:mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8 lg:mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="text-2xl sm:text-3xl font-semibold text-white flex items-center mb-4 sm:mb-6">
              <span className="text-[#5c4bff] mr-1">P</span>ustak
            </div>
            <p className="text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
              Empowering the next generation of AI entrepreneurs with actionable business ideas and implementation guides.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="social-icon w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5c4bff] transition-colors">
                <i className="fab fa-twitter text-sm"></i>
              </a>
              <a href="#" className="social-icon w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5c4bff] transition-colors">
                <i className="fab fa-facebook-f text-sm"></i>
              </a>
              <a href="#" className="social-icon w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5c4bff] transition-colors">
                <i className="fab fa-instagram text-sm"></i>
              </a>
              <a href="#" className="social-icon w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#5c4bff] transition-colors">
                <i className="fab fa-linkedin-in text-sm"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-base sm:text-lg">Quick Links</h4>
            <ul className="space-y-3 text-sm sm:text-base">
              <li>
                <button 
                  onClick={() => scrollToSection('features')} 
                  className="hover:text-white transition-colors duration-300 text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="hover:text-white transition-colors duration-300 text-left"
                >
                  About the Book
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('reviews')} 
                  className="hover:text-white transition-colors duration-300 text-left"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button className="hover:text-white transition-colors duration-300 text-left">
                  Get Started
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-base sm:text-lg">Resources</h4>
            <ul className="space-y-3 text-sm sm:text-base">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  Free AI Tools Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  Newsletter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-300">
                  Support
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-base sm:text-lg">Subscribe</h4>
            <p className="text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">Get weekly AI business tips and updates</p>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="px-4 py-3 rounded-lg text-gray-900 text-sm sm:text-base flex-1 focus:outline-none focus:ring-2 focus:ring-[#5c4bff] bg-white/90"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button 
                type="submit" 
                className="bg-[#5c4bff] hover:bg-[#7a6bff] px-6 py-3 rounded-lg transition-colors duration-300 font-medium text-white flex-shrink-0"
              >
                <i className="fas fa-paper-plane mr-2 sm:mr-0"></i>
                <span className="sm:hidden">Subscribe</span>
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-purple-900/30 pt-6 sm:pt-8 lg:pt-8 mt-8 lg:mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm sm:text-base text-center sm:text-left">© 2024 Pustak. All rights reserved.</p>
          <div className="flex flex-wrap justify-center sm:justify-end space-x-4 sm:space-x-6 text-sm sm:text-base">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
