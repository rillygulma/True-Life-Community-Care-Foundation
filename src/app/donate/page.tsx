import PageHero from "@/components/PageHero";
import { HeartHandshake, ShieldCheck, UsersRound } from "lucide-react";

export default function DonatePage() {
  return <>
    <PageHero eyebrow="Support the mission" title="Help fund practical community action" description="Support can help the foundation deliver campaigns, reach more communities and document the results of its work." />
    <section className="section">
      <div className="container grid gap-8 lg:grid-cols-3">
        {[
          [HeartHandshake, "Support a campaign", "Contribute towards a specific community intervention such as health or environmental campaigns."],
          [UsersRound, "Sponsor people", "Support volunteer mobilisation, community engagement and local participation."],
          [ShieldCheck, "Partner with us", "Organisations can explore structured sponsorship and partnership opportunities."]
        ].map(([Icon,title,body]) => <div className="card p-7" key={String(title)}><div className="grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-green-800"><Icon size={23}/></div><h2 className="mt-5 text-xl font-black text-green-950">{String(title)}</h2><p className="mt-3 leading-7 text-slate-600">{String(body)}</p></div>)}
      </div>
      <div className="container mt-10"><div className="rounded-[30px] bg-green-950 p-8 text-white md:p-12"><div className="max-w-3xl"><div className="eyebrow !text-green-300">Donation gateway</div><h2 className="mt-3 text-3xl font-black">Secure online giving can be added next.</h2><p className="mt-4 leading-7 text-green-100/70">Payment details should only be connected after the foundation confirms its official bank/payment information. The production version can integrate a suitable Nigerian payment provider.</p><div className="mt-6 rounded-2xl bg-white/10 p-5 text-sm text-green-100/80">For this prototype, no payment account or banking information is fabricated.</div></div></div></div>
    </section>
  </>;
}
