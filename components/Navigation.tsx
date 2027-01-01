'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-TinyMotor-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-geometric tracking-tight flex items-center gap-1">
              <span className="font-bold">Tiny</span>
              <span className="font-light text-red-600" style={{ fontWeight: 300 }}>Motor</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-sm text-TinyMotor-text hover:text-TinyMotor-accent transition-colors">Home</Link>
            <Link href="/collection" className="text-sm font-semibold text-TinyMotor-text hover:text-TinyMotor-accent transition-colors">Shop</Link>
            <Link href="/studio" className="text-sm text-TinyMotor-text hover:text-TinyMotor-accent transition-colors">Studio</Link>
          </div>

          {/* Social Icons */}
          <div className="hidden md:flex gap-4 items-center">
            <a href="#" className="text-TinyMotor-secondary-text hover:text-TinyMotor-accent transition-colors" title="YouTube">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="#" className="text-TinyMotor-secondary-text hover:text-TinyMotor-accent transition-colors" title="Instagram">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="#" className="text-TinyMotor-secondary-text hover:text-TinyMotor-accent transition-colors" title="TikTok" aria-label="TikTok">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.09V2h-3.55v13.67a2.9 2.9 0 1 1-2-2.74V9.29a6.44 6.44 0 1 0 5.55 6.38V8.34a8.33 8.33 0 0 0 4.88 1.57V6.69h-1.11z"/></svg>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-TinyMotor-border pb-4">
            <div className="flex flex-col gap-3 pt-4">
              <Link href="/" className="text-sm text-TinyMotor-text hover:text-TinyMotor-accent" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/collection" className="text-sm font-semibold text-TinyMotor-text hover:text-TinyMotor-accent" onClick={() => setIsOpen(false)}>Shop</Link>
              <Link href="/studio" className="text-sm text-TinyMotor-text hover:text-TinyMotor-accent" onClick={() => setIsOpen(false)}>Studio</Link>
              <Link href="/about" className="text-sm text-TinyMotor-text hover:text-TinyMotor-accent" onClick={() => setIsOpen(false)}>About</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

