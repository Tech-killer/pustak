const CTA = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="cta-card" data-aos="zoom-in">
          <div className="relative text-center">
            <span className="text-[#5c4bff] uppercase tracking-wider font-semibold text-sm">Limited Time Offer</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4 sm:mb-6 animated-heading leading-tight">
              Your AI Business Journey Starts Here
            </h2>
            <p className="text-purple-300 text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              See what AI business idea #18 can do for you
            </p>
            
            <div className="space-y-6 sm:space-y-8">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="button-primary-large group w-full sm:w-auto shadow-2xl">
                  <span>Buy Now</span>
                  <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform duration-300"></i>
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm">
                <div className="flex items-center gap-2 text-purple-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="font-medium">Grab Your Copy Now</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
