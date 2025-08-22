import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CultureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: true, 
    margin: "-100px",
    amount: 0.3
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const textVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      filter: "blur(4px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    rest: { 
      scale: 1,
      backgroundColor: "transparent",
      color: "#ffffff",
      borderColor: "#ffffff"
    },
    hover: { 
      scale: 1.05,
      backgroundColor: "#ffffff",
      color: "#000000",
      borderColor: "#ffffff",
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
    <section ref={ref} className="relative py-20 bg-black text-white overflow-hidden" id="culture">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source 
            src="https://player.vimeo.com/progressive_redirect/playback/1044635683/rendition/1080p/file.mp4?loc=external&log_user=0&signature=c2237f45060beac057c5d3999f69e11220edf10bdd138b23f35426f2f890521c&user_id=308755" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <motion.h2 
            variants={textVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-8 leading-tight"
          >
            <span className="block mb-4">CULTURE IN MOTION</span>
            <span className="block text-gray-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal">
              IMPACT BY DESIGN
            </span>
          </motion.h2>
          
          <motion.p 
            variants={textVariants}
            className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            We believe in the power of creative storytelling to drive meaningful change. 
            Our work doesn't just look beautiful—it moves culture forward.
          </motion.p>
          
          <motion.div variants={textVariants}>
            <motion.button
              variants={buttonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="group inline-flex items-center justify-center border-2 border-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              aria-label="Let's make something unforgettable"
            >
              <span>Let's make something unforgettable</span>
              <ArrowRight 
                size={24} 
                className="ml-3 group-hover:translate-x-1 transition-transform duration-300" 
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute top-1/2 left-10 transform -translate-y-1/2 hidden lg:block"
        >
          <div className="w-1 h-32 bg-gradient-to-b from-transparent via-white to-transparent opacity-30" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute top-1/2 right-10 transform -translate-y-1/2 hidden lg:block"
        >
          <div className="w-1 h-32 bg-gradient-to-b from-transparent via-white to-transparent opacity-30" />
        </motion.div>
      </div>
      
      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
};

export default CultureSection;