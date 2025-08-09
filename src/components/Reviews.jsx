import { useState } from 'react';

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      rating: 4.5,
      text: "This book gave me clear, actionable AI business ideas that I could start immediately. Highly recommended!",
      author: "Adrian Cooper",
      avatar: "A",
      avatarColor: "#5c4bff"
    },
    {
      rating: 5,
      text: "Step-by-step explanations made complex ideas easy to understand and implement.",
      author: "Amelia Hayes",
      avatar: "A",
      avatarColor: "#a07bff"
    },
    {
      rating: 4,
      text: "A must-have for anyone looking to start an AI business with practical guidance.",
      author: "Skyler Reid",
      avatar: "S",
      avatarColor: "#6f5aff"
    },
    {
      rating: 4.5,
      text: "The insights in this book helped me launch my AI business in just three weeks. Now I'm earning more than my previous job!",
      author: "Rachel W.",
      avatar: "R",
      avatarColor: "#5c4bff"
    }
  ];

  const nextReview = () => {
    setCurrentReview((currentReview + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((currentReview - 1 + reviews.length) % reviews.length);
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="flex items-center text-yellow-400 text-xl">
        {[...Array(fullStars)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
        {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
        {[...Array(emptyStars)].map((_, i) => (
          <i key={i} className="far fa-star"></i>
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
          <span className="text-[#5c4bff] uppercase tracking-wider font-semibold text-sm">Testimonials</span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 mb-3 sm:mb-4 text-white leading-tight">Customer Ratings & Reviews</h2>
          <p className="text-sm sm:text-base lg:text-lg text-purple-300 max-w-2xl mx-auto leading-relaxed">
            These are just a few stories. The next review could be written by you once you launch your AI business.
          </p>
        </div>
      </div>
      
      <div className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="reviews-container max-w-4xl mx-auto" id="reviews-container">
          <div 
            className="review-card active bg-gradient-to-r from-[#1a1a3a]/50 to-[#2a2a5a]/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-purple-500/20"
            style={{ opacity: 1, transform: 'translateX(0)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
              <div className="flex items-center">
                {renderStars(reviews[currentReview].rating)}
              </div>
              <span className="sm:ml-3 text-purple-300 font-semibold text-sm sm:text-base">{reviews[currentReview].rating}/5</span>
            </div>
            <p className="text-purple-300 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">{reviews[currentReview].text}</p>
            <div className="flex items-center">
              <div 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold review-avatar text-sm sm:text-base"
                style={{ backgroundColor: reviews[currentReview].avatarColor }}
              >
                {reviews[currentReview].avatar}
              </div>
              <p className="ml-3 font-semibold text-white">{reviews[currentReview].author}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center mt-8">
          <button 
            className="review-nav-btn prev-btn" 
            onClick={prevReview}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="review-indicators flex space-x-2 mx-4">
            {reviews.map((_, index) => (
              <div
                key={index}
                className={`review-indicator ${index === currentReview ? 'active' : ''}`}
                onClick={() => setCurrentReview(index)}
              />
            ))}
          </div>
          <button 
            className="review-nav-btn next-btn" 
            onClick={nextReview}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
