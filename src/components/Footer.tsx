import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, } from "lucide-react";
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-green-950 text-white">
      <div className="container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="mb-4 text-xl font-black">TRUE LIFE COMMUNITY CARE FOUNDATION</div>
          <p className="max-w-xl text-sm leading-7 text-green-100/75">
            Care • Empower • Inspire • Transform. A community-focused foundation committed to building healthier, stronger and more empowered communities.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://web.facebook.com/people/True-life-community-foundation/61590215447622/" aria-label="Facebook" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"><Facebook size={17}/></a>
            <a href="https://www.instagram.com/truelifecommunityfoundation?igsh=MThiMmFmMHEweHQwaw==&igsi=MThiMmFmMHEweHQwaw==" aria-label="Instagram" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20"><Instagram size={17}/></a>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-bold">Explore</h3>
          <div className="space-y-3 text-sm text-green-100/75">
            <Link className="block hover:text-white" href="/about">About Us</Link>
            <Link className="block hover:text-white" href="/team">Our Team</Link>
            <Link className="block hover:text-white" href="/programs">Programs</Link>
            <Link className="block hover:text-white" href="/projects">Projects</Link>
            <Link className="block hover:text-white" href="/campaigns">Campaigns</Link>
            <Link className="block hover:text-white" href="/gallery">Gallery</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-bold">Connect</h3>
          <div className="space-y-4 text-sm text-green-100/75">
            <div className="flex gap-3"><MapPin size={18}/> <span>Tirwun Maiduguri Bye Pass Bauchi state, Bauchi, Nigeria 740101</span></div>
            <div className="flex gap-3"><Phone size={18}/> <span>+234 803 241 4010</span></div>
            <div className="flex gap-3"><FaWhatsapp color="green" size={18}/> <span>+234 803 241 4010</span></div>
            <div className="flex gap-3"><FaEnvelope size={18}/> <span>truelifecommunityfoundation@gmail.com</span></div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col justify-between gap-3 py-5 text-xs text-green-100/60 md:flex-row">
          <span>© {new Date().getFullYear()} True Life Community Care Foundation. All rights reserved.</span>
          <span>Building a better community, together.</span>
        </div>
      </div>
    </footer>
  );
}
