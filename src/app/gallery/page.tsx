import Image from "next/image";
import PageHero from "@/components/PageHero";
import { projects } from "@/lib/data";

export default function GalleryPage() {
  return <>
    <PageHero eyebrow="Gallery" title="A visual record of community impact" description="Project photos, campaign documentation and community stories can live in one organised gallery." />
    <section className="section">
      <div className="container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[...projects, ...projects].map((p,i) => <figure className="group overflow-hidden rounded-3xl bg-white shadow-sm" key={i}><Image src={p.image} alt={p.title} width={850} height={600} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"/><figcaption className="p-5"><div className="text-sm font-black text-green-950">{p.title}</div><div className="mt-1 text-xs text-slate-500">{p.category} • {p.location}</div></figcaption></figure>)}
      </div>
    </section>
  </>;
}
