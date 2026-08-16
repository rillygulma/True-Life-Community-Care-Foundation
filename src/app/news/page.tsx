import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { CalendarDays, ArrowRight } from "lucide-react";

const stories = [
  ["Community Fumigation Exercise", "Community Health", "Campaign information, field activities and community participation can be published here."],
  ["Building stronger community partnerships", "Partnerships", "A dedicated news area can highlight new partners, sponsors and collaborative initiatives."],
  ["Measuring impact through digital reporting", "Foundation update", "The foundation can publish verified project outcomes and annual impact stories."],
];

export default function NewsPage() {
  return <>
    <PageHero eyebrow="News & stories" title="Share the work. Tell the impact." description="A professional newsroom for campaign updates, community stories, announcements and impact reports." />
    <section className="section">
      <div className="container"><SectionHeading eyebrow="Latest stories" title="Foundation news" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">{stories.map(([title,cat,body]) => <article className="card p-7" key={title}><div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-green-700"><CalendarDays size={15}/> {cat}</div><h2 className="mt-4 text-xl font-black text-green-950">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-600">{body}</p><div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-green-800">Read story <ArrowRight size={16}/></div></article>)}</div></div>
    </section>
  </>;
}
