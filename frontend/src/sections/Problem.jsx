// sections/Problem.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // ✅ import

gsap.registerPlugin(ScrollTrigger); // ✅ register

const Problem = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(contentRef.current, 
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
    ).fromTo(statsRef.current.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" },
      "-=0.5"
    );

    // Animate stats counting
    const counters = statsRef.current.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const increment = target / 100;
      let current = 0;
      
      const updateCounter = () => {
        if (current < target) {
          current += increment;
          counter.textContent = Math.ceil(current).toLocaleString();
          setTimeout(updateCounter, 20);
        } else {
          counter.textContent = target.toLocaleString();
        }
      };
      
      ScrollTrigger.create({
        trigger: counter,
        start: "top 80%",
        onEnter: updateCounter,
        once: true
      });
    });

    // Animate floating bottles
    gsap.utils.toArray('.floating-bottle').forEach((bottle, i) => {
      gsap.to(bottle, {
        y: -30,
        repeat: -1,
        yoyo: true,
        duration: 2 + i * 0.2,
        ease: "sine.inOut"
      });
    });

  }, []);

  return (
    <section id="problem" ref={sectionRef} className="min-h-screen bg-gray-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              The <span className="text-red-400">Plastic Crisis</span> We Can't Ignore
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Every minute, one million plastic bottles are purchased worldwide. Most end up in landfills or oceans, 
              where they take centuries to decompose, harming wildlife and ecosystems.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-4"></div>
                <span>8 million tons of plastic enter our oceans each year</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-4"></div>
                <span>Plastic bottles take 450+ years to decompose</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-4"></div>
                <span>Only 9% of all plastic ever produced has been recycled</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-2 gap-8">
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="stat-number text-4xl font-bold text-red-400 mb-2" data-target="1000000">0</div>
              <div className="text-gray-400">Bottles purchased per minute</div>
            </div>
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="stat-number text-4xl font-bold text-red-400 mb-2" data-target="8000000">0</div>
              <div className="text-gray-400">Tons of plastic in oceans yearly</div>
            </div>
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="stat-number text-4xl font-bold text-red-400 mb-2" data-target="450">0</div>
              <div className="text-gray-400">Years to decompose</div>
            </div>
            <div className="text-center p-6 bg-gray-800 rounded-lg">
              <div className="stat-number text-4xl font-bold text-red-400 mb-2" data-target="91">0</div>
              <div className="text-gray-400">% of plastic not recycled</div>
            </div>
          </div>
        </div>

        {/* Visual Representation */}
        <div className="mt-20 relative h-64 bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <span className="text-6xl mb-4">🌍</span>
              <p className="text-xl">Our planet needs a sustainable solution</p>
            </div>
          </div>
          
          {/* Animated plastic bottles */}
          <div className="absolute bottom-0 left-0 right-0 h-20 flex justify-around">
            {[...Array(10)].map((_, i) => (
              <div 
                key={i}
                className="floating-bottle w-6 h-16 bg-blue-500/30 rounded-t-lg"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
