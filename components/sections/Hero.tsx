// import HeroCollage from "./HeroCollage";
"use client";

import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import HeroCollage from "./HeroCollage";
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FC] pt-40 pb-24">

      {/* Background Blur */}
      <div className="absolute left-[-120px] top-16 h-72 w-72 rounded-full bg-[#FF6A3D]/10 blur-3xl" />

      <div className="absolute right-[-150px] bottom-10 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <div>

          <span className="rounded-full bg-[#FFE7DF] px-5 py-2 text-sm font-semibold text-[#FF6A3D]">
            🚀 Digital Growth Partner
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-[#13294B] lg:text-7xl">

            A Fully
            <br />

            Integrated
            <br />

            Digital Marketing
            <br />

            Agency

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-500">

            Helping businesses grow through AI Automation,
            SEO, Web Development, Performance Marketing,
            Branding and Lead Generation.

          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="flex items-center gap-2 rounded-full bg-[#FF6A3D] px-8 py-4 font-semibold text-white transition hover:scale-105">

              Get Started

              <ArrowRight size={18} />

            </button>

            <button className="flex items-center gap-3 rounded-full border border-slate-300 bg-white px-8 py-4 font-semibold text-[#13294B] shadow-sm hover:bg-slate-50">

              <Play size={18} />

              Watch Video

            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}

       <div className="relative">
  <HeroCollage />
</div>

      </div>

    </section>
  );
}