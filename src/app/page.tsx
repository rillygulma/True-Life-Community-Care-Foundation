import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  Leaf,
  ShieldCheck,
  UsersRound,
  HandHeart,
  MapPin,
  CalendarDays,
  Clock3,
  Sparkles,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { campaign, programs } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  HeartPulse,
  Leaf,
  UsersRound,
  HandHeart,
};

export default function Home() {
  return (
    <>
      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="hero-grid relative overflow-hidden">
        {/* Decorative floating circles */}
        <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 animate-pulse rounded-full bg-green-200/30 blur-3xl" />

        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 animate-pulse rounded-full bg-yellow-200/20 blur-3xl" />

        <div className="container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_.95fr]">
          {/* Hero content */}
          <Reveal direction="left">
            <div>
              <div className="eyebrow mb-5 inline-flex items-center gap-2">
                <Sparkles size={15} />
                Care • Empower • Inspire • Transform
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight text-green-950 md:text-7xl">
                Building a better community,{" "}
                <span className="gradient-text">together.</span>
              </h1>

              <Reveal delay={0.2} direction="up">
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                  True Life Community Care Foundation works with communities
                  to promote care, healthier environments, empowerment and
                  practical social impact.
                </p>
              </Reveal>

              <Reveal delay={0.35} direction="up">
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/programs"
                    className="btn-primary group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    Explore our work
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/volunteer"
                    className="btn-secondary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    Become a volunteer
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.5} direction="up">
                <div className="mt-8 flex flex-wrap gap-6 text-sm font-bold text-green-900">
                  <span className="flex items-center gap-2 transition-transform hover:translate-x-1">
                    <ShieldCheck size={17} />
                    Community-led
                  </span>

                  <span className="flex items-center gap-2 transition-transform hover:translate-x-1">
                    <HeartPulse size={17} />
                    Health-focused
                  </span>

                  <span className="flex items-center gap-2 transition-transform hover:translate-x-1">
                    <Leaf size={17} />
                    Action-oriented
                  </span>
                </div>
              </Reveal>
            </div>
          </Reveal>

          {/* Hero image */}
          <Reveal direction="right" delay={0.2}>
            <div className="relative">
              <div className="absolute -inset-5 animate-pulse rounded-[40px] bg-green-200/50 blur-2xl" />

              <div className="relative overflow-hidden rounded-[32px] border-8 border-white shadow-2xl">
                <Image
                  src="/images/branding.png"
                  alt="True Life Community Care Foundation"
                  width={850}
                  height={1280}
                  priority
                  className="h-[520px] w-full object-cover transition-transform duration-1000 hover:scale-105 md:h-[620px]"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/40 via-transparent to-transparent" />

                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur transition-transform duration-500 hover:-translate-y-2">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-green-900 text-white">
                      <HeartPulse size={21} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Our mission
                      </p>

                      <p className="font-black text-green-950">
                        People first
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE
      ====================================================== */}
      <section className="section">
        <div className="container">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Who we are"
              title="Compassion backed by community action"
              description="Our work is built around the belief that lasting change happens when people, local leadership and practical action come together."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Care",
                body: "We put people and their wellbeing at the centre of our interventions.",
                icon: HandHeart,
              },
              {
                title: "Empower",
                body: "We create opportunities for people to participate, learn and lead.",
                icon: UsersRound,
              },
              {
                title: "Transform",
                body: "We turn community needs into practical initiatives and measurable outcomes.",
                icon: ArrowRight,
              },
            ].map(({ title, body, icon: Icon }, index) => (
              <Reveal
                key={title}
                delay={index * 0.15}
                direction={index === 0 ? "left" : index === 1 ? "up" : "right"}
              >
                <div className="card group h-full p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                  <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-green-800 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-green-900 group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-xl font-black text-green-950 transition-colors group-hover:text-green-800">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {body}
                  </p>

                  <div className="mt-6 h-1 w-0 rounded-full bg-green-800 transition-all duration-500 group-hover:w-14" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PROGRAMS
      ====================================================== */}
      <section className="section bg-green-50/70">
        <div className="container">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Our programs"
              title="Focused on the needs that matter"
              description="Our program areas provide a clear framework for community health, environmental action, empowerment and support."
              center
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {programs.map((p, index) => {
              const Icon = iconMap[p.icon] || HeartPulse;

              return (
                <Reveal
                  key={p.slug}
                  delay={index * 0.1}
                  direction="up"
                >
                  <Link
                    href={`/programs/${p.slug}`}
                    className="card group block h-full p-6 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-green-800 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-green-900 group-hover:text-white">
                        <Icon size={23} />
                      </div>

                      <div className="grid h-9 w-9 place-items-center rounded-full bg-green-50 text-green-700 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                        <ArrowRight size={16} />
                      </div>
                    </div>

                    <h3 className="text-lg font-black text-green-950 transition-colors group-hover:text-green-800">
                      {p.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {p.summary}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-green-800">
                      Learn more
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-2"
                      />
                    </span>

                    <div className="mt-5 h-1 w-0 rounded-full bg-green-800 transition-all duration-500 group-hover:w-12" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED CAMPAIGN
      ====================================================== */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="group relative overflow-hidden rounded-[32px] shadow-xl">
              <Image
                src="/images/community-fumigation.jpg"
                alt="Fumigation campaign"
                width={850}
                height={1280}
                className="h-[520px] w-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 rounded-full bg-white px-5 py-2.5 text-sm font-black text-green-950 shadow-lg">
                Featured campaign
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div>
              <div className="eyebrow">Featured campaign</div>

              <h2 className="mt-3 text-4xl font-black text-green-950">
                {campaign.title}
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                {campaign.description}
              </p>

              <div className="mt-7 grid gap-3">
                {[
                  {
                    icon: MapPin,
                    title: "Location",
                    value: campaign.location,
                  },
                  {
                    icon: CalendarDays,
                    title: "Meeting point",
                    value: campaign.meetingPoint,
                  },
                  {
                    icon: Clock3,
                    title: "Time",
                    value: campaign.time,
                  },
                ].map(({ icon: Icon, title, value }, index) => (
                  <Reveal key={title} delay={0.25 + index * 0.1}>
                    <div className="flex gap-3 rounded-2xl bg-green-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                      <Icon className="mt-0.5 text-green-800" />

                      <div>
                        <b className="block text-green-950">
                          {title}
                        </b>

                        <span className="text-sm text-slate-600">
                          {value}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Link
                href="/campaigns"
                className="btn-primary mt-7 inline-flex transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                View campaign details
                <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="relative overflow-hidden bg-green-950 py-20 text-white">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-green-800/40 blur-3xl" />

        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-green-700/30 blur-3xl" />

        <div className="container relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <Reveal direction="left">
            <div>
              <div className="eyebrow !text-green-300">
                Join the movement
              </div>

              <h2 className="mt-3 max-w-3xl text-4xl font-black">
                Your support can help turn good intentions into lasting
                community impact.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-green-100/70">
                Volunteer your time, partner with us or support a campaign.
                Together, we can reach more communities.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.2}>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/volunteer"
                className="rounded-full bg-white px-6 py-3 font-black text-green-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Volunteer
              </Link>

              <Link
                href="/donate"
                className="rounded-full bg-yellow-300 px-6 py-3 font-black text-green-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Support a campaign
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}