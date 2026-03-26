import {
  ArrowRight,
  Atom,
  Calculator,
  CalendarDays,
  CalendarPlus,
  Download,
  History,
  Megaphone,
  MessageSquare,
  Sparkles,
  UserCircle,
  LockKeyhole,
} from "lucide-react";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";

const announcements = [
  {
    label: "Important",
    title: "Quarterly assessment schedule update",
    date: "October 24, 2024",
    description:
      "The revised schedule for Class VIII to XII assessments has been published in the student resource centre.",
  },
  {
    label: "Academic",
    title: "Annual cultural fest auditions begin this Friday",
    date: "October 22, 2024",
    description:
      "Students may register for group dance, theatre, music, and anchor selections through the activities desk.",
  },
];

const homework = [
  {
    subject: "Mathematics",
    task: "Calculus Worksheet 4",
    due: "Friday, 2 PM",
    icon: Calculator,
  },
  {
    subject: "History",
    task: "Essay: The Salt March",
    due: "Monday, 9 AM",
    icon: History,
  },
  {
    subject: "Chemistry",
    task: "Lab Observation Report",
    due: "Wednesday, 1 PM",
    icon: Atom,
  },
];

const academicDates = [
  {
    date: "01 NOV",
    title: "Diwali Break Commences",
    description: "The winter term holiday schedule begins for all sections.",
  },
  {
    date: "14 NOV",
    title: "Children&apos;s Day Celebration",
    description:
      "House activities, student showcases, and assembly programming.",
  },
  {
    date: "28 NOV",
    title: "Inter-School Debate",
    description:
      "Registrations close on 15 November through the language department.",
  },
];

const MotionArticle = motion.article;
const MotionDiv = motion.div;

