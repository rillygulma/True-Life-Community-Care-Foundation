"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { CheckCircle2, Send } from "lucide-react";

export default function VolunteerPage() {
  const [sent, setSent] = useState(false);
  return <>
    <PageHero eyebrow="Get involved" title="Become part of the work" description="Volunteer your time, skills or local knowledge to help True Life Community Care Foundation reach more people." />
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="eyebrow">Why volunteer?</div>
          <h2 className="mt-3 text-3xl font-black text-green-950">Your time can become community impact.</h2>
          <p className="mt-4 leading-7 text-slate-600">Volunteers can support campaigns, community mobilisation, documentation, communications, logistics and specialist activities.</p>
          <div className="mt-7 space-y-3">{["Support field campaigns", "Help mobilise communities", "Contribute professional skills", "Document project activities", "Build relationships with partners"].map(x => <div key={x} className="flex gap-3 font-bold text-green-950"><CheckCircle2 className="text-green-700" size={20}/>{x}</div>)}</div>
        </div>
        <form className="card p-7 md:p-9" onSubmit={(e)=>{e.preventDefault();setSent(true)}}>{sent ? <div className="py-14 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-green-800"><CheckCircle2/></div><h2 className="mt-5 text-2xl font-black text-green-950">Registration received</h2><p className="mt-2 text-slate-600">This demo form is ready to connect to the foundation’s backend/email service.</p></div> : <><h2 className="text-2xl font-black text-green-950">Volunteer registration</h2><div className="mt-6 grid gap-5 md:grid-cols-2"><Field label="Full name" name="name" required/><Field label="Phone number" name="phone" required/><Field label="Email address" name="email" type="email" required/><Field label="Area of interest" name="interest" placeholder="Health, environment, media..." /></div><label className="mt-5 block text-sm font-bold text-green-950">Tell us how you can help<textarea className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 p-4 outline-none focus:border-green-700" required /></label><button className="btn-primary mt-5" type="submit">Submit application <Send size={17}/></button></>}</form>
      </div>
    </section>
  </>;
}

function Field({label,name,type="text",required=false,placeholder=""}:{label:string,name:string,type?:string,required?:boolean,placeholder?:string}) {
  return <label className="block text-sm font-bold text-green-950">{label}<input name={name} type={type} required={required} placeholder={placeholder} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3.5 font-normal outline-none focus:border-green-700"/></label>
}
