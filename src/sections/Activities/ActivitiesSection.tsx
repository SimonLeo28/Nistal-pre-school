import { Paintbrush, Music, BookOpenText, Shapes, Scissors, Sun } from 'lucide-react';
import { ScrollReveal } from '../../components/Animations/MotionPrimitives';

const activities = [
  {
    title: 'Drawing and Painting',
    description:
      'Children explore colors, shapes, and textures with crayons, brushes, and finger paints—building fine motor skills while expressing their imagination.',
    image:
      'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80',
    alt: 'Preschool child painting with bright watercolors',
    icon: Paintbrush,
    badgeBg: 'bg-[#FFB9A8]/50',
  },
  {
    title: 'Music and Dance',
    description:
      'Rhythm, action songs, and joyful movement help little ones develop coordination, listening skills, and pure happiness.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
    alt: 'Children enjoying interactive music and movement activities',
    icon: Music,
    badgeBg: 'bg-[#FFE58A]/70',
  },
  {
    title: 'Storytelling',
    description:
      'Interactive picture-book sessions spark curiosity, grow vocabulary, and nurture a lifelong love for listening and reading.',
    image:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
    alt: 'Young child smiling while exploring a picture book',
    icon: BookOpenText,
    badgeBg: 'bg-[#BDE7F5]/70',
  },
  {
    title: 'Educational Games',
    description:
      'Sorting, matching, puzzles, and building blocks introduce early problem-solving and number concepts in a stress-free, playful way.',
    image:
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=80',
    alt: 'Children playing with colorful wooden educational blocks',
    icon: Shapes,
    badgeBg: 'bg-[#C9EBD6]/70',
  },
  {
    title: 'Arts and Crafts',
    description:
      'Cutting, pasting, and crafting with child-safe materials encourage patience, creativity, and pride in making something by hand.',
    image:
      'https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=900&q=80',
    alt: 'Bright preschool classroom table set up for arts and crafts',
    icon: Scissors,
    badgeBg: 'bg-[#FFE58A]/70',
  },
  {
    title: 'Outdoor Play',
    description:
      'Fresh air, active movement, and supervised outdoor games support healthy physical growth, teamwork, and joyful energy.',
    image:
      'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80',
    alt: 'Children enjoying supervised outdoor play',
    icon: Sun,
    badgeBg: 'bg-[#C9EBD6]/70',
  },
];

export function ActivitiesSection() {
  return (
    <section id="activities" className="bg-[#FFFDF7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#BDE7F5]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#344054]">
            Learning &amp; Activities
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#344054] sm:text-4xl">
            Every Day Brings New Discoveries
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#667085]">
            A balanced mix of creative, cognitive, and active play experiences designed for
            curious young learners.
          </p>
        </ScrollReveal>

        <div className="mt-16 space-y-16 lg:space-y-20">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            const isReversed = index % 2 === 1;

            return (
              <ScrollReveal key={activity.title}>
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-[2rem] bg-[#FFF7E8] p-2.5 shadow-md">
                      <img
                        src={activity.image}
                        alt={activity.alt}
                        loading="lazy"
                        className="h-64 sm:h-80 w-full rounded-[1.5rem] object-cover transition-transform duration-500 hover:scale-103"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${activity.badgeBg} text-[#344054]`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#344054] sm:text-3xl">
                      {activity.title}
                    </h3>
                    <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#667085]">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

