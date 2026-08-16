"use client";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";

import {
  Eye,
  Target,
  Users,
  HeartHandshake,
  HandHeart,
  HeartPulse,
  GraduationCap,
  Utensils,
  Accessibility,
  Building2,
  ShieldCheck,
} from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow="About True Life Community Foundation"
        title="Restoring hope. Empowering lives. Strengthening communities."
        description="True Life Community Foundation is a non-profit and humanitarian organization committed to improving the lives of vulnerable people and underserved communities across Nigeria."
      />

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <SectionHeading
              eyebrow="Who we are"
              title="Committed to serving people and transforming communities"
              center
            />

            <div className="prose-lite mt-8 text-left">
              <p>
                True Life Community Foundation is a non-profit and humanitarian
                organization committed to improving the lives of vulnerable
                people across Nigeria.
              </p>

              <p>
                Our foundation is dedicated to supporting orphans, widows,
                persons living with disabilities, vulnerable children, and
                underserved communities through humanitarian interventions,
                health awareness campaigns, educational support, youth
                empowerment, food assistance, and community development
                initiatives.
              </p>

              <p>
                We believe that every individual deserves dignity, hope, and
                the opportunity to live a better life. Through compassionate
                service and practical interventions, we work to ensure that
                vulnerable people are not left behind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section bg-green-50/70">
        <div className="container">
          <SectionHeading
            eyebrow="Our focus"
            title="Creating practical impact where it matters most"
            description="Our programmes are designed to respond to real community needs while creating opportunities for vulnerable people to build healthier and more self-reliant lives."
            center
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: HandHeart,
                title: "Humanitarian Support",
                body: "Providing compassionate assistance and essential support to vulnerable individuals and families facing difficult circumstances.",
              },
              {
                icon: HeartPulse,
                title: "Health Awareness",
                body: "Promoting health awareness, preventive care, hygiene, and healthier living through community outreach and education.",
              },
              {
                icon: GraduationCap,
                title: "Educational Support",
                body: "Supporting children and young people with educational opportunities, learning resources, and initiatives that promote personal development.",
              },
              {
                icon: Users,
                title: "Youth Empowerment",
                body: "Creating opportunities that equip young people with skills, knowledge, confidence, and pathways toward a productive future.",
              },
              {
                icon: Utensils,
                title: "Food Assistance",
                body: "Providing food and essential items to vulnerable families, orphanages, underserved communities, and people experiencing hardship.",
              },
              {
                icon: Building2,
                title: "Community Development",
                body: "Working with communities and partners to develop practical initiatives that improve wellbeing and strengthen local resilience.",
              },
            ].map(({ icon: Icon, title, body }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                whileHover={{ y: -8 }}
                className="card group p-7 transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-green-900 text-white transition-transform duration-300 group-hover:scale-105">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-black text-green-950">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div className="prose-lite">
            <SectionHeading
              eyebrow="Our purpose"
              title="A foundation built around dignity, hope and opportunity"
            />

            <p className="mt-6">
              Since the establishment of the foundation, we have successfully
              carried out several outreach programmes, including visits to
              orphanages, hospitals, and underserved communities.
            </p>

            <p>
              Through these programmes, we have provided food items, hygiene
              materials, educational support, and other essential services to
              people who need them most.
            </p>

            <p>
              Our approach is centred on compassion, community participation,
              collaboration, and practical action. We work to understand the
              needs of the people we serve and develop interventions that can
              create meaningful and lasting change.
            </p>

            <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-6">
              <div className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-900 text-white">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <h3 className="font-black text-green-950">
                    Our commitment
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    We are committed to ensuring that our interventions are
                    compassionate, inclusive, practical, accountable, and
                    focused on creating meaningful impact.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {[
              {
                icon: Target,
                title: "Our Mission",
                body: "To provide compassionate support, empower vulnerable people, promote health and education, and collaborate with government agencies, development partners, corporate organizations, and other foundations to create lasting positive change.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                body: "To build healthier, stronger, and more self-reliant communities through sustainable partnerships and impactful humanitarian programmes.",
              },
              {
                icon: HeartHandshake,
                title: "Our Values",
                body: "Compassion, dignity, integrity, inclusion, service, collaboration, accountability, and sustainable impact guide the way we work.",
              },
              {
                icon: Accessibility,
                title: "People First",
                body: "We place the needs, dignity, participation, and wellbeing of vulnerable people and underserved communities at the heart of our work.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl bg-green-50 p-6"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-900 text-white">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="font-black text-green-950">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Experience */}
      <section className="section bg-green-900 text-white">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-200">
              Our experience
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Turning compassion into community action
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-green-50/90">
              Our outreach programmes have taken us to orphanages, hospitals,
              and underserved communities, where we have provided food,
              hygiene materials, educational support, and other essential
              services.
            </p>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-green-50/90">
              These experiences continue to strengthen our commitment to
              reaching people who are often overlooked and creating programmes
              that respond directly to the realities faced by vulnerable
              communities.
            </p>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section bg-green-50/70">
        <div className="container">
          <SectionHeading
            eyebrow="How we work"
            title="From listening to lasting impact"
            description="We believe sustainable change begins by understanding communities and working with the right partners to deliver practical solutions."
            center
          />

          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              {
                number: "01",
                title: "Listen",
                body: "Understand the needs, challenges, and priorities of the communities we serve.",
              },
              {
                number: "02",
                title: "Partner",
                body: "Bring together communities, volunteers, organisations, government agencies, and development partners.",
              },
              {
                number: "03",
                title: "Act",
                body: "Mobilise people and resources to deliver practical humanitarian and community development programmes.",
              },
              {
                number: "04",
                title: "Impact",
                body: "Document outcomes, learn from experience, and continuously improve our programmes.",
              },
            ].map((item) => (
              <div key={item.number} className="card p-7 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-green-900 font-black text-white">
                  {item.number}
                </div>

                <h3 className="mt-5 text-lg font-black text-green-950">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section className="section">
        <div className="container">
          <div className="overflow-hidden rounded-3xl bg-green-50 p-8 sm:p-10 lg:p-14">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-900 text-white">
                <HeartHandshake size={26} />
              </div>

              <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                Partnership for impact
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-green-950 sm:text-4xl">
                Together, we can reach more people
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                We are here today because we admire the remarkable work of
                organisations, institutions, and individuals committed to
                humanitarian service. We believe that by working together, we
                can reach more people and create greater impact.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-600">
                We respectfully seek partnerships that will enable us to
                implement more life-changing programmes for those who need
                them most. By combining resources, expertise, networks, and
                shared commitment, we can help create stronger and more
                resilient communities.
              </p>

              <p className="mt-6 font-bold text-green-950">
                Let us work together to restore hope, empower lives, and
                strengthen communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section pt-0">
        <div className="container">
          <div className="border-t border-slate-200 pt-8 text-center">
            <p className="text-sm leading-7 text-slate-500">
              Thank you for your time and consideration. We look forward to
              building meaningful partnerships and creating lasting positive
              change together.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}