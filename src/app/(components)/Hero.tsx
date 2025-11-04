"use client";
import { useState } from 'react';
import Button from './Button';
import Link from 'next/link';
import { FiMenu, FiX } from 'react-icons/fi';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div 
      className="h-screen bg-cover bg-center rounded-b-[3rem] md:rounded-b-[6rem] flex flex-col text-white relative"
      style={{ backgroundImage: "url('/images/hero1.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50 rounded-b-[3rem] md:rounded-b-[6rem]"></div>
      
      {/* Navigation */}
      <nav className="w-full p-4 md:p-8 z-20">
        <div className="flex justify-between items-center">
          <Link href="/" className="font-heading text-xl md:text-2xl">
            Rosewood Beauty
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/about" className="font-body hover:text-gray-300">About</Link>
            <Link href="/services" className="font-body hover:text-gray-300">Services</Link>
            <Link href="/gallery" className="font-body hover:text-gray-300">Gallery</Link>
            <Link href="/contact" className="font-body hover:text-gray-300">Contact Us</Link>
            <a
              href="https://www.fresha.com/a/rosewood-beauty-centurion-238-lochner-road-vumx0hvp/booking?allOffer=true&menu=true&pId=708889&cartId=b72e0948-29c6-4bf0-b3cb-7e9257e66d00"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline">Book an Appointment</Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(true)} className="text-white">
              <FiMenu className="text-3xl" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        
        {/* Menu */}
        <div className={`fixed top-0 right-0 h-full w-3/4 max-w-sm bg-[#4a373b] p-6 shadow-lg transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsMenuOpen(false)} className="text-white">
              <FiX className="text-3xl" />
            </button>
          </div>
          <div className="flex flex-col items-start space-y-6">
            <Link href="/about" className="font-body text-lg text-white hover:text-gray-300">About</Link>
            <Link href="/services" className="font-body text-lg text-white hover:text-gray-300">Services</Link>
            <Link href="/gallery" className="font-body text-lg text-white hover:text-gray-300">Gallery</Link>
            <Link href="/contact" className="font-body text-lg text-white hover:text-gray-300">Contact Us</Link>
            <a
              href="https://www.fresha.com/a/rosewood-beauty-centurion-238-lochner-road-vumx0hvp/booking?allOffer=true&menu=true&pId=708889&cartId=b72e0948-29c6-4bf0-b3cb-7e9257e66d00"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-lg text-white hover:text-gray-300 mt-4"
            >
              Book an Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="flex-grow flex items-center justify-center text-center z-10 px-4">
        <div className="leading-tight">
         <h1 className="font-heading text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-tight">
           <span className="block md:text-left md:-translate-x-[130px]">
             Refine Your Beauty
           </span>
           <span className="block md:text-right md:translate-x-[130px]">
             Restore Your Glow
           </span>
           <span className="block md:text-left md:-translate-x-[130px]">
             Reveal Your Best Self
           </span>
         </h1>
         
         <p className="font-body text-base md:text-2xl mt-12 md:mt-[158px]">
            Laser • Facials • Lashes • Microneedling
         </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
