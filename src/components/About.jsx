const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-32 relative">
      <div className="bg-stars"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Card */}
        <div className="bg-gradient-to-r from-[#3a2f8f] to-[#6f5aff] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 max-w-6xl mx-auto mb-16 sm:mb-20 lg:mb-24 shadow-glow overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 sm:w-48 lg:w-64 h-32 sm:h-48 lg:h-64 bg-white opacity-5 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 sm:w-36 lg:w-48 h-24 sm:h-36 lg:h-48 bg-white opacity-3 rounded-full -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-8 sm:mb-10 lg:mb-12" data-aos="fade-up">
              <span className="text-[#a07bff] uppercase tracking-wider font-semibold text-xs sm:text-sm">About the Guide</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white leading-tight">About the Book</h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
              <div className="space-y-4 sm:space-y-6 order-2 lg:order-1" data-aos="fade-right">
                <p className="text-lg sm:text-xl lg:text-xl text-purple-100 leading-relaxed font-medium">
                  Discover the comprehensive guide that has helped over 500 entrepreneurs launch successful AI businesses.
                </p>
                <p className="text-base sm:text-lg text-purple-200 leading-relaxed">
                  This ebook contains 50 carefully researched business ideas with detailed implementation strategies, 
                  market analysis, and monetization plans.
                </p>
                <p className="text-base sm:text-lg text-purple-200 leading-relaxed">
                  Join the community of successful AI entrepreneurs who started with this guide.
                </p>
              </div>
              
              <div className="space-y-4" data-aos="fade-left">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#5c4bff] to-[#a07bff] rounded-full flex items-center justify-center">
                      <i className="fas fa-lightbulb text-white text-lg"></i>
                    </div>
                    <h3 className="text-white font-bold text-lg">50 Business Ideas</h3>
                  </div>
                  <p className="text-purple-200 text-sm">Carefully researched and validated AI business concepts ready for implementation.</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#5c4bff] to-[#a07bff] rounded-full flex items-center justify-center">
                      <i className="fas fa-chart-line text-white text-lg"></i>
                    </div>
                    <h3 className="text-white font-bold text-lg">Market Analysis</h3>
                  </div>
                  <p className="text-purple-200 text-sm">Detailed market research and competitor analysis for each business model.</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#5c4bff] to-[#a07bff] rounded-full flex items-center justify-center">
                      <i className="fas fa-rocket text-white text-lg"></i>
                    </div>
                    <h3 className="text-white font-bold text-lg">Implementation Guides</h3>
                  </div>
                  <p className="text-purple-200 text-sm">Step-by-step instructions and monetization strategies for each idea.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
