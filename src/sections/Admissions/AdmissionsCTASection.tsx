import { Sparkles, Star, GraduationCap } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import {
  WhatsAppButton,
  CallButton,
  EmailButton,
} from '../../components/Buttons/ActionButtons';
import { ScrollReveal, FloatingElement } from '../../components/Animations/MotionPrimitives';

export function AdmissionsCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFDF7] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#FFF7E8] via-[#EEF9FD] to-[#EFFAF3] px-6 py-14 sm:px-12 sm:py-20 text-center shadow-md border border-[#FFE58A]/60">
            <FloatingElement
              duration={6}
              yOffset={10}
              className="pointer-events-none hidden sm:block absolute top-8 left-10 text-[#FFE58A]"
            >
              <Star className="h-9 w-9 fill-[#FFE58A]" aria-hidden="true" />
            </FloatingElement>

            <FloatingElement
              duration={5}
              yOffset={8}
              delay={0.5}
              className="pointer-events-none hidden sm:block absolute bottom-8 right-12 text-[#FFB9A8]"
            >
              <Sparkles className="h-9 w-9" aria-hidden="true" />
            </FloatingElement>

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054] shadow-xs">
                <GraduationCap className="h-4 w-4 text-[#4CAF50]" aria-hidden="true" />
                {schoolConfig.admissionsStatus} · {schoolConfig.admissionsYear}
              </span>

              <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                Your Child&apos;s Learning Journey Starts Here!
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#667085]">
                {schoolConfig.tagline}. Connect with Nistal Pre School to enquire about admissions
                for Play Group, Nursery, LKG, and UKG.
              </p>

              <div className="mt-9 flex flex-wrap items-start justify-center gap-4">
                <WhatsAppButton label="Enquire on WhatsApp" variant="primary" />
                <CallButton label="Call the School" />
                <EmailButton label="Send an Email" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
