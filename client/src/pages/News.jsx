import { ArrowRight, Calendar, MapPin, PlayCircle, Quote, Sparkles } from "lucide-react";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";

const events = [
  {
    tag: "Cultural",
    day: "24",
    month: "OCT",
    title: "Vasant Utsav Cultural Fest",
    location: "Main Campus Auditorium",
    description: "A vibrant celebration of classical Indian arts, student performance, and campus community spirit.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80",
  },
  {
    tag: "Sports",
    day: "12",
    month: "NOV",
    title: "Annual Sports Meet",
    location: "Olympic Sports Complex",
    description: "A day of house pride, athletic excellence, and energy-filled participation across the school.",
    image:
      "https://images.unsplash.com/photo-1476522308281-24231d94014c?auto=format&fit=crop&q=80",
  },
  {
    tag: "Heritage",
    day: "05",
    month: "DEC",
    title: "Grandparents&apos; Day",
    location: "Heritage Garden",
    description: "Stories, tea, performances, and intergenerational joy in one warm campus celebration.",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80",
  },
];

const testimonials = [
  {
    quote:
      "The blend of values and academics at MGS is exceptional. My daughter has grown not only in her grades, but in empathy and confidence.",
    name: "Dr. Anjali Sharma",
    role: "Parent, Grade 9",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80",
  },
  {
    quote:
      "As an alumnus, I still carry the confidence I discovered during school festivals and collaborative campus experiences.",
    name: "Vikram Malhotra",
    role: "Alumnus, Batch of 2018",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
  },
];

const MotionArticle = motion.article;
const MotionDiv = motion.div;

export default function News() {
  const reduceMotion = useReducedMotion();
  const cardHover = reduceMotion
    ? {}
    : {
        whileHover: {
          y: -8,
        },
      };

  return (
    <div className="page-shell">
      <section className="section-shell section-shell-wide pt-10 md:pt-14">
        <div className="grid items-center gap-8 xl:grid-cols-[1.02fr_0.98fr]">
          <Reveal className="space-y-8">
            <div className="space-y-5">
              <span className="eyebrow">
                <Sparkles size={15} />
                Life at MGS
              </span>
              <h1 className="display-title max-w-4xl">
                Stories, events, and the vibrant rhythm of campus life.
              </h1>
              <p className="section-copy">
                This page combines editorial storytelling, gallery moments, and event utility so the school feels active,
                celebratory, and fully alive across every screen size.
              </p>
            </div>
          </Reveal>

          <Reveal className="relative">
            <div className="grid grid-cols-12 gap-4">
              <div className="media-frame col-span-12 min-h-[360px] rounded-[2.5rem] border border-white/60 md:col-span-9 lg:min-h-[580px]">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80"
                  alt="Cultural celebration"
                />
              </div>
              <div className="media-frame col-span-7 min-h-[220px] rounded-[2rem] border border-white/60 md:col-span-5 md:-mt-[4.5rem] md:self-end">
                <img src="/school-hero.jpg" alt="School campus" loading="lazy" decoding="async" />
              </div>
            </div>
            <MotionDiv className="surface-card absolute -bottom-8 right-0 max-w-sm p-6" {...cardHover}>
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[var(--color-primary-deep)]">
                Community energy
              </p>
              <p className="mt-3 text-lg font-bold leading-8 text-[var(--color-text)]">
                Every celebration, competition, and classroom moment adds to the school&apos;s living story.
              </p>
            </MotionDiv>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Upcoming events"
          title="Designed to feel equal parts informative and exciting."
          description="Event cards now use stronger motion, richer contrast, and clearer hierarchy for title, date, location, and next action."
        />

        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <MotionArticle
              key={event.title}
              variants={fadeUp()}
              className="surface-card overflow-hidden"
              {...cardHover}
            >
              <div className="media-frame min-h-[260px] rounded-none">
                <img src={event.image} alt={event.title} />
              </div>
              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="pill">{event.tag}</span>
                  <div className="rounded-[1.2rem] bg-[var(--color-text)] px-4 py-3 text-center text-white">
                    <p className="text-2xl font-bold">{event.day}</p>
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em]">{event.month}</p>
                  </div>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{event.title}</h3>
                <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[var(--color-text)]">
                  <MapPin size={15} className="text-[var(--color-primary)]" />
                  {event.location}
                </div>
                <p className="mt-4 text-sm leading-7">{event.description}</p>
                <button type="button" className="inline-link mt-7">
                  Learn more
                  <ArrowRight size={16} />
                </button>
              </div>
            </MotionArticle>
          ))}
        </Stagger>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Capturing moments"
          title="A gallery system that feels richer without abandoning simplicity."
          description="Different tile sizes create visual rhythm while motion, framing, and spacing keep the experience polished."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-4">
          <Reveal className="media-frame min-h-[420px] rounded-[2.5rem] border border-white/60 md:col-span-2 md:row-span-2">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80"
              alt="Students in library"
            />
          </Reveal>
          <Reveal className="media-frame min-h-[220px] rounded-[2rem] border border-white/60">
            <img
              src="https://images.unsplash.com/photo-1476522308281-24231d94014c?auto=format&fit=crop&q=80"
              alt="Sports moment"
            />
          </Reveal>
          <Reveal className="media-frame min-h-[220px] rounded-[2rem] border border-white/60">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80"
              alt="Discussion circle"
            />
          </Reveal>
          <Reveal className="media-frame min-h-[220px] rounded-[2rem] border border-white/60 md:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80"
              alt="Students in workshop"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid items-center gap-6 xl:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="space-y-6">
            <span className="eyebrow">Moments in motion</span>
            <h2 className="section-title">A more immersive media block for highlights and showcase reels.</h2>
            <p className="section-copy">
              The updated video section uses larger scale, stronger layering, and central play affordance to make campus media
              feel more dynamic and intentional.
            </p>
          </Reveal>
          <Reveal className="media-frame min-h-[360px] rounded-[2.5rem] border border-white/60 lg:min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80"
              alt="School event video preview"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-[0_22px_48px_rgba(255,122,24,0.34)] transition-transform duration-300 hover:scale-110"
              >
                <PlayCircle size={46} fill="currentColor" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Voices of the community"
          title="Testimonials styled as part of the visual identity, not an afterthought."
          description="The testimonial cards now carry the same premium motion language and surface treatment used across the site."
          align="center"
        />

        <Stagger className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <MotionArticle
              key={item.name}
              variants={fadeUp()}
              className="surface-card hover-lift p-7 md:p-8"
              {...cardHover}
            >
              <Quote className="text-[var(--color-primary)] opacity-50" size={34} />
              <p className="mt-5 text-lg leading-8 text-[var(--color-text)]">&quot;{item.quote}&quot;</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-[1rem] object-cover" />
                <div>
                  <p className="font-bold text-[var(--color-text)]">{item.name}</p>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">
                    {item.role}
                  </p>
                </div>
              </div>
            </MotionArticle>
          ))}
        </Stagger>
      </section>
    </div>
  );
}
