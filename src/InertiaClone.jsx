import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView, useScroll, useTransform, AnimatePresence  } from 'framer-motion';
import inertiavideo from "./video/inertia.mp4"
import Lenis from '@studio-freight/lenis';

const InertiaClone = () => {
    const heroRef = useRef(null);
    const portfolioRef = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const controls = useAnimation();
    const isInView = useInView(portfolioRef, { once: true, margin: "-100px" });
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 300], [0, -50]);
    const y2 = useTransform(scrollY, [0, 300], [0, -100]);
    const videoScale = useTransform(scrollY, [0, 800], [1, 1.8]);
    const videoOpacity = useTransform(scrollY, [0, 400, 800], [1, 0.9, 0.7]);
    const inertiaY = useTransform(scrollY, [0, 500], [0, -150]);
    const studiosY = useTransform(scrollY, [0, 500], [0, 150]);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);


    const brandLogos = [
        { name: 'Nike', logo: '🏃‍♂️' },
        { name: 'Adidas', logo: '👟' },
        { name: 'Puma', logo: '🐾' },
        { name: 'Meta', logo: 'M' },
        { name: 'Apple', logo: '🍎' },
        { name: 'Zara', logo: 'Z' },
        { name: 'H&M', logo: 'H&M' },
        { name: 'Gucci', logo: 'G' },
        { name: 'Louis Vuitton', logo: 'LV' },
        { name: 'Chanel', logo: 'C' },
        { name: 'Dior', logo: 'D' },
        { name: 'Versace', logo: 'V' },
        { name: 'Balenciaga', logo: 'B' },
        { name: 'Supreme', logo: 'S' }
    ];

    const duplicatedBrands = [...brandLogos, ...brandLogos];

    // Initialize Lenis smooth scrolling
    useEffect(() => {
        document.body.style.backgroundColor = '#000000';
        document.body.style.color = '#ffffff';
        document.documentElement.style.backgroundColor = '#000000';

        return () => {
            // Cleanup when component unmounts
            document.body.style.backgroundColor = '';
            document.body.style.color = '';
            document.documentElement.style.backgroundColor = '';
        };
    }, []);

    // Mouse tracking for subtle parallax effects
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: (e.clientY / window.innerHeight) * 2 - 1
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Smooth scroll implementation
    useEffect(() => {
        const smoothScrollTo = (target) => {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        };

        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href');
                smoothScrollTo(target);
            });
        });

        return () => {
            navLinks.forEach(link => {
                link.removeEventListener('click', () => { });
            });
        };
    }, []);

    // Fixed portfolio animation trigger
    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [controls, isInView]);

 


    // Video sources array
    const videoSources = [
        'https://player.vimeo.com/progressive_redirect/playback/1081760237/rendition/1080p/file.mp4?loc=external&log_user=0&signature=741bda2d968294df1e81eb1c5a920f1df0d2562573fde7bd94a28cf97ef1177e',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
    ];

       // Auto-rotate videos every 5 seconds
       useEffect(() => {
        const interval = setInterval(() => {
            setCurrentVideoIndex((prev) => (prev + 1) % videoSources.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [videoSources.length]);

    // Set body background to black
    useEffect(() => {
        document.body.style.backgroundColor = '#000000';
        document.body.style.color = '#ffffff';
        document.documentElement.style.backgroundColor = '#000000';

        return () => {
            // Cleanup when component unmounts
            document.body.style.backgroundColor = '';
            document.body.style.color = '';
            document.documentElement.style.backgroundColor = '';
        };
    }, []);

    // Mouse tracking for subtle parallax effects
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: (e.clientY / window.innerHeight) * 2 - 1
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Fixed portfolio animation trigger
    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [controls, isInView]);

    // Auto-rotate videos every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentVideoIndex((prev) => (prev + 1) % videoSources.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [videoSources.length]);

    const portfolioImages = [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1551739440-5dd934d3a94a?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80",
        "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80"
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.08
            }
        }
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 80,
            scale: 0.9
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    };

    return (
        <div className="bg-black text-white min-h-screen overflow-x-hidden font-light">
        {/* Enhanced Navigation */}
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10"
        >
            <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
                {/* Enhanced Logo */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="relative group cursor-pointer"
                >
                    <div className="text-xl font-bold tracking-[0.25em] uppercase relative z-10">
                        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            INERTIA
                        </span>
                        <span className="text-white/90 ml-2">STUDIOS</span>
                    </div>
                    {/* Logo glow effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        animate={{
                            scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-12">
                    {[
                        { name: 'Work', href: '#work' },
                        { name: 'Services', href: '#services' },
                        { name: 'About', href: '#about' },
                        { name: 'Contact', href: '#contact' }
                    ].map((item, index) => (
                        <motion.a
                            key={item.name}
                            href={item.href}
                            className="relative group text-sm font-medium tracking-wide uppercase text-white/80 hover:text-white transition-all duration-300"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                            whileHover={{ y: -3 }}
                        >
                            {item.name}
                            {/* Underline animation */}
                            <motion.div
                                className="absolute bottom-[-4px] left-0 h-[2px] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-0 group-hover:opacity-100"
                                initial={{ width: 0 }}
                                whileHover={{ width: "100%" }}
                                transition={{ duration: 0.3 }}
                            />
                            {/* Glow effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </motion.a>
                    ))}
                </div>

                {/* Enhanced Mobile Menu Button */}
                <motion.button
                    className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center group"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    whileTap={{ scale: 0.95 }}
                >
                    <motion.div
                        className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${
                            isMenuOpen ? 'rotate-45 translate-y-2' : ''
                        }`}
                        animate={{
                            background: isMenuOpen 
                                ? "linear-gradient(90deg, #3b82f6, #8b5cf6)" 
                                : "#ffffff"
                        }}
                    />
                    <motion.div
                        className={`w-6 h-0.5 bg-white mb-1.5 transition-all duration-300 ${
                            isMenuOpen ? 'opacity-0' : 'opacity-100'
                        }`}
                    />
                    <motion.div
                        className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                            isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                        }`}
                        animate={{
                            background: isMenuOpen 
                                ? "linear-gradient(90deg, #3b82f6, #8b5cf6)" 
                                : "#ffffff"
                        }}
                    />
                    {/* Button glow */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                </motion.button>
            </div>

            {/* Enhanced Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
                    >
                        <div className="px-6 py-8 space-y-6">
                            {['Work', 'Services', 'About', 'Contact'].map((item, index) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="block text-lg font-light tracking-wide uppercase text-white/80 hover:text-white transition-colors duration-300 relative group"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item}
                                    <motion.div
                                        className="absolute left-0 bottom-[-4px] h-[2px] bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100"
                                        initial={{ width: 0 }}
                                        whileHover={{ width: "60px" }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>

        {/* Enhanced Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black pt-24">
                {/* Animated background grid */}
                <motion.div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '50px 50px'
                    }}
                    animate={{
                        x: [0, 50],
                        y: [0, 50]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />

                {/* Fixed Layout Container */}
                <div className="relative w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-6rem)]">
                    
                    {/* INERTIA - Top Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -120, y: -80 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{ y: inertiaY }}
                        className="col-span-1 lg:col-span-5 z-30 order-1 lg:order-1"
                    >
                        <motion.h1
                            className="text-6xl md:text-8xl lg:text-[8rem] xl:text-[10rem] font-black text-white tracking-tighter leading-none relative"
                            animate={{
                                textShadow: [
                                    "0 0 60px rgba(59, 130, 246, 0.5), 0 0 120px rgba(59, 130, 246, 0.3)",
                                    "0 0 60px rgba(139, 92, 246, 0.5), 0 0 120px rgba(139, 92, 246, 0.3)",
                                    "0 0 60px rgba(236, 72, 153, 0.5), 0 0 120px rgba(236, 72, 153, 0.3)",
                                    "0 0 60px rgba(59, 130, 246, 0.5), 0 0 120px rgba(59, 130, 246, 0.3)"
                                ]
                            }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        >
                            INERTIA
                        </motion.h1>
                        {/* Text reflection */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10 blur-sm opacity-30"
                            style={{
                                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)',
                                transform: 'scaleY(-1) translateY(100%)'
                            }}
                        >
                            <div className="text-6xl md:text-8xl lg:text-[8rem] xl:text-[10rem] font-black text-white tracking-tighter leading-none">
                                INERTIA
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Video Container - Center */}
                    <motion.div
                        className="col-span-1 lg:col-span-7 z-20 order-2 lg:order-2 flex justify-center"
                        style={{
                            scale: videoScale,
                            opacity: videoOpacity
                        }}
                        initial={{ opacity: 0, scale: 0.7, rotateX: 45 }}
                        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                        transition={{ duration: 2.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="relative w-full max-w-4xl">
                            {/* Triple-layered glow effect */}
                            <motion.div
                                className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-60"
                                animate={{
                                    background: [
                                        "linear-gradient(45deg, #2563eb, #9333ea, #ec4899)",
                                        "linear-gradient(135deg, #2563eb, #9333ea, #ec4899)",
                                        "linear-gradient(225deg, #2563eb, #9333ea, #ec4899)",
                                        "linear-gradient(315deg, #2563eb, #9333ea, #ec4899)",
                                        "linear-gradient(45deg, #2563eb, #9333ea, #ec4899)"
                                    ],
                                    scale: [1, 1.05, 1],
                                    opacity: [0.4, 0.8, 0.4]
                                }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            />
                            
                            <motion.div
                                className="absolute -inset-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-3xl blur-lg opacity-40"
                                animate={{
                                    rotate: [0, 360]
                                }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Main video container */}
                            <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black/30 backdrop-blur-md border border-white/20">
                                {/* Enhanced video background */}
                                <motion.video
                                    key={currentVideoIndex}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover"
                                    initial={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
                                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                                    style={{
                                        filter: 'brightness(1.1) contrast(1.3) saturate(1.4)'
                                    }}
                                >
                                    <source src={videoSources[currentVideoIndex]} type="video/mp4" />
                                    {/* Fallback gradient */}
                                    <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900"></div>
                                </motion.video>

                                {/* Multi-layered overlay effects */}
                                <div className="absolute inset-0">
                                    {/* Primary gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30"></div>
                                    
                                    {/* Dynamic light rays */}
                                    <motion.div
                                        className="absolute inset-0"
                                        animate={{
                                            background: [
                                                "conic-gradient(from 0deg at 30% 70%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)",
                                                "conic-gradient(from 120deg at 70% 30%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)",
                                                "conic-gradient(from 240deg at 50% 50%, rgba(236, 72, 153, 0.2) 0%, transparent 50%)",
                                                "conic-gradient(from 360deg at 30% 70%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)"
                                            ]
                                        }}
                                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                                    />
                                    
                                    {/* Scanline effect */}
                                    <motion.div
                                        className="absolute inset-0 opacity-10"
                                        style={{
                                            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
                                        }}
                                        animate={{ y: ['-100%', '100%'] }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    />
                                </div>

                                {/* Ultra Enhanced Central "A" */}
                                <motion.div
                                    className="absolute inset-0 flex items-center justify-center"
                                    initial={{ opacity: 0, scale: 0.2, rotateY: 180, rotateX: 90 }}
                                    animate={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
                                    transition={{ duration: 3, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    {/* Multiple A layers for depth */}
                                    <motion.div
                                        className="relative"
                                        animate={{
                                            rotateY: [0, 5, -5, 0],
                                            scale: [1, 1.02, 0.98, 1]
                                        }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                    >
                                        {/* Main A */}
                                        <motion.div
                                            className="text-white text-[6rem] md:text-[8rem] lg:text-[10rem] font-black opacity-95 relative z-10"
                                            style={{
                                                WebkitTextStroke: '3px rgba(255,255,255,0.4)',
                                                filter: 'drop-shadow(0 0 50px rgba(255,255,255,0.7))',
                                                fontFamily: 'system-ui, -apple-system, sans-serif'
                                            }}
                                            animate={{
                                                textShadow: [
                                                    "0 0 80px rgba(59, 130, 246, 0.9), 0 0 160px rgba(59, 130, 246, 0.6)",
                                                    "0 0 80px rgba(139, 92, 246, 0.9), 0 0 160px rgba(139, 92, 246, 0.6)",
                                                    "0 0 80px rgba(236, 72, 153, 0.9), 0 0 160px rgba(236, 72, 153, 0.6)",
                                                    "0 0 80px rgba(59, 130, 246, 0.9), 0 0 160px rgba(59, 130, 246, 0.6)"
                                                ]
                                            }}
                                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                        >
                                            A
                                        </motion.div>
                                        
                                        {/* Layered glow effects */}
                                        {[...Array(3)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                className="absolute inset-0 flex items-center justify-center"
                                                animate={{
                                                    opacity: [0.2, 0.6, 0.2],
                                                    scale: [0.9 + i * 0.1, 1.1 + i * 0.1, 0.9 + i * 0.1]
                                                }}
                                                transition={{ 
                                                    duration: 4 + i,
                                                    repeat: Infinity, 
                                                    ease: "easeInOut",
                                                    delay: i * 0.5
                                                }}
                                            >
                                                <div
                                                    className="text-transparent text-[6rem] md:text-[8rem] lg:text-[10rem] font-black blur-2xl"
                                                    style={{
                                                        background: `linear-gradient(${45 + i * 45}deg, #3b82f6, #8b5cf6, #ec4899)`,
                                                        WebkitBackgroundClip: 'text',
                                                        backgroundClip: 'text'
                                                    }}
                                                >
                                                    A
                                                </div>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                </motion.div>

                                {/* Enhanced floating orbs */}
                                {Array.from({ length: 8 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-2 h-2 rounded-full"
                                        style={{
                                            background: `linear-gradient(${i * 30}deg, #3b82f6, #8b5cf6, #ec4899)`,
                                            left: `${15 + (i * 10)}%`,
                                            top: `${20 + (i * 8)}%`,
                                            boxShadow: `0 0 20px ${
                                                i % 3 === 0 ? '#3b82f6' : 
                                                i % 3 === 1 ? '#8b5cf6' : '#ec4899'
                                            }`
                                        }}
                                        animate={{
                                            y: [0, -30 - i * 5, 0],
                                            x: [0, (i % 2 === 0 ? 15 : -15), 0],
                                            opacity: [0, 0.8, 0],
                                            scale: [0.5, 1.5, 0.5]
                                        }}
                                        transition={{
                                            duration: 4 + i * 0.5,
                                            repeat: Infinity,
                                            delay: i * 0.2,
                                            ease: "easeInOut"
                                        }}
                                    />
                                ))}

                                {/* Enhanced video controls */}
                                <div className="absolute bottom-6 left-6 flex space-x-4 z-10">
                                    {videoSources.map((_, index) => (
                                        <motion.button
                                            key={index}
                                            className="relative w-4 h-4 rounded-full overflow-hidden backdrop-blur-md border border-white/30"
                                            whileHover={{ scale: 1.4 }}
                                            whileTap={{ scale: 0.8 }}
                                            onClick={() => setCurrentVideoIndex(index)}
                                        >
                                            <motion.div
                                                className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                                                initial={{ scale: index === currentVideoIndex ? 1 : 0 }}
                                                animate={{ 
                                                    scale: index === currentVideoIndex ? 1 : 0,
                                                    opacity: index === currentVideoIndex ? 1 : 0.3
                                                }}
                                                transition={{ duration: 0.3 }}
                                            />
                                            <div className={`absolute inset-0.5 rounded-full ${
                                                index === currentVideoIndex ? 'bg-white' : 'bg-white/20'
                                            }`} />
                                        </motion.button>
                                    ))}
                                </div>

                                {/* Enhanced play button */}
                                <motion.button
                                    className="absolute bottom-6 right-6 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 z-10 group"
                                    whileHover={{ scale: 1.15, rotate: 90 }}
                                    whileTap={{ scale: 0.9 }}
                                    initial={{ opacity: 0, rotate: -90 }}
                                    animate={{ opacity: 1, rotate: 0 }}
                                    transition={{ delay: 3, duration: 0.8 }}
                                >
                                    <motion.svg 
                                        width="20" 
                                        height="20" 
                                        viewBox="0 0 24 24" 
                                        fill="currentColor"
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <path d="M8 5v14l11-7z"/>
                                    </motion.svg>
                                    <motion.div
                                        className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 blur-xl opacity-0 group-hover:opacity-100"
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.button>
                            </div>

                            {/* Enhanced video title */}
                            <motion.div
                                className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 3.2, duration: 1.2 }}
                            >
                                <motion.div 
                                    className="text-sm text-white/60 uppercase tracking-[0.4em] font-light"
                                    animate={{ 
                                        opacity: [0.6, 1, 0.6],
                                        textShadow: [
                                            "0 0 20px rgba(59, 130, 246, 0.3)",
                                            "0 0 20px rgba(139, 92, 246, 0.3)",
                                            "0 0 20px rgba(236, 72, 153, 0.3)",
                                            "0 0 20px rgba(59, 130, 246, 0.3)"
                                        ]
                                    }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                >
                                    Creative Excellence
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* STUDIOS - Bottom Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 120, y: 80 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: 1.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        style={{ y: studiosY }}
                        className="col-span-1 lg:col-span-5 lg:col-start-8 z-30 order-3 lg:order-3 flex justify-end"
                    >
                        <motion.h2
                            className="text-6xl md:text-8xl lg:text-[8rem] xl:text-[10rem] font-black text-white tracking-tighter leading-none relative text-right"
                            animate={{
                                textShadow: [
                                    "0 0 40px rgba(139, 92, 246, 0.4), 0 0 80px rgba(139, 92, 246, 0.2)",
                                    "0 0 40px rgba(236, 72, 153, 0.4), 0 0 80px rgba(236, 72, 153, 0.2)",
                                    "0 0 40px rgba(59, 130, 246, 0.4), 0 0 80px rgba(59, 130, 246, 0.2)",
                                    "0 0 40px rgba(139, 92, 246, 0.4), 0 0 80px rgba(139, 92, 246, 0.2)"
                                ]
                            }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        >
                            STUDIOS
                        </motion.h2>
                    </motion.div>

                </div>

                {/* Enhanced side text panels */}
                <motion.div
                    initial={{ opacity: 0, x: -120, rotateY: -45 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 1.5, delay: 1.2 }}
                    className="absolute left-6 md:left-12 lg:left-20 top-1/2 transform -translate-y-1/2 z-40"
                >
                    <div className="text-left p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                        <motion.p 
                            className="text-xs md:text-sm font-light text-white/70 mb-2 tracking-[0.3em] uppercase"
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            A CREATIVE
                        </motion.p>
                        <motion.p 
                            className="text-xl md:text-2xl lg:text-3xl font-bold tracking-wide bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                            animate={{
                                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            CGI STUDIO
                        </motion.p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 120, rotateY: 45 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 1.5, delay: 1.4 }}
                    className="absolute right-6 md:right-12 lg:right-20 top-1/2 transform -translate-y-1/2 z-40"
                >
                    <div className="text-right p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                        <motion.p 
                            className="text-xs md:text-sm font-light text-white/70 mb-2 tracking-[0.3em] uppercase"
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                        >
                            SETTING BRANDS
                        </motion.p>
                        <motion.p 
                            className="text-xl md:text-2xl lg:text-3xl font-bold tracking-wide bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent"
                            animate={{
                                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                            }}
                            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                        >
                            IN MOTION
                        </motion.p>
                    </div>
                </motion.div>

                {/* Ultra Enhanced floating particles */}
                {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                        key={i}
                        style={{ 
                            x: mousePosition.x * (8 + i * 3), 
                            y: mousePosition.y * (6 + i * 2)
                        }}
                        animate={{
                            y: [0, -60 - i * 10, 0],
                            x: [0, (i % 2 === 0 ? 30 : -30), 0],
                            opacity: [0, 0.8, 0],
                            scale: [0.5, 1.5, 0.5],
                            rotate: [0, 360, 720]
                        }}
                        transition={{
                            duration: 12 + i * 2,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                            delay: i * 0.2
                        }}
                        className="absolute rounded-full blur-sm z-10"
                        style={{
                            width: `${4 + (i % 4)}px`,
                            height: `${4 + (i % 4)}px`,
                            background: i % 4 === 0 ? 'linear-gradient(45deg, #3b82f6, #06b6d4)' : 
                                       i % 4 === 1 ? 'linear-gradient(45deg, #8b5cf6, #a855f7)' : 
                                       i % 4 === 2 ? 'linear-gradient(45deg, #ec4899, #f43f5e)' :
                                       'linear-gradient(45deg, #10b981, #06d6a0)',
                            left: `${5 + i * 4.5}%`,
                            top: `${10 + i * 4}%`,
                            boxShadow: `0 0 20px ${
                                i % 4 === 0 ? '#3b82f6' : 
                                i % 4 === 1 ? '#8b5cf6' : 
                                i % 4 === 2 ? '#ec4899' : '#10b981'
                            }`
                        }}
                    />
                ))}

                {/* Enhanced scroll indicator */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 4, duration: 1.5 }}
                    className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-4 z-40 cursor-pointer group"
                    whileHover={{ scale: 1.1 }}
                >
                    <motion.span 
                        className="text-xs text-white/60 uppercase tracking-[0.4em] font-light group-hover:text-white/80 transition-colors duration-300"
                        animate={{ 
                            opacity: [0.6, 1, 0.6],
                            y: [0, -3, 0]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        Scroll
                    </motion.span>
                    <motion.div
                        className="relative"
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="w-0.5 h-16 bg-gradient-to-b from-white/60 via-white/30 to-transparent rounded-full"></div>
                        <motion.div
                            className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-4 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full"
                            animate={{ 
                                y: [0, 32, 0],
                                opacity: [1, 0, 1]
                            }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </motion.div>
                    
                    {/* Scroll indicator glow */}
                    <motion.div
                        className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        animate={{
                            background: [
                                "radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)",
                                "radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)",
                                "radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)",
                                "radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)"
                            ]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                </motion.div>

                {/* Multi-layered ambient background effects */}
                <div className="absolute inset-0 z-0">
                    {/* Base gradient */}
                    <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-purple-900/10 via-transparent to-pink-900/20"></div>
                    
                    {/* Animated atmospheric layers */}
                    <motion.div
                        className="absolute inset-0"
                        animate={{
                            background: [
                                "radial-gradient(circle at 10% 90%, rgba(59, 130, 246, 0.15) 0%, transparent 60%)",
                                "radial-gradient(circle at 90% 10%, rgba(139, 92, 246, 0.15) 0%, transparent 60%)",
                                "radial-gradient(circle at 70% 70%, rgba(236, 72, 153, 0.15) 0%, transparent 60%)",
                                "radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.15) 0%, transparent 60%)",
                                "radial-gradient(circle at 10% 90%, rgba(59, 130, 246, 0.15) 0%, transparent 60%)"
                            ]
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    />
                    
                    {/* Secondary moving gradient */}
                    <motion.div
                        className="absolute inset-0 opacity-30"
                        animate={{
                            background: [
                                "conic-gradient(from 0deg at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)",
                                "conic-gradient(from 90deg at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)",
                                "conic-gradient(from 180deg at 60% 60%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)",
                                "conic-gradient(from 270deg at 40% 40%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)",
                                "conic-gradient(from 360deg at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)"
                            ]
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Subtle noise texture */}
                    <div 
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            backgroundSize: '256px 256px'
                        }}
                    />
                </div>

                {/* Corner accent elements */}
                <motion.div
                    className="absolute top-20 left-20 w-20 h-20 border border-white/10 rounded-full"
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                
                <motion.div
                    className="absolute top-32 right-32 w-16 h-16 border border-white/10 rounded-full"
                    animate={{
                        rotate: [360, 0],
                        scale: [1.2, 0.8, 1.2],
                        opacity: [0.1, 0.4, 0.1]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 2 }}
                />
                
                <motion.div
                    className="absolute bottom-32 left-32 w-12 h-12 border border-white/10 rounded-full"
                    animate={{
                        rotate: [0, -360],
                        scale: [0.8, 1.5, 0.8],
                        opacity: [0.1, 0.5, 0.1]
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 4 }}
                />
            </section>

            {/* Why Brands Section */}
            <section className="py-32 px-6 relative">
                <motion.div
                    style={{ y: y1 }}
                    className="absolute top-0 right-20 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
                />

                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center"
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-tight mb-8">
                            <span className="block">WHY <span className="text-gray-500">leading brands</span></span>
                            <span className="block mt-4">partner with inertia.</span>
                        </h2>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="max-w-5xl mx-auto mt-12"
                        >
                            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed font-light">
                                From CGI product films to viral 3D billboards, we are pioneering 3D Imagery & Motion Design
                                that redefines visual storytelling. See how we help brands make a mark.
                            </p>
                        </motion.div>

                        {/* Decorative arrow */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex justify-center mt-16"
                        >
                            <div className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center">
                                <motion.svg
                                    animate={{ y: [0, 5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-6 h-6"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </motion.svg>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Portfolio Grid - Fixed Animation */}
            <section ref={portfolioRef} id="work" className="py-32 px-6 relative overflow-hidden">
                <motion.div
                    style={{ y: y2 }}
                    className="absolute top-1/2 left-10 w-24 h-24 bg-gradient-to-br from-pink-500/5 to-orange-500/5 rounded-full blur-2xl"
                />

                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center mb-24"
                    >
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-light text-gray-400 mb-6 tracking-wide">we are inertia</h3>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight leading-tight">
                            <span className="block">HELPING BRANDS</span>
                            <span className="block text-gray-500 mt-2">MOVE THE WORLD</span>
                            <span className="block mt-2">FORWARD</span>
                        </h2>
                    </motion.div>

                    {/* Ultra Enhanced Portfolio Grid */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate={controls}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
                    >
                        {portfolioImages.map((image, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{
                                    scale: 1.05,
                                    y: -15,
                                    rotateX: 5,
                                    rotateY: index % 2 === 0 ? 5 : -5,
                                    transition: { 
                                        duration: 0.6, 
                                        ease: [0.16, 1, 0.3, 1],
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30
                                    }
                                }}
                                className="group relative overflow-hidden rounded-2xl bg-gray-900 aspect-video cursor-pointer"
                                style={{
                                    transformStyle: 'preserve-3d',
                                    perspective: '1000px'
                                }}
                            >
                                {/* Enhanced gradient overlays */}
                                <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/40 z-10" />
                                <motion.div 
                                    className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-transparent to-purple-900/20 z-10 opacity-0 group-hover:opacity-100"
                                    transition={{ duration: 0.5 }}
                                />

                                {/* Enhanced image with multiple animation layers */}
                                <motion.div
                                    className="relative w-full h-full overflow-hidden"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <img
                                        src={image}
                                        alt={`Portfolio item ${index + 1}`}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            const parent = e.target.parentElement.parentElement;
                                            parent.classList.add('bg-gradient-to-br', 'from-gray-800', 'via-gray-700', 'to-gray-900', 'flex', 'items-center', 'justify-center');
                                            const fallbackDiv = document.createElement('div');
                                            fallbackDiv.className = 'text-gray-400 font-light text-lg';
                                            fallbackDiv.textContent = `Portfolio Item ${index + 1}`;
                                            parent.appendChild(fallbackDiv);
                                        }}
                                    />
                                    
                                    {/* Animated overlay effects */}
                                    <motion.div
                                        className="absolute inset-0"
                                        style={{
                                            background: `linear-gradient(${45 + index * 30}deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1))`
                                        }}
                                        initial={{ opacity: 0 }}
                                        whileHover={{ opacity: 1 }}
                                        transition={{ duration: 0.4 }}
                                    />
                                </motion.div>

                                {/* Ultra Enhanced hover overlay */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-20"
                                >
                                    <motion.div
                                        initial={{ scale: 0.5, rotateY: -90 }}
                                        whileHover={{ 
                                            scale: 1, 
                                            rotateY: 0,
                                            transition: { 
                                                delay: 0.1,
                                                duration: 0.5,
                                                type: "spring",
                                                stiffness: 200
                                            }
                                        }}
                                        className="relative"
                                    >
                                        <motion.div
                                            className="w-20 h-20 border-2 border-white/40 rounded-full flex items-center justify-center backdrop-blur-md bg-white/10 hover:bg-white/20 hover:border-white/60 group-hover:shadow-2xl"
                                            whileHover={{ 
                                                scale: 1.1,
                                                boxShadow: "0 0 40px rgba(59, 130, 246, 0.3)"
                                            }}
                                        >
                                            <motion.svg 
                                                className="w-8 h-8 text-white" 
                                                fill="none" 
                                                stroke="currentColor" 
                                                viewBox="0 0 24 24"
                                                whileHover={{ scale: 1.2 }}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </motion.svg>
                                        </motion.div>
                                        
                                        {/* Pulsing ring effect */}
                                        <motion.div
                                            className="absolute inset-0 border-2 border-white/20 rounded-full"
                                            animate={{
                                                scale: [1, 1.3, 1],
                                                opacity: [1, 0, 1]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: "easeInOut"
                                            }}
                                        />
                                    </motion.div>
                                </motion.div>

                                {/* Corner accent elements */}
                                <motion.div
                                    className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-white/30 opacity-0 group-hover:opacity-100"
                                    initial={{ x: -20, y: -20 }}
                                    whileHover={{ x: 0, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                />
                                <motion.div
                                    className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-white/30 opacity-0 group-hover:opacity-100"
                                    initial={{ x: 20, y: -20 }}
                                    whileHover={{ x: 0, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.2 }}
                                />
                                <motion.div
                                    className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-white/30 opacity-0 group-hover:opacity-100"
                                    initial={{ x: -20, y: 20 }}
                                    whileHover={{ x: 0, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.3 }}
                                />
                                <motion.div
                                    className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-white/30 opacity-0 group-hover:opacity-100"
                                    initial={{ x: 20, y: 20 }}
                                    whileHover={{ x: 0, y: 0 }}
                                    transition={{ duration: 0.3, delay: 0.4 }}
                                />

                                {/* Floating particles on hover */}
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100"
                                        style={{
                                            left: `${20 + i * 12}%`,
                                            top: `${20 + i * 8}%`,
                                        }}
                                        animate={{
                                            y: [0, -20, 0],
                                            x: [0, (i % 2 === 0 ? 10 : -10), 0],
                                            opacity: [0, 0.8, 0],
                                            scale: [0.5, 1.2, 0.5]
                                        }}
                                        transition={{
                                            duration: 2 + i * 0.3,
                                            repeat: Infinity,
                                            delay: i * 0.2,
                                            ease: "easeInOut"
                                        }}
                                    />
                                ))}
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Enhanced View More Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                        className="flex justify-center mt-16"
                    >
                        <motion.button
                            whileHover={{ 
                                scale: 1.05,
                                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 border border-white/20 rounded-full text-white font-light tracking-wide hover:bg-white/5 transition-colors duration-300"
                        >
                            View More Work
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            <section className="relative h-screen w-full overflow-hidden bg-black">
            {/* Fullscreen Video Background */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                    style={{
                        filter: 'brightness(0.7) contrast(1.1) saturate(1.2)'
                    }}
                    onError={(e) => {
                        console.log('Video failed to load:', e);
                        // Hide video element if it fails to load
                        e.target.style.display = 'none';
                    }}
                >
                 <source 
    src={inertiavideo}
    type="video/mp4" 
/>
                    {/* You can replace the above URL with your local video path like "/inertia.mp4" */}
                </video>
                
                {/* Fallback gradient - will show if video fails */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
                
                {/* Video overlay for better text readability */}
                <div className="absolute inset-0 bg-black/20"></div>
                
                {/* Subtle vignette effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30"></div>
            </div>

            {/* Moving Brand Logos - Top */}
            <motion.div
                className="absolute top-12 md:top-20 left-0 right-0 z-20"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 0.5 }}
            >
                <div className="relative overflow-hidden">
                    {/* Moving brand strip */}
                    <motion.div
                        className="flex items-center gap-8 md:gap-16 whitespace-nowrap"
                        animate={{
                            x: ['0%', '-50%']
                        }}
                        transition={{
                            duration: 30,
                            ease: "linear",
                            repeat: Infinity
                        }}
                    >
                        {duplicatedBrands.map((brand, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 text-4xl md:text-5xl"
                                whileHover={{ 
                                    scale: 1.2,
                                    y: -5
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {brand.logo}
                            </motion.div>
                        ))}
                    </motion.div>
                    
                    {/* Gradient fade edges */}
                    <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black/80 to-transparent pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black/80 to-transparent pointer-events-none"></div>
                </div>
            </motion.div>

            {/* Main Content Area - Added for better demonstration */}
            <div className="absolute inset-0 flex items-center justify-center z-30">
                <motion.div 
                    className="text-center text-white px-6"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    <motion.h1 
                        className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
                        animate={{ 
                            textShadow: [
                                '0 0 20px rgba(255,255,255,0.1)',
                                '0 0 40px rgba(255,255,255,0.2)',
                                '0 0 20px rgba(255,255,255,0.1)'
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        INERTIA
                    </motion.h1>
                    <motion.p 
                        className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.5 }}
                    >
                        Breaking the boundaries of digital innovation
                    </motion.p>
                </motion.div>
            </div>

            {/* Moving Brand Logos - Bottom */}
            <motion.div
                className="absolute bottom-12 md:bottom-20 left-0 right-0 z-20"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 0.8 }}
            >
                <div className="relative overflow-hidden">
                    {/* Moving brand strip (reverse direction) */}
                    <motion.div
                        className="flex items-center gap-8 md:gap-16 whitespace-nowrap"
                        animate={{
                            x: ['-50%', '0%']
                        }}
                        transition={{
                            duration: 35,
                            ease: "linear",
                            repeat: Infinity
                        }}
                    >
                        {[...duplicatedBrands].reverse().map((brand, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 text-4xl md:text-5xl"
                                whileHover={{ 
                                    scale: 1.2,
                                    y: 5
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {brand.logo}
                            </motion.div>
                        ))}
                    </motion.div>
                    
                    {/* Gradient fade edges */}
                    <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black/80 to-transparent pointer-events-none"></div>
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black/80 to-transparent pointer-events-none"></div>
                </div>
            </motion.div>

            {/* Floating particles for atmosphere */}
            {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/30 rounded-full z-10"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0, 0.6, 0],
                        scale: [0.5, 1.5, 0.5]
                    }}
                    transition={{
                        duration: 6 + Math.random() * 4,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Corner decorative elements */}
            <motion.div
                className="absolute top-6 left-6 w-16 h-16 border border-white/10 rounded-full z-10"
                animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            
            <motion.div
                className="absolute bottom-6 right-6 w-12 h-12 border border-white/10 rounded-full z-10"
                animate={{
                    rotate: [360, 0],
                    scale: [0.8, 1.3, 0.8],
                    opacity: [0.2, 0.5, 0.2]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 3 }}
            />

            {/* Subtle scanline effect */}
            <motion.div
                className="absolute inset-0 opacity-5 pointer-events-none z-10"
                style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)'
                }}
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
        </section>

            {/* Culture Section */}
            <section className="py-32 px-6 bg-gradient-to-b from-black via-gray-900/20 to-black relative overflow-hidden">
                {/* Background elements */}
                <div className="absolute inset-0">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.03, 0.08, 0.03]
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full blur-3xl"
                    />
                </div>

                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight mb-6 leading-tight">
                            CULTURE IN MOTION
                        </h2>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-extralight text-gray-500 mb-20 leading-tight">
                            IMPACT BY DESIGN
                        </h3>

                        {/* CTA Buttons */}
                        <div className="flex flex-col items-center space-y-8">
                            <motion.button
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.3 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="group inline-flex items-center px-10 py-4 border border-white/20 rounded-full hover:border-white/40 transition-all duration-300 backdrop-blur-sm bg-white/5"
                            >
                                <span className="text-sm font-light tracking-wider uppercase mr-4">Let's make something unforgettable</span>
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </motion.button>

                            {/* Play button */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.6 }}
                                whileHover={{ scale: 1.05 }}
                                className="inline-flex items-center cursor-pointer group"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mr-6 group-hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm border border-white/10"
                                >
                                    <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-1"></div>
                                </motion.div>
                                <span className="text-xl font-light">Play Showreel</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Studio Insights */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center"
                    >
                        <h2 className="text-4xl md:text-6xl font-extralight mb-8">Ideas in motion</h2>
                        <p className="text-xl md:text-2xl text-gray-300 mb-6 font-light">
                            Explore our latest research, creative experiments, and studio news.
                        </p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="text-sm text-gray-500 tracking-[0.3em] uppercase font-light"
                        >
                            studio insights
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        >
                            <h3 className="text-xl font-light mb-6 tracking-[0.2em] uppercase">INERTIA STUDIOS</h3>
                            <p className="text-gray-400 leading-relaxed font-light">
                                A creative studio specialising in CGI, Animation and Design for entertainment,
                                advertising and experiential marketing.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.1 }}
                        >
                            <h4 className="text-lg font-light mb-6 text-gray-300 uppercase tracking-wide">Contact</h4>
                            <div className="space-y-3 text-gray-400 font-light">
                                <p>London, United Kingdom</p>
                                <p>hello@weareinertia.com</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                        >
                            <h4 className="text-lg font-light mb-6 text-gray-300 uppercase tracking-wide">Follow</h4>
                            <div className="flex space-x-6">
                                <motion.a
                                    whileHover={{ y: -2, color: '#888' }}
                                    href="#"
                                    className="text-gray-400 hover:text-gray-200 transition-colors font-light"
                                >
                                    Instagram
                                </motion.a>
                                <motion.a
                                    whileHover={{ y: -2, color: '#888' }}
                                    href="#"
                                    className="text-gray-400 hover:text-gray-200 transition-colors font-light"
                                >
                                    LinkedIn
                                </motion.a>
                                <motion.a
                                    whileHover={{ y: -2, color: '#888' }}
                                    href="#"
                                    className="text-gray-400 hover:text-gray-200 transition-colors font-light"
                                >
                                    Vimeo
                                </motion.a>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="border-t border-white/5 pt-8 text-center"
                    >
                        <p className="text-gray-500 text-sm font-light">&copy; 2025 Inertia Studios. All rights reserved.</p>
                    </motion.div>
                </div>
            </footer>
        </div>
    );
};

export default InertiaClone;