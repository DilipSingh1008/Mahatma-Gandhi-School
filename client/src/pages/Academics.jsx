import { AnimatePresence } from "framer-motion";
import { BookOpen, Calendar, ChevronRight, Clock, Download, FileText, Sparkles } from "lucide-react";
import { useState } from "react";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";

const tabs = [
  { id: "curriculum", label: "Curriculum", icon: BookOpen },
  { id: "timetable", label: "Timetable", icon: Clock },
  { id: "calendar", label: "Calendar", icon: Calendar },
];

const curriculum = [
  {
    title: "Primary (I-V)",
    summary: "Strong foundations in language, numeracy, curiosity, and self-expression.",
    points: ["NCERT-based curriculum", "Experiential classroom practices", "Arts, movement, and value education"],
  },
  {
    title: "Middle (VI-VIII)",
    summary: "A balanced transition into deeper concepts, collaboration, and independent thinking.",
    points: ["Integrated STEM exposure", "Project-driven learning", "Leadership and house activities"],
  },
  {
    title: "Senior (IX-XII)",
    summary: "Focused academic preparation with mentoring, reflection, and real-world readiness.",
    points: ["Board-oriented excellence", "Career and stream guidance", "Research, labs, and presentations"],
  },
];

const timetable = [
  { period: "1st", time: "08:30 - 09:15", subject: "Mathematics", teacher: "Mrs. Sharma" },
  { period: "2nd", time: "09:15 - 10:00", subject: "English", teacher: "Mr. David" },
  { period: "Break", time: "10:00 - 10:20", subject: "Recess", teacher: "-" },
  { period: "3rd", time: "10:20 - 11:05", subject: "Science", teacher: "Dr. Varma" },
];

const events = [
  { date: "April 05", title: "New Academic Session Begins", type: "Academic" },
  { date: "May 15", title: "Unit Test I Starts", type: "Assessment" },
  { date: "June 01", title: "Summer Vacation Begins", type: "Holiday" },
];

const MotionArticle = motion.article;
const MotionButton = motion.button;
const MotionDiv = motion.div;
const MotionSpan = motion.span;

