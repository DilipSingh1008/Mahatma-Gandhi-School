import { ArrowRight, Compass, Eye, Linkedin, Mail, Quote, Sparkles, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";
import { useState, useEffect } from "react";
import axios from "axios";

const purposeCards = [
  {
    title: "Our Vision",
    description:
      "To shape global citizens who are rooted in Gandhian values and equipped with the confidence to lead with empathy.",
    icon: Eye,
  },
  {
    title: "Our Mission",
    description:
      "To deliver a holistic learning journey where academic excellence and ethical character grow together every day.",
    icon: Target,
  },
  {
    title: "Our Values",
    description:
      "Integrity, compassion, resilience, and respect guide the decisions, relationships, and culture of our school community.",
    icon: Compass,
  },
];

const initialFaculty = [
  {
    name: "Dr. Aruna Singh",
    role: "Head of Academics",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80",
    bio: "20+ years of experience in curriculum design and joyful, student-centred pedagogy.",
  },
  {
    name: "Prof. Rajesh Iyer",
    role: "Dean of Student Affairs",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
    bio: "Focuses on wellbeing, student voice, and balancing rigour with confidence-building experiences.",
  },
];

const MotionArticle = motion.article;
const MotionDiv = motion.div;

export default function AboutUs() {
  const [faculty, setFaculty] = useState(initialFaculty);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/teachers");
        if (res.data && res.data.length > 0) {
          // Map backend teacher schema to local UI format
          const mappedTeachers = res.data.map(t => ({
            name: `${t.firstName} ${t.lastName}`,
            role: t.subject || "Teacher",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80", // placeholder as image isn't in backend Teacher model yet
            bio: `${t.experience} years of experience. ${t.qualifications.join(', ')}`,
            email: t.email
          }));
          setFaculty(mappedTeachers);
        }
      } catch (err) {
        console.error("Error fetching teachers:", err);
      }
    };
    fetchTeachers();
  }, []);

  const reduceMotion = useReducedMotion();
  const cardHover = reduceMotion
    ? {}
    : {
        whileHover: {
          y: -10,
          scale: 1.01,
        },
      };

  return (
    <div className="page-shell">
      <section className="section-shell section-shell-wide pt-10 md:pt-14">
        <div className="section-grid-two">
          <Reveal className="space-y-8">
            <div className="space-y-5">
              <span className="eyebrow">
                <Sparkles size={15} />
                Our story
              </span>
              <h1 className="display-title max-w-4xl">
                Nurturing character while inspiring minds to think beyond themselves.
              </h1>
              <p className="section-copy">
                Mahatma Gandhi School exists to make education more human, more energising, and more deeply connected to
                service, truth, and purposeful growth.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "1974", label: "Founded" },
                { value: "10k+", label: "Alumni impact" },
                { value: "1", label: "Shared mission" },
              ].map((item) => (
                <div key={item.label} className="metric-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/Contact" className="btn-primary">
                Connect with us
                <ArrowRight size={18} className="relative z-10" />
              </Link>
              <Link to="/Admissions" className="btn-secondary">
                Explore admissions
              </Link>
            </div>
          </Reveal>

          <Reveal className="relative">
            <div className="grid grid-cols-12 gap-4">
              <div className="media-frame col-span-12 min-h-[420px] rounded-[2.5rem] border border-white/60 md:col-span-9 lg:min-h-[620px]">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80"
                  alt="School community"
                />
              </div>
              <div className="media-frame col-span-7 min-h-[220px] rounded-[2rem] border border-white/60 md:col-span-5 md:-mt-20 md:self-end">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80"
                  alt="Students on campus"
                />
              </div>
            </div>

            <MotionDiv className="surface-card absolute -bottom-8 right-0 max-w-sm p-6" {...cardHover}>
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[var(--color-primary-deep)]">
                What guides us
              </p>
              <p className="mt-3 text-lg font-bold leading-8 text-[var(--color-text)]">
                Education should build capable students and grounded human beings at the same time.
              </p>
            </MotionDiv>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="section-grid-two">
          <Reveal className="relative">
            <div className="media-frame min-h-[360px] rounded-[2.5rem] border border-white/60 lg:min-h-[520px]">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80"
                alt="School legacy"
              />
            </div>
            <MotionDiv className="surface-card absolute -bottom-10 left-4 max-w-xs p-5 md:left-8" {...cardHover}>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">Legacy</p>
              <p className="mt-2 text-lg font-bold text-[var(--color-text)]">Five decades of evolving without losing our soul.</p>
            </MotionDiv>
          </Reveal>

          <Reveal className="space-y-6">
            <span className="eyebrow">Journey since 1974</span>
            <h2 className="section-title">A school that grew with the times while staying rooted in truth and wisdom.</h2>
            <p className="section-copy">
              From a modest beginning to a vibrant contemporary campus, our journey has always been shaped by the belief that
              education must refine the whole person. We continue to evolve with technology, pedagogy, and changing student
              aspirations, while preserving the moral clarity that defines our identity.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Modern labs with a human-centred teaching culture",
                "Experiential learning connected to real life",
                "A campus atmosphere that feels safe, expressive, and ambitious",
                "Tradition used as a source of confidence, not rigidity",
              ].map((item) => (
                <div key={item} className="surface-card p-5">
                  <p className="text-sm font-semibold text-[var(--color-text)]">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Purpose and philosophy"
          title="A shared framework for how we learn, lead, and care."
          description="These principles shape our curriculum, relationships, and the atmosphere students feel from the moment they step onto campus."
          align="center"
        />

        <Stagger className="grid gap-6 md:grid-cols-3">
          {purposeCards.map((item) => {
            const Icon = item.icon;

            return (
              <MotionArticle
                key={item.title}
                variants={fadeUp()}
                className="surface-card hover-lift p-8 text-center md:p-10"
                {...cardHover}
              >
                <div className="icon-chip mx-auto">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7">{item.description}</p>
              </MotionArticle>
            );
          })}
        </Stagger>
      </section>

      <section className="section-shell">
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative">
            <div className="media-frame min-h-[420px] rounded-[2.5rem] border border-white/60 lg:min-h-[620px]">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80"
                alt="Principal portrait"
              />
            </div>
            <MotionDiv className="surface-card absolute -bottom-8 left-6 right-6 p-6 md:left-auto md:right-8 md:max-w-sm" {...cardHover}>
              <p className="text-2xl font-bold text-[var(--color-text)]">Dr. Anand K. Shastri</p>
              <p className="mt-2 text-sm font-extrabold uppercase tracking-[0.2em] text-[var(--color-primary-deep)]">
                Principal and Educational Director
              </p>
            </MotionDiv>
          </Reveal>

          <Reveal className="surface-card surface-card-strong p-8 md:p-10">
            <Quote className="text-[var(--color-primary)] opacity-30" size={64} />
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              A message to our future leaders.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 md:text-lg">
              <p>
                Education is not the mere filling of a vessel, but the lighting of a fire. At Mahatma Gandhi School, we strive
                to ignite that fire in every student, guiding them toward truth, compassion, and purposeful action.
              </p>
              <p>
                Our commitment is to create an environment where intellectual ambition is balanced with emotional maturity and
                character. We do not simply teach subjects; we nurture citizens ready to meet the world with empathy,
                confidence, and clarity.
              </p>
              <p>I invite you to be part of a school journey where potential is transformed into meaningful excellence.</p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-px w-16 bg-[var(--color-border-strong)]" />
              <p className="text-2xl font-bold">A.K. Shastri</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="The guiding hands"
          title="Faculty who make rigour feel human and aspiration feel possible."
          description="Every leader in our faculty ecosystem contributes to a culture where students are challenged, supported, and seen."
          action={
            <div className="pill">
              <Users size={14} />
              Mentor-led ecosystem
            </div>
          }
        />

        <Stagger className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {faculty.map((member) => (
            <MotionArticle
              key={member.name}
              variants={fadeUp()}
              className="surface-card overflow-hidden"
              {...cardHover}
            >
              <div className="media-frame min-h-[320px] rounded-none">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="p-6 md:p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--color-primary-deep)]">
                  {member.role}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{member.name}</h3>
                <p className="mt-4 text-sm leading-7">{member.bio}</p>
                <div className="mt-6 flex gap-3">
                  <a href={`mailto:${member.email || ''}`} className="icon-chip h-11 w-11 flex items-center justify-center">
                    <Mail size={16} />
                  </a>
                  <button type="button" className="icon-chip h-11 w-11">
                    <Linkedin size={16} />
                  </button>
                </div>
              </div>
            </MotionArticle>
          ))}
        </Stagger>
      </section>
    </div>
  );
}
