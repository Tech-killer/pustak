import { useState } from 'react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Who is this eBook for?",
      answer: "This eBook is for entrepreneurs, app builders, coders, and marketers who want to start a profitable AI-based business even if they don’t have a tech co-founder or VC funding."
    },
    {
      question: "Is this eBook beginner-friendly?",
      answer: "Yes. It’s designed to be simple and practical. Whether you’re a student, freelancer, or full-time employee, you’ll find ideas you can realistically execute."
    },
    {
      question: "Can I start a business from this without a team?",
      answer: "Yes. Many of the ideas can be built solo using available tools or freelancers. The guide shows you how to start lean and scale."
    },
    {
      question: "How is this different from free content available online?",
      answer: "Most free content is scattered, vague, or outdated. This eBook is curated, structured, and designed for execution not just inspiration. It’s like having a startup mentor in PDF form."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-[#5c4bff] uppercase tracking-wider font-semibold">Questions</span>
          <h2 className="text-3xl font-bold mt-2 mb-4 text-white">Frequently Asked Questions</h2>
        </div>
        
        <div className="max-w-3xl mx-auto" data-aos="fade-up">
          <div className="accordion faq-accordion">
            {faqs.map((faq, index) => (
              <div key={index} className={`accordion-item ${activeIndex === index ? 'active' : ''}`}>
                <div 
                  className="accordion-header"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="flex-1">{faq.question}</span>
                  <i className={`fas ${activeIndex === index ? 'fa-minus' : 'fa-plus'} transition-transform duration-300`}></i>
                </div>
                <div className="accordion-content">
                  <p className="text-purple-300">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
