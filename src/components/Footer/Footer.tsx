import { MapPin, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { NistalLogo } from '../Navbar/NistalLogo';
import {
  schoolConfig,
  isWhatsAppConfigured,
  isEmailConfigured,
  openWhatsApp,
} from '../../config/schoolConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappReady = isWhatsAppConfigured();
  const emailReady = isEmailConfigured();

  return (
    <footer className="border-t border-[#FFE58A]/50 bg-[#FFFDF7] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <NistalLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#667085]">
              {schoolConfig.shortDescription}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-extrabold text-[#344054]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#667085]">
              <li>
                <a href="#home" className="hover:text-[#344054] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#344054] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#344054] transition-colors">
                  Our Programs
                </a>
              </li>
              <li>
                <a href="#activities" className="hover:text-[#344054] transition-colors">
                  Activities
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#344054] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#344054] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-5">
            <h3 className="font-heading text-base font-extrabold text-[#344054]">
              Connect With Us
            </h3>
            <p className="mt-4 flex items-start gap-2.5 text-sm text-[#667085]">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#344054]" aria-hidden="true" />
              <span>{schoolConfig.address}</span>
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={!whatsappReady}
                onClick={() =>
                  openWhatsApp('Hello Nistal Pre School, I would like to enquire about admissions.')
                }
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  whatsappReady
                    ? 'bg-[#C9EBD6] text-[#344054] hover:bg-[#b5e4c7] cursor-pointer'
                    : 'bg-[#F2F4F7] text-[#98A2B3] cursor-not-allowed'
                }`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </button>

              {emailReady ? (
                <a
                  href={`mailto:${schoolConfig.emailAddress}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#BDE7F5] px-4 py-2 text-xs font-semibold text-[#344054] hover:bg-[#a3dcf0] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F4F7] px-4 py-2 text-xs font-semibold text-[#98A2B3]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email (Not Configured)</span>
                </span>
              )}

              <a
                href={schoolConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7E8] px-4 py-2 text-xs font-semibold text-[#344054] hover:bg-[#FFE58A] transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={schoolConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF9FD] px-4 py-2 text-xs font-semibold text-[#344054] hover:bg-[#BDE7F5] transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#FFE58A]/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#667085]">
          <p>
            &copy; {currentYear} {schoolConfig.schoolName}. All rights reserved.
          </p>
          <p>Chellikere, Kalyan Nagar, Bengaluru, Karnataka 560043</p>
        </div>
      </div>
    </footer>
  );
}

