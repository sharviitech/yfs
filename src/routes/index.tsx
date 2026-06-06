import { createFileRoute } from "@tanstack/react-router";
import {
  Calendar,
  MapPin,
  Users,
  ArrowRight,
  Download,
  Sparkles,
  Target,
  HeartHandshake,
  Leaf,
  CheckCircle2,
  Building2,
  Mic2,
  Coffee,
  Wrench,
  Award,
  Linkedin,
  Trophy,
  Briefcase,
  Globe2,
  TrendingUp,
  Lightbulb,
  Heart,
} from "lucide-react";
import heroImg from "@/assets/conclave-hero.jpg";

export const Route = createFileRoute("/")({
  component: ConclavePage,
});

function ConclavePage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Vision />
      <KeynoteSpeaker />
      <Speakers />
      <WhyAttend />
      <EventDetails />
      <Timeline />
      <WhoYouWillMeet />
      <Awards />
      <Jury />
      <OrganisingCommittee />
      <OverTheYears />
      <Register />
      <FinalCTA />
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  return (
    <header className="absolute top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white">
          <div className="size-10 rounded-xl bg-gradient-to-br from-teal to-teal-glow grid place-items-center font-bold shadow-[var(--shadow-glow)]">
            Y
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold tracking-tight">Youth for Seva</div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/60">CVC Bangalore 2026</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-7 text-sm text-white/80">
          <a href="#vision" className="hover:text-white transition">Vision</a>
          <a href="#speakers" className="hover:text-white transition">Speakers</a>
          <a href="#timeline" className="hover:text-white transition">Timeline</a>
          <a href="#awards" className="hover:text-white transition">Awards</a>
          <a href="#register" className="hover:text-white transition">Register</a>
        </nav>
        <a href="#register" className="inline-flex items-center gap-2 rounded-full bg-white text-navy-deep px-5 py-2.5 text-sm font-semibold hover:bg-cream transition shadow-lg">
          Register <ArrowRight className="size-4" />
        </a>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center" style={{ background: "var(--gradient-hero)" }}>
      <img
        src={heroImg}
        alt="Corporate leaders engaging in community impact work in Bangalore"
        width={1920}
        height={1080}
        className="absolute inset-0 size-full object-cover opacity-25 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/40 via-navy-deep/60 to-navy-deep" />
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "32px 32px",
      }} />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs uppercase tracking-[0.18em] text-white/90 mb-8">
            <Sparkles className="size-3.5 text-teal-glow" />
            Bangalore Edition · UN International Year of Volunteering 2026
          </div>

          <h1 className="font-display text-white text-5xl sm:text-6xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight">
            Corporate
            <br />
            Volunteering
            <br />
            <span className="bg-gradient-to-r from-teal-glow via-teal to-teal-glow bg-clip-text text-transparent">
              Conclave 2026
            </span>
          </h1>

          <p className="mt-6 text-xl text-teal-glow/90 italic font-display">
            Theme: Discovering Purpose at Work
          </p>

          <p className="mt-6 max-w-2xl text-lg text-white/75 leading-relaxed">
            Advancing corporate–employee engagement to make meaningful societal impact.
            Where India's most influential CSR leaders, HR heads and C-suite executives
            convene in Bangalore to architect the next decade of purposeful volunteering.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#register" className="group relative inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white shadow-[var(--shadow-saffron)] transition hover:-translate-y-0.5"
              style={{ background: "var(--gradient-saffron)" }}>
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition" style={{ boxShadow: "0 0 60px 0 var(--saffron)" }} />
              Register Delegate Now
              <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-white glass hover:bg-white/10 transition">
              <Download className="size-4" /> Download Brochure
            </a>
          </div>

          {/* Key details */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            {[
              { icon: Calendar, label: "Date", value: "March 2026" },
              { icon: MapPin, label: "Venue", value: "Bangalore, Karnataka" },
              { icon: Users, label: "Delegates", value: "500+ Leaders" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/10 transition">
                <div className="size-11 rounded-xl bg-gradient-to-br from-teal/30 to-teal-glow/20 grid place-items-center text-teal-glow">
                  <Icon className="size-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-white/50">{label}</div>
                  <div className="text-white font-semibold">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}

/* ---------------- VISION ---------------- */
function Vision() {
  const stats = [
    { v: "100+", l: "Corporates Engaged" },
    { v: "50K+", l: "Lives Impacted" },
    { v: "12", l: "Indian Cities" },
    { v: "1.2M", l: "Volunteer Hours" },
  ];
  return (
    <section id="vision" className="relative py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative h-[520px]">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal/10 via-transparent to-saffron/10 blur-3xl" />
          <div className="absolute top-4 left-4 right-12 bottom-12 rounded-3xl bg-navy-deep p-8 text-white shadow-[var(--shadow-elevated)] rotate-[-2deg]">
            <div className="text-xs uppercase tracking-[0.2em] text-teal-glow">Collective Impact</div>
            <div className="mt-3 font-display text-3xl font-bold">Numbers that move nations.</div>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="font-display text-4xl font-extrabold bg-gradient-to-br from-white to-teal-glow bg-clip-text text-transparent">
                    {s.v}
                  </div>
                  <div className="mt-1 text-sm text-white/60">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-72 rounded-2xl bg-card p-6 shadow-[var(--shadow-elevated)] border border-border rotate-[3deg]">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-gradient-to-br from-saffron to-saffron/70 grid place-items-center text-white">
                <HeartHandshake className="size-5" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Since 2007</div>
                <div className="font-semibold text-navy-deep">2.5M+ Sevaks</div>
              </div>
            </div>
            <div className="mt-4 h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full w-[78%] rounded-full" style={{ background: "var(--gradient-teal)" }} />
            </div>
            <div className="mt-2 text-xs text-muted-foreground">FY26 engagement goal · 78% achieved</div>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
            <span className="h-px w-8 bg-teal" /> The Vision
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            Aligning with a <span className="text-teal">global movement.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            The United Nations has declared 2026 as the International Year of Volunteering
            towards Sustainable Development. At Youth for Seva, we are aligning this global
            vision with local action — right here in Bangalore.
          </p>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            In an era of rapid change, the search for "Purpose" has moved from the periphery
            to the center of professional life. We believe that <span className="text-navy-deep font-semibold">Seva (selfless service)</span> is
            the bridge that connects professional excellence with personal fulfillment.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              "Benchmark your CSR strategy against industry pioneers.",
              "Unlock frameworks for scalable employee volunteering.",
              "Co-create regional impact partnerships with NGOs and government.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-foreground">
                <CheckCircle2 className="size-5 text-teal shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- KEYNOTE SPEAKER ---------------- */
function KeynoteSpeaker() {
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-saffron font-semibold">
            <span className="h-px w-8 bg-saffron" /> Keynote Speaker
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            A voice that sets the agenda.
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-[420px_1fr] gap-10 items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-teal/20 to-saffron/20 blur-2xl" />
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-card shadow-[var(--shadow-elevated)]">
              <img
                src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&auto=format&fit=crop"
                alt="Keynote speaker portrait"
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div className="glass text-white text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full">Keynote</div>
                <a href="#" className="size-9 rounded-full bg-white/90 text-navy-deep grid place-items-center hover:bg-white transition">
                  <Linkedin className="size-4" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <div className="font-display text-4xl lg:text-5xl font-bold text-navy-deep">
              Distinguished Industry Leader
            </div>
            <div className="mt-3 text-teal font-semibold text-lg">
              Senior Executive · Bangalore Technology Ecosystem
            </div>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Delivering the inaugural keynote on <span className="italic">"Discovering Purpose at Work"</span> — a
              masterclass on how India's largest corporations can transform employee
              engagement into a national movement for measurable social good.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                { icon: Briefcase, l: "Business Strategy" },
                { icon: Lightbulb, l: "AI Applications" },
                { icon: Heart, l: "Purpose-led Leadership" },
              ].map(({ icon: Icon, l }) => (
                <div key={l} className="rounded-2xl bg-card border border-border p-4 flex items-center gap-3">
                  <div className="size-9 rounded-lg bg-teal/10 text-teal grid place-items-center">
                    <Icon className="size-4" />
                  </div>
                  <div className="text-sm font-medium text-navy-deep">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SPEAKERS ---------------- */
function Speakers() {
  const speakers = [
    { name: "Anant Bhagwat", role: "Founder & President", company: "Youth for Seva", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop" },
    { name: "Priya Nair", role: "Chief CSR Officer", company: "TCS Foundation", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop" },
    { name: "Rohit Sharma", role: "CHRO", company: "Infosys", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop" },
    { name: "Meera Krishnan", role: "VP Sustainability", company: "Wipro", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop" },
    { name: "Arjun Mehta", role: "Head of CSR", company: "HDFC Bank", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop" },
    { name: "Kavita Reddy", role: "Director, Social Impact", company: "Microsoft India", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop" },
    { name: "Vikram Sinha", role: "CEO", company: "Tech Mahindra Foundation", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop" },
    { name: "Ananya Iyer", role: "Head of ESG", company: "Accenture", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&auto=format&fit=crop" },
  ];

  return (
    <section id="speakers" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
              <span className="h-px w-8 bg-teal" /> Distinguished Voices
            </div>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
              Speakers shaping the agenda.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A curated council of CEOs, CHROs and CSR pioneers leading India's most ambitious social impact agendas.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {speakers.map((s) => (
            <div key={s.name} className="group relative overflow-hidden rounded-3xl bg-card border border-border hover:shadow-[var(--shadow-elevated)] transition">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  className="size-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent opacity-90" />
                <div className="absolute top-4 right-4 glass text-white text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full">
                  {s.company}
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <div className="font-display font-bold text-lg leading-tight">{s.name}</div>
                  <div className="text-white/70 text-sm mt-0.5">{s.role}</div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-teal-glow text-xs opacity-0 group-hover:opacity-100 transition">
                    <Linkedin className="size-3.5" /> View profile
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY ATTEND ---------------- */
function WhyAttend() {
  const reasons = [
    { icon: Heart, title: "Boost Employee Well-being", desc: "Instill gratitude and accomplishment through meaningful community work. Motivated employees contribute manifold to their teams and organizations." },
    { icon: Wrench, title: "Enhance Skill-Based Impact", desc: "Learn to leverage your team's professional expertise to solve real-world problems in the community." },
    { icon: TrendingUp, title: "Drive Retention", desc: "Create a purpose-driven culture that resonates deeply with the modern workforce." },
    { icon: Globe2, title: "Global Networking", desc: "Connect with social leaders, NGOs and CSR pioneers charting the future of the development sector." },
  ];

  return (
    <section className="relative py-28 lg:py-36 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
            <span className="h-px w-8 bg-teal" /> Why Attend
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            Why this Conclave matters for your organization.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Engaging in structured volunteering isn't just about social impact — it's about people and purpose.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="group rounded-3xl bg-card border border-border p-7 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] transition">
              <div className="size-12 rounded-2xl bg-gradient-to-br from-teal/15 to-teal-glow/10 text-teal grid place-items-center">
                <r.icon className="size-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-navy-deep">{r.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- EVENT DETAILS ---------------- */
function EventDetails() {
  const details = [
    { icon: Calendar, label: "Date", value: "Friday", sub: "March 2026" },
    { icon: MapPin, label: "Location", value: "Bangalore, Karnataka", sub: "Venue to be announced" },
    { icon: Target, label: "Core Focus", value: "Discovering Purpose at Work", sub: "Theme of CVC 2026" },
  ];
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
            <span className="h-px w-8 bg-teal" /> Event Details
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            Mark your calendar.
          </h2>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {details.map((d) => (
            <div key={d.label} className="rounded-3xl bg-navy-deep text-white p-8 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 size-40 rounded-full opacity-20 blur-2xl" style={{ background: "var(--color-teal)" }} />
              <div className="relative">
                <div className="size-12 rounded-xl bg-white/10 text-teal-glow grid place-items-center">
                  <d.icon className="size-5" />
                </div>
                <div className="mt-6 text-[10px] uppercase tracking-[0.22em] text-teal-glow">{d.label}</div>
                <div className="mt-2 font-display text-2xl font-bold">{d.value}</div>
                <div className="mt-1 text-white/60 text-sm">{d.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TIMELINE ---------------- */
function Timeline() {
  const items = [
    { time: "09:15 – 10:00", tag: "Registration", title: "Registration for all delegates", desc: "Delegate onboarding and networking tea in the Grand Foyer.", icon: Coffee },
    { time: "10:00 – 11:30", tag: "Inauguration", title: "Inauguration & Keynote", desc: "Lighting of lamp & Vandemataram rendition · Welcoming of all guests · International Year of Volunteering & YFS alignment · Keynote address on Discovering Purpose at Work · Release of the Manual on Corporate Volunteering curated by Youth for Seva.", icon: Sparkles },
    { time: "11:30 – 11:45", tag: "Break", title: "Hi-Tea", desc: "Refreshment break and informal networking.", icon: Coffee },
    { time: "11:50 – 12:20", tag: "Session 1", title: "Corporate Voluntary Practice", desc: "Voluntary practice in industry-leading corporations and a brief on community impact projects in Bangalore.", icon: Mic2 },
    { time: "12:25 – 13:20", tag: "Workshop", title: "AI for NGOs & CSR Managers", desc: "Hands-on workshop on leveraging AI to scale impact, facilitated by a Global Impact Specialist.", icon: Wrench },
    { time: "13:25 – 14:20", tag: "Lunch", title: "Networking Luncheon", desc: "Curated peer-matched conversations across industries.", icon: HeartHandshake },
    { time: "14:30 – 14:45", tag: "Session 2", title: "103 Powerful Ideas for Purposeful Employee Engagement", desc: "Launch of the curated playbook by Youth for Seva — 103 powerful ideas for purpose-driven employee engagement.", icon: Lightbulb },
    { time: "14:45 – 15:45", tag: "Awards", title: "Changemaker Awards Ceremony", desc: "Honouring India's most impactful corporate volunteering programs and individuals.", icon: Trophy },
    { time: "15:45 – 16:00", tag: "Session 3", title: "Roadmap & National Anthem", desc: "YFS speaks on the way forward, followed by the National Anthem.", icon: Award },
    { time: "16:00 onwards", tag: "Closure", title: "Hi-Tea & Disperse", desc: "Closing refreshments and farewell networking.", icon: Coffee },
  ];

  return (
    <section id="timeline" className="relative py-28 lg:py-36 bg-navy-deep text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />
      <div className="absolute -top-40 -right-40 size-[500px] rounded-full opacity-20 blur-3xl" style={{ background: "var(--color-teal)" }} />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal-glow font-semibold">
            <span className="h-px w-8 bg-teal-glow" /> Timeline of Events
            <span className="h-px w-8 bg-teal-glow" />
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-tight">
            One day. One purpose.<br />Crafted to the minute.
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-[140px] top-2 bottom-2 w-px bg-gradient-to-b from-teal via-teal/40 to-transparent hidden md:block" />
          <ul className="space-y-4">
            {items.map((it) => (
              <li key={it.time} className="group relative grid md:grid-cols-[150px_1fr] gap-6 items-start">
                <div className="md:text-right md:pt-5">
                  <div className="font-display text-lg font-bold text-teal-glow">{it.time}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-white/40 mt-1">{it.tag}</div>
                </div>
                <div className="relative">
                  <span className="absolute -left-[34px] top-7 hidden md:grid size-4 place-items-center">
                    <span className="size-2 rounded-full bg-teal-glow ring-4 ring-teal-glow/20 group-hover:ring-8 transition" />
                  </span>
                  <div className="glass rounded-2xl p-5 flex items-start gap-4 hover:bg-white/10 transition">
                    <div className="size-11 rounded-xl bg-gradient-to-br from-teal/30 to-teal-glow/20 grid place-items-center text-teal-glow shrink-0">
                      <it.icon className="size-5" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-lg">{it.title}</div>
                      <div className="text-white/65 text-sm mt-1 leading-relaxed">{it.desc}</div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHO YOU WILL MEET ---------------- */
function WhoYouWillMeet() {
  const groups = [
    { icon: Building2, title: "Leading Corporations", desc: "Network with CSR heads and HR leaders from top-tier firms." },
    { icon: Users, title: "Social Change-Makers", desc: "Meet fellow volunteers who specialize in community-based programs." },
    { icon: Lightbulb, title: "Industry Experts", desc: "Gain insights from organizations studying global volunteering trends." },
    { icon: Leaf, title: "Development Leaders", desc: "Hear from pioneers driving sustainable development through grassroots action." },
  ];

  return (
    <section className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
            <span className="h-px w-8 bg-teal" /> Who You Will Meet
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            The room where India's CSR future is built.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            An invitation-only assembly of decision-makers, change-makers and visionary
            leaders converging in Bangalore to shape the next decade of purposeful work.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {groups.map((g) => (
            <div key={g.title} className="rounded-3xl border border-border bg-card p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] transition">
              <div className="size-11 rounded-xl bg-teal/10 text-teal grid place-items-center">
                <g.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-navy-deep">{g.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- AWARDS ---------------- */
function Awards() {
  const categories = [
    { title: "Employee Volunteer Champion", desc: "Inspiring individuals who lead by example in service.", cta: "Nominate Individual", tone: "navy" },
    { title: "Employee Engagement Champion", desc: "Corporations with pioneering employee engagement models.", cta: "Nominate Corporation", tone: "teal" },
    { title: "NGO Changemaker Award", desc: "NGOs effectively bridging corporate talent with community needs.", cta: "Nominate NGO", tone: "saffron" },
  ];

  return (
    <section id="awards" className="relative py-28 lg:py-36 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-saffron font-semibold">
            <Trophy className="size-3.5" /> Changemaker Awards
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            Honouring the spirit of <span className="text-saffron">Seva.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            CVC 2026 goes beyond dialogue to celebrate those turning vision into action.
            We invite you to nominate trailblazers across three categories — employee
            volunteer champions, pioneering corporates, and high-impact NGOs.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {categories.map((c) => {
            const isNavy = c.tone === "navy";
            const isTeal = c.tone === "teal";
            const isSaff = c.tone === "saffron";
            return (
              <div
                key={c.title}
                className={`group relative overflow-hidden rounded-3xl p-8 transition hover:-translate-y-1 ${
                  isNavy ? "bg-navy-deep text-white" : isTeal || isSaff ? "text-white" : "bg-card"
                }`}
                style={
                  isTeal ? { background: "var(--gradient-teal)" } :
                  isSaff ? { background: "var(--gradient-saffron)" } : undefined
                }
              >
                <Trophy className={`size-10 ${isNavy ? "text-teal-glow" : "text-white"}`} strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-2xl font-bold">{c.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${isNavy ? "text-white/70" : "text-white/85"}`}>
                  {c.desc}
                </p>
                <a href="#" className={`mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  isNavy ? "bg-white text-navy-deep hover:bg-cream" : "bg-white/15 text-white hover:bg-white/25 backdrop-blur"
                }`}>
                  {c.cta} <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center text-sm text-muted-foreground">
          Submit your nominations to help us showcase the success stories that inspire a purpose-driven workforce.
        </div>
      </div>
    </section>
  );
}

/* ---------------- JURY ---------------- */
function Jury() {
  const jury = [
    { category: "Employee Volunteer Champion", members: [
      { name: "Kalpana Ramesh", role: "Founder, The Rainwater Project · Environmentalist", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&auto=format&fit=crop" },
      { name: "Sonia Sahgal", role: "Asia Leader, Global Talent Acquisition, Microsoft", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&auto=format&fit=crop" },
    ]},
    { category: "Employee Engagement Champion", members: [
      { name: "Mohammad Osman Akthar", role: "VP – Legal & Compliance, Company Secretary, RealPage", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop" },
      { name: "Sathya Prakash Duggirala", role: "Head – Risk & Compliance, Chubb", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop" },
    ]},
    { category: "NGO Category", members: [
      { name: "Viveck Verma", role: "Founder & CEO, Upsurge Global", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop" },
      { name: "Amina Hussain", role: "Founder & Director, Kaam4U Foundation", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop" },
    ]},
  ];

  return (
    <section className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
            <span className="h-px w-8 bg-teal" /> Jury Members
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            An eminent panel. A rigorous evaluation.
          </h2>
        </div>

        <div className="mt-14 space-y-14">
          {jury.map((j) => (
            <div key={j.category}>
              <h3 className="font-display text-xl font-bold text-navy-deep border-l-4 border-saffron pl-4">
                {j.category}
              </h3>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {j.members.map((m) => (
                  <div key={m.name} className="group rounded-3xl bg-card border border-border overflow-hidden hover:shadow-[var(--shadow-elevated)] transition">
                    <div className="aspect-square overflow-hidden">
                      <img src={m.img} alt={m.name} loading="lazy" className="size-full object-cover group-hover:scale-105 transition duration-700" />
                    </div>
                    <div className="p-5">
                      <div className="font-display font-bold text-navy-deep">{m.name}</div>
                      <div className="text-sm text-muted-foreground mt-1">{m.role}</div>
                      <a href="#" className="mt-3 inline-flex items-center gap-1.5 text-teal text-xs font-semibold">
                        <Linkedin className="size-3.5" /> LinkedIn
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ORGANISING COMMITTEE ---------------- */
function OrganisingCommittee() {
  const members = [
    { name: "Vishnu Priya", role: "Partner & Branding/Communications Leader, Gloplax Solutions", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop" },
    { name: "Harshith Muppiri", role: "Global Impact Specialist, Atlassian", img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&auto=format&fit=crop" },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-secondary/40">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal font-semibold">
            <span className="h-px w-8 bg-teal" /> Organising Committee
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold text-navy-deep leading-tight">
            The minds behind the movement.
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-8">
          {members.map((m) => (
            <div key={m.name} className="group flex items-center gap-5 rounded-3xl bg-card border border-border p-6 hover:shadow-[var(--shadow-elevated)] transition">
              <div className="size-24 rounded-2xl overflow-hidden shrink-0">
                <img src={m.img} alt={m.name} loading="lazy" className="size-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div>
                <div className="font-display font-bold text-lg text-navy-deep">{m.name}</div>
                <div className="text-sm text-muted-foreground mt-1">{m.role}</div>
                <a href="#" className="mt-3 inline-flex items-center gap-1.5 text-teal text-xs font-semibold">
                  <Linkedin className="size-3.5" /> LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- OVER THE YEARS ---------------- */
function OverTheYears() {
  return (
    <section className="relative py-28 lg:py-36 bg-navy-deep text-white overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "32px 32px",
      }} />
      <div className="absolute -bottom-40 -left-40 size-[500px] rounded-full opacity-20 blur-3xl" style={{ background: "var(--color-teal)" }} />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-teal-glow font-semibold">
            <span className="h-px w-8 bg-teal-glow" /> CVC Over The Years
          </div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl font-bold leading-tight">
            Building on a legacy of impact.
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Our commitment to structured volunteering has consistently demonstrated that
            when corporations and communities unite, the impact is exponential.
          </p>
          <a href="#" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-navy-deep px-6 py-3 text-sm font-semibold hover:bg-cream transition">
            View Highlights from the 2024 Conclave <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { y: "2022", s: "Inaugural Edition", v: "250 Delegates" },
            { y: "2023", s: "Bengaluru Expansion", v: "380 Delegates" },
            { y: "2024", s: "Pan-India Reach", v: "450 Delegates" },
            { y: "2026", s: "Bangalore Edition", v: "500+ Delegates" },
          ].map((y) => (
            <div key={y.y} className="glass rounded-2xl p-6 hover:bg-white/10 transition">
              <div className="font-display text-4xl font-extrabold bg-gradient-to-br from-white to-teal-glow bg-clip-text text-transparent">
                {y.y}
              </div>
              <div className="mt-3 text-white font-semibold">{y.s}</div>
              <div className="text-sm text-white/60 mt-1">{y.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- REGISTER ---------------- */
function Register() {
  const benefits = [
    { t: "Executive Networking", d: "Curated 1:1 introductions with 500+ CSR & C-suite leaders." },
    { t: "CSR Benchmarking Insights", d: "Exclusive India Corporate Volunteering Index 2026 report." },
    { t: "Recognition & Certification", d: "Official Conclave certification and partner badge." },
    { t: "Action Workshops", d: "Hands-on strategy sessions facilitated by industry pioneers." },
  ];

  return (
    <section id="register" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-[2rem] bg-card border border-border shadow-[var(--shadow-elevated)] grid lg:grid-cols-5">
          <div className="lg:col-span-2 p-10 lg:p-14 bg-navy-deep text-white relative overflow-hidden">
            <div className="absolute -bottom-20 -left-20 size-72 rounded-full opacity-30 blur-3xl" style={{ background: "var(--color-teal)" }} />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-teal-glow font-semibold">
                <span className="size-1.5 rounded-full bg-teal-glow" /> Delegate Pass
              </div>
              <h2 className="mt-4 font-display text-3xl lg:text-4xl font-bold leading-tight">
                Reserve your seat at India's most consequential CSR gathering.
              </h2>
              <p className="mt-4 text-white/70">
                Limited to 500 senior delegates. Vetted access. Lasting impact.
              </p>

              <ul className="mt-10 space-y-5">
                {benefits.map((b) => (
                  <li key={b.t} className="flex gap-4">
                    <div className="size-9 rounded-lg bg-teal/15 text-teal-glow grid place-items-center shrink-0">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div>
                      <div className="font-semibold">{b.t}</div>
                      <div className="text-sm text-white/60">{b.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 p-10 lg:p-14">
            <div className="text-xs uppercase tracking-[0.22em] text-teal font-semibold">Delegate Registration</div>
            <h3 className="mt-3 font-display text-3xl font-bold text-navy-deep">
              Apply for your invitation.
            </h3>
            <p className="mt-2 text-muted-foreground text-sm">
              Our partnerships team will respond within 48 hours.
            </p>

            <form className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5" onSubmit={(e) => e.preventDefault()}>
              <Field label="Full Name" placeholder="Jane Doe" />
              <Field label="Designation" placeholder="Chief CSR Officer" />
              <Field label="Corporate Email" placeholder="jane@company.com" type="email" />
              <Field label="Company" placeholder="Acme Corp" />
              <div className="sm:col-span-2">
                <Field label="Brief Note (optional)" placeholder="Tell us about your CSR priorities…" textarea />
              </div>

              <button type="submit" className="sm:col-span-2 mt-2 group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-[var(--shadow-saffron)] hover:-translate-y-0.5 transition"
                style={{ background: "var(--gradient-saffron)" }}>
                Submit Application
                <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </button>
              <p className="sm:col-span-2 text-xs text-muted-foreground text-center">
                By applying you agree to our delegate code of conduct & privacy policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, placeholder, type = "text", textarea = false }: { label: string; placeholder: string; type?: string; textarea?: boolean }) {
  const base = "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-teal focus:ring-4 focus:ring-teal/15 transition";
  return (
    <label className="block">
      <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-navy-deep/70 mb-2">{label}</div>
      {textarea ? (
        <textarea className={base + " min-h-[110px] resize-none"} placeholder={placeholder} />
      ) : (
        <input className={base} placeholder={placeholder} type={type} />
      )}
    </label>
  );
}

/* ---------------- FINAL CTA ---------------- */
function FinalCTA() {
  return (
    <section className="relative py-24 lg:py-32 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-saffron font-semibold">
          <Sparkles className="size-3.5" /> Be Part of the Conversation
        </div>
        <h2 className="mt-4 font-display text-4xl lg:text-6xl font-bold text-navy-deep leading-tight">
          Join us in <span className="text-teal">Bangalore</span> to chart a new course for employee volunteering.
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          Your presence will help set the tone for the future of corporate–community engagement.
        </p>
        <a href="#register" className="mt-10 inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold text-white shadow-[var(--shadow-saffron)] hover:-translate-y-0.5 transition"
          style={{ background: "var(--gradient-saffron)" }}>
          Register Now for CVC 2026 <ArrowRight className="size-4" />
        </a>
        <p className="mt-8 font-display italic text-navy-deep/70">
          Namaste. Let's make 2026 a year of transformation.
        </p>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 text-white">
            <div className="size-10 rounded-xl bg-gradient-to-br from-teal to-teal-glow grid place-items-center font-bold">Y</div>
            <div className="font-display font-bold">Youth for Seva</div>
          </div>
          <p className="mt-4 max-w-sm text-sm">
            A national volunteering movement enabling India's youth and corporates to serve communities with purpose since 2007.
          </p>
        </div>
        <div>
          <div className="text-white font-semibold mb-4">Conclave</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#vision" className="hover:text-white">Vision</a></li>
            <li><a href="#speakers" className="hover:text-white">Speakers</a></li>
            <li><a href="#timeline" className="hover:text-white">Timeline</a></li>
            <li><a href="#awards" className="hover:text-white">Awards</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-4">Contact</div>
          <ul className="space-y-2 text-sm">
            <li>conclave@youthforseva.org</li>
            <li>+91 80 4711 5555</li>
            <li>Bangalore · March 2026</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs flex flex-col sm:flex-row justify-between gap-3">
          <div>© 2026 Youth for Seva. All rights reserved.</div>
          <div>Corporate Volunteering Conclave · Bangalore Edition</div>
        </div>
      </div>
    </footer>
  );
}
