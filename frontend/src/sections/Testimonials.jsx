// sections/Testimonials.js
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Testimonials = () => {
  const sectionRef = useRef(null);
  const testimonialsRef = useRef(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(sectionRef.current.querySelector('.section-title'), 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    ).fromTo(testimonialsRef.current,
      { scale: 0.9, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 1, 
        ease: "power3.out" 
      },
      "-=0.3"
    );

    // Auto-rotate testimonials
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Animate testimonial change
    gsap.to(testimonialsRef.current.querySelector('.testimonial-content'), {
      opacity: 0,
      y: 20,
      duration: 0.3,
      onComplete: () => {
        gsap.to(testimonialsRef.current.querySelector('.testimonial-content'), {
          opacity: 1,
          y: 0,
          duration: 0.5
        });
      }
    });
  }, [activeTestimonial]);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Fitness Instructor',
      rating: 5,
      text: 'As a fitness instructor, I recommend AquaPure to all my clients. The smart hydration tracking has helped me maintain optimal water intake during intense training sessions. The bottle is durable, leak-proof, and keeps water ice-cold for hours!',
      avatar: '👩‍💼',
      verified: true
    },
    {
      name: 'Michael Chen',
      role: 'Environmental Scientist',
      rating: 5,
      text: 'Finally, a product that aligns with my environmental values! The carbon-neutral manufacturing and use of ocean-bound plastics sets a new standard. I\'ve calculated that my AquaPure has already prevented over 200 plastic bottles from entering landfills.',
      avatar: '👨‍🔬',
      verified: true
    },
    {
      name: 'Emily Rodriguez',
      role: 'Frequent Traveler',
      rating: 5,
      text: 'This bottle has been my travel companion across 15 countries. The battery life is incredible, and the self-cleaning feature gives me peace of mind. It\'s survived everything from hiking mountains to business meetings.',
      avatar: '👩‍✈️',
      verified: true
    },
    {
      name: 'David Thompson',
      role: 'Office Manager',
      rating: 5,
      text: 'We ordered AquaPure bottles for our entire team, and the impact has been remarkable. Not only have we significantly reduced plastic waste, but the hydration reminders have improved overall wellness and productivity in the office.',
      avatar: '👨‍💼',
      verified: true
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Customers' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '50+', label: 'Countries' },
    { number: '98%', label: 'Would Recommend' }
  ];

  return (
    <section id="testimonials" ref={sectionRef} className="min-h-screen bg-gray-900 text-white py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl lg:text-5xl font-bold mb-4">
            Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-400">Thousands</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join our community of eco-conscious individuals who have transformed their hydration habits
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="text-3xl font-bold text-teal-400 mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div ref={testimonialsRef} className="max-w-4xl mx-auto mb-12">
          <div className="testimonial-content bg-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-start space-x-6">
              <div className="text-6xl">{testimonials[activeTestimonial].avatar}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{testimonials[activeTestimonial].name}</h3>
                    <p className="text-gray-400">{testimonials[activeTestimonial].role}</p>
                  </div>
                  {testimonials[activeTestimonial].verified && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded text-sm flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Verified Buyer
                    </span>
                  )}
                </div>
                
                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                
                <p className="text-gray-300 text-lg leading-relaxed">
                  "{testimonials[activeTestimonial].text}"
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial ? 'bg-teal-400 scale-125' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6">Featured In</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-300">EcoLife Magazine</div>
            <div className="text-2xl font-bold text-gray-300">Green Tech Review</div>
            <div className="text-2xl font-bold text-gray-300">Sustainable Living</div>
            <div className="text-2xl font-bold text-gray-300">Fitness Today</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;