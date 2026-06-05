import { useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Menu, X, Check, Calendar, Clock, ArrowRight, ChevronRight } from "lucide-react";

// ── Imported brand images ─────────────────────────────────────────────────────
import logoImg from "@/imports/image-1.png";

// Hero: woman at desk with back pain — perfect for ergonomics webinar
import heroImg from "@/imports/FitnessPageBlack/f9202d58a70df31ab16ba438d96806f080d11e2d.png";

// Trainer portrait (Mohammed Zaid) — white bg, handled via CSS
import trainerPortrait from "@/imports/FitnessPageBlack/73da10174ec68d2767ddcb483f10ca9245f2a66e.png";

// Why section: trainer coaching client in gym
import whySectionImg from "@/imports/FitnessPageBlack/c301cd4f9e1ae00280b51b94e5140f9859adc30e.png";

// What You'll Achieve: muscular man with dumbbell, dark studio bg
import achieveImg from "@/imports/FitnessPageBlack/5ac59687c0eb3429ad44313a7c6a9a875c8e7ce9.png";

// Services
import dietImg from "@/imports/FitnessPageBlack/33347fbc98c042a39cb591411e3d14f08d69960d.png"; // food + scale on black bg
import personalTrainerImg from "@/imports/FitnessPageBlack/65616f057e51b438f312b66022543a0110dc452e.png"; // trainer + client with clipboard
import physioImg from "@/imports/FitnessPageBlack/a37a84059df15e110933e19124f0be4aee1edae7.png"; // physiotherapy session
import coursesImg from "@/imports/FitnessPageBlack/01b8863d65eeb1c6a578eb36dfc0c14e66acae8b.png"; // online workout with laptop

// Testimonials: all dark/dramatic shots
import testimonialImg1 from "@/imports/FitnessPageBlack/2810d66e6f6edd81218b39154b711316b9be0033.png"; // dark dramatic deadlift
import testimonialImg2 from "@/imports/FitnessPageBlack/61cd4fd80a3bbcf2b051cc6f28c5eb9ab68c589d.png"; // B&W barbell woman
import testimonialImg3 from "@/imports/FitnessPageBlack/d62f823e602bc9aea2cc13dda248bf244ecb17e3.png"; // B&W group barbell training

// ── Unsplash: dark gym interior for registration BG ───────────────────────────
const REGISTRATION_BG =
  "https://images.unsplash.com/photo-1770513649465-2c60c8039806?w=1600&h=900&fit=crop&auto=format";

