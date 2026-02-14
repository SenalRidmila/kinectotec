"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll කරනකොට Navbar එකට පොඩි shadow එකක් එන්න හදමු
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-md py-2" : "bg-slate-50/50 backdrop-blur-sm py-4"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* 1. Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
             <Link href="/">
                {/* public/logo.png එක මෙතනට load වෙනවා */}
                <Image 
                  src="/logo.png" 
                  alt="KinectoTech Logo" 
                  width={180} 
                  height={50} 
                  className="h-10 w-auto object-contain"
                  priority
                />
             </Link>
          </div>

          {/* 2. Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {['Services', 'Technologies', 'FAQ', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-gray-600 hover:text-brand-cyan font-medium transition-colors"
              >
                {item}
              </Link>
            ))}
            
            {/* Career Button (Highlighted) */}
            <Link 
              href="/careers" 
              className="px-5 py-2 rounded-full bg-brand-navy text-white font-semibold hover:bg-brand-cyan hover:text-brand-navy transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
            >
              Careers
            </Link>
          </div>

          {/* 3. Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-navy">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {['Services', 'Technologies', 'FAQ', 'Contact'].map((item) => (
              <Link 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-brand-light rounded-md"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}
            <Link 
              href="/careers" 
              className="block mt-4 text-center px-3 py-3 text-base font-bold bg-brand-navy text-white rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Join Our Team (Careers)
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}