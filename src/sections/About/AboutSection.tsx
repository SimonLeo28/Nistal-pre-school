import { Heart, Compass, Sparkles } from 'lucide-react';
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
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80"
                  alt="Happy preschool child engaged in early childhood learning"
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
                    <Heart className="h-5 w-5 fill-[#FFB9A8] text-[#344054]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-extrabold text-[#344054]">
                      Warm &amp; Caring
                    </p>
                    <p className="text-xs text-[#667085]">Child-centered approach</p>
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
              The early years of childhood are a magical time of wonder, curiosity, and rapid
              growth. At Nistal Pre School in Chellikere, Kalyan Nagar, Bengaluru, we believe
              children learn best when they feel safe, valued, and inspired to ask questions.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#667085]">
              Through thoughtful play, hands-on exploration, storytelling, and creative
              expression, we nurture each child&apos;s natural curiosity while supporting their
              social, emotional, and early learning development at their own comfortable pace.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#FFE58A]/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE58A]/70 text-[#344054]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#344054]">
                  Curiosity-Led Discovery
                </h3>
                <p className="mt-1 text-sm text-[#667085]">
                  Encouraging young learners to observe, explore, and enjoy every new milestone.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-xs border border-[#C9EBD6]/70">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9EBD6] text-[#344054]">
                  <Heart className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#344054]">
                  Gentle Social Growth
                </h3>
                <p className="mt-1 text-sm text-[#667085]">
                  Helping children build friendships, share kindly, and express themselves with confidence.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

