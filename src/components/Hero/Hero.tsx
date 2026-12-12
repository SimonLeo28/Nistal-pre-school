import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, ArrowDownRight, Sparkles, Star, Cloud, Sun, GraduationCap } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import { WhatsAppButton } from '../Buttons/ActionButtons';
import { FloatingElement } from '../Animations/MotionPrimitives';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFFDF7] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Soft pastel background blobs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#FFE58A]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 -right-24 h-[28rem] w-[28rem] rounded-full bg-[#BDE7F5]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#C9EBD6]/35 blur-3xl"
        aria-hidden="true"
      />

      {/* Floating decorative icons */}
      <FloatingElement
        duration={6}
        yOffset={12}
        className="pointer-events-none hidden md:block absolute top-32 left-[8%] text-[#FFE58A]"
      >
        <Sun className="h-10 w-10 fill-[#FFE58A]" aria-hidden="true" />
      </FloatingElement>

      <FloatingElement
        duration={7}
        yOffset={10}
        delay={0.8}
        className="pointer-events-none hidden md:block absolute top-44 right-[46%] text-[#BDE7F5]"
      >
        <Cloud className="h-11 w-11 fill-[#BDE7F5]" aria-hidden="true" />
      </FloatingElement>

      <FloatingElement
        duration={5.5}
        yOffset={8}
        delay={0.4}
        className="pointer-events-none hidden lg:block absolute bottom-20 left-[12%] text-[#FFB9A8]"
      >
        <Star className="h-8 w-8 fill-[#FFB9A8]" aria-hidden="true" />
      </FloatingElement>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 text-left">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF7E8] border border-[#FFE58A] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#344054] shadow-xs">
                <MapPin className="h-4 w-4 text-[#FF8A65] shrink-0" aria-hidden="true" />
                <span>{schoolConfig.localityBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9EBD6] px-3.5 py-1.5 text-xs font-bold text-[#344054] shadow-xs">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {schoolConfig.admissionsStatus} {schoolConfig.admissionsYear}
                </span>
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-[#344054] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              Give Your Child a{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Beautiful</span>
                <span
                  className="absolute bottom-1.5 left-0 -z-0 h-3.5 w-full rounded-full bg-[#FFE58A]/80"
                  aria-hidden="true"
                />
              </span>{' '}
              Beginning!
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#667085]"
            >
              <strong className="font-semibold text-[#344054]">
                {schoolConfig.tagline}.
              </strong>{' '}
              {schoolConfig.shortDescription}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-start gap-4"
            >
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#344054] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#1f2937] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] focus-visible:ring-offset-2"
              >
                <span>Explore Our School</span>
                <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
              </a>

              <WhatsAppButton label="Enquire on WhatsApp" variant="outline" />
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-[#667085]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFFAF3] px-3.5 py-1.5 text-[#344054]">
                <Sparkles className="h-4 w-4 text-[#4CAF50]" aria-hidden="true" />
                Play Group · Nursery · LKG · UKG
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF9FD] px-3.5 py-1.5 text-[#344054]">
                <Sparkles className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                Est. {schoolConfig.established} · {schoolConfig.affiliation}
              </span>
            </motion.div>
          </div>

          {/* Right Column: Asymmetrical Image Collage */}
          <div className="lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              <div
                className="absolute -top-4 -right-4 h-full w-full rounded-[2.5rem] bg-[#FFE58A]/55 -z-10 rotate-2"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-4 -left-4 h-full w-full rounded-[2.5rem] bg-[#BDE7F5]/60 -z-10 -rotate-2"
                aria-hidden="true"
              />

              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 overflow-hidden rounded-[2rem] bg-[#FFF7E8] shadow-lg aspect-[4/5]">
                  <img
                    src="/images/school/image1.jpeg"
                    alt="Nistal Pre School students and learning environment"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="col-span-4 flex flex-col gap-4">
                  <div className="overflow-hidden rounded-[1.5rem] bg-[#FFF2EE] shadow-md aspect-square">
                    <img
                      src="/images/school/image4.jpeg"
                      alt="Joyful learning moment at Nistal Pre School"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="rounded-[1.5rem] bg-[#C9EBD6] p-4 shadow-md text-center">
                    <p className="font-heading text-sm sm:text-base font-extrabold text-[#344054]">
                      Est. {schoolConfig.established}
                    </p>
                    <p className="mt-1 text-xs text-[#344054]/80">
                      MPS Sisters, Chellikere
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
