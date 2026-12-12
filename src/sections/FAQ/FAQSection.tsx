import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { schoolConfig } from '../../config/schoolConfig';
import { ScrollReveal } from '../../components/Animations/MotionPrimitives';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#FFFDF7] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#C9EBD6]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl">
            Common Questions from Parents
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#667085]">
            Quick answers about classes, admissions, learning approach, and school life.
          </p>
        </ScrollReveal>

        <div className="mt-12 space-y-4">
          {schoolConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <ScrollReveal key={faq.question} delay={idx * 0.04}>
                <div className="overflow-hidden rounded-2xl border border-[#344054]/10 bg-white shadow-xs">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base sm:text-lg font-bold text-[#344054] hover:bg-[#FFF7E8]/50 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#667085] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[#667085]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

