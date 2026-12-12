import { Sparkles, Eye, Target, UserCheck } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import { ScrollReveal, FloatingElement } from '../../components/Animations/MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="relative bg-[#FFF7E8]/60 py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Side */}
          <ScrollReveal direction="left" className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-[2.5rem] bg-white p-3 shadow-lg">
                <img
                  src="/images/school/image17.jpeg"
                  alt="Children learning and growing at Nistal Pre School, Chellikere"
                  loading="lazy"
                  className="h-[360px] sm:h-[440px] w-full rounded-[2rem] object-cover"
                />
              </div>

              {/* Floating decorative badge */}
              <FloatingElement
                duration={5}
                yOffset={8}
                className="absolute -bottom-5 -right-3 sm:right-6 rounded-2xl bg-[#FFFDF7] px-5 py-3.5 shadow-lg border border-[#FFE58A]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFB9A8]/40 text-[#344054]">
                    <UserCheck className="h-5 w-5 text-[#344054]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-extrabold text-[#344054]">
                      Principal
                    </p>
                    <p className="text-xs text-[#667085]">{schoolConfig.principal}</p>
                  </div>
                </div>
              </FloatingElement>
            </div>
          </ScrollReveal>

          {/* Text Side */}
          <ScrollReveal direction="right" className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#BDE7F5]/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              About Nistal Pre School
            </span>

            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              A Happy Place to Learn, Play &amp; Grow
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#667085]">
              Started in <strong className="text-[#344054]">{schoolConfig.established}</strong> by{' '}
              <strong className="text-[#344054]">{schoolConfig.management}</strong>, Nistal Pre
              School is a private Catholic co-educational preschool in MeghanaPalya, Chellikere,
              Bengaluru, affiliated with the {schoolConfig.affiliation}.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#667085]">
              {schoolConfig.institutionalObjective}
            </p>

            {/* Quick Facts */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="rounded-2xl bg-white px-4 py-3 border border-[#FFE58A]/60">
                <span className="block text-[#667085]">Established</span>
                <span className="font-heading font-bold text-[#344054]">
                  {schoolConfig.established}
                </span>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 border border-[#BDE7F5]/70">
                <span className="block text-[#667085]">Classes</span>
                <span className="font-heading font-bold text-[#344054]">
                  {schoolConfig.gender}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Mission & Vision Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <ScrollReveal delay={0.05}>
            <div className="h-full rounded-[2rem] bg-white p-7 sm:p-8 shadow-xs border border-[#FFE58A]/60">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE58A]/70 text-[#344054]">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#344054]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#667085]">
                {schoolConfig.mission}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="h-full rounded-[2rem] bg-white p-7 sm:p-8 shadow-xs border border-[#C9EBD6]/70">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C9EBD6] text-[#344054]">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#344054]">
                Our Vision
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#667085]">
                {schoolConfig.vision}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