export default function PortalPage() {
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
        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] items-stretch">
          {/* LEFT PANEL: Informational & Branding */}
          <Reveal className="surface-card overflow-hidden group">
            <div className="grid h-full lg:grid-cols-1">
              <div className="relative flex min-h-[450px] flex-col justify-between overflow-hidden p-8 md:p-12">
                {/* Animated Background Image */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80"
                    alt="Digital classroom"
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  {/* Overlay with your primary deep color for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#120b07]/40 via-[#120b07]/70 to-[#9d4b12]/60" />
                </div>

                {/* Top Content */}
                <div className="relative z-10 space-y-6">
                  <span className="eyebrow eyebrow-light bg-white/10 px-3 py-1 rounded-full backdrop-blur-md inline-flex">
                    <Sparkles size={14} className="mr-2" />
                    Student portal
                  </span>
                  <h1 className="max-w-xl text-3xl font-serif font-bold leading-[1.1] !text-white md:text-5xl lg:text-6xl">
                    Your Digital{" "}
                    <span className="text-[var(--color-primary-soft)]">
                      Academic Hub
                    </span>
                  </h1>
                  <p className="max-w-md text-base !text-white/80 md:text-lg leading-relaxed">
                    Access results, attendance, and homework in one secure,
                    responsive dashboard. Stay connected with your teachers and
                    progress.
                  </p>
                </div>

                {/* Bottom Metrics - Optimized for Mobile Grid */}
                <div className="relative z-10 mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {[
                    { value: "24/7", label: "Access Ready" },
                    { value: "Live", label: "Sync Updates" },
                    {
                      value: "1 Hub",
                      label: "For Families",
                      hideOnMobile: true,
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`glass-panel border-white/20 p-4 rounded-2xl ${item.hideOnMobile ? "hidden sm:block" : ""}`}
                    >
                      <strong className="block text-xl text- font-bold">
                        {item.value}
                      </strong>
                      <span className="text-[10px] uppercase tracking-widest text-black/60 font-black">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT PANEL: Professional Login Form */}
          <Reveal className="surface-card bg-white p-0 overflow-hidden shadow-strong">
            <div className="h-full flex flex-col justify-center p-8 md:p-12">
              <div className="mb-10">
                <h2 className="text-3xl font-serif font-bold text-[var(--color-text)]">
                  Welcome Back
                </h2>
                <p className="mt-2 text-sm text-[var(--color-text-muted)] font-medium">
                  Please enter your credentials to access your dashboard.
                </p>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="group">
                  <label
                    htmlFor="studentId"
                    className="flex items-center gap-2"
                  >
                    <UserCircle
                      size={14}
                      className="text-[var(--color-primary)]"
                    />
                    Student ID
                  </label>
                  <input
                    id="studentId"
                    type="text"
                    placeholder="MGS-2024-001"
                    className="mt-1 focus:scale-[1.01]"
                  />
                </div>

                <div className="group">
                  <label
                    htmlFor="secretPin"
                    className="flex items-center gap-2"
                  >
                    <LockKeyhole
                      size={14}
                      className="text-[var(--color-primary)]"
                    />
                    Secret Access PIN
                  </label>
                  <input
                    id="secretPin"
                    type="password"
                    placeholder="••••"
                    className="mt-1 focus:scale-[1.01]"
                  />
                </div>

                <div className="flex flex-col gap-6 pt-4">
                  <button
                    type="submit"
                    className="btn-primary w-full py-4 text-lg group"
                  >
                    Sign In to Portal
                    <ArrowRight
                      size={20}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-6">
                    <button
                      type="button"
                      className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      Forgot PIN?
                    </button>
                    <span className="h-4 w-px bg-[var(--color-border)]"></span>
                    <button
                      type="button"
                      className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      Help Desk
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Daily flow"
          title="Announcements and classwork with stronger hierarchy."
          description="The redesign balances useful information density with visual calm, hover motion, and mobile readability."
        />

        <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <Stagger className="grid gap-5">
            {announcements.map((item) => (
              <MotionArticle
                key={item.title}
                variants={fadeUp()}
                className="surface-card hover-lift p-6 md:p-7"
                {...cardHover}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="pill">
                    <Megaphone size={14} />
                    {item.label}
                  </span>
                  <p className="text-sm font-semibold text-[var(--color-text-muted)]">
                    {item.date}
                  </p>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7">{item.description}</p>
              </MotionArticle>
            ))}
          </Stagger>

          <Reveal className="surface-card p-6 md:p-7">
            <h3 className="text-3xl font-bold">Homework Board</h3>
            <div className="mt-7 space-y-4">
              {homework.map((item) => {
                const Icon = item.icon;

                return (
                  <MotionDiv
                    key={item.task}
                    className="surface-card flex items-center gap-4 p-4"
                    {...cardHover}
                  >
                    <div className="icon-chip h-12 w-12">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">
                        {item.subject}
                      </p>
                      <h4 className="mt-1 text-lg font-bold">{item.task}</h4>
                      <p className="mt-1 text-sm">Due: {item.due}</p>
                    </div>
                  </MotionDiv>
                );
              })}
            </div>
            <button
              type="button"
              className="btn-secondary mt-8 w-full justify-center"
            >
              <Download size={16} />
              Download all resources
            </button>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionIntro
              eyebrow="Academic calendar"
              title="Key dates presented in a more vibrant, scannable format."
              description="Families can now read the term rhythm more clearly without losing the warm visual identity of the site."
            />
            <Stagger className="grid gap-4">
              {academicDates.map((item) => (
                <MotionArticle
                  key={item.title}
                  variants={fadeUp()}
                  className="surface-card hover-lift flex items-center gap-5 p-5 md:p-6"
                  {...cardHover}
                >
                  <div className="rounded-[1.25rem] bg-[var(--color-text)] px-4 py-3 text-center !text-white">
                    <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em]">
                      {item.date.split(" ")[1]}
                    </p>
                    <p className="mt-1 text-2xl font-bold">
                      {item.date.split(" ")[0]}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7">{item.description}</p>
                  </div>
                </MotionArticle>
              ))}
            </Stagger>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="btn-primary">
                <Download size={16} className="relative z-10" />
                Download PDF
              </button>
              <button type="button" className="btn-secondary">
                Sync to calendar
              </button>
            </div>
          </div>

          <div className="grid gap-6">
            <Reveal className="surface-card overflow-hidden bg-[var(--color-text)] p-7 text-white md:p-8">
              <div className="flex items-center gap-3">
                <div className="icon-chip bg-white text-[var(--color-secondary)]">
                  <CalendarPlus size={20} />
                </div>
                <h3 className="text-3xl font-bold text-white">
                  Parent Teacher Meeting
                </h3>
              </div>
              <p className="mt-5 text-sm leading-7 text-white/72">
                Book time with the academic coordinator or subject teachers for
                the upcoming term review and performance conversation.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/65">
                    Next session
                  </p>
                  <p className="mt-2 text-sm font-semibold !text-white">
                    Nov 12, Saturday - 9 AM to 1 PM
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-white/10 bg-white/10 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/65">
                    Meeting links
                  </p>
                  <p className="mt-2 text-sm font-semibold !text-white">
                    Available in the portal on the same day
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn-primary mt-8 w-full justify-center"
              >
                Book your slot
                <ArrowRight size={18} className="relative z-10" />
              </button>
            </Reveal>

            <Reveal
              className="surface-card hover-lift flex items-center justify-between gap-4 p-6"
              {...cardHover}
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--color-primary-deep)]">
                  Feedback and communication
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Parent feedback portal
                </h3>
                <p className="mt-3 text-sm leading-7">
                  We welcome ideas and reflections that help improve the student
                  and family experience.
                </p>
              </div>
              <div className="icon-chip">
                <MessageSquare size={20} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
