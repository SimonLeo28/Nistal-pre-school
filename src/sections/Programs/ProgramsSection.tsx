import { ArrowRight, BookOpen } from 'lucide-react';
import { schoolConfig, isWhatsAppConfigured, openWhatsApp } from '../../config/schoolConfig';
import { ScrollReveal } from '../../components/Animations/MotionPrimitives';

export function ProgramsSection() {
  const whatsappReady = isWhatsAppConfigured();

  const handleProgramEnquiry = (programName: string) => {
    const msg = `Hello Nistal Pre School, I would like to enquire about the ${programName} program.`;
    if (whatsappReady) {
      openWhatsApp(msg);
    } else {
      const formEl = document.getElementById('enquiry-form');
      formEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="bg-[#FFFDF7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFE58A]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Our Learning Programs
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl">
            Thoughtful Stages for Growing Minds
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#667085]">
            Explore our sample early learning stages. Please connect with our school team to
            confirm current program availability and age criteria.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {schoolConfig.programs.map((program, idx) => (
            <ScrollReveal key={program.id} delay={idx * 0.08}>
              <article
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#344054]/8 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                style={{ backgroundColor: program.accentColor }}
              >
                <div className="relative aspect-[4/3] overflow-hidden m-3 rounded-[1.5rem] bg-white">
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold text-[#344054] shadow-xs"
                    style={{ backgroundColor: program.badgeColor }}
                  >
                    {program.ageRange}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
                  <h3 className="font-heading text-xl font-extrabold text-[#344054]">
                    {program.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#667085]">
                    {program.description}
                  </p>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleProgramEnquiry(program.name)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#344054] shadow-xs transition-colors hover:bg-[#344054] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#344054] cursor-pointer"
                    >
                      <span>Learn More / Enquire</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

