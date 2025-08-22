import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const WorkGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: true, 
    margin: "-100px",
    amount: 0.2
  });

  const projects = [
    {
      image: "https://images.prismic.io/inertia-website/Z3Zh9JbqstJ98-Gm_01.png?auto=format,compress&rect=14,0,1252,720&w=565&h=325",
      title: "Puma Running Shoes",
      category: "3D Product Visualization",
      year: "2024"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z-blZndAxsiBwEoa_Corona_Extra_SH300_V002_rgb_0096.png?auto=format%2Ccompress&rect=21%2C0%2C1878%2C1080&w=565&h=325",
      title: "Corona Extra",
      category: "Brand Campaign",
      year: "2024"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z8pIjxsAHJWomNYX_23013_K18_HairFlower_001_004_2_0073_2.png?auto=format%2Ccompress&rect=21%2C0%2C1878%2C1080&w=565&h=325",
      title: "K18 Hair Care",
      category: "Beauty & Lifestyle",
      year: "2024"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z8sa9hsAHJWomPMI_Tiffany_Lock_R%26D_EH_v052_v2-00200-.png?auto=format%2Ccompress&rect=0%2C377%2C2560%2C1473&w=565&h=325",
      title: "Tiffany & Co",
      category: "Luxury Jewelry",
      year: "2024"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z8o7rxsAHJWomNVi_Inertia-Studios_PS5_Featured-02.jpg?auto=format%2Ccompress&rect=21%2C0%2C1878%2C1080&w=565&h=325",
      title: "Sony PlayStation PS5",
      category: "Gaming & Technology",
      year: "2023"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z6ZE6ZbqstJ9-YFe_PORSCHE.png?auto=format%2Ccompress&rect=28%2C0%2C2503%2C1440&w=565&h=325",
      title: "Porsche",
      category: "Automotive",
      year: "2023"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z8oZdBsAHJWomNKv_MagMax_Stills02.png?auto=format%2Ccompress&rect=14%2C0%2C1252%2C720&w=565&h=325",
      title: "Puma MagMax",
      category: "Sports & Athletic",
      year: "2023"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z6Y9JJbqstJ9-YBP_JoMalone.png?auto=format,compress&rect=18,0,1450,834&w=565&h=325",
      title: "Jo Malone",
      category: "Fragrance & Beauty",
      year: "2023"
    },
    {
      image: "https://images.prismic.io/inertia-website/Z8or7BsAHJWomNQD_InertiaStudios_Helfare_CGI_ProductFilm_10.jpg?auto=format%2Ccompress&rect=21%2C0%2C1878%2C1080&w=565&h=325",
      title: "Helfare Symbiosis",
      category: "Health & Wellness",
      year: "2023"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={ref} className="py-16 sm:py-20 bg-gray-50" id="work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight">
            <span className="block text-black">we are inertia</span>
            <span className="block text-gray-600 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              HELPING BRANDS<br />
              MOVE THE WORLD<br />
              FORWARD
            </span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Image Container */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Year Badge */}
                  <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                    {project.year}
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-medium mb-2 text-gray-900 group-hover:text-black transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-base mb-4">
                    {project.category}
                  </p>
                  
                  {/* Hover indicator */}
                  <div className="flex items-center text-black opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-sm font-medium">View Project</span>
                    <motion.div
                      initial={{ x: -10 }}
                      animate={{ x: 0 }}
                      className="ml-2 w-5 h-0.5 bg-black"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition-colors duration-300"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkGrid;