import { AlertCircle, CheckCircle, ClipboardCheck, Download, FileText, Info, Send, Sparkles, UserPlus } from "lucide-react";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";

const steps = [
  {
    step: "01",
    title: "Registration",
    description: "Submit an online inquiry or visit the school office to begin the conversation.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Interaction",
    description: "A warm interaction with the child and family to understand fit and expectations.",
    icon: ClipboardCheck,
  },
  {
    step: "03",
    title: "Documents",
    description: "Academic and personal records are reviewed for a smooth, transparent admission flow.",
    icon: FileText,
  },
  {
    step: "04",
    title: "Admission",
    description: "Fee confirmation and onboarding complete the child&apos;s seat reservation.",
    icon: CheckCircle,
  },
];

const fees = [
  { level: "Primary (I-V)", annual: "Rs. 75,000", admission: "Rs. 15,000", caution: "Rs. 5,000" },
  { level: "Middle (VI-VIII)", annual: "Rs. 95,000", admission: "Rs. 20,000", caution: "Rs. 5,000" },
  { level: "Senior (IX-XII)", annual: "Rs. 1,20,000", admission: "Rs. 25,000", caution: "Rs. 10,000" },
];

const MotionArticle = motion.article;
const MotionDiv = motion.div;

export default function Admissions() {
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
                Join our legacy
              </span>
              <h1 className="display-title max-w-4xl">
                Begin your child&apos;s next chapter with confidence.
              </h1>
              <p className="section-copy">
                Admissions are open for the 2026-27 academic session. We designed this page to make the entire journey feel
                clear, welcoming, and thoughtfully guided from the first inquiry to final enrolment.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "2026-27", label: "Session open" },
                { value: "4", label: "Simple steps" },
                { value: "1:1", label: "Family support" },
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
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80"
                alt="Students on campus"
              />
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(18,11,7,0.06)_0%,rgba(18,11,7,0.38)_100%)]" />
            </div>
            <MotionDiv className="surface-card absolute -bottom-8 left-6 max-w-sm p-6" {...cardHover}>
              <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-[var(--color-primary-deep)]">
                Admissions support
              </p>
              <p className="mt-3 text-lg font-bold leading-8 text-[var(--color-text)]">
                Rooted in tradition, powered by modern communication, and tailored for families.
              </p>
            </MotionDiv>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Admission procedure"
          title="A smoother process with visible progress at every step."
          description="We kept the structure simple and made the presentation more premium, more visual, and easier to follow on any device."
          align="center"
        />

        <Stagger className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="absolute left-[10%] right-[10%] top-16 hidden h-px border-t border-dashed border-[var(--color-border-strong)] xl:block" />
          {steps.map((item) => {
            const Icon = item.icon;

            return (
              <MotionArticle
                key={item.step}
                variants={fadeUp()}
                className="surface-card hover-lift relative z-10 p-7 text-center md:p-8"
                {...cardHover}
              >
                <div className="icon-chip mx-auto">
                  <Icon size={20} />
                </div>
                <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--color-primary-deep)]">
                  Step {item.step}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7">{item.description}</p>
              </MotionArticle>
            );
          })}
        </Stagger>
      </section>

      <section className="section-shell">
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="surface-card p-7 md:p-9">
            <div className="flex items-center gap-3">
              <div className="icon-chip">
                <Info size={20} />
              </div>
              <h2 className="text-3xl font-bold">Eligibility Criteria</h2>
            </div>
            <div className="mt-7 space-y-4">
              {[
                "Nursery: 3+ years as of 31 March",
                "Grade 1: 6+ years as of 31 March",
                "Grade 2-10: Based on previous school result",
                "Transfer certificate and birth certificate are mandatory",
              ].map((item) => (
                <div key={item} className="surface-card p-4">
                  <p className="text-sm font-semibold text-[var(--color-text)]">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="surface-card overflow-hidden bg-[var(--color-text)] p-7 text-white md:p-9">
            <div className="flex items-center gap-3">
              <div className="icon-chip bg-white text-[var(--color-primary-deep)]">
                <AlertCircle size={20} />
              </div>
              <h2 className="text-3xl font-bold text-white">Parent Instructions</h2>
            </div>
            <div className="mt-7 space-y-4 text-sm leading-7 text-white/72">
              <p>- Keep original documents ready for verification.</p>
              <p>- Carry recent passport-size photographs of the student and parents.</p>
              <p>- Review the school timing, transport, and uniform expectations before final confirmation.</p>
            </div>
            <button type="button" className="btn-primary mt-8">
              <Download size={16} className="relative z-10" />
              Admission guide PDF
            </button>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Fee structure"
          title="Transparent numbers, presented cleanly."
          description="The redesigned table keeps the pricing view legible, responsive, and visually aligned with the rest of the site."
        />

        <Reveal className="surface-card overflow-hidden p-4 md:p-6">
          <div className="overflow-x-auto">
            <table className="data-table min-w-[760px]">
              <thead>
                <tr>
                  <th>Academic Level</th>
                  <th>Annual Fee</th>
                  <th>Admission</th>
                  <th>Caution</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((row) => (
                  <tr key={row.level}>
                    <td className="font-bold text-[var(--color-text)]">{row.level}</td>
                    <td>{row.annual}</td>
                    <td>{row.admission}</td>
                    <td className="font-semibold text-[var(--color-secondary)]">{row.caution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Online inquiry"
          title="A cleaner inquiry form with mobile-safe spacing and feedback-ready layout."
          description="The form is intentionally premium but practical, with clear labels, stronger focus states, and a responsive two-column structure."
          align="center"
        />

        <Reveal className="surface-card mx-auto max-w-4xl p-7 md:p-10">
          <form
            className="grid gap-6 md:grid-cols-2"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div>
              <label htmlFor="studentName">Student name</label>
              <input id="studentName" type="text" placeholder="e.g. Rahul Sharma" required />
            </div>
            <div>
              <label htmlFor="targetClass">Target class</label>
              <select id="targetClass" defaultValue="Nursery">
                <option>Nursery</option>
                <option>Grade 1</option>
                <option>Grade 5</option>
                <option>Grade 9</option>
              </select>
            </div>
            <div>
              <label htmlFor="guardianName">Parent or guardian name</label>
              <input id="guardianName" type="text" placeholder="e.g. Mr. Sunil Sharma" required />
            </div>
            <div>
              <label htmlFor="contactNumber">Contact number</label>
              <input id="contactNumber" type="tel" placeholder="+91 00000 00000" required />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message">Brief message</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Tell us about your child&apos;s interests, current school, and what you&apos;re looking for."
              />
            </div>
            <button type="submit" className="btn-primary md:col-span-2">
              <Send size={18} className="relative z-10" />
              Submit inquiry
            </button>
          </form>
        </Reveal>
      </section>
    </div>
  );
}
