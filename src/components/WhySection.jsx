import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const WhySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: true, 
    margin: "-100px",
    amount: 0.2 // Works better with v12+
  });

  // Animation variants optimized for Framer Motion v12+
  const containerVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1], // Custom cubic-bezier
        staggerChildren: 0.2
      }
    }
  };

  const childVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      filter: "blur(4px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    rest: { 
      scale: 1,
      backgroundColor: "transparent",
      color: "#000000",
      borderColor: "#000000"
    },
    hover: { 
      scale: 1.05,
      backgroundColor: "#000000",
      color: "#ffffff",
      borderColor: "#000000",
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    tap: { 
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  };

  return (
    <section ref={ref} className="py-16 sm:py-20 bg-white text-black" id="why">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <motion.h2 
            variants={childVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-6 sm:mb-8 leading-tight tracking-tight"
          >
            <span className="block">WHY leading brands</span>
            <span className="block">partner with{' '}
              <span className="relative">
                inertia
                <motion.span
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "100%" } : { width: 0 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute bottom-0 left-0 h-1 bg-black"
                />
              </span>
              .
            </span>
          </motion.h2>
          
          <motion.p 
            variants={childVariants}
            className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10 sm:mb-12 leading-relaxed px-4"
          >
            From CGI product films to viral 3D billboards, we are pioneering 3D Imagery & Motion Design that redefines visual storytelling. See how we help brands make a mark.
          </motion.p>
          
          <motion.div variants={childVariants}>
            <motion.button
              variants={buttonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="group inline-flex items-center justify-center border-2 border-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-medium text-base sm:text-lg transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
              aria-label="Discover more work"
            >
              <span>Discover more work</span>
              <ArrowRight 
                size={20} 
                className="ml-2 group-hover:translate-x-1 transition-transform duration-300" 
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhySection;