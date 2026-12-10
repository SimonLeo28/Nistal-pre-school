import {
  Puzzle,
  Palette,
  Users,
  Smile,
  Gamepad2,
  ShieldCheck,
} from 'lucide-react';
import { ScrollReveal } from '../../components/Animations/MotionPrimitives';

const features = [
  {
    title: 'Learning Through Play',
    description:
      'Playful, hands-on experiences that turn everyday curiosity into meaningful early learning.',
    icon: Puzzle,
    bg: 'bg-[#FFF7E8]',
    iconBg: 'bg-[#FFE58A]',
  },
  {
    title: 'Creative Exploration',
    description:
      'Open-ended art, music, and imaginative activities that encourage children to express their ideas.',
    icon: Palette,
    bg: 'bg-[#EEF9FD]',
    iconBg: 'bg-[#BDE7F5]',
  },
  {
    title: 'Social Development',
    description:
      'Gentle group interactions that help little ones practice sharing, listening, and making friends.',
    icon: Users,
    bg: 'bg-[#EFFAF3]',
    iconBg: 'bg-[#C9EBD6]',
  },
  {
    title: 'Building Confidence',
    description:
      'Encouraging words and supportive guidance so every child feels proud of trying new things.',
    icon: Smile,
    bg: 'bg-[#FFF2EE]',
    iconBg: 'bg-[#FFB9A8]',
  },
  {
    title: 'Fun Learning Activities',
    description:
      'Engaging stories, movement, and educational games designed to keep young minds excited.',
    icon: Gamepad2,
    bg: 'bg-[#FFF7E8]',
    iconBg: 'bg-[#FFE58A]',
  },
  {
    title: 'A Supportive Learning Environment',
    description:
      'A warm, welcoming atmosphere where children feel comfortable, cared for, and ready to grow.',
    icon: ShieldCheck,
    bg: 'bg-[#EEF9FD]',
    iconBg: 'bg-[#BDE7F5]',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-[#FFF7E8]/45 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#C9EBD6]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
            Our Educational Values
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl">
            Why Parents Explore Nistal Pre School
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#667085]">
            Our approach focuses on warmth, creativity, and joyful early childhood development.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={index * 0.06}>
                <div
                  className={`h-full rounded-[2rem] ${item.bg} p-7 border border-[#344054]/6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}
                >
                  <div
                    className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${item.iconBg} text-[#344054] shadow-xs`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-extrabold text-[#344054]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#667085]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

