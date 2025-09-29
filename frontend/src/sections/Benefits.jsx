// sections/Benefits.js
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Benefits = () => {
  const sectionRef = useRef(null);
  const benefitsRef = useRef(null);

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
    ).fromTo(benefitsRef.current.children,
      { x: 100, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.3, 
        ease: "power3.out" 
      },
      "-=0.3"
    );

    // Animate benefit numbers
    const benefitNumbers = benefitsRef.current.querySelectorAll('.benefit-number');
    benefitNumbers.forEach((number, index) => {
      gsap.fromTo(number,
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 1,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: number,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          ease: "elastic.out(1, 0.5)"
        }
      );
    });
  }, []);

  const benefits = [
    {
      number: '01',
      title: 'Health & Wellness',
      description: 'Stay optimally hydrated with smart reminders and tracking',
      icon: '💪',
      points: [
        'Optimal hydration tracking',
        'BPA-free materials',
        'Easy-clean technology'
      ]
    },
    {
      number: '02',
      title: 'Environmental Impact',
      description: 'Reduce your plastic footprint significantly',
      icon: '🌱',
      points: [
        'Saves 156 plastic bottles yearly',
        'Carbon-neutral lifecycle',
        'Closed-loop recycling'
      ]
    },
    {
      number: '03',
      title: 'Cost Effective',
      description: 'Save money while saving the planet',
      icon: '💰',
      points: [
        'Eliminates bottled water costs',
        'Long-lasting durability',
        '2-year warranty included'
      ]
    },
    {
      number: '04',
      title: 'Lifestyle Enhancement',
      description: 'Perfect for every aspect of your life',
      icon: '⭐',
      points: [
        'Gym & fitness ready',
        'Office professional',
        'Travel companion'
      ]
    }
  ];

  const lifestyleScenes = [
    {
      scene: '🏋️‍♂️',
      title: 'Fitness & Gym',
      description: 'Leak-proof design perfect for intense workouts'
    },
    {
      scene: '💼',
      title: 'Work & Office',
      description: 'Professional look that keeps drinks at ideal temperature'
    },
    {
      scene: '✈️',
      title: 'Travel & Adventure',
      description: 'Lightweight and durable for all your journeys'
    },
    {
      scene: '🏠',
      title: 'Home & Family',
      description: 'Safe, sustainable choice for the whole family'
    }
  ];

  return (
    <section id="benefits" ref={sectionRef} className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500">Hydration</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the multifaceted benefits of choosing AquaPure - for your health, your wallet, and our planet
          </p>
        </div>

        {/* Benefits Grid */}
        <div ref={benefitsRef} className="grid lg:grid-cols-2 gap-12 mb-20">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-6">
                <div className="benefit-number w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
                  {benefit.number}
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{benefit.icon}</span>
                    <h3 className="text-2xl font-bold text-gray-900">{benefit.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  <ul className="space-y-2">
                    {benefit.points.map((point, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lifestyle Scenes */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Perfect for Every Lifestyle</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Whether you're hitting the gym, heading to work, or exploring the world, AquaPure fits seamlessly into your life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {lifestyleScenes.map((scene, index) => (
            <div 
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center hover:transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-4">{scene.scene}</div>
              <h4 className="font-bold text-gray-900 mb-2">{scene.title}</h4>
              <p className="text-sm text-gray-600">{scene.description}</p>
            </div>
          ))}
        </div>

        {/* Impact Stats */}
        <div className="mt-16 bg-white/80 backdrop-blur-sm rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Your Environmental Impact</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600">156</div>
              <div className="text-gray-600">Plastic bottles saved yearly</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">85%</div>
              <div className="text-gray-600">Carbon footprint reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">$500+</div>
              <div className="text-gray-600">Yearly savings</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">100%</div>
              <div className="text-gray-600">Recyclable materials</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;