// sections/Solution.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Solution = () => {
  const sectionRef = useRef(null);
  const solutionRef = useRef(null);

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
    ).fromTo(solutionRef.current.querySelector('.solution-bottle'),
      { scale: 0, rotation: 180, opacity: 0 },
      { 
        scale: 1, 
        rotation: 0, 
        opacity: 1, 
        duration: 1.5, 
        ease: "elastic.out(1, 0.5)" 
      },
      "-=0.3"
    ).fromTo(solutionRef.current.querySelectorAll('.solution-feature'),
      { x: 100, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.3, 
        ease: "power3.out" 
      },
      "-=0.5"
    );

    // Glow effect
    gsap.to(solutionRef.current.querySelector('.solution-bottle'), {
      boxShadow: "0 0 40px rgba(72, 187, 120, 0.8)",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, []);

  const features = [
    {
      icon: '🌊',
      title: 'Ocean-Bound Plastic',
      description: 'Made from plastics collected from coastal areas before they reach the ocean'
    },
    {
      icon: '🏭',
      title: 'Closed-Loop Manufacturing',
      description: 'Zero-waste production process with 100% renewable energy'
    },
    {
      icon: '📦',
      title: 'Eco-Packaging',
      description: '100% biodegradable and plant-based packaging materials'
    },
    {
      icon: '🔁',
      title: 'Take-Back Program',
      description: 'Return your bottle for recycling and get discount on next purchase'
    }
  ];

  return (
    <section id="solution" ref={sectionRef} className="min-h-screen bg-gradient-to-br from-blue-100 to-cyan-100 py-20">
      <div className="container mx-auto px-4">
        <div ref={solutionRef} className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Solution Content */}
          <div>
            <h2 className="section-title text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">Sustainable</span> Solution
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              AquaPure represents a new era in sustainable hydration. We've reimagined every aspect of the water bottle 
              to create a product that's not just better for you, but better for our planet.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="solution-feature flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Learn About Our Process
            </button>
          </div>

          {/* Bottle Visualization */}
          <div className="relative flex justify-center">
            <div className="solution-bottle relative w-80 h-96">
              {/* Main Bottle */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-2xl shadow-2xl">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-12 bg-cyan-300 rounded-t-lg"></div>
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-10 h-20 bg-cyan-200 rounded-full"></div>
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white text-center">
                  <div className="text-xl font-bold">AQUAPURE</div>
                  <div className="text-sm">ECO SERIES</div>
                </div>
              </div>
              
              {/* Sustainable Elements */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">🌱</span>
              </div>
              <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-xl">💧</span>
              </div>
              
              {/* Floating Particles */}
              <div className="absolute top-1/4 -right-8 w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-sm">⭐</span>
              </div>
            </div>

            {/* Environmental Impact Badge */}
            <div className="absolute bottom-8 left-0 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">200+</div>
                <div className="text-sm text-gray-600">Plastic bottles saved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-blue-600 mb-2">89%</div>
            <div className="text-gray-700">Reduced carbon footprint compared to plastic bottles</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-gray-700">Of materials are recyclable or biodegradable</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="text-4xl font-bold text-cyan-600 mb-2">2x</div>
            <div className="text-gray-700">More plastic removed from oceans than used</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;