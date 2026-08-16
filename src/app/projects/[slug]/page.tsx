import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Heart,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Play,
  Share2,
  Users,
} from "lucide-react";

const projects = [
  {
    slug: "orphanage-home-visit",
    title: "A Day of Love, Hope, and New Smiles at the Orphanage Home",
    projectName: "Orphanage Home Visit",
    category: "Child Welfare",
    date: "Community Outreach",
    location: "Local Community",
    image: "/images/projects/orphanage-home.png",
    video: "/videos/projects/orphanage-home.mp4",
    icon: Heart,

    story: [
      `Today, the True Life Community Foundation visited an orphanage home, where children without parents are growing up with courage that inspires the world.`,

      `We met children who have learned to smile through pain, to laugh despite challenges, and to dream even when life has been difficult. Many of them only need one thing — love.`,

      `We spent time with them, shared food, spoke words of encouragement, and reminded them that they are not forgotten. Some of the children held our hands tightly, not wanting the moment to end — a silent cry for care, attention, and belonging.`,

      `This outreach is not just a visit. It is a message: “You are loved. You are important. You have a future.”`,

      `True Life Community Foundation remains committed to supporting vulnerable children and bringing hope where it is needed most.`,
    ],
  },

  {
    slug: "hospital-visit",
    title: "Bringing Hope to the Sick and the Forgotten at the Hospital",
    projectName: "Hospital Visit",
    category: "Health & Compassion",
    date: "Community Outreach",
    location: "Local Hospital",
    image: "/images/projects/hospital-visit.png",
    video: "/videos/projects/hospital-visit.mp4",
    icon: HeartPulse,

    story: [
      `At the hospital today, the True Life Community Foundation met patients battling illness, pain, and uncertainty.`,

      `We saw mothers holding their children with tired eyes… fathers praying silently for healing… young patients fighting for another chance at life.`,

      `In moments like these, medicine is important — but love, care, and encouragement also heal the heart.`,

      `We spoke with patients, supported where we could, and reminded them that they are not alone in their journey. Some smiled for the first time in days after hearing comforting words.`,

      `To every patient we met: your pain matters, your life matters, and your story is not over.`,

      `True Life Community Foundation stands with you — in prayers, in support, and in compassion.`,
    ],
  },

  {
    slug: "almajiri-children-visit",
    title: "Hope for the Forgotten: Reaching Out to Almajiri Children",
    projectName: "Almajiri Children Visit",
    category: "Child Support",
    date: "Community Outreach",
    location: "Community Outreach",
    image: "/images/projects/almajiri-children.png",
    video: "/videos/projects/almajiri-children.mp4",
    icon: Users,

    story: [
      `Today, True Life Community Foundation reached out to Almajiri children — young boys who are often left to struggle on the streets far away from home.`,

      `Behind their quiet faces are stories of hardship, hunger, and survival. Yet, they still carry dreams — dreams of becoming something greater in life.`,

      `We shared food, hygiene support, and spent time talking with them, reminding them that their current situation does not define their future.`,

      `These children deserve education, protection, and care — not neglect. They deserve a chance to grow in dignity and hope.`,

      `Our foundation believes no child should be forgotten. We are committed to standing with them, supporting them, and giving them reasons to believe again.`,
    ],
  },
];

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectDetailsPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const Icon = project.icon;

  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={`True Life Community Foundation — ${project.projectName}`}
      />

      {/* Project Information */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              {/* Main image */}
              <div className="relative min-h-[380px] overflow-hidden rounded-3xl bg-green-950 shadow-xl sm:min-h-[500px]">
                <Image
                  src={project.image}
                  alt={project.projectName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-black text-green-900 shadow-lg">
                    <Icon size={15} />
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Information */}
              <div className="flex flex-col justify-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                  Project story
                </p>

                <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                  {project.projectName}
                </h2>

                <p className="mt-5 text-lg leading-8 text-slate-600">
                  Every outreach begins with a simple belief: no person should
                  be forgotten and every human being deserves dignity,
                  compassion, and hope.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 rounded-2xl bg-green-50 p-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-900 text-white">
                      <CalendarDays size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Activity
                      </p>
                      <p className="font-bold text-green-950">
                        {project.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-green-50 p-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-900 text-white">
                      <MapPin size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Location
                      </p>
                      <p className="font-bold text-green-950">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
            {/* Story content */}
            <Reveal>
              <article className="rounded-3xl bg-white p-7 shadow-sm sm:p-10 lg:p-12">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-green-100 text-green-900">
                    <HeartHandshake size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
                      Our story
                    </p>

                    <h2 className="text-xl font-black text-green-950">
                      Compassion in action
                    </h2>
                  </div>
                </div>

                <div className="mt-8 space-y-7">
                  {project.story.map((paragraph, index) => (
                    <Reveal key={index} delay={index * 0.05}>
                      <p
                        className={`text-base leading-8 text-slate-700 ${
                          index === 0
                            ? "text-lg font-semibold text-green-950 sm:text-xl"
                            : ""
                        }`}
                      >
                        {paragraph}
                      </p>
                    </Reveal>
                  ))}
                </div>

                {/* Quote */}
                <div className="mt-10 rounded-2xl border-l-4 border-green-800 bg-green-50 p-6">
                  <p className="text-lg font-black italic leading-8 text-green-950">
                    “You are loved. You are important. You have a future.”
                  </p>

                  <p className="mt-2 text-sm font-semibold text-green-700">
                    — True Life Community Foundation
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Sidebar */}
            <Reveal delay={0.15} direction="right">
              <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-3xl bg-green-950 p-7 text-white shadow-xl">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10">
                    <HeartPulse size={23} />
                  </div>

                  <h3 className="mt-5 text-xl font-black">
                    Why this matters
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-green-100/80">
                    Vulnerable people need more than material support. They
                    need to know that someone sees them, cares about them, and
                    believes in their future.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-green-950 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    Partner with us
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-7">
                  <h3 className="font-black text-green-950">
                    Share this story
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Help spread awareness about the people and communities we
                    serve.
                  </p>

                  <button
                    type="button"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-200 px-5 py-3 text-sm font-bold text-green-900 transition hover:bg-green-50"
                  >
                    <Share2 size={16} />
                    Share story
                  </button>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-100 text-green-900">
                <Play size={24} fill="currentColor" />
              </div>

              <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                Project video
              </p>

              <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                See the impact
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Experience moments from this outreach and see the people and
                communities behind the story.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl bg-black shadow-2xl">
              <video
                src={project.video}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section bg-green-950 text-white">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
                <Heart size={27} fill="currentColor" />
              </div>

              <h2 className="mt-6 text-3xl font-black sm:text-4xl">
                Help us reach more people
              </h2>

              <p className="mt-5 leading-8 text-green-100/80">
                Your support can help us continue reaching vulnerable children,
                patients, families, and underserved communities with
                compassion and practical assistance.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/campaigns"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-black text-green-950 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Support our work
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-black text-white transition hover:bg-white/10"
                >
                  <ArrowLeft size={17} />
                  All projects
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}