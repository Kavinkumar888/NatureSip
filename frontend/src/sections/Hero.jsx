// sections/Hero.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const bottleRef = useRef(null);
  const textRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(textRef.current.querySelectorAll('h1, p, .hero-badge'), 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.3, ease: "power3.out" }
    )
    .fromTo(bottleRef.current, 
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 1.5, ease: "elastic.out(1, 0.5)" },
      "-=0.5"
    )
    .fromTo(ctaRef.current, 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    );

    // Parallax effect
    gsap.to(bottleRef.current, {
      y: -100,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  return (
    <section id="home" ref={heroRef} className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-green-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div ref={textRef} className="text-center lg:text-left">
            <div className="hero-badge inline-block bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🌱 100% Eco-Friendly • ♻️ Fully Recyclable
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Hydrate <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-green-500">Sustainably</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Meet AquaPure - the revolutionary eco-friendly water bottle that combines cutting-edge design with environmental responsibility. 
              Join thousands in reducing plastic waste while enjoying premium hydration.
            </p>
            
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-teal-500 to-green-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                Shop Now - From $29.99
              </button>
              <button className="border-2 border-teal-500 text-teal-600 px-8 py-4 rounded-full font-semibold hover:bg-teal-50 transition-all duration-300">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-md mx-auto lg:mx-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-600">50K+</div>
                <div className="text-sm text-gray-500">Bottles Sold</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-600">200K+</div>
                <div className="text-sm text-gray-500">Plastic Bottles Saved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-600">4.9★</div>
                <div className="text-sm text-gray-500">Customer Rating</div>
              </div>
            </div>
          </div>

          {/* Bottle Visual */}
          <div className="relative flex justify-center">
            <div 
              ref={bottleRef}
              className="relative w-64 h-80 bottle-tilt"
              onMouseMove={(e) => {
                const bottle = bottleRef.current;
                const rect = bottle.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const rotateY = (x - rect.width / 2) / 20;
                const rotateX = (rect.height / 2 - y) / 20;
                
                gsap.to(bottle, {
                  rotationY: rotateY,
                  rotationX: rotateX,
                  transformPerspective: 1000,
                  duration: 0.5
                });
              }}
              onMouseLeave={() => {
                gsap.to(bottleRef.current, {
                  rotationY: 0,
                  rotationX: 0,
                  duration: 0.5
                });
              }}
            >
              {/* Bottle Design */}
              <div className="absolute inset-0 bg-gradient-to-b from-teal-400 to-green-500 rounded-2xl shadow-2xl transform transition-transform duration-300">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-8 bg-teal-300 rounded-t-lg"></div>
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-6 h-12 bg-teal-200 rounded-full"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
                  <div className="text-sm font-bold">AQUAPURE</div>
                  <div className="text-xs">750ml</div>
                </div>
              </div>
              
              {/* Water Effect */}
              <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-blue-400/30 to-transparent rounded-2xl"></div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl border-4 border-teal-300/50 animate-pulse"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-100 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl">🌿</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-xl">💧</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="scroll-indicator"></div>
      </div>
    </section>
  );
};

export default Hero;