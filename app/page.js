import React from "react";

const themes = [
  "Artificial Intelligence",
  "Agentic AI",
  "Emerging Technologies",
  "Entrepreneurship",
  "Silicon Valley Innovation",
  "Digital Transformation",
  "FinTech",
  "Green Tech",
  "Product & Startup Strategy",
  "Global Leadership",
];

const programFeatures = [
  "Academic lectures",
  "Workshops",
  "Company ecosystem exposure",
  "Campus and lab visits",
  "Cultural experiences",
  "Housing, meals, and transportation coordination when applicable",
  "Certificates when applicable",
  "Final presentations or executive synthesis",
];

function Arrow() {
  return <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>;
}

function Check() {
  return <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">✓</span>;
}

function CardIcon({ children }) {
  return (
    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 text-xl shadow-inner">
      {children}
    </div>
  );
}

export default function SiliconValleyEdLandingPage() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#F7F7F4] text-[#111111] antialiased">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        .fade-up { animation: fadeUp 0.75s ease-out both; }
        .float-slow { animation: floatSlow 5s ease-in-out infinite; }
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F7F7F4]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-white shadow-lg shadow-black/10">
              ✦
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">Access Silicon Valley™</p>
              <p className="text-xs text-black/55">by JI LLC</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-black/70 lg:flex">
            <a href="#student-programs" className="hover:text-black">Student Programs</a>
            <a href="#executive-programs" className="hover:text-black">Executive Programs</a>
            <a href="#custom-programs" className="hover:text-black">Custom Programs</a>
            <a href="#themes" className="hover:text-black">Themes</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>

          <a href="#contact" className="hidden rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:shadow-xl md:inline-flex">
            Request Program
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden px-5 py-20 lg:px-8 lg:py-28">
        <div className="absolute left-1/2 top-12 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-200/50 via-purple-200/40 to-transparent blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-black/70 shadow-sm backdrop-blur">
              🌎 Global AI, innovation, and executive education programs
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-black md:text-7xl lg:text-8xl">
              Experience Silicon Valley from the Inside
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-black/65 md:text-xl">
              Custom immersion programs connecting global students, executives, and institutions to Silicon Valley’s AI, innovation, and emerging technology ecosystem.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="group inline-flex items-center justify-center rounded-full bg-black px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-black/15 transition hover:-translate-y-1">
                Request a Custom Program <Arrow />
              </a>
              <a href="#student-programs" className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white/80 px-7 py-4 text-sm font-semibold text-black shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                View 2026 Summer Program
              </a>
            </div>

            <p className="mt-7 max-w-3xl text-sm leading-6 text-black/50">
              Designed by Access Silicon Valley™ by JI LLC. Programs may be delivered in collaboration with universities, industry experts, and Silicon Valley ecosystem partners.
            </p>
          </div>

          <div className="float-slow relative">
            <div className="rounded-[2rem] border border-black/10 bg-white/80 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl">
              <div className="rounded-[1.5rem] bg-black p-5 text-white">
                <div className="mb-8 flex items-center justify-between">
                  <p className="text-sm text-white/60">Program Architecture</p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">2026</span>
                </div>
                <div className="space-y-4">
                  {[
                    ["01", "Silicon Valley Innovation Systems", "Ecosystem briefing + strategic context"],
                    ["02", "AI & Emerging Technology", "Agentic AI, fintech, green tech, blockchain"],
                    ["03", "Ecosystem Exposure", "Speakers, campus, labs, and company exposure"],
                    ["04", "Applied Output", "Capstone, executive memo, or team presentation"],
                  ].map(([num, title, copy]) => (
                    <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <div className="flex gap-4">
                        <div className="text-sm font-semibold text-white/40">{num}</div>
                        <div>
                          <h3 className="font-semibold">{title}</h3>
                          <p className="mt-1 text-sm text-white/55">{copy}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="px-5 pb-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-[2rem] border border-black/10 bg-white/70 p-4 shadow-sm md:grid-cols-3">
          {[
            ["🎓", "Students & Universities", "Short-term immersion programs and academic delegations"],
            ["💼", "Executives & Organizations", "Leadership briefings and applied innovation strategy"],
            ["🏛️", "Public Institutions", "Custom programs for government and institutional groups"],
          ].map(([icon, title, copy]) => (
            <div key={title} className="flex gap-4 rounded-3xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black text-white">{icon}</div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-black/55">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AUDIENCE SPLIT */}
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-black/45">Built for global groups</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">One platform. Multiple program pathways.</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["🎓", "For Students", "Summer programs, AI exposure, entrepreneurship, campus life, and Silicon Valley experience.", "Explore Student Programs", "#student-programs"],
              ["🏫", "For Universities", "Custom short-term programs, faculty-led trips, applied AI, innovation, capstone, and certificates.", "Build a University Program", "#custom-programs"],
              ["💼", "For Executives & Organizations", "Leadership briefings, AI strategy, innovation systems, and emerging technology exposure.", "Explore Executive Programs", "#executive-programs"],
            ].map(([icon, title, copy, cta, href]) => (
              <a key={title} href={href} className="group rounded-[2rem] border border-black/10 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10">
                <CardIcon>{icon}</CardIcon>
                <h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-4 min-h-24 leading-7 text-black/60">{copy}</p>
                <div className="mt-8 inline-flex items-center text-sm font-semibold">
                  {cta} <Arrow />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT PROGRAM */}
      <section id="student-programs" className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-black p-8 text-white md:p-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Featured Student Program</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Summer in Silicon Valley 2026</h2>
            <p className="mt-6 leading-8 text-white/65">
              A one- or two-week Silicon Valley summer program for students interested in AI, entrepreneurship, innovation, and the Silicon Valley ecosystem.
            </p>
            <a href="#contact" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">Apply for Summer 2026</a>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              ["📅", "Dates", ["Week 1: July 12–19, 2026", "Week 2: July 19–26, 2026"]],
              ["💵", "Pricing", ["One Week: $2,995", "Two Weeks: $4,395", "Application Fee: $150"]],
              ["✦", "Topics", ["Silicon Valley Innovation", "Entrepreneurship", "Agentic AI", "Next-Generation AI", "Blockchain", "Green Technology"]],
              ["🌉", "Format", ["Academic sessions", "Ecosystem exposure", "Campus experience", "Applied learning", "Cultural programming"]],
            ].map(([icon, title, lines]) => (
              <div key={title} className="rounded-[2rem] border border-black/10 bg-white p-7 shadow-sm">
                <div className="mb-5 text-2xl">{icon}</div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <div className="mt-3 space-y-2 text-black/60">
                  {lines.map((line) => (
                    <p key={line} className="leading-7">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXECUTIVE PROGRAM */}
      <section id="executive-programs" className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-black/45">Executive Education</p>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Silicon Valley Executive Immersion</h2>
              <p className="mt-6 leading-8 text-black/60">
                Custom-designed programs for corporate teams, public-sector leaders, and institutional delegations seeking exposure to AI, innovation strategy, and emerging technologies.
              </p>
              <a href="#contact" className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white">Request Executive Program Proposal</a>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                ["1-Day", "Executive Briefing", "High-level AI, innovation, and ecosystem orientation."],
                ["3-Day", "Innovation Immersion", "Strategic briefings, workshops, and ecosystem exposure."],
                ["5-Day", "AI & Strategy Program", "Deeper executive learning, applied roadmap, and final synthesis."],
              ].map(([duration, title, copy]) => (
                <div key={title} className="rounded-[2rem] border border-black/10 bg-[#F7F7F4] p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                  <p className="text-sm font-semibold text-black/45">{duration}</p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
                  <p className="mt-4 leading-7 text-black/60">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-4">
            {[
              "Understand emerging technology trends",
              "Learn how Silicon Valley companies think and operate",
              "Translate AI and innovation into organizational strategy",
              "Build executive-level exposure to the technology ecosystem",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-black/10 bg-[#F7F7F4] p-5 text-sm font-medium leading-6">
                <Check />{item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM PROGRAMS */}
      <section id="custom-programs" className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-black p-8 text-white md:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Custom Programs</p>
              <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Bring Your Group to Silicon Valley</h2>
              <p className="mt-6 leading-8 text-white/65">
                We design programs from one day to three weeks depending on your goals, group size, budget, and audience.
              </p>
              <a href="#contact" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">Request a Custom Program</a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {programFeatures.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 text-sm leading-6 text-white/75">
                  <span className="mb-3 block text-white">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section id="themes" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-black/45">Program Themes</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Built around the technology forces shaping the next decade.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {themes.map((theme) => (
              <div key={theme} className="rounded-2xl border border-black/10 bg-white px-5 py-5 text-sm font-semibold shadow-sm">
                {theme}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-black/45">Ecosystem Exposure</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Silicon Valley Ecosystem Exposure</h2>
          </div>
          <div>
            <p className="text-xl leading-9 text-black/65">
              Participants gain curated exposure to the people, companies, institutions, and systems that shape Silicon Valley.
            </p>
            <p className="mt-6 rounded-2xl border border-black/10 bg-[#F7F7F4] p-5 text-sm leading-6 text-black/55">
              Company visits, speakers, and partner engagement vary by program and availability. Access Silicon Valley does not guarantee specific company visits or speakers unless confirmed in writing.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-black/45">Start Here</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Request a Program</h2>
            <p className="mt-6 leading-8 text-black/60">
              Share your goals, group size, audience, preferred dates, and budget range. We will shape a program pathway around your needs.
            </p>
            <div className="mt-8 rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
              <p className="font-semibold">Direct Contact</p>
              <p className="mt-3 text-black/65">Noman “AJ” Jilani</p>
              <p className="text-black/65">Founder / Program Designer</p>
              <p className="text-black/65">Access Silicon Valley™ by JI LLC</p>
              <p className="mt-3 font-medium">Email: jilani_noman@yahoo.com</p>
            </div>
          </div>

          <form className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-2xl shadow-black/10 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              {["Name", "Email", "Organization", "Country / Region", "Estimated Group Size", "Preferred Dates", "Program Length", "Budget Range"].map((field) => (
                <input key={field} placeholder={field} className="rounded-2xl border border-black/10 bg-[#F7F7F4] px-4 py-4 text-sm outline-none transition focus:border-black" />
              ))}
              <select className="rounded-2xl border border-black/10 bg-[#F7F7F4] px-4 py-4 text-sm outline-none transition focus:border-black md:col-span-2">
                <option>Group Type</option>
                <option>Student</option>
                <option>University</option>
                <option>Executive</option>
                <option>Government</option>
                <option>Other</option>
              </select>
              <input placeholder="Topics of Interest" className="rounded-2xl border border-black/10 bg-[#F7F7F4] px-4 py-4 text-sm outline-none transition focus:border-black md:col-span-2" />
              <textarea placeholder="Message" rows={5} className="rounded-2xl border border-black/10 bg-[#F7F7F4] px-4 py-4 text-sm outline-none transition focus:border-black md:col-span-2" />
            </div>
            <button type="button" className="group mt-5 inline-flex w-full items-center justify-center rounded-full bg-black px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-black/15 transition hover:-translate-y-1">
              Submit Program Request <Arrow />
            </button>
            <p className="mt-4 text-center text-xs leading-5 text-black/45">No commitment required. Program details vary by goals, schedule, budget, and partner availability.</p>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-gradient-to-br from-black to-zinc-800 p-8 text-center text-white md:p-16">
          <h2 className="mx-auto max-w-4xl text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Build Your Silicon Valley Experience</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/65">
            Whether you are planning a student program, executive visit, or institutional delegation, Access Silicon Valley can help design a high-impact program around your goals.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#contact" className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-black">Request a Custom Program</a>
            <a href="#student-programs" className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white">Explore 2026 Program</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-black/50 md:flex-row">
          <p>© 2026 Access Silicon Valley™ by JI LLC</p>
          <p>SiliconValleyEd.com</p>
        </div>
      </footer>
    </main>
  );
}
