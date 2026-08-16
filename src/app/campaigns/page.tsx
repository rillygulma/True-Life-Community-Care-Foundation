import Image from "next/image";
import PageHero from "@/components/PageHero";
import { campaign } from "@/lib/data";
import { CalendarDays, Clock3, MapPin, UserRound, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CampaignsPage() {
  return <>
    <PageHero eyebrow="Campaigns" title="Community campaigns that mobilise action" description="Campaign pages give communities a clear place to understand an intervention, where it is happening, when to attend and how to support it." />
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="overflow-hidden rounded-[30px] shadow-xl"><Image src="/images/community-fumigation.jpg" alt={campaign.title} width={850} height={1280} className="h-[650px] w-full object-cover object-top"/></div>
        <div>
          <div className="eyebrow">Featured campaign</div>
          <h2 className="mt-3 text-4xl font-black text-green-950">{campaign.title}</h2>
          <p className="mt-5 leading-8 text-slate-600">{campaign.description}</p>
          <div className="mt-7 grid gap-3">
            {[
              [MapPin, "Location", campaign.location],
              [MapPin, "Meeting point", campaign.meetingPoint],
              [Clock3, "Time", campaign.time],
              [UserRound, "Coordinator", campaign.coordinator]
            ].map(([Icon, label, value]) => <div key={String(label)} className="flex gap-4 rounded-2xl border border-green-100 bg-white p-4"><Icon className="text-green-800" /><div><div className="text-xs font-black uppercase tracking-wider text-green-700">{String(label)}</div><div className="mt-1 font-bold text-green-950">{String(value)}</div></div></div>)}
          </div>
          <div className="mt-7 rounded-2xl bg-yellow-50 p-5"><div className="flex gap-3"><CalendarDays className="text-yellow-700"/><div><b className="text-green-950">Campaign information</b><p className="mt-1 text-sm leading-6 text-slate-600">Official campaign dates, participation requirements and registration links can be managed from the foundation’s admin dashboard.</p></div></div></div>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/volunteer" className="btn-primary">Volunteer for a campaign <ArrowRight size={17}/></Link><Link href="/contact" className="btn-secondary">Ask a question</Link></div>
        </div>
      </div>
    </section>
  </>;
}
