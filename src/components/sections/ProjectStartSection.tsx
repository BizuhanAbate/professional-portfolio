
import { Check, Circle } from "lucide-react";
import ProjectRequestForm from "../forms/ProjectRequestForm";

const benefits = [
  "Websites, web applications and digital solutions",
  "From planning and design to implementation",
  "Software development and AI-powered solutions",
];

export default function ProjectStartSection() {
  return (
    <section id="project-start" className="relative isolate overflow-hidden bg-teal-100/50 text-[#1c1c1f]">
      {/* Decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-48 -z-10 h-[430px] w-[430px] rounded-full border-2 border-white/30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -left-52 -z-10 h-[530px] w-[530px] rounded-full border-2 border-dashed border-white/35"
      />
{/* 
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[11%] top-0 -z-10 h-4 w-4 rounded-full bg-white"
      /> */}

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-24">

        {/* Left content */}
        <div className="max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold">
            <Circle size={9} fill="currentColor" />
            Available for new projects
          </div>

          <h2 className="max-w-lg text-5xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-6xl">
            Let's build your next project together
          </h2>

          <p className="mt-6 max-w-md text-base leading-[1.75] sm:text-lg">
            Tell me your name, how to reach you and what you need built.
            I'll get back to you by email with next steps and a quote.
          </p>

          <ul className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1c1c1f] text-white">
                  <Check size={16} strokeWidth={2.5} />
                </span>
                <span className="text-sm font-medium sm:text-base">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right form */}
        <div className="w-full">
          <ProjectRequestForm />
        </div>
      </div>
    </section>
  );
}
