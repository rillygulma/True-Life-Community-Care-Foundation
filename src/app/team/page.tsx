import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  Mail,
  Users,
  Target,
  ShieldCheck,
  HandHeart,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const ceo = {
  name: "CEO / NR  Dahira Sani Alamin",
  role: "Chief Executive Officer & Founder",
  image: "/images/team/ceo.jpeg",
  bio: "The Chief Executive Officer and Founder provides strategic leadership for True Life Community Care Foundation, guiding the organisation's commitment to care, empowerment, inspiration and practical community transformation.",
};

const team = {
  image: "/images/team/team-members.jpeg",
  title: "The People Behind the Mission",
  description:
    "Our team brings together passionate people who are committed to serving communities, supporting vulnerable people and turning the foundation's vision into practical action.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Compassion",
    description:
      "We approach every community and every person with empathy, dignity and genuine care.",
  },
  {
    icon: Target,
    title: "Purpose",
    description:
      "We focus our energy on practical initiatives that respond to real community needs.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We believe trust, accountability and responsible leadership are essential to meaningful impact.",
  },
  {
    icon: Users,
    title: "Teamwork",
    description:
      "We work together with communities, volunteers, partners and supporters to create lasting change.",
  },
];

export default function TeamPage() {
  return (
    <>
      {/* =====================================================
          HERO
      ====================================================== */}
      <PageHero
        eyebrow="Our Team"
        title="People committed to making a difference"
        description="Behind every outreach, project and campaign is a team of people united by compassion, service and a shared commitment to building stronger communities."
      />

      {/* =====================================================
          CEO SECTION
      ====================================================== */}
      <section className="section overflow-hidden">
        <div className="container">
          <Reveal direction="up">
            <div className="mb-12 text-center">
              <div className="eyebrow">Leadership</div>

              <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                Meet our Chief Executive Officer
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Strong leadership helps turn a vision for community
                transformation into meaningful action.
              </p>
            </div>
          </Reveal>

          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            {/* CEO IMAGE */}
            <Reveal direction="left">
              <div className="group relative mx-auto w-full max-w-md">
                {/* Decorative background */}
                <div className="absolute -inset-5 rounded-[40px] bg-green-100 blur-2xl transition-all duration-700 group-hover:bg-green-200" />

                <div className="relative overflow-hidden rounded-[32px] border-8 border-white bg-green-950 shadow-2xl">
                  <Image
                    src={ceo.image}
                    alt={ceo.name}
                    width={800}
                    height={950}
                    priority
                    className="h-[500px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[570px]"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />

                  {/* Role badge */}
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                      Leadership
                    </p>

                    <p className="mt-1 font-black text-green-950">
                      {ceo.role}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* CEO CONTENT */}
            <Reveal direction="right" delay={0.15}>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
                  <Award size={16} />
                  Foundation Leadership
                </div>

                <h3 className="mt-5 text-4xl font-black text-green-950 sm:text-5xl">
                  {ceo.name}
                </h3>

                <p className="mt-2 text-lg font-bold text-green-800">
                  {ceo.role}
                </p>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  {ceo.bio}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-green-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <HeartHandshake className="text-green-800" size={24} />

                    <h4 className="mt-4 font-black text-green-950">
                      Servant Leadership
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Leading through compassion, responsibility and service.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-green-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    <Target className="text-green-800" size={24} />

                    <h4 className="mt-4 font-black text-green-950">
                      Community Impact
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Turning the foundation&apos;s vision into practical action.
                    </p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="btn-primary mt-8 inline-flex transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  Connect with us
                  <ArrowRight size={18} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          TEAM IMAGE
      ====================================================== */}
      <section className="section bg-slate-50">
        <div className="container">
          <Reveal direction="up">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-100 text-green-800">
                <Users size={27} />
              </div>

              <div className="mt-5 eyebrow">
                Our team
              </div>

              <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                Working together for communities
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                {team.description}
              </p>
            </div>
          </Reveal>

          {/* Team Image */}
          <Reveal direction="up" delay={0.15}>
            <div className="group relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-[32px] border-8 border-white bg-green-950 shadow-2xl">
              <Image
                src={team.image}
                alt="True Life Community Care Foundation team members"
                width={1600}
                height={900}
                className="h-[400px] w-full object-cover transition-transform duration-1000 group-hover:scale-105 sm:h-[500px] lg:h-[600px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
                <div className="max-w-2xl text-white">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
                    One team
                  </p>

                  <h3 className="mt-2 text-2xl font-black sm:text-3xl">
                    United by a shared purpose
                  </h3>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          TEAM VALUES
      ====================================================== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="eyebrow">What guides us</div>

              <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                The values behind our work
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Our people are guided by principles that shape how we serve,
                collaborate and create impact.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal
                  key={value.title}
                  delay={index * 0.1}
                  direction="up"
                >
                  <div className="card group h-full p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                    <div className="grid h-13 w-13 place-items-center rounded-2xl bg-green-100 text-green-800 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-green-900 group-hover:text-white">
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-6 text-xl font-black text-green-950">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {value.description}
                    </p>

                    <div className="mt-5 h-1 w-0 rounded-full bg-green-800 transition-all duration-500 group-hover:w-12" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          JOIN THE TEAM CTA
      ====================================================== */}
      <section className="relative overflow-hidden bg-green-950 py-20 text-white">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-green-800/40 blur-3xl" />

        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-green-700/30 blur-3xl" />

        <div className="container relative">
          <Reveal direction="up">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10">
                <HandHeart size={30} />
              </div>

              <h2 className="mt-6 text-3xl font-black sm:text-4xl lg:text-5xl">
                Be part of the change
              </h2>

              <p className="mt-5 leading-8 text-green-100/80">
                Whether through volunteering, partnership or community
                support, there is a place for everyone who wants to contribute
                to a better future.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/volunteer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-black text-green-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Join as a volunteer
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-black text-white transition-all duration-300 hover:bg-white/10"
                >
                  Contact the foundation
                  <Mail size={17} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}