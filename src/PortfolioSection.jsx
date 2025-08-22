import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const PortfolioSection = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const sectionRef = useRef(null);
  
  const portfolioItems = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
      title: "Brand Identity",
      description: "A complete visual identity system for a tech startup focusing on sustainability.",
      tags: ["Branding", "UI/UX", "Illustration"]
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1551739440-5dd934d3a94a?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
      title: "E-Commerce Platform",
      description: "A seamless shopping experience with intuitive navigation and checkout flow.",
      tags: ["Web Design", "E-Commerce", "Development"]
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
      title: "Mobile Application",
      description: "A fitness app with personalized workout plans and progress tracking.",
      tags: ["App Design", "iOS", "Android"]
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
      title: "Corporate Website",
      description: "A responsive website for a financial services company with interactive elements.",
      tags: ["Web Design", "Development", "CMS"]
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
      title: "Product Packaging",
      description: "Eco-friendly packaging design for a premium skincare product line.",
      tags: ["Packaging", "Print", "Sustainability"]
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
      title: "Marketing Campaign",
      description: "A comprehensive digital marketing campaign with social media and email components.",
      tags: ["Marketing", "Social Media", "Strategy"]
    }
  ];

  // Text animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section 
      ref={sectionRef}
      className="py-20 px-6 relative overflow-hidden min-h-screen flex items-center justify-center bg-black"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Text Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="text-center mb-16"
        >
          <motion.h3 
            variants={titleVariants}
            className="text-xl md:text-2xl lg:text-3xl font-light text-gray-400 mb-6 tracking-wide"
          >
            we are inertia
          </motion.h3>
          
          <motion.h2 
            variants={titleVariants}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight leading-tight"
          >
            <span className="block">HELPING BRANDS</span>
            <span className="block text-gray-500 mt-2">MOVE THE WORLD</span>
            <span className="block mt-2">FORWARD</span>
          </motion.h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 gap-12 mt-24 max-w-4xl mx-auto mb-16"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.div 
            variants={itemVariants}
            className="text-center p-8 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 hover:border-gray-600 transition-all duration-500"
          >
            <h3 className="text-2xl md:text-3xl font-light mb-4 bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent">
              CULTURE IN MOTION
            </h3>
            <p className="text-gray-400 font-light">
              Creating dynamic experiences that resonate with modern audiences and stand the test of time.
            </p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="text-center p-8 bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 hover:border-gray-600 transition-all duration-500"
          >
            <h3 className="text-2xl md:text-3xl font-light mb-4 bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent">
              IMPACT BY DESIGN
            </h3>
            <p className="text-gray-400 font-light">
              Crafting meaningful solutions that drive engagement and deliver measurable results.
            </p>
          </motion.div>
        </motion.div>

        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          animate="visible"
          variants={titleVariants}
        >
          <p className="text-lg text-gray-300 font-light max-w-2xl mx-auto mb-6">
            Let's make something unforgettable.
          </p>
          <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-gray-800/30 border border-gray-700/50">
            <span className="text-gray-400 text-sm mr-2">Hover over the items below to reveal images</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
        >
          {portfolioItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl bg-gray-900 aspect-video"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Image that appears on hover */}
              <motion.div 
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.div>

              {/* Content overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-transparent to-black/40 z-10 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-gray-300 text-sm mt-1">Branding & Design</p>
                </div>
              </div>

              {/* Hover indicator */}
              <motion.div 
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
              >
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;