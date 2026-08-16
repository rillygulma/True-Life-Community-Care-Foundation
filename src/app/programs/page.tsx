import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  ArrowRight,
  Heart,
  HeartPulse,
  Users,
  Utensils,
  Play,
  CalendarDays,
  MapPin,
  HandHeart,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

const projects = [
  {
    slug: "orphanage-home-visit",
    title: "Orphanage Home Visit",
    category: "Child Welfare",
    date: "Community Outreach",
    location: "Local Community",
    icon: Heart,
    image: "/images/projects/orphanage-home.png",
    video: "/videos/projects/orphanage-home.mp4",
    excerpt:
      "A day of love, hope, and new smiles with children who deserve to know that they are loved, valued, and never forgotten.",
    description:
      "Today, the True Life Community Foundation visited an orphanage home, where children without parents are growing up with courage that inspires the world.",
    fullStory: `We met children who have learned to smile through pain, to laugh despite challenges, and to dream even when life has been difficult. Many of them only need one thing — love.

We spent time with them, shared food, spoke words of encouragement, and reminded them that they are not forgotten. Some of the children held our hands tightly, not wanting the moment to end — a silent cry for care, attention, and belonging.

This outreach is not just a visit. It is a message:

“You are loved. You are important. You have a future.”

True Life Community Foundation remains committed to supporting vulnerable children and bringing hope where it is needed most.`,
  },

  {
    slug: "hospital-visit",
    title: "Hospital Visit",
    category: "Health & Compassion",
    date: "Community Outreach",
    location: "Local Hospital",
    icon: HeartPulse,
    image: "/images/projects/hospital-visit.png",
    video: "/videos/projects/hospital-visit.mp4",
    excerpt:
      "Bringing hope, compassion, encouragement, and human connection to patients facing illness, pain, and uncertainty.",
    description:
      "At the hospital, the True Life Community Foundation met patients battling illness, pain, and uncertainty.",
    fullStory: `We saw mothers holding their children with tired eyes… fathers praying silently for healing… young patients fighting for another chance at life.

In moments like these, medicine is important — but love, care, and encouragement also heal the heart.

We spoke with patients, supported where we could, and reminded them that they are not alone in their journey. Some smiled for the first time in days after hearing comforting words.

To every patient we met: your pain matters, your life matters, and your story is not over.

True Life Community Foundation stands with you — in prayers, in support, and in compassion.`,
  },

  {
    slug: "almajiri-children-visit",
    title: "Almajiri Children Visit",
    category: "Child Support",
    date: "Community Outreach",
    location: "Community Outreach",
    icon: Users,
    image: "/images/projects/almajiri-children.png",
    video: "/videos/projects/almajiri-children.mp4",
    excerpt:
      "Reaching out to Almajiri children with food, hygiene support, encouragement, dignity, and hope for a better future.",
    description:
      "Today, True Life Community Foundation reached out to Almajiri children — young boys who are often left to struggle on the streets far away from home.",
    fullStory: `Behind their quiet faces are stories of hardship, hunger, and survival. Yet, they still carry dreams — dreams of becoming something greater in life.

We shared food, hygiene support, and spent time talking with them, reminding them that their current situation does not define their future.

These children deserve education, protection, and care — not neglect. They deserve a chance to grow in dignity and hope.

Our foundation believes no child should be forgotten. We are committed to standing with them, supporting them, and giving them reasons to believe again.`,
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow="Our Projects"
        title="Turning compassion into action"
        description="Every project is an opportunity to touch a life, restore hope, and create meaningful change within our communities."
      />

      {/* Intro */}
      <section className="section overflow-hidden">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-100 text-green-800">
                <HandHeart size={27} />
              </div>

              <h2 className="mt-6 text-3xl font-black text-green-950 sm:text-4xl">
                Compassion in action
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                Our projects take our mission beyond words. From visiting
                vulnerable children to supporting patients in hospitals and
                reaching underserved communities, we believe meaningful change
                begins with showing up.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section bg-slate-50">
        <div className="container">
          <Reveal>
            <div className="mb-12">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                Our impact
              </p>

              <h2 className="mt-3 text-3xl font-black text-green-950 sm:text-4xl">
                Stories from the field
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                These are some of the moments where our commitment to care,
                dignity, and community transformation comes to life.
              </p>
            </div>
          </Reveal>

          <div className="space-y-12">
            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <Reveal
                  key={project.slug}
                  delay={index * 0.12}
                  direction={index % 2 === 0 ? "left" : "right"}
                >
                  <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                    <div
                      className={`grid lg:grid-cols-2 ${
                        index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                      }`}
                    >
                      {/* Media */}
                      <div className="relative min-h-[320px] overflow-hidden bg-green-950 lg:min-h-[470px]">
                        {/* Project image */}
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/20 to-transparent" />

                        {/* Video play button */}
                        <div className="absolute inset-0 grid place-items-center">
                          <button
                            type="button"
                            aria-label={`Play ${project.title} video`}
                            className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-green-900 shadow-2xl backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-white"
                          >
                            <Play
                              size={24}
                              fill="currentColor"
                              className="ml-1"
                            />
                          </button>
                        </div>

                        {/* Category */}
                        <div className="absolute left-6 top-6">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-black text-green-900 shadow-lg">
                            <Icon size={14} />
                            {project.category}
                          </span>
                        </div>

                        {/* Bottom media information */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <p className="text-sm font-semibold text-green-100">
                            True Life Community Foundation
                          </p>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                        <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-500">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={14} />
                            {project.date}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={14} />
                            {project.location}
                          </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-black text-green-950 sm:text-4xl">
                          {project.title}
                        </h3>

                        <p className="mt-5 text-lg font-semibold leading-8 text-green-900">
                          {project.excerpt}
                        </p>

                        <p className="mt-5 leading-8 text-slate-600">
                          {project.description}
                        </p>

                        <div className="mt-8">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-2 rounded-full bg-green-900 px-6 py-3.5 text-sm font-black text-white transition-all duration-300 hover:bg-green-800 hover:shadow-lg"
                          >
                            Read full story
                            <ArrowRight
                              size={17}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-100 text-green-800">
                <Play size={25} fill="currentColor" />
              </div>

              <h2 className="mt-6 text-3xl font-black text-green-950 sm:text-4xl">
                See our work in action
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Pictures tell stories. Videos help us experience the moments,
                emotions, and people behind our community work.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.1}>
                <div className="group overflow-hidden rounded-2xl bg-green-950 shadow-lg">
                  <div className="relative aspect-video overflow-hidden">
                    <video
                      className="h-full w-full object-cover"
                      src={project.video}
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-950/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-300">
                      Project Video
                    </p>

                    <h3 className="mt-2 font-black text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Message */}
      <section className="section bg-green-950 text-white">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10">
                <Sparkles size={30} />
              </div>

              <h2 className="mt-6 text-3xl font-black sm:text-4xl lg:text-5xl">
                Every act of kindness can become a story of hope.
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-green-100/80 sm:text-lg">
                Behind every project is a person, a family, or a community that
                deserves compassion, dignity, and an opportunity for a better
                future.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/campaigns"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-black text-green-950 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Support a campaign
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-black text-white transition-all duration-300 hover:bg-white/10"
                >
                  Partner with us
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
