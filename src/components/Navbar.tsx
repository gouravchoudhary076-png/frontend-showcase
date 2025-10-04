"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Component ke load hone par current URL path set karein
    setActivePath(window.location.pathname);

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        // Only close mobile menu if the click is outside the menu AND the button
        if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const handleMobileLinkClick = () => {
    // Close the mobile menu and any open dropdowns when a link is clicked
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "Company",
      href: "#",
      submenu: [
        { name: "About Us", href: "/company/aboutus" },
        
      ],
    },
    {
      name: "Services",
      href: "#",
      submenu: [
        { name: "LLM Development", href: "/services/llm" },
        { name: "Business Intelligence", href: "/services/business" },
        { name: "Data Engineering", href: "/services/dataengg" },
        { name: "Salesforce Consulting", href: "/services/salesforce" },
        { name: "DevOps Consulting", href: "/services/devops" },
        { name: "Drone & IoT Development", href: "/services/drone-iot" },
        { name: "Cloud Transformation", href: "/services/cloud" },
        { name: "Full Stack Development", href: "/services/fullstack" },
        { name: "Enterprise Development", href: "/services/enterprise" },
      ],
    },
    { name: "Careers", href: "/careers" },
    { name: "Industries", href: "/industries" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact_us" },
  ];

  return (
    <header
      ref={containerRef}
      className="w-full fixed top-0 z-50 bg-white border-b border-gray-200 shadow-sm font-sans"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between w-full">
          {/* Logo + Company Name */}
          <a href="/" className="flex items-center space-x-3">
            <span className="inline-flex h-8 w-8 items-center justify-center ring-1 ring-gray-300 bg-gray-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-700">
                <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"></path>
                <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"></path>
                <circle cx="12" cy="12" r="3"></circle>
                <circle cx="19" cy="5" r="2"></circle>
                <circle cx="5" cy="19" r="2"></circle>
              </svg>
            </span>
            <span className="text-xl font-semibold tracking-tight text-gray-900">
              ZennoSquad
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = activePath === link.href || (link.submenu && link.submenu.some(sub => activePath === sub.href));
              return (
                <div key={link.name} className="relative group">
                  {link.submenu ? (
                    <button
                      className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-black relative"
                      onClick={() =>
                        setOpenDropdown(openDropdown === link.name ? null : link.name)
                      }
                      aria-expanded={openDropdown === link.name}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3 h-3 transition-transform" />
                      <span className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-black relative"
                    >
                      <span>{link.name}</span>
                      <span className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                    </a>
                  )}

                  {/* Desktop Dropdown */}
                  {link.submenu && openDropdown === link.name && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
                      {link.submenu.map((sublink) => (
                        <a
                          key={sublink.name}
                          href={sublink.href}
                          className="block text-sm text-gray-700 transition-all duration-300"
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span className={`block w-full px-4 py-3 transition-all duration-300 hover:bg-gray-100 hover:pl-5 ${activePath === sublink.href ? 'bg-gray-100 font-semibold' : ''}`}>
                            {sublink.name}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen((s) => !s)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-black hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Content - FIX: Added max-h and overflow for scrolling */}
      <div
        id="mobile-menu"
        className={`md:hidden ${isMobileMenuOpen ? "block" : "hidden"} bg-white border-t border-gray-200 max-h-[80vh] overflow-y-auto`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => {
            const isActive = activePath === link.href || (link.submenu && link.submenu.some(sub => activePath === sub.href));
            return (
              <div key={`mobile-${link.name}`}>
                {link.submenu ? (
                  <>
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === link.name ? null : link.name)
                      }
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-100 text-black' : 'text-gray-700 hover:bg-gray-50 hover:text-black'}`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${
                          openDropdown === link.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openDropdown === link.name && (
                      <div className="pt-2 pb-2 pl-6 space-y-1">
                        {link.submenu.map((sublink) => (
                          <a
                            key={sublink.name}
                            href={sublink.href}
                            onClick={handleMobileLinkClick}
                            className={`block px-3 py-2 rounded-md text-sm font-medium ${activePath === sublink.href ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-100 hover:text-black'}`}
                          >
                            {sublink.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={link.href}
                    onClick={handleMobileLinkClick}
                    className={`block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-gray-100 text-black' : 'text-gray-700 hover:bg-gray-50 hover:text-black'}`}
                  >
                    {link.name}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
