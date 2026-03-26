import { AnimatePresence, useScroll } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "./motionTokens";

const navLinks = [
  {
    name: "Home",
    to: "/",
    detail: "Start with our campus story",
  },
  {
    name: "About Us",
    to: "/about",
    detail: "Values, faculty, and legacy",
  },
  {
    name: "Academics",
    to: "/Academics",
    detail: "Curriculum and schedules",
  },
  {
    name: "Admissions",
    to: "/Admissions",
    detail: "Openings for 2026-27",
  },
  {
    name: "Portal",
    to: "/Portal",
    detail: "Student and parent access",
  },
  {
    name: "News",
    to: "/News",
    detail: "Events and highlights",
  },
  {
    name: "Contact",
    to: "/Contact",
    detail: "Visit, call, or message us",
  },
];

const MotionAside = motion.aside;
const MotionButton = motion.button;
const MotionDiv = motion.div;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsOpen(false);
      setShowSearch(false);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const desktopHover = reduceMotion
    ? {}
    : {
        whileHover: {
          y: -2,
        },
      };

  return (
    <header className="sticky top-0 z-[120] px-2 pt-2 md:px-4">
      <div className="mx-auto max-w-7xl">
        <MotionDiv
          className="scroll-progress rounded-full"
          style={{ scaleX: scrollYProgress }}
        />
        <MotionDiv
          layout
          className={`overflow-hidden rounded-[1.5rem] border border-[rgba(82,58,32,0.1)] bg-[rgba(255,250,244,0.97)] ${
            isCompact
              ? "shadow-[0_12px_26px_rgba(50,26,9,0.12)]"
              : "shadow-[0_16px_34px_rgba(50,26,9,0.1)]"
          }`}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={`px-3 md:px-5 ${isCompact ? "py-2.5" : "py-3.5"}`}>
            <div className="flex items-center justify-between gap-4">
              <Link
                to="/"
                className="group flex min-w-0 items-center gap-3 md:gap-4"
              >
                <div className="relative h-10 w-10 overflow-hidden rounded-[1rem] border border-[rgba(82,58,32,0.08)] bg-white p-1 shadow-[0_8px_18px_rgba(50,26,9,0.08)] md:h-11 md:w-11">
                  <img
                    src="/logo.png"
                    alt="Mahatma Gandhi School logo"
                    className="h-full w-full rounded-[0.95rem] object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <h1 className="truncate text-lg md:text-xl font-bold !text-[var(--color-primary)]">
                    Mahatma Gandhi School
                  </h1>
                </div>
              </Link>

              <nav className="hidden items-center gap-5 xl:flex">
                {navLinks.map((link) => (
                  <MotionDiv key={link.name} {...desktopHover}>
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </MotionDiv>
                ))}
              </nav>

              <div className="hidden items-center gap-2 lg:flex">
                <div className="hidden items-center gap-3 rounded-full border border-[rgba(82,58,32,0.08)] bg-white px-3 py-2 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)] 2xl:flex">
                  <span className="flex items-center gap-2">
                    <MapPin size={13} className="text-[var(--color-primary)]" />
                    New Delhi Campus
                  </span>
                  <span className="flex items-center gap-2">
                    <Phone size={13} className="text-[var(--color-primary)]" />
                    +91 98765 43210
                  </span>
                </div>
                <MotionButton
                  type="button"
                  onClick={() => setShowSearch((value) => !value)}
                  className="icon-chip border border-[rgba(82,58,32,0.08)] bg-white"
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  aria-label="Toggle search"
                >
                  <Search size={18} />
                </MotionButton>
                <Link
                  to="/Portal"
                  className="btn-secondary hidden 2xl:inline-flex"
                >
                  Student Portal
                </Link>
                <Link to="/Contact" className="btn-primary">
                  Contact
                  <ArrowRight size={18} className="relative z-10" />
                </Link>
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => setShowSearch((value) => !value)}
                  className="icon-chip border border-[rgba(82,58,32,0.08)] bg-white"
                  aria-label="Toggle mobile search"
                >
                  <Search size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="icon-chip border border-[rgba(82,58,32,0.08)] bg-white"
                  aria-label="Open navigation"
                >
                  <Menu size={20} />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showSearch ? (
                <MotionDiv
                  initial={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-4"
                >
                  <div className="glass-panel flex flex-col gap-3 rounded-[1.25rem] border border-[rgba(82,58,32,0.08)] px-4 py-4 sm:flex-row sm:items-center">
                    <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-white text-[var(--color-primary-deep)] sm:flex">
                      <Search size={18} />
                    </div>
                    <input
                      type="text"
                      placeholder="Search for admissions, academics, events..."
                      className="border-none bg-transparent px-0 py-0 shadow-none focus:translate-y-0 focus:bg-transparent focus:shadow-none"
                    />
                    <button
                      type="button"
                      className="btn-primary whitespace-nowrap"
                    >
                      Search
                    </button>
                  </div>
                </MotionDiv>
              ) : null}
            </AnimatePresence>
          </div>
        </MotionDiv>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <MotionDiv
            className="fixed inset-0 z-[130] bg-[rgba(18,11,7,0.38)] backdrop-blur-sm lg:hidden"
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
          >
            <MotionAside
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-[linear-gradient(180deg,#fffaf4,#f7efe4)] shadow-[0_20px_60px_rgba(20,10,5,0.2)]"
              initial={reduceMotion ? undefined : { x: "100%" }}
              animate={reduceMotion ? undefined : { x: 0 }}
              exit={reduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col h-full overflow-y-auto px-5 pb-6 pt-5 custom-scrollbar">
                <div className="mb-8 flex items-center justify-between shrink-0">
                  <div>
                    <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.28em] text-[var(--color-primary-deep)]">
                      Menu
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">Explore MGS</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="icon-chip border border-[rgba(82,58,32,0.08)] bg-white"
                    aria-label="Close navigation"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="surface-card surface-card-strong mb-8 p-5 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="icon-chip h-11 w-11">
                      <CalendarDays size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-text)]">
                        Admissions are open for 2026-27
                      </p>
                      <p className="mt-1 text-sm">
                        Schedule a visit and experience the campus in person.
                      </p>
                    </div>
                  </div>
                </div>

                <nav className="flex flex-col gap-3">
                  {navLinks.map((link, index) => (
                    <MotionDiv
                      key={link.name}
                      initial={reduceMotion ? undefined : { opacity: 0, x: 24 }}
                      animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.34 }}
                    >
                      <NavLink
                        to={link.to}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `surface-card flex items-center justify-between gap-4 px-5 py-4 transition-all ${
                            isActive
                              ? "border-[rgba(255,122,24,0.34)] bg-white"
                              : ""
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <div>
                              <p className="text-lg font-bold text-[var(--color-text)]">
                                {link.name}
                              </p>
                              <p className="mt-1 text-sm">{link.detail}</p>
                            </div>
                            <span
                              className={`rounded-full px-3 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] ${
                                isActive
                                  ? "bg-[var(--color-primary)] text-white"
                                  : "bg-[rgba(255,255,255,0.66)] text-[var(--color-primary-deep)]"
                              }`}
                            >
                              Go
                            </span>
                          </>
                        )}
                      </NavLink>
                    </MotionDiv>
                  ))}
                </nav>

                <div className="mt-8 space-y-4 rounded-[1.5rem] bg-[var(--color-text)] px-5 py-5 text-white shadow-[0_18px_36px_rgba(25,14,8,0.18)] shrink-0">
                  <div className="flex items-center gap-3 text-sm font-semibold text-white/88">
                    <MapPin size={16} />
                    Knowledge Park III, New Delhi
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-white/88">
                    <Phone size={16} />
                    +91 98765 43210
                  </div>
                  <Link
                    to="/Contact"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary mt-3 w-full"
                  >
                    Get In Touch
                    <ArrowRight size={18} className="relative z-10" />
                  </Link>
                </div>
              </div>
              {/* Scrollable Container End */}
            </MotionAside>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
