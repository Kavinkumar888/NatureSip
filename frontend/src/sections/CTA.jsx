// sections/CTA.js
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CTA = () => {
  const sectionRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState('teal');
  const [selectedSize, setSelectedSize] = useState('750ml');

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(sectionRef.current.querySelectorAll('.cta-element'), 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        stagger: 0.2, 
        ease: "power3.out" 
      }
    );

    // Floating animation for bottle
    gsap.to(sectionRef.current.querySelector('.floating-bottle'), {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Pulse animation for CTA button
    gsap.to(sectionRef.current.querySelector('.pulse-button'), {
      scale: 1.05,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });
  }, []);

  const colors = [
    { name: 'teal', value: 'from-teal-400 to-teal-600', label: 'Ocean Teal' },
    { name: 'blue', value: 'from-blue-400 to-blue-600', label: 'Sky Blue' },
    { name: 'green', value: 'from-green-400 to-green-600', label: 'Forest Green' },
    { name: 'purple', value: 'from-purple-400 to-purple-600', label: 'Twilight Purple' }
  ];

  const sizes = [
    { value: '500ml', label: '500ml' },
    { value: '750ml', label: '750ml (Most Popular)' },
    { value: '1L', label: '1L' }
  ];

  const features = [
    { icon: '🚚', text: 'Free shipping worldwide' },
    { icon: '↩️', text: '30-day money-back guarantee' },
    { icon: '🛡️', text: '2-year warranty included' },
    { icon: '🌍', text: 'Carbon-neutral delivery' }
  ];

  return (
    <section id="cta" ref={sectionRef} className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Customization */}
          <div className="cta-element">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Ready to Make the <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">Switch</span>?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join the movement and get your AquaPure today. Customize your perfect bottle and start your sustainable hydration journey.
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Your Color</h3>
              <div className="flex space-x-4">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${color.value} ${
                      selectedColor === color.name ? 'ring-4 ring-green-300 ring-offset-2' : ''
                    }`}
                    title={color.label}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Size</h3>
              <div className="flex space-x-4">
                {sizes.map((size) => (
                  <button
                    key={size.value}
                    onClick={() => setSelectedSize(size.value)}
                    className={`px-6 py-3 rounded-lg border-2 ${
                      selectedSize === size.value
                        ? 'border-green-500 bg-green-500 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-green-300'
                    } transition-all duration-300`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-gray-900">$29.99</span>
                <span className="text-lg text-gray-500 line-through">$39.99</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                  25% OFF
                </span>
              </div>
              <p className="text-gray-600">Limited time offer. Free shipping included.</p>
            </div>

            {/* CTA Button */}
            <button className="pulse-button w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-4 px-8 rounded-full font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 mb-4">
              Add to Cart • $29.99
            </button>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center text-gray-600">
                  <span className="text-xl mr-2">{feature.icon}</span>
                  <span className="text-sm">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Visual */}
          <div className="cta-element relative flex justify-center">
            <div className="floating-bottle relative w-72 h-96">
              {/* Bottle */}
              <div className={`absolute inset-0 bg-gradient-to-b ${colors.find(c => c.name === selectedColor)?.value} rounded-2xl shadow-2xl`}>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-10 bg-gradient-to-b from-white/30 to-transparent rounded-t-lg"></div>
                <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-white/20 rounded-full"></div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-center">
                  <div className="text-lg font-bold">AQUAPURE</div>
                  <div className="text-sm">{selectedSize}</div>
                </div>
              </div>
              
              {/* Water Effect */}
              <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-blue-400/20 to-transparent rounded-2xl"></div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl border-4 border-green-300/50 animate-pulse"></div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-100 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">🌿</span>
            </div>
            <div className="absolute -bottom-8 -left-4 w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl">💧</span>
            </div>
            <div className="absolute top-1/2 -right-8 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-xl">⭐</span>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="cta-element mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Trusted by Eco-Conscious Consumers Worldwide</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h4 className="font-bold text-gray-900 mb-2">Carbon Neutral</h4>
              <p className="text-gray-600 text-sm">Every purchase helps offset carbon emissions</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">♻️</div>
              <h4 className="font-bold text-gray-900 mb-2">Plastic Negative</h4>
              <p className="text-gray-600 text-sm">We remove 2x more plastic than we use</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">💚</div>
              <h4 className="font-bold text-gray-900 mb-2">B Corp Certified</h4>
              <p className="text-gray-600 text-sm">Meeting highest standards of social and environmental performance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;