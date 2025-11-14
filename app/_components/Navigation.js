"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation({ session }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="z-10 text-base sm:text-lg lg:text-xl relative">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="sm:hidden flex flex-col gap-1.5 p-2 hover:bg-primary-800 rounded transition-colors"
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-primary-100 transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-primary-100 transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-6 h-0.5 bg-primary-100 transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>

      {/* Desktop Navigation */}
      <ul className="hidden sm:flex gap-6 md:gap-10 lg:gap-16 items-center">
        <li>
          <Link href="/cabins" className="hover:text-accent-400 transition-colors">
            Cabins
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-accent-400 transition-colors">
            About
          </Link>
        </li>
        <li>
          {session?.user?.image ? (
            <Link
              href="/account"
              className="hover:text-accent-400 transition-colors flex items-center gap-3 sm:gap-4"
            >
              <img 
                className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover"
                src={session.user.image}
                alt={session.user.name}
                referrerPolicy="no-referrer"
              />
              <span>Guest area</span>
            </Link>
          ) : (
            <Link
              href="/account"
              className="hover:text-accent-400 transition-colors"
            >
              Guest area
            </Link>
          )}
        </li>
      </ul>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="sm:hidden absolute right-0 mt-9 bg-primary-900 border border-primary-800 rounded-lg shadow-lg overflow-hidden w-24">
          <ul className="flex flex-col">
            <li>
              <Link 
                href="/cabins" 
                className="block px-3 py-2 hover:bg-primary-800 hover:text-accent-400 transition-colors border-b border-primary-800 text-sm"
                onClick={() => setIsOpen(false)}
              >
                Cabins
              </Link>
            </li>
            <li>
              <Link 
                href="/about" 
                className="block px-3 py-2 hover:bg-primary-800 hover:text-accent-400 transition-colors border-b border-primary-800 text-sm"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              {session?.user?.image ? (
                <Link
                  href="/account"
                  className="flex items-center gap-2 px-3 py-2 hover:bg-primary-800 hover:text-accent-400 transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  <img 
                    className="h-6 w-6 rounded-full object-cover flex-shrink-0"
                    src={session.user.image}
                    alt={session.user.name}
                    referrerPolicy="no-referrer"
                  />
                  <span>Guest area</span>
                </Link>
              ) : (
                <Link
                  href="/account"
                  className="block px-3 py-2 hover:bg-primary-800 hover:text-accent-400 transition-colors text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  Guest area
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}