import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  GraduationCap,
  HeartHandshake,
  Leaf,
  MapPin,
  Megaphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";
import { useState, useEffect } from "react";
import axios from "axios";

const pathways = [
  {
    title: "Admissions",
    description: "Simple, welcoming admissions support for families exploring the 2026-27 academic session.",
    icon: GraduationCap,
    to: "/Admissions",
  },
  {
    title: "Academics",
    description: "A values-led curriculum blending foundational rigour, creativity, and future-ready learning.",
    icon: BookOpen,
    to: "/Academics",
  },
  {
    title: "Student Growth",
    description: "Mentoring, wellbeing, clubs, and character-building woven into daily campus life.",
    icon: HeartHandshake,
    to: "/about",
  },
  {
    title: "Campus Pulse",
    description: "Events, celebrations, achievements, and stories that keep the entire community connected.",
    icon: Megaphone,
    to: "/News",
  },
];

const valueLoop = ["Truth", "Creativity", "Discipline", "Service", "Confidence", "Compassion"];

const initialEvents = [
  {
    title: "Srijan Cultural Fest",
    time: "09:00 AM - 05:00 PM",
    place: "Main Auditorium",
    description: "A full-day celebration of music, movement, theatre, and student storytelling.",
    accent: "text-[var(--color-tertiary)]",
  },
  {
    title: "Gandhian Parenting Workshop",
    time: "02:30 PM - 04:30 PM",
    place: "Conference Hall B",
    description: "A reflective seminar on raising grounded, resilient children in a fast-changing world.",
    accent: "text-[var(--color-secondary)]",
  },
];

const MotionArticle = motion.article;
const MotionDiv = motion.div;

