import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send, Sparkles, Youtube } from "lucide-react";
import { Reveal, Stagger } from "../components/Motion";
import SectionIntro from "../components/SectionIntro";
import { fadeUp, motion, useReducedMotion } from "../components/motionTokens";
import { useState, useEffect } from "react";
import axios from "axios";

const MotionAnchor = motion.a;
const MotionArticle = motion.article;

export default function Contact() {
  const [settings, setSettings] = useState({
    email: "admissions@mgschool.edu.in",
    phone: "+91 98765 43210",
    address: "Mahatma Gandhi School Campus, Knowledge Park III, New Delhi - 110001",
    facebookUrl: "#",
    instagramUrl: "#"
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/settings");
        if (Object.keys(res.data).length > 0) {
          setSettings(prev => ({ ...prev, ...res.data }));
        }
      } catch (err) {
        console.error("Error fetching settings:", err);
      }
    };
    fetchSettings();
  }, []);

  const contactCards = [
    {
      title: "Visit Us",
      description: settings.address,
      icon: MapPin,
    },
    {
      title: "Call and Mail",
      description: `${settings.phone}\n${settings.email}`,
      icon: Phone,
    },
    {
      title: "Office Hours",
      description: "Mon - Sat: 08:30 AM - 04:00 PM\nClosed on Sundays and public holidays",
      icon: Clock,
    },
  ];

  const socials = [
    { label: "Facebook", icon: Facebook, href: settings.facebookUrl || "#" },
    { label: "Instagram", icon: Instagram, href: settings.instagramUrl || "#" },
    { label: "LinkedIn", icon: Linkedin, href: "#" },
    { label: "YouTube", icon: Youtube, href: "#" },
  ];

  const reduceMotion = useReducedMotion();
  const cardHover = reduceMotion
    ? {}
    : {
        whileHover: { y: -8 },
      };

  return (
    <div className="page-shell">
      <section className="section-shell section-shell-wide pt-10 md:pt-14">
        <div className="grid items-center gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="space-y-8">
            <div className="space-y-5">
              <span className="eyebrow">
                <Sparkles size={15} />
                Get in touch
              </span>
              <h1 className="display-title max-w-4xl">
                Connect with a school experience that feels warm, responsive, and human.
              </h1>
              <p className="section-copy">
                We redesigned the contact experience to feel calmer, clearer, and more polished across cards, map, form, and
                social touchpoints.
              </p>
            </div>
          </Reveal>

          <Reveal className="media-frame min-h-[340px] rounded-[2.5rem] border border-white/60 lg:min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80"
              alt="Campus exterior"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-shell section-shell-tight">
        <Stagger className="grid gap-6 md:grid-cols-3">
          {contactCards.map((item) => {
            const Icon = item.icon;

            return (
              <MotionArticle
                key={item.title}
                variants={fadeUp()}
                className="surface-card hover-lift p-7 text-center md:p-8"
                {...cardHover}
              >
                <div className="icon-chip mx-auto">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-7">{item.description}</p>
              </MotionArticle>
            );
          })}
        </Stagger>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="Visit or write to us"
          title="A two-column contact flow that stays elegant on mobile."
          description="The map, inquiry form, and social links now share the same modern surface language and interaction polish as the rest of the site."
        />

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="surface-card overflow-hidden border border-white/60 p-3 md:p-4">
            <div className="overflow-hidden rounded-[2rem]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.223391312041!2d77.03288547614!3d28.50290948924349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5e345e0abc8c0!2sGurgaon!5e0!3m2!1sen!2sin!4v1711467000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "520px" }}
                allowFullScreen=""
                loading="lazy"
                title="School location"
              />
            </div>
          </Reveal>

          <Reveal className="surface-card p-7 md:p-9">
            <h2 className="text-4xl font-bold">Send an Inquiry</h2>
            <p className="mt-3 text-sm leading-7">
              Share your question, preferred class, or visit request and our team will get back to you shortly.
            </p>
            <form
              className="mt-8 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="fullName">Full name</label>
                  <input id="fullName" type="text" placeholder="Full name" />
                </div>
                <div>
                  <label htmlFor="emailAddress">Email address</label>
                  <input id="emailAddress" type="email" placeholder="Email address" />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="phoneNumber">Phone number</label>
                  <input id="phoneNumber" type="tel" placeholder="Phone number" />
                </div>
                <div>
                  <label htmlFor="gradeInterest">Grade of interest</label>
                  <select id="gradeInterest" defaultValue="Grade of Interest">
                    <option>Grade of Interest</option>
                    <option>Pre-Primary</option>
                    <option>Primary (1-5)</option>
                    <option>Secondary (6-12)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contactMessage">Your message</label>
                <textarea id="contactMessage" rows="4" placeholder="Tell us what you would like help with..." />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                <Send size={18} className="relative z-10" />
                Submit message
              </button>
            </form>

            <div className="mt-10 border-t border-[var(--color-border)] pt-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--color-primary-deep)]">
                Follow our journey
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {socials.map((item) => {
                  const Icon = item.icon;

                  return (
                    <MotionAnchor
                      key={item.label}
                      href={item.href}
                      className="icon-chip h-12 w-12"
                      aria-label={item.label}
                      {...cardHover}
                    >
                      <Icon size={18} />
                    </MotionAnchor>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
