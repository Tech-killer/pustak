import { useEffect } from 'react';

const Header = () => {
    useEffect(() => {
        // Initialize particles.js if available
        if (window.particlesJS) {
            window.particlesJS.load('particles-js', '/particles.json', function() {
                console.log('Particles.js loaded successfully');
            });
        }
    }, []);

    return (
        <header className="relative min-h-screen flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div id="particles-js" className="absolute inset-0"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a23]/40 to-[#0a0a23]/95"></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">
                    <div className="space-y-6 sm:space-y-8 order-2 lg:order-1" data-aos="fade-right">
                        <div className="space-y-4 sm:space-y-6">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-gradient">
                                The next wave of successful startups will be built on AI
                            </h1>
                            <div className="space-y-3 sm:space-y-4">
                                <p className="text-lg sm:text-xl lg:text-2xl text-white font-semibold leading-relaxed">
                                    Why waste months figuring out what to build?
                                </p>
                                <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                                    With 50 carefully researched AI business models, this ebook shows you exactly how to start, monetize, and grow—even if you're starting from scratch.
                                </p>
                            </div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-[#5c4bff]/10 to-[#a07bff]/10 border border-[#5c4bff]/30 rounded-xl p-4 sm:p-6 backdrop-blur-sm transform hover:scale-[1.02] transition-all duration-500">
                            <p className="text-[#a07bff] font-medium italic text-base sm:text-lg flex items-start sm:items-center">
                                <i className="fas fa-users mr-3 text-[#5c4bff] text-lg sm:text-xl mt-1 sm:mt-0 flex-shrink-0"></i>
                                More than 500 entrepreneurs have bought this book and are building profitable AI businesses!
                            </p>
                        </div>
                    </div>
                    
                    <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md xl:max-w-lg mx-auto order-1 lg:order-2" data-aos="fade-up" data-aos-delay="200">
                        <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-r from-[#5c4bff]/20 to-[#a07bff]/20 rounded-2xl blur-2xl animate-pulse opacity-75"></div>
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#5c4bff] to-[#a07bff] rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                            <img 
                                src="https://i.ibb.co/R49Dm5B8/Screenshot-2025-08-09-at-7-29-42-PM.png" 
                                alt="AI Business Guide Book"
                                className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[360px] xl:max-w-[400px] h-auto rounded-xl shadow-2xl transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-700 ease-out border border-white/10 mx-auto"
                            />
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/20 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