export default function Home() {
  const [heroContent, setHeroContent] = useState({
    title: "A future-ready campus built on character, curiosity, and courage.",
    description: "Guided by Mahatma Gandhi's ideals, we blend purposeful academics, vibrant co-curricular life, and a warm community culture to shape students who lead with integrity."
  });
  
  const [counters, setCounters] = useState([
    { value: "50+", label: "Years of legacy" },
    { value: "10k+", label: "Alumni network" },
    { value: "100%", label: "Holistic focus" }
  ]);

  const [dynamicEvents, setDynamicEvents] = useState(initialEvents);

  useEffect(() => {
    const fetchDynamicData = async () => {
      try {
        const [contentRes, metricsRes, noticesRes] = await Promise.all([
          axios.get('http://localhost:5000/api/content/pages/home'),
          axios.get('http://localhost:5000/api/content/counters'),
          axios.get('http://localhost:5000/api/notices')
        ]);
        
        const hero = contentRes.data.find(c => c.section === 'hero');
        if (hero) {
          setHeroContent({ 
            title: hero.title || heroContent.title, 
            description: hero.description || heroContent.description 
          });
        }
        
        if (metricsRes.data.length > 0) setCounters(metricsRes.data);
        
        if (noticesRes.data.length > 0) {
           // map notices to events format
           setDynamicEvents(noticesRes.data.slice(0, 2).map((n, i) => ({
             title: n.title,
             time: new Date(n.date).toLocaleDateString(),
             place: 'Campus',
             description: n.content,
             accent: i === 0 ? "text-[var(--color-tertiary)]" : "text-[var(--color-secondary)]"
           })));
        }
      } catch (err) {
        console.error("Error fetching homepage data:", err);
      }
    };
    fetchDynamicData();
  }, []);

  const reduceMotion = useReducedMotion();
  const cardHover = reduceMotion
    ? {}
    : {
        whileHover: { y: -10, scale: 1.01 },
        whileTap: { scale: 0.99 },
      };

  return (
    <div className="page-shell">
      <section className="section-shell section-shell-wide pt-10 md:pt-14">
        <div className="grid items-center gap-8 xl:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="space-y-8">
            <div className="space-y-6">
              <span className="eyebrow">
                <Sparkles size={15} />
                Modern vibrant learning
              </span>
              <h1 className="display-title max-w-5xl">
                {heroContent.title}
              </h1>
              <p className="section-copy text-[1.05rem]">
                {heroContent.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/Admissions" className="btn-primary">
                Explore Admissions
                <ArrowRight size={18} className="relative z-10" />
              </Link>
              <Link to="/about" className="btn-secondary">
                Discover Our Story
              </Link>
            </div>

            <Stagger className="grid gap-4 sm:grid-cols-3" stagger={0.08}>
              {counters.map((item) => (
                <MotionDiv key={item.label} variants={fadeUp()} className="metric-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </MotionDiv>
              ))}
            </Stagger>
          </Reveal>

          <Reveal className="relative" delay={0.08}>
            <div className="media-frame min-h-[360px] rounded-[2.3rem] border border-white/70 lg:min-h-[520px]">
              <img
                src="/school-hero.jpg"
                alt="Mahatma Gandhi School campus"
                className="animate-slow-zoom"
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,248,242,0.82)_16%,rgba(255,248,242,0.18)_44%,rgba(18,11,7,0.3)_100%)]" />
              <div className="absolute left-5 right-5 top-5 flex flex-wrap gap-3">
                <span className="pill">
                  <Leaf size={14} />
                  Grounded in values
                </span>
                <span className="pill">
                  <ShieldCheck size={14} />
                  Safe, joyful campus
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 grid gap-4 md:grid-cols-[1fr_auto]">
                <div className="glass-panel rounded-[1.8rem] border border-white/35 p-5 md:p-6">
                  <p className="text-sm font-extrabold uppercase tracking-[0.24em] text-[var(--color-primary-deep)]">
                    Campus experience
                  </p>
                  <h2 className="mt-3 max-w-sm text-3xl font-bold text-[var(--color-text)]">
                    A contemporary school environment with warmth, movement, and purpose.
                  </h2>
                </div>
                <MotionDiv
                  className="surface-card surface-card-strong max-w-[16rem] p-4"
                  initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.6 }}
                  {...cardHover}
                >
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">
                    Live now
                  </p>
                  <p className="mt-2 text-lg font-bold text-[var(--color-text)]">
                    Tours, inquiries, and admissions support all in one place.
                  </p>
                </MotionDiv>
              </div>
            </div>

            <MotionDiv
              className="surface-card absolute -bottom-6 -left-1 hidden max-w-[14rem] p-4 md:block"
              initial={reduceMotion ? undefined : { opacity: 0, x: -28, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 0.34, duration: 0.6 }}
              {...cardHover}
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="icon-chip h-11 w-11">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">Next Open House</p>
                  <p className="text-sm">Saturday, 11:00 AM</p>
                </div>
              </div>
              <p className="text-sm">Meet the team, experience classrooms, and tour the vibrant campus.</p>
            </MotionDiv>
          </Reveal>
        </div>
      </section>

      <section className="section-shell section-shell-tight">
        <Reveal className="value-ribbon rounded-[2rem] px-4 py-4 md:px-6">
          <div className="marquee-track">
            {[...valueLoop, ...valueLoop].map((item, index) => (
              <div key={`${item}-${index}`} className="marquee-item">
                <span />
                {item}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Quick pathways"
          title="Every important journey starts with clarity."
          description="We turned the most important family touchpoints into polished, high-clarity destinations with strong hover motion and a unified visual rhythm."
          action={
            <Link to="/Contact" className="btn-secondary">
              Talk to admissions
            </Link>
          }
        />

        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {pathways.map((item) => {
            const Icon = item.icon;

            return (
              <MotionArticle
                key={item.title}
                variants={fadeUp()}
                className="surface-card hover-lift p-7 md:p-8"
                {...cardHover}
              >
                <div className="icon-chip">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7">{item.description}</p>
                <Link to={item.to} className="inline-link mt-8">
                  Explore
                  <ArrowRight size={16} />
                </Link>
              </MotionArticle>
            );
          })}
        </Stagger>
      </section>

      <section className="section-shell">
        <div className="section-grid-two">
          <Reveal className="space-y-7">
            <span className="eyebrow">The wisdom of Bapu</span>
            <h2 className="section-title">
              True education should shape how students think, live, and serve.
            </h2>
            <p className="section-copy">
              We champion a learning culture where academic excellence is balanced with humility, empathy, discipline, and
              social responsibility. That philosophy is what gives our modern campus its distinct soul.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Integrated values education",
                "Experiential and project-led learning",
                "Balanced focus on arts, sport, and service",
                "Mentor-driven student support",
              ].map((item) => (
                <div key={item} className="surface-card p-4">
                  <p className="text-sm font-semibold text-[var(--color-text)]">{item}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-link">
              Read our heritage story
              <ArrowRight size={18} />
            </Link>
          </Reveal>

          <Reveal className="relative">
            <div className="media-frame aspect-[4/5] rounded-[2.4rem] border border-white/55">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Mahatma-Gandhi%2C_studio%2C_1931.jpg"
                alt="Mahatma Gandhi portrait"
              />
            </div>
            <MotionDiv className="surface-card absolute -bottom-10 right-0 max-w-sm p-6 md:p-7" {...cardHover}>
              <p className="text-xl font-bold leading-8 text-[var(--color-text)]">
                &quot;Be the change that you wish to see in the world.&quot;
              </p>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[var(--color-primary-deep)]">
                Mohandas K. Gandhi
              </p>
            </MotionDiv>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Campus pulse"
          title="News, celebrations, and the rhythm of school life."
          description="A mix of editorial storytelling and event-driven utility keeps this section feeling energetic, informative, and visually rich."
          action={
            <Link to="/News" className="btn-secondary">
              View all highlights
            </Link>
          }
        />

        <div className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
          <Reveal as="article" className="surface-card overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="media-frame min-h-[280px] rounded-none lg:min-h-full">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80"
                  alt="Students celebrating achievement"
                  loading="lazy"
                />
              </div>
              <div className="p-7 md:p-9">
                <span className="pill">Academic achievement</span>
                <h3 className="mt-5 text-3xl font-bold leading-tight">
                  National Science Olympiad winners bring home another proud moment.
                </h3>
                <p className="mt-5 leading-7">
                  Our students continued the school&apos;s culture of curiosity and excellence with a remarkable performance in
                  the latest Olympiad round, supported by mentor-led science labs and inquiry-based learning.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold text-[var(--color-text)]">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} className="text-[var(--color-primary)]" />
                    October 24, 2024
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={16} className="text-[var(--color-primary)]" />
                    Senior Wing
                  </span>
                </div>
                <Link to="/News" className="inline-link mt-8">
                  Continue reading
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid gap-6">
            {dynamicEvents.map((event) => (
              <MotionArticle
                key={event.title}
                variants={fadeUp()}
                className="surface-card hover-lift p-7 md:p-8"
                {...cardHover}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="icon-chip">
                    <Calendar size={22} />
                  </div>
                  <p className={`text-sm font-bold uppercase tracking-[0.2em] ${event.accent || 'text-[var(--color-tertiary)]'}`}>Notice</p>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{event.title}</h3>
                <p className="mt-4 text-sm leading-7">{event.description}</p>
                <div className="mt-6 space-y-3 text-sm font-semibold text-[var(--color-text)]">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-[var(--color-primary)]" />
                    {event.time}
                  </div>
                  {event.place && (
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-[var(--color-primary)]" />
                      {event.place}
                    </div>
                  )}
                </div>
                <button type="button" className="btn-secondary mt-8 w-full justify-center">
                  Read More
                </button>
              </MotionArticle>
            ))}

            <MotionArticle variants={fadeUp()} className="surface-card surface-card-strong p-7 md:p-8" {...cardHover}>
              <div className="flex items-center gap-3">
                <div className="icon-chip">
                  <BarChart3 size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">
                    Responsive leadership
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">A school website that feels alive across every section.</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7">
                From hover interactions and layered cards to mobile-first spacing and scroll reveals, every part of the
                experience is tuned to feel cohesive, vibrant, and current.
              </p>
            </MotionArticle>
          </Stagger>
        </div>
      </section>
    </div>
  );
}