export default function Academics() {
  const [activeTab, setActiveTab] = useState("curriculum");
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
        <div className="grid items-center gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="space-y-8">
            <div className="space-y-5">
              <span className="eyebrow">
                <Sparkles size={15} />
                Excellence in pedagogy
              </span>
              <h1 className="display-title max-w-4xl">
                Shaping souls, not just minds.
              </h1>
              <p className="section-copy">
                Our academic framework combines deep conceptual learning, reflective values education, and a vibrant campus
                culture that encourages confidence, discipline, and curiosity.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "NCERT", label: "Aligned foundation" },
                { value: "STEM", label: "Hands-on inquiry" },
                { value: "Care", label: "Mentored progress" },
              ].map((item) => (
                <div key={item.label} className="metric-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="relative">
            <div className="media-frame min-h-[360px] rounded-[2.5rem] border border-white/60 lg:min-h-[560px]">
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80"
                alt="Student reading in academic setting"
              />
            </div>
            <MotionDiv className="surface-card absolute -bottom-8 right-0 max-w-sm p-6" {...cardHover}>
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[var(--color-primary-deep)]">
                Learning philosophy
              </p>
              <p className="mt-3 text-xl font-bold leading-8 text-[var(--color-text)]">
                Education becomes powerful when rigour and reflection work together.
              </p>
            </MotionDiv>
          </Reveal>
        </div>
      </section>

      <section className="section-shell section-shell-tight">
        <Reveal className="surface-card mx-auto max-w-5xl overflow-x-auto p-2 no-scrollbar">
          <div className="flex min-w-max gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <MotionButton
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-[1.2rem] px-5 py-4 font-bold transition-colors ${
                    isActive ? "text-white" : "text-[var(--color-text-muted)]"
                  }`}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                >
                  {isActive ? (
                    <MotionSpan
                      layoutId="academic-tab"
                      className="absolute inset-0 rounded-[1.2rem] bg-[var(--color-text)]"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : null}
                  <span className="relative z-10">
                    <Icon size={18} />
                  </span>
                  <span className="relative z-10">{tab.label}</span>
                </MotionButton>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="section-shell pt-8">
        <AnimatePresence mode="wait">
          {activeTab === "curriculum" ? (
            <MotionDiv
              key="curriculum"
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
            >
              <SectionIntro
                eyebrow="Curriculum"
                title="A structured learning path with room for creativity and confidence."
                description="Each stage of learning is designed to support age-appropriate depth, expression, and the steady development of good habits."
              />
              <Stagger className="grid gap-6 lg:grid-cols-3">
                {curriculum.map((level) => (
                  <MotionArticle
                    key={level.title}
                    variants={fadeUp()}
                    className="surface-card hover-lift p-7 md:p-8"
                    {...cardHover}
                  >
                    <div className="icon-chip">
                      <BookOpen size={22} />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold">{level.title}</h3>
                    <p className="mt-4 text-sm leading-7">{level.summary}</p>
                    <div className="mt-6 space-y-3">
                      {level.points.map((point) => (
                        <div key={point} className="flex items-start gap-3 rounded-[1rem] bg-white/60 px-4 py-3">
                          <ChevronRight size={16} className="mt-0.5 text-[var(--color-primary)]" />
                          <p className="text-sm font-semibold text-[var(--color-text)]">{point}</p>
                        </div>
                      ))}
                    </div>
                    <button type="button" className="btn-secondary mt-8 w-full justify-center">
                      <Download size={16} />
                      Download syllabus
                    </button>
                  </MotionArticle>
                ))}
              </Stagger>
            </MotionDiv>
          ) : null}

          {activeTab === "timetable" ? (
            <MotionDiv
              key="timetable"
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
            >
              <SectionIntro
                eyebrow="Timetable"
                title="Daily rhythm with clarity, calm, and academic focus."
                description="A polished, mobile-friendly view of classroom flow helps students and families stay aligned with the day."
                action={
                  <div className="w-full max-w-[12rem]">
                    <select defaultValue="Grade 5-A">
                      <option>Grade 5-A</option>
                      <option>Grade 6-B</option>
                      <option>Grade 10-Science</option>
                    </select>
                  </div>
                }
              />

              <Reveal className="surface-card overflow-hidden p-4 md:p-6">
                <div className="overflow-x-auto">
                  <table className="data-table min-w-[720px]">
                    <thead>
                      <tr>
                        <th>Period</th>
                        <th>Time Slot</th>
                        <th>Subject</th>
                        <th>Faculty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timetable.map((row) => (
                        <tr key={`${row.period}-${row.subject}`}>
                          <td className="font-bold text-[var(--color-text)]">{row.period}</td>
                          <td className="font-semibold">{row.time}</td>
                          <td>
                            <span className="pill !px-3 !py-2 !text-[0.68rem]">{row.subject}</span>
                          </td>
                          <td>{row.teacher}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </MotionDiv>
          ) : null}

          {activeTab === "calendar" ? (
            <MotionDiv
              key="calendar"
              initial={reduceMotion ? undefined : { opacity: 0, y: 18 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
            >
              <SectionIntro
                eyebrow="Academic calendar"
                title="Important dates presented with warmth and visual clarity."
                description="School milestones, exams, holidays, and family touchpoints are surfaced through motion-rich but practical cards."
              />

              <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                <Stagger className="grid gap-4">
                  {events.map((item) => (
                    <MotionArticle
                      key={item.title}
                      variants={fadeUp()}
                      className="surface-card hover-lift flex items-center gap-5 p-5 md:p-6"
                      {...cardHover}
                    >
                      <div className="rounded-[1.2rem] bg-[var(--color-text)] px-4 py-3 text-center text-white">
                        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em]">{item.date.split(" ")[0]}</p>
                        <p className="mt-1 text-2xl font-bold">{item.date.split(" ")[1]}</p>
                      </div>
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--color-primary-deep)]">
                          {item.type}
                        </p>
                        <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                      </div>
                    </MotionArticle>
                  ))}
                </Stagger>

                <Reveal className="surface-card overflow-hidden bg-[var(--color-text)] p-8 text-white md:p-9">
                  <FileText size={42} className="text-[var(--color-primary)]" />
                  <h3 className="mt-6 text-3xl font-bold text-white">Holiday List 2024-25</h3>
                  <p className="mt-4 text-sm leading-7 text-white/72">
                    Download the complete list of gazetted holidays, campus closures, and important schedule notes for the
                    current academic session.
                  </p>
                  <button type="button" className="btn-primary mt-8 w-full justify-center">
                    <Download size={16} className="relative z-10" />
                    Download PDF
                  </button>
                </Reveal>
              </div>
            </MotionDiv>
          ) : null}
        </AnimatePresence>
      </section>
    </div>
  );
}
