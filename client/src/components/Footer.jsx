import {
  ArrowRight,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Reveal } from "./Motion";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Academics", to: "/Academics" },
  { label: "Admissions", to: "/Admissions" },
];

const resourceLinks = [
  { label: "Student Portal", to: "/Portal" },
  { label: "News & Events", to: "/News" },
  { label: "Contact", to: "/Contact" },
];

const socials = [
  { label: "Website", icon: Globe, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
  { label: "YouTube", icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="mt-8 px-2 pb-2 md:px-4">
      <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#20140d_0%,#4b2418_52%,#115d31_100%)] text-white shadow-[0_20px_54px_rgba(18,10,5,0.18)]">
        {/* <div className="border-b border-white/10 px-5 py-6 md:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-light mb-3">Stay connected</span>
              <h2 className="text-2xl font-bold text-white md:text-3xl">
                Start the conversation with our admissions team.
              </h2>
            </div>
            <Link
              to="/Admissions"
              className="btn-primary w-full justify-center lg:w-auto"
            >
              Begin inquiry
              <ArrowRight size={18} className="relative z-10" />
            </Link>
          </div>
        </div> */}

        <div className="grid gap-8 px-5 py-7 md:grid-cols-2 md:px-8 xl:grid-cols-[1.2fr_0.9fr_1fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 overflow-hidden rounded-[1rem] border border-white/15 bg-white/10 p-1">
                <img
                  src="/logo.png"
                  alt="Mahatma Gandhi School logo"
                  className="h-full w-full rounded-[0.95rem] object-cover"
                />
              </div>
              <div>
                <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.28em] !text-white/70">
                  Mahatma Gandhi School
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-7 !text-white/80">
              A vibrant, values-led campus where tradition, innovation, and
              community shape confident learners for a changing world.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="social-orb"
                    aria-label={item.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-1">
            <div className="space-y-4">
              <h4 className="text-lg font-bold !text-white">Explore</h4>
              <div className="grid gap-3">
                {quickLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    className="footer-link"
                  >
                    <ArrowRight size={14} />
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-bold !text-white">Resources</h4>
              <div className="grid gap-3">
                {resourceLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.to}
                    className="footer-link"
                  >
                    <ArrowRight size={14} />
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-lg font-bold !text-white">Reach us</h4>
            <div className="space-y-3 rounded-[1.35rem] border border-white/10 bg-white/6 p-4">
              <div className="flex items-start gap-3 text-sm !text-white/80">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                Knowledge Park III, New Delhi - 110001
              </div>
              <div className="flex items-center gap-3 text-sm !text-white/80">
                <Phone size={16} />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-3 text-sm !text-white/80">
                <Mail size={16} />
                admissions@mgschool.edu.in
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-sm !text-white/78">
                Monthly updates on admissions, events, learning highlights, and
                campus life.
              </p>
              <form
                className="space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                }}
              >
                <input
                  type="email"
                  placeholder="Email address"
                  className="border-white/10 bg-white/12 text-white placeholder:text-white/45 focus:bg-white focus:text-[var(--color-text)]"
                />
                <button
                  type="submit"
                  className="btn-primary w-full justify-center"
                >
                  Subscribe
                  <ArrowRight size={18} className="relative z-10" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 text-xs !text-white/60 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="!text-white/60">
            &copy; 2026 Mahatma Gandhi School. Affiliated to CBSE.
          </p>
          <p>UDISE Code: 27251401314</p>
        </div>
      </Reveal>
    </footer>
  );
}
