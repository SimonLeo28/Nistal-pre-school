import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { NistalLogo } from './NistalLogo';
import { isWhatsAppConfigured, openWhatsApp } from '../../config/schoolConfig';

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'programs', label: 'Our Programs', href: '#programs' },
  { id: 'activities', label: 'Activities', href: '#activities' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 120;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappReady = isWhatsAppConfigured();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF7]/95 backdrop-blur-md shadow-sm border-b border-[#FFE58A]/40 py-2.5'
          : 'bg-[#FFFDF7]/75 backdrop-blur-sm py-4'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <NistalLogo />

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] ${
                    isActive
                      ? 'text-[#344054] font-semibold'
                      : 'text-[#667085] hover:text-[#344054] hover:bg-[#FFF7E8]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#FFE58A]/70"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            disabled={!whatsappReady}
            onClick={() =>
              openWhatsApp('Hello Nistal Pre School, I would like to enquire about admissions.')
            }
            title={
              whatsappReady
                ? 'Enquire on WhatsApp'
                : 'Configure WhatsApp number in schoolConfig.ts'
            }
            aria-label="WhatsApp Enquiry Shortcut"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-all ${
              whatsappReady
                ? 'bg-[#C9EBD6] text-[#344054] hover:bg-[#b2e2c4] hover:scale-105 cursor-pointer'
                : 'bg-[#F2F4F7] text-[#98A2B3] cursor-not-allowed'
            }`}
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </button>

          <a
            href="#enquiry-form"
            className="inline-flex items-center justify-center rounded-full bg-[#344054] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1f2937] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] focus-visible:ring-offset-2"
          >
            Enquire Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF7E8] text-[#344054] hover:bg-[#FFE58A]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-[#FFE58A]/40 bg-[#FFFDF7]/98 backdrop-blur-md"
          >
            <div className="space-y-1.5 px-4 py-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FFE58A]/70 text-[#344054] font-semibold'
                        : 'text-[#667085] hover:bg-[#FFF7E8] hover:text-[#344054]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-3 flex flex-col gap-2.5 border-t border-[#FFE58A]/40">
                <a
                  href="#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#344054] px-5 py-3 text-sm font-semibold text-white"
                >
                  Enquire Now
                </a>
                <button
                  type="button"
                  disabled={!whatsappReady}
                  onClick={() => {
                    setMobileOpen(false);
                    openWhatsApp(
                      'Hello Nistal Pre School, I would like to enquire about admissions.'
                    );
                  }}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${
                    whatsappReady
                      ? 'bg-[#C9EBD6] text-[#344054]'
                      : 'bg-[#F2F4F7] text-[#98A2B3] cursor-not-allowed'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {whatsappReady ? 'Enquire on WhatsApp' : 'WhatsApp (Configure in Config)'}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

