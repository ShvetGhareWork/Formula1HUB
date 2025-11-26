'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { 
      name: 'Live', 
      href: '/live', 
      isLive: true,
    },
    { name: 'Drivers', href: '/drivers' },
    { name: 'Teams', href: '/constructors' },
    { name: 'Standings', href: '/standings' },
    { name: 'Races', href: '/races' },
    { name: 'Circuits', href: '/circuits' },
    { name: 'Seasons', href: '/seasons' },
    { name: 'Records', href: '/records' },
    { name: 'Fantasy', href: '/fantasy' },
    { name: 'Calculator', href: '/tools/championship-calculator' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-f1-black/95 backdrop-blur-lg border-b-2 border-f1-red shadow-lg">
      {/* Racing stripe decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-f1-red to-transparent"></div>
      
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-f1-red to-red-700 rounded-lg flex items-center justify-center group-hover:shadow-f1-glow transition-all transform group-hover:scale-105">
                <span className="text-white font-black text-2xl font-racing">F1</span>
              </div>
              {/* Speed lines effect */}
              <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex flex-col gap-1">
                  <div className="h-0.5 w-4 bg-f1-red"></div>
                  <div className="h-0.5 w-3 bg-f1-red"></div>
                  <div className="h-0.5 w-2 bg-f1-red"></div>
                </div>
              </div>
            </div>
            <div>
              <span className="text-2xl font-racing font-black gradient-text">
                F1HUB
              </span>
              <div className="text-xs text-gray-400 -mt-1 font-sans">Analytics Platform</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                  item.isLive 
                    ? 'bg-f1-red/20 text-f1-red hover:bg-f1-red/30' 
                    : 'text-f1-off-white hover:text-white hover:bg-f1-gray-medium'
                }`}
              >
                {item.isLive && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-f1-red opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-f1-red"></span>
                  </span>
                )}
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-f1-gray-medium transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-f1-gray-medium"
            >
              <div className="py-4 space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all font-semibold ${
                      item.isLive
                        ? 'bg-f1-red/20 text-f1-red'
                        : 'hover:bg-f1-gray-medium'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.isLive && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-f1-red opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-f1-red"></span>
                      </span>
                    )}
                    {item.name}
                  </Link>
                ))}
                
                <div className="pt-4 border-t border-f1-gray-medium">
                  <Link
                    href="/search"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-f1-gray-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="font-semibold">Search</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
