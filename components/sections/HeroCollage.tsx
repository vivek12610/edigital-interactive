import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";

export default function HeroCollage() {
  return (
    <div className="relative h-[650px] w-full">

      {/* Orange Glow */}
      <div className="absolute right-12 top-10 h-80 w-80 rounded-full bg-[#FF6A3D]/15 blur-3xl" />

      {/* Blue Glow */}
      <div className="absolute left-10 bottom-10 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

      {/* TOP IMAGE */}
      <div className="absolute right-10 top-0 z-30">
        <Image
          src="/images/team1.png"
          alt="Team"
          width={300}
          height={380}
          className="rounded-[32px] object-cover shadow-2xl"
        />
      </div>

      {/* LEFT IMAGE */}
      <div className="absolute left-0 bottom-0 z-20">
        <Image
          src="/images/team2.png"
          alt="Team"
          width={260}
          height={330}
          className="rounded-[32px] object-cover shadow-xl"
        />
      </div>

      {/* RIGHT IMAGE */}
      <div className="absolute right-0 bottom-24 z-10">
        <Image
          src="/images/team3.png"
          alt="Team"
          width={230}
          height={280}
          className="rounded-[32px] object-cover shadow-xl"
        />
      </div>

      {/* Floating Card 1 */}
      <div className="absolute left-12 top-24 z-40 rounded-3xl bg-white/90 backdrop-blur-xl shadow-2xl p-5">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6A3D] text-white">
            <ArrowUpRight size={22} />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#13294B]">500+</h3>
            <p className="text-sm text-slate-500">
              Projects Delivered
            </p>
          </div>

        </div>

      </div>

      {/* Floating Card 2 */}

      <div className="absolute right-8 bottom-0 z-40 rounded-3xl bg-white/90 backdrop-blur-xl shadow-2xl p-5">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400">

            <Star className="fill-white text-white" size={22} />

          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#13294B]">98%</h3>

            <p className="text-sm text-slate-500">
              Client Satisfaction
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}