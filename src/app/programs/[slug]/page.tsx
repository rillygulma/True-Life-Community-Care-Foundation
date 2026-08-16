import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { programs } from "@/lib/data";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function generateStaticParams() { return programs.map(p => ({ slug: p.slug })); }

export default async function ProgramDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find(p => p.slug === slug);
  if (!program) notFound();

  return <>
    <PageHero eyebrow="Program" title={program.title} description={program.description} />
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="eyebrow">Program approach</div>
          <h2 className="mt-3 text-3xl font-black text-green-950">Turning priorities into practical action</h2>
          <p className="mt-5 leading-8 text-slate-600">{program.description} Every activity can be documented through the foundation’s digital impact platform so that management and partners can see progress clearly.</p>
          <div className="mt-8 grid gap-3">
            {["Community needs assessment", "Partner and volunteer mobilisation", "Practical field implementation", "Evidence and documentation", "Outcome and impact reporting"].map(x => <div key={x} className="flex items-center gap-3 rounded-2xl bg-green-50 p-4 font-bold text-green-950"><CheckCircle2 className="text-green-700" size={20}/>{x}</div>)}
          </div>
        </div>
        <aside className="card h-fit p-7">
          <div className="text-sm font-bold text-slate-500">Ready to participate?</div>
          <h3 className="mt-2 text-2xl font-black text-green-950">Join this work</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">Volunteers and partners can help the foundation reach more people and deliver more effective interventions.</p>
          <Link href="/volunteer" className="btn-primary mt-6 w-full">Become a volunteer <ArrowRight size={17}/></Link>
        </aside>
      </div>
    </section>
  </>;
}
