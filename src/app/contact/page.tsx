"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent,setSent]=useState(false);
  return <>
    <PageHero eyebrow="Contact" title="Let’s work together" description="Reach out about a campaign, partnership, volunteering, community need or sponsorship opportunity." />
    <section className="section">
      <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="space-y-4">
            <Info Icon={MapPin} title="Location" body="Dawaki Ward, Bauchi LGA, Bauchi State, Nigeria" />
            <Info Icon={Phone} title="Phone" body="Official phone number to be added" />
            <Info Icon={Mail} title="Email" body="Official email address to be added" />
          </div>
          <div className="mt-8 rounded-3xl bg-green-50 p-7"><h3 className="text-xl font-black text-green-950">For organisations</h3><p className="mt-2 text-sm leading-7 text-slate-600">Use this channel for sponsorship, CSR partnerships, grant opportunities and community collaboration.</p></div>
        </div>
        <form className="card p-7 md:p-9" onSubmit={(e)=>{e.preventDefault();setSent(true)}}>{sent ? <div className="py-16 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-green-800"><CheckCircle2/></div><h2 className="mt-5 text-2xl font-black text-green-950">Message prepared</h2><p className="mt-2 text-slate-600">Connect this form to your preferred email service or API for production.</p></div> : <><h2 className="text-2xl font-black text-green-950">Send a message</h2><div className="mt-6 grid gap-5 md:grid-cols-2"><Field label="Full name" required/><Field label="Email" type="email" required/></div><label className="mt-5 block text-sm font-bold text-green-950">Subject<input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3.5 font-normal outline-none focus:border-green-700" required/></label><label className="mt-5 block text-sm font-bold text-green-950">Message<textarea className="mt-2 min-h-40 w-full rounded-2xl border border-slate-200 p-4 font-normal outline-none focus:border-green-700" required/></label><button className="btn-primary mt-5">Send message <Send size={17}/></button></>}</form>
      </div>
    </section>
  </>;
}
function Info({Icon,title,body}:{Icon:React.ElementType,title:string,body:string}) { return <div className="flex gap-4 rounded-2xl bg-white p-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-100 text-green-800"><Icon size={20}/></div><div><div className="text-xs font-black uppercase tracking-wider text-green-700">{title}</div><div className="mt-1 font-bold text-green-950">{body}</div></div></div> }
function Field({label,type="text",required=false}:{label:string,type?:string,required?:boolean}) { return <label className="block text-sm font-bold text-green-950">{label}<input type={type} required={required} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3.5 font-normal outline-none focus:border-green-700"/></label> }
