"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative pt-28 lg:pt-40 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* 1. Left Side: High-Impact Copy */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Modern Tagline */}
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-brand-cyan/20 bg-white/50 backdrop-blur-sm text-brand-navy text-sm font-bold mb-8 shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-cyan mr-2" />
              <span className="tracking-wide uppercase">The Future of Digital Business</span>
            </div>
            
            {/* Punchy & Modern Headline */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-brand-navy leading-[1.1] mb-6">
              From Code to Command. <br/>
              Engineer Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-cyan">Digital Edge.</span>
            </h1>
            
            {/* The High-End Bio with Highlighting */}
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-lg font-medium">
              Reject the status quo. <span className="text-brand-navy font-bold">KinectoTech</span> synthesizes <span className="text-brand-primary font-bold">hyper-intelligent AI</span>, fluid ERP architectures, and elite-tier applications into a singular digital powerhouse. We don’t just solve business problems; we engineer <span className="text-brand-cyan font-extrabold italic tracking-tight underline decoration-brand-cyan/30">unfair advantages</span> that turn operational friction into market-leading momentum.
            </p>

            {/* Strategic Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-5">
              <a href="#contact" className="group flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-brand-navy hover:bg-brand-cyan hover:text-brand-navy transition-all duration-300 shadow-xl hover:shadow-cyan-500/30 transform hover:-translate-y-1">
                Start Your Transformation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-brand-navy bg-white border border-gray-200 hover:border-brand-cyan hover:bg-brand-light transition-all duration-300 shadow-md hover:shadow-lg">
                View Our Solutions
              </a>
            </div>
          </motion.div>

          {/* 2. Right Side: The Logo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* High-Tech Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-tr from-brand-cyan/20 to-transparent rounded-full blur-3xl -z-10 opacity-60"></div>
            
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full"
            >
              <Image 
                src="/logo.png" 
                alt="KinectoTech Ecosystem" 
                width={700} 
                height={500} 
                className="w-full h-auto drop-shadow-2xl object-contain"
                priority
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Hero;