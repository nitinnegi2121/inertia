import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-light mb-4"
            >
              INERTIA
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 mb-6 max-w-md"
            >
              We are a creative studio based in London specialising in CGI, Animation and Design for entertainment, advertising and experiential marketing.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex space-x-4"
            >
              {['Instagram', 'LinkedIn', 'Behance', 'Twitter'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  {social}
                </motion.a>
              ))}
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-medium mb-4">Services</h4>
            <ul className="space-y-3 text-gray-400">
              {['3D Animation', 'CGI Production', 'Motion Design', 'Creative Direction', 'Brand Identity'].map((service) => (
                <li key={service}>
                  <motion.a 
                    href="#" 
                    whileHover={{ x: 5 }}
                    className="hover:text-white transition-all duration-300"
                  >
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-lg font-medium mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li>London, UK</li>
              <li>
                <motion.a 
                  href="mailto:hello@weareinertia.com"
                  whileHover={{ scale: 1.05 }}
                  className="hover:text-white transition-colors duration-300"
                >
                  hello@weareinertia.com
                </motion.a>
              </li>
              <li>+44 (0) 20 1234 5678</li>
              <li className="mt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300"
                >
                  Get in Touch
                </motion.button>
              </li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Inertia Studios. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="hover:text-white transition-colors duration-300"
            >
              Privacy Policy
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="hover:text-white transition-colors duration-300"
            >
              Terms of Service
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ scale: 1.1 }}
              className="hover:text-white transition-colors duration-300"
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;