const Features = () => {
  const features = [
    {
      icon: "🔍",
      title: "No More Idea Overwhelm",
      description: "Get 50 fresh, profitable AI business ideas no more endless searching or second-guessing.",
      delay: "100"
    },
    {
      icon: "🧠",
      title: "Clarity on What to Build & How",
      description: "Each idea includes what to build, how it works, and how to monetize so you're never stuck.",
      delay: "200"
    },
    {
      icon: "⏱️",
      title: "Save Months of Research",
      description: "No more wasting months on research get high-potential, ready to execute ideas across industries.",
      delay: "300"
    },
    {
      icon: "📊",
      title: "Market Validation",
      description: "Each business idea has been validated with real market research and competitor analysis.",
      delay: "400"
    },
    {
      icon: "💸",
      title: "Monetization Strategies",
      description: "Detailed revenue models and pricing strategies for each business idea to maximize profit.",
      delay: "500"
    },
    {
      icon: "🚀",
      title: "Quick-Start Guides",
      description: "Step-by-step implementation guides to take you from idea to launch in the shortest time possible.",
      delay: "600"
    }
  ];

  return (
    <section id="features" className="py-16 sm:py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
          <span className="text-[#5c4bff] uppercase tracking-wider font-semibold text-sm">Key Benefits</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 mb-3 sm:mb-4 text-white leading-tight">Highlights of the Book</h2>
          <p className="text-sm sm:text-base lg:text-lg text-purple-300 max-w-2xl mx-auto leading-relaxed">
            Discover why thousands of aspiring entrepreneurs are using this guide to launch their AI businesses
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 text-purple-300 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card group hover-lift transform-gpu" 
              data-aos="fade-up" 
              data-aos-delay={feature.delay}
            >
              <div className="feature-icon group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="font-semibold mb-3 text-white text-lg sm:text-xl leading-tight">{feature.title}</h3>
              <p className="text-purple-300 text-sm sm:text-base leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