const PINK = "#E13468";
const PINK_DARK = "#c92d5a";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ background: "#080808", color: "#F5F5F5", fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* ─── NAVBAR ─────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 backdrop-blur-md border-b"
        style={{ background: "rgba(8,8,8,0.95)", borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <ImageWithFallback src={logoImg} alt="MZFitness" className="h-9 w-auto object-contain" />

          <div className="hidden md:flex items-center gap-8">
            {["Home", "Courses", "Services", "About"].map(link => (
              <a
                key={link}
                href={link === "Services" ? "#services" : "#"}
                className="text-sm transition-colors"
                style={{ color: "rgba(255,255,255,0.55)" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
              >
                {link}
              </a>
            ))}
            <a
              href="#"
              className="text-sm transition-colors"
              style={{ color: "rgba(255,255,255,0.55)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
            >
              Login
            </a>
            <a
              href="#register"
              className="text-sm font-bold uppercase tracking-wider px-5 py-2.5 transition-colors"
              style={{ background: PINK, color: "#fff" }}
              onMouseEnter={e => (e.currentTarget.style.background = PINK_DARK)}
              onMouseLeave={e => (e.currentTarget.style.background = PINK)}
            >
              Book Free Webinar
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            style={{ color: "#fff" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div
            className="md:hidden border-t px-6 py-5 flex flex-col gap-4"
            style={{ background: "#111", borderColor: "rgba(255,255,255,0.06)" }}
          >
            {["Home", "Courses", "Services", "About", "Login"].map(link => (
              <a
                key={link}
                href={link === "Services" ? "#services" : "#"}
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.6)" }}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <a
              href="#register"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-bold uppercase tracking-wider px-5 py-3 text-center"
              style={{ background: PINK, color: "#fff" }}
            >
              Book Free Webinar
            </a>
          </div>
        )}
      </nav>

      {/* ─── HERO ───────────────────────────────────────────── */}
      {/* Background: woman at desk with back pain → directly on-topic for the posture/ergonomics webinar */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 md:left-[40%]" style={{ background: "#080808" }}>
          <ImageWithFallback
            src={heroImg}
            alt="Woman at desk with poor posture and back pain"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #080808 0%, #080808 15%, rgba(8,8,8,0.85) 45%, rgba(8,8,8,0.2) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, #080808 0%, transparent 40%)" }}
          />
        </div>
        <div className="absolute inset-0 md:hidden" style={{ background: "rgba(8,8,8,0.78)" }} />

        <div className="relative max-w-7xl mx-auto px-6 py-28 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-8">
              <span
                className="text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5"
                style={{ background: PINK }}
              >
                Free Webinar
              </span>
              <div className="w-8 h-px" style={{ background: PINK }} />
              <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.4)" }}>
                Live Online
              </span>
            </div>

            <h1
              className="font-bold uppercase leading-none tracking-tight text-white mb-6"
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2.8rem, 6vw, 5rem)" }}
            >
              How to Setup
              <span className="block" style={{ color: PINK }}>
                Ergonomics
              </span>
              and Fix Your
              <span className="block">Posture</span>
            </h1>

            <p
              className="text-base md:text-lg max-w-xl mb-10 leading-relaxed"
              style={{ color: "rgba(255,255,255,0.58)" }}
            >
              In this webinar you will learn how to set up ergonomics — the ways by which you can
              correct your posture, increase productivity and maintain a healthy lifestyle.
            </p>

            <a
              href="#register"
              className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-widest px-8 py-4 transition-colors mb-12"
              style={{ background: PINK, color: "#fff" }}
              onMouseEnter={e => (e.currentTarget.style.background = PINK_DARK)}
              onMouseLeave={e => (e.currentTarget.style.background = PINK)}
            >
              Join Now Free <ArrowRight size={16} />
            </a>

            <div className="flex flex-col sm:flex-row gap-6">
              {[
                { Icon: Calendar, label: "Date", value: "Saturday, 14th Jan 2023" },
                { Icon: Clock, label: "Time", value: "10:00 AM – 12:00 PM" },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="p-2.5"
                    style={{
                      background: "rgba(225,52,104,0.1)",
                      border: "1px solid rgba(225,52,104,0.25)",
                    }}
                  >
                    <Icon size={18} style={{ color: PINK }} />
                  </div>
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-widest mb-0.5"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ────────────────────────────────────── */}
      <div
        className="border-y"
        style={{ background: "#0E0E0E", borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "3+", label: "Years Experience" },
              { value: "500+", label: "Clients Trained" },
              { value: "100%", label: "Certified Trainers" },
              { value: "Zero", label: "Broscience. Ever." },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl font-bold"
                  style={{ fontFamily: "'Oswald', sans-serif", color: PINK }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-[10px] uppercase tracking-widest mt-1"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── WHY MZXFITNESS ─────────────────────────────────── */}
      {/* Left image: trainer coaching client — shows the 1-on-1 personalised approach */}
      <section className="py-28" style={{ background: "#080808" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <ImageWithFallback
                  src={whySectionImg}
                  alt="MZFitness trainer coaching a client in the gym"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(8,8,8,0.65) 0%, transparent 50%)",
                  }}
                />
              </div>
              <div className="absolute top-0 left-0 w-0.5 h-20" style={{ background: PINK }} />
              <div className="absolute top-0 left-0 h-0.5 w-20" style={{ background: PINK }} />
            </div>

            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.22em] mb-5"
                style={{ color: PINK }}
              >
                Why Choose Us
              </p>
              <h2
                className="font-bold uppercase leading-tight text-white mb-5"
                style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
              >
                WHY
                <br />
                MZXFITNESS?
              </h2>
              <p
                className="text-sm leading-relaxed mb-10 max-w-lg"
                style={{ color: "rgba(255,255,255,0.48)" }}
              >
                A team of certified, experienced & dedicated trainers, nutritionists, dieticians and
                physiotherapists offering the best training, knowledge and services. Operational for
                3+ years with hundreds of happy clients.
              </p>

              <ul className="space-y-5">
                {[
                  "Internationally Certified Trainers & Coaches.",
                  'No "broscience" or hearsay information.',
                  "We provide legit knowledge & help you get in shape the right way.",
                  "Anatomy, workout, nutrition and overall fitness — simplified.",
                  "Long lasting results in the most safe and effective way.",
                  "Healthy & natural fitness — no supplements or fat burners.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span
                      className="mt-0.5 shrink-0 flex items-center justify-center w-5 h-5"
                      style={{
                        background: "rgba(225,52,104,0.12)",
                        border: "1px solid rgba(225,52,104,0.3)",
                      }}
                    >
                      <Check size={11} style={{ color: PINK }} />
                    </span>
                    <span
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(255,255,255,0.65)" }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── REGISTRATION ───────────────────────────────────── */}
      {/* BG: Unsplash dark gym interior — atmospheric, no distracting subject */}
      <section
        id="register"
        className="relative py-28 overflow-hidden"
        style={{ background: "#0A0A0A" }}
      >
        <div className="absolute inset-0">
          <img
            src={REGISTRATION_BG}
            alt=""
            className="absolute inset-0 size-full object-cover"
            style={{ opacity: 0.18 }}
          />
          <div className="absolute inset-0" style={{ background: "rgba(10,10,10,0.82)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.22em] mb-3"
              style={{ color: PINK }}
            >
              Register Now
            </p>
            <h2
              className="font-bold uppercase text-white"
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Secure Your Free Spot
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Trainer info */}
            <div>
              <p
                className="text-[10px] uppercase tracking-[0.18em] mb-6"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                Your Trainer / Instructor
              </p>

              <div className="flex items-start gap-5 mb-10">
                {/*
                  Trainer portrait has a white background.
                  We contain it in a styled frame: dark outer container + the image fills
                  naturally. The pink border gives it a deliberate "framed" look that reads
                  as intentional rather than broken.
                */}
                <div
                  className="relative shrink-0 overflow-hidden"
                  style={{
                    width: 96,
                    height: 96,
                    border: `2px solid ${PINK}`,
                    background: "#fff",
                  }}
                >
                  <ImageWithFallback
                    src={trainerPortrait}
                    alt="Mohammed Zaid — Head Trainer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3
                    className="text-2xl font-semibold text-white uppercase tracking-wide"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    Mohammed Zaid
                  </h3>
                  <p className="text-sm font-medium mt-1" style={{ color: PINK }}>
                    Head Trainer & Coach
                  </p>
                  <p
                    className="text-sm mt-3 leading-relaxed"
                    style={{ color: "rgba(255,255,255,0.48)" }}
                  >
                    Internationally certified trainer with 3+ years experience in fitness coaching,
                    nutrition, and physiotherapy.
                  </p>
                </div>
              </div>

              <div
                className="p-6 space-y-5"
                style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <h4
                  className="text-base uppercase tracking-widest text-white mb-4"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  Session Details
                </h4>
                {[
                  { Icon: Calendar, label: "Date", value: "Saturday, 14th January 2023" },
                  { Icon: Clock, label: "Time", value: "10:00 AM – 12:00 PM IST" },
                ].map(({ Icon, label, value }, i) => (
                  <div key={label}>
                    {i > 0 && (
                      <div
                        className="h-px mb-5"
                        style={{ background: "rgba(255,255,255,0.05)" }}
                      />
                    )}
                    <div className="flex items-center gap-4">
                      <div
                        className="p-2"
                        style={{
                          background: "rgba(225,52,104,0.08)",
                          border: "1px solid rgba(225,52,104,0.2)",
                        }}
                      >
                        <Icon size={17} style={{ color: PINK }} />
                      </div>
                      <div>
                        <p
                          className="text-[10px] uppercase tracking-widest mb-0.5"
                          style={{ color: "rgba(255,255,255,0.35)" }}
                        >
                          {label}
                        </p>
                        <p className="text-sm font-semibold text-white">{value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div
              className="p-8"
              style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div
                    className="flex items-center justify-center w-14 h-14 mb-6"
                    style={{
                      background: "rgba(225,52,104,0.1)",
                      border: "1px solid rgba(225,52,104,0.3)",
                    }}
                  >
                    <Check size={24} style={{ color: PINK }} />
                  </div>
                  <h3
                    className="text-2xl uppercase text-white mb-3"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {"You're Registered!"}
                  </h3>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                    Check your email for details. See you on Saturday!
                  </p>
                </div>
              ) : (
                <>
                  <h3
                    className="text-2xl uppercase text-white mb-2"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    Join for Free
                  </h3>
                  <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.38)" }}>
                    Fill in your details to secure your spot.
                  </p>

                  <form className="space-y-5" onSubmit={handleSubmit}>
                    {[
                      { key: "name", label: "Full Name", type: "text", placeholder: "Enter your full name" },
                      { key: "phone", label: "Mobile Number", type: "tel", placeholder: "Enter 10-digit number" },
                      { key: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
                    ].map(field => (
                      <div key={field.key}>
                        <label
                          className="block text-[10px] uppercase tracking-widest mb-2"
                          style={{ color: "rgba(255,255,255,0.5)" }}
                        >
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={form[field.key as keyof typeof form]}
                          onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                          required
                          className="w-full text-sm text-white px-4 py-3 outline-none transition-colors"
                          style={{
                            background: "#0E0E0E",
                            border: "1px solid rgba(255,255,255,0.1)",
                            fontFamily: "'Montserrat', sans-serif",
                          }}
                          onFocus={e =>
                            (e.currentTarget.style.borderColor = "rgba(225,52,104,0.55)")
                          }
                          onBlur={e =>
                            (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")
                          }
                        />
                      </div>
                    ))}

                    <button
                      type="submit"
                      className="w-full font-bold text-sm uppercase tracking-widest py-4 mt-2 flex items-center justify-center gap-2 transition-colors"
                      style={{ background: PINK, color: "#fff" }}
                      onMouseEnter={e => (e.currentTarget.style.background = PINK_DARK)}
                      onMouseLeave={e => (e.currentTarget.style.background = PINK)}
                    >
                      Join Now Free <ArrowRight size={16} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT YOU'LL ACHIEVE ────────────────────────────── */}
      {/* Right image: muscular man with dumbbell in dark studio — powerful, on-brand */}
      <section
        className="py-28 border-t"
        style={{ background: "#0E0E0E", borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.22em] mb-5"
                style={{ color: PINK }}
              >
                Webinar Outcomes
              </p>
              <h2
                className="font-bold uppercase leading-tight text-white mb-14"
                style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                {"Here's What You"}
                <br />
                Will Achieve
              </h2>

              <ul className="space-y-10">
                {[
                  {
                    title: "Perfect Ergonomics Setup",
                    desc: "Learn to set up your workspace so your posture and productivity both improve significantly.",
                  },
                  {
                    title: "Improved Flexibility & Less Pain",
                    desc: "Learn how to improve your flexibility and reduce pain in your joints and muscles.",
                  },
                  {
                    title: "₹5,000+ in Exclusive Bonuses",
                    desc: "Get curated bonus resources delivered directly to your email after the webinar.",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex gap-5">
                    <div
                      className="shrink-0 mt-0.5 flex items-center justify-center w-8 h-8"
                      style={{
                        background: "rgba(225,52,104,0.1)",
                        border: "1px solid rgba(225,52,104,0.3)",
                      }}
                    >
                      <Check size={13} style={{ color: PINK }} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1.5">{item.title}</h4>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.48)" }}>
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback
                src={achieveImg}
                alt="Muscular athlete with dumbbell in dark studio"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(14,14,14,0.75) 0%, transparent 50%)",
                }}
              />
              <div className="absolute bottom-0 right-0 w-0.5 h-20" style={{ background: PINK }} />
              <div className="absolute bottom-0 right-0 h-0.5 w-20" style={{ background: PINK }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ───────────────────────────────────────── */}
      {/*
        Diet Plans    → food + scale on jet-black bg ✓
        Personal      → trainer+client with clipboard in gym ✓
        Physio        → physiotherapy session (bright bg, dark overlay applied) ✓
        Online Course → man doing plank in front of laptop ✓
      */}
      <section id="services" className="py-28" style={{ background: "#080808" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.22em] mb-3"
              style={{ color: PINK }}
            >
              What We Offer
            </p>
            <h2
              className="font-bold uppercase text-white mb-4"
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Our Services
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
              {"From fitness training to diet plans to online courses — we've got you covered."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1">
            {[
              {
                img: dietImg,
                tag: "Nutrition",
                title: "Program & Diet Plans",
                desc: "Customized diet plans crafted by professional Dieticians tailored to your goals.",
              },
              {
                img: personalTrainerImg,
                tag: "Fitness",
                title: "Personal Training",
                desc: "Get trained by highly qualified and experienced professionals who deliver real results.",
              },
              {
                img: physioImg,
                tag: "Recovery",
                title: "Physio Therapy",
                desc: "Fix postural, mobility and flexibility issues. Post-accident recovery therapy.",
              },
              {
                img: coursesImg,
                tag: "Education",
                title: "Online Courses",
                desc: "Learn from the best. Courses by qualified professionals to build a better physique and lifestyle.",
              },
            ].map(service => (
              <div
                key={service.title}
                className="group relative overflow-hidden cursor-pointer"
                style={{ aspectRatio: "3/4" }}
              >
                <ImageWithFallback
                  src={service.img}
                  alt={service.title}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Heavier gradient for light-bg images (physio, personal trainer) */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.7) 45%, rgba(8,8,8,0.3) 100%)",
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="text-white text-[9px] font-bold uppercase tracking-[0.18em] px-2.5 py-1.5"
                    style={{ background: "rgba(225,52,104,0.92)" }}
                  >
                    {service.tag}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3
                    className="text-lg font-semibold text-white uppercase mb-2 leading-tight"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {service.desc}
                  </p>
                  <div
                    className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest transition-all group-hover:gap-2.5"
                    style={{ color: PINK }}
                  >
                    Learn More <ChevronRight size={13} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ───────────────────────────────────── */}
      {/*
        Card 1 → dark dramatic deadlift silhouette      (anastase maragos)
        Card 2 → B&W woman lifting barbell              (jijj)
        Card 3 → B&W group barbell squat training       (ddede)
        All three are dark, high-contrast shots that unify the grid.
      */}
      <section
        className="py-28 border-t"
        style={{ background: "#0A0A0A", borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p
              className="text-[10px] font-bold uppercase tracking-[0.22em] mb-3"
              style={{ color: PINK }}
            >
              Client Stories
            </p>
            <h2
              className="font-bold uppercase text-white"
              style={{ fontFamily: "'Oswald', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-1">
            {[
              {
                img: testimonialImg1,
                name: "Dr. Sumanth",
                location: "Bangalore",
                text: "Zaid is an excellent trainer. His sessions are easy to follow but he knows when to push you. I have been training with him for less than 2 months and have already seen results. Would recommend him whole heartedly.",
              },
              {
                img: testimonialImg2,
                name: "Sanjana Rai",
                location: "Bangalore",
                text: "AN EYE OPENER! Someone who teaches you about fitness the right way and doesn't stick to conventional training methods. The team understands people and their problems. Really grateful — you changed my life.",
              },
              {
                img: testimonialImg3,
                name: "Shreya Nanda",
                location: "Singapore",
                text: "It was a fabulous experience learning with MZXFITNESS. Zaid explains all the concepts about fitness and anatomy in a very clear and understandable way. I can finally start taking care of my body the right way.",
              },
            ].map((t, i) => (
              <div key={i} className="relative overflow-hidden group">
                <div style={{ aspectRatio: "4/5" }}>
                  <ImageWithFallback
                    src={t.img}
                    alt={`${t.name} — MZFitness client testimonial`}
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, #080808 0%, rgba(8,8,8,0.75) 45%, rgba(8,8,8,0.25) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div
                    className="text-5xl font-serif leading-none mb-3"
                    style={{ color: PINK, opacity: 0.5 }}
                  >
                    "
                  </div>
                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: "rgba(255,255,255,0.78)" }}
                  >
                    {t.text}
                  </p>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: PINK }}>
                      {t.name}
                    </p>
                    <p
                      className="text-[10px] uppercase tracking-widest mt-0.5"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─────────────────────────────────────────── */}
      <footer
        className="border-t pt-16 pb-8"
        style={{ background: "#080808", borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <ImageWithFallback
                src={logoImg}
                alt="MZFitness"
                className="h-9 w-auto object-contain mb-4"
              />
              <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.38)" }}>
                Your trusted partner in achieving a healthier, stronger, and more confident you.
              </p>
            </div>

            <div>
              <h5
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-5"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Quick Links
              </h5>
              <ul className="space-y-3">
                {["Home", "Courses", "Services", "About Us", "Login"].map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors"
                      style={{ color: "rgba(255,255,255,0.38)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.38)")}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-5"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                Connect
              </h5>
              <div className="flex gap-3">
                {[
                  { label: "IN", title: "Instagram" },
                  { label: "FB", title: "Facebook" },
                  { label: "TW", title: "Twitter" },
                ].map(s => (
                  <a
                    key={s.title}
                    href="#"
                    title={s.title}
                    className="w-10 h-10 flex items-center justify-center text-[10px] font-bold transition-colors"
                    style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.4)" }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = PINK;
                      e.currentTarget.style.color = PINK;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                      e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                    }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderColor: "rgba(255,255,255,0.05)" }}
          >
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
              © 2023 MZFitness. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Terms of Service", "Privacy Policy"].map(link => (
                <a
                  key={link}
                  href="#"
                  className="text-xs transition-colors"
                  style={{ color: "rgba(255,255,255,0.25)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
