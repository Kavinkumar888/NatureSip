// sections/Features.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Features = () => {
  const sectionRef = useRef(null);
  const featuresRef = useRef(null);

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
    ).fromTo(featuresRef.current.children,
      { y: 80, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.2, 
        ease: "power3.out" 
      },
      "-=0.3"
    );

    // Hover animations for feature cards
    const featureCards = featuresRef.current.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -10,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out"
        });
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });
      });
    });
  }, []);

  const features = [
    {
      icon: '♻️',
      title: '100% Recycled Materials',
      description: 'Made from certified recycled plastics and sustainable materials',
      details: ['Ocean-bound plastic collection', 'Post-consumer recycled content', 'Closed-loop manufacturing']
    },
    {
      icon: '🌡️',
      title: 'Temperature Control',
      description: 'Keep drinks cold for 24h or hot for 12h with vacuum insulation',
      details: ['Double-wall vacuum insulation', 'BPA-free stainless steel', 'Sweat-proof exterior']
    },
    {
      icon: '⚡',
      title: 'Smart Technology',
      description: 'Integrated hydration tracking and smart lid with LED display',
      details: ['Bluetooth connectivity', 'Hydration reminders', 'Battery life: 7 days']
    },
    {
      icon: '💧',
      title: 'Self-Cleaning',
      description: 'UV-C LED technology eliminates 99.9% of bacteria and viruses',
      details: ['Automatic cleaning cycles', 'Manual activation option', 'Battery-powered UV system']
    },
    {
      icon: '🎨',
      title: 'Modular Design',
      description: 'Interchangeable lids, sleeves, and accessories for customization',
      details: ['10+ color options', 'Accessory ecosystem', 'Easy replacement parts']
    },
    {
      icon: '🌍',
      title: 'Carbon Neutral',
      description: 'Carbon-neutral shipping and manufacturing process',
      details: ['Carbon offset programs', 'Eco-friendly packaging', 'Green energy facilities']
    }
  ];

  return (
    <section id="features" ref={sectionRef} className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Innovative <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-green-500">Features</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AquaPure combines cutting-edge technology with sustainable design to deliver the ultimate hydration experience
          </p>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 transition-all duration-300 cursor-pointer"
            >
              <div className="feature-icon w-20 h-20 bg-gradient-to-r from-teal-400 to-green-500 rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 mb-4 text-center">
                {feature.description}
              </p>
              
              <ul className="space-y-2">
                {feature.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mr-3"></div>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech Specs */}
        <div className="mt-20 bg-gradient-to-r from-teal-50 to-green-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technical Specifications</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-600">750ml</div>
              <div className="text-gray-600">Capacity</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600">380g</div>
              <div className="text-gray-600">Weight</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600">24h</div>
              <div className="text-gray-600">Cold Retention</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-600">2y</div>
              <div className="text-gray-600">Warranty</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;