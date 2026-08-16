import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/data";
import { ArrowRight, MapPin } from "lucide-react";

export default function ProjectsPage() {
  return <>
    <PageHero eyebrow="Projects" title="See community work in action" description="A growing project library for documenting the foundation’s interventions, locations, partners, evidence and outcomes." />
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow="Project library" title="Featured and upcoming initiatives" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <article className="card overflow-hidden" key={p.title}><Image src={p.image} alt={p.title} width={850} height={600} className="h-56 w-full object-cover"/><div className="p-6"><div className="text-xs font-black uppercase tracking-widest text-green-700">{p.category}</div><h2 className="mt-2 text-xl font-black text-green-950">{p.title}</h2><div className="mt-3 flex gap-2 text-sm text-slate-500"><MapPin size={16}/>{p.location}</div><div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-green-800">View project <ArrowRight size={16}/></div></div></article>)}
        </div>
        <div className="mt-12 rounded-3xl bg-green-950 p-8 text-white md:p-10"><div className="max-w-3xl"><div className="eyebrow !text-green-300">Impact reporting</div><h2 className="mt-3 text-3xl font-black">Every project should leave an evidence trail.</h2><p className="mt-4 leading-7 text-green-100/70">The next stage of this platform can give administrators tools to record beneficiaries, activities, photos, locations, resources and outcomes, then generate professional reports.</p></div></div>
      </div>
    </section>
  </>;
}
