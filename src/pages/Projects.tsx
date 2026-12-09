
import { Link } from "react-router-dom";
import { ArrowUpRight} from "lucide-react";
// import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";


import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";

function ProjectImageGallery({
  images,
  title,
}: {
  images?: string[];
  title: string;
}) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const imageCount = images?.length ?? 0;

  const navigate = (direction: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const gallery = galleryRef.current;
    if (!gallery || imageCount <= 1) return;

    const nextIndex = Math.max(
      0,
      Math.min(activeIndex + direction, imageCount - 1)
    );

    gallery.scrollTo({
      left: nextIndex * gallery.clientWidth,
      behavior: "smooth",
    });

    setActiveIndex(nextIndex);
  };

  return (
    <div className="relative overflow-hidden bg-[#E8EDF2] dark:bg-[#1E293B]">

      <div
        ref={galleryRef}
        onScroll={(e) => {
          const gallery = e.currentTarget;
          const index = Math.round(
            gallery.scrollLeft / gallery.clientWidth
          );
          setActiveIndex(index);
        }}
        className="flex h-64 snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:h-72"
      >

        {imageCount > 0 ? (
          images!.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="relative h-full min-w-full snap-center overflow-hidden"
            >

              {/* Blurred background fills empty space */}
              <img
                src={image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
              />

              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-white/20 dark:bg-slate-950/30" />

              {/* Full screenshot - never cropped */}
              <img
                src={image}
                alt={`${title} screenshot ${index + 1}`}
                loading="lazy"
                className="relative z-10 h-full w-full object-contain p-2 transition-transform duration-500"
              />

            </div>
          ))
        ) : (
          <div className="flex h-full min-w-full items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-slate-400">
              <ImageIcon size={40} strokeWidth={1.3} />
              <span className="text-xs font-medium">
                Project preview coming soon
              </span>
            </div>
          </div>
        )}

      </div>

      {/* IMAGE COUNTER */}
      {imageCount > 0 && (
        <span className="absolute bottom-4 left-4 z-20 rounded-md bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
          {activeIndex + 1} / {imageCount}
        </span>
      )}

      {/* NAVIGATION ARROWS */}
      {imageCount > 1 && (
        <div className="absolute bottom-3 right-3 z-20 flex gap-2">

          <button
            type="button"
            aria-label="Previous screenshot"
            disabled={activeIndex === 0}
            onClick={(e) => navigate(-1, e)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-slate-950/70 text-white backdrop-blur-sm transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={17} />
          </button>

          <button
            type="button"
            aria-label="Next screenshot"
            disabled={activeIndex === imageCount - 1}
            onClick={(e) => navigate(1, e)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-slate-950/70 text-white backdrop-blur-sm transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight size={17} />
          </button>

        </div>
      )}

    </div>
  );
}


export default function Projects() {
  return (
    
  //  <div className="overflow-hidden bg-slate-50 text-slate-800">
    <section
      id="projects"
      className="scroll-mt-24 bg-[#F8FAFC] py-20 transition-colors duration-300 dark:bg-[#0F172A] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* <SectionHeading
          eyebrow="Selected Work"
          title="From ideas to working solutions."
          description="A selection of research and development work demonstrating how I approach problems, build solutions, and apply technology in practical settings."
        /> */}


            {/* <div className="relative z-10 mx-auto max-w-4xl ">  */}

        {/* <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#245b60]">
          Let's Build Something Great
        </p> */}

        <h2 className="mb-6 font-serif text-4xl font-bold leading-tight tracking-tight text-[#102f35] sm:text-5xl lg:text-6xl">
          Selected Work
          <br />
          <span className="italic font-medium text-[#397e83]">
            From ideas to working solutions. 
                {/* Turning Ideas into Impactful Digital Solutions. */}
          </span>
        </h2>


            <p className=" mb-9 max-w-2xl text-base leading-relaxed text-[#34585d] sm:text-lg">
            {/* Tell me your name, how to reach you and what you need built.
            I'll get back to you by email with next steps and a quote. */}

        
Explore a collection of software projects, AI research, and 
practical innovations where creativity meets technology to solve real-world challenges.

  
          </p>

          {/* </div> */}

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => {
            // const Icon = project.icon;

            return (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-slate-800 dark:bg-[#172436] dark:hover:border-slate-700 dark:hover:shadow-black/20"
              >


                {/* PROJECT IMAGE GALLERY */}
<ProjectImageGallery
  images={project.images}
  title={project.title}
/>

                {/* PROJECT IMAGE GALLERY */}
                {/* <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800">

                  <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                    {project.images?.length ? (
                      // project.images.slice(0, 2).map((image, index) => (
                        project.images.map((image, index) => (
                        <div
                          key={image}
                          className="relative h-52 min-w-full snap-center overflow-hidden"
                        >
                          <img
                            src={image}
                            alt={`${project.title} screenshot ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          />

                          {/* <span className="absolute bottom-3 right-3 rounded-md bg-slate-950/65 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                            {index + 1} / {Math.min(project.images.length, 2)}
                          </span> 

                          <span className="absolute bottom-3 right-3 rounded-md bg-slate-950/65 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
  {index + 1} / {project.images.length}
</span>
                        </div>
                      ))
                    ) : (
                      <div className="flex h-52 min-w-full items-center justify-center bg-slate-100 dark:bg-slate-800">
                        <div className="flex flex-col items-center gap-3 text-slate-400">
                          <Icon size={38} strokeWidth={1.3} />
                          <span className="text-xs font-medium">
                            Project preview
                          </span>
                        </div>
                      </div>
                    )}

                  </div> 

                  {/* Category 
                  <span className="absolute left-4 top-4 rounded-md border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
                    {project.category}
                  </span>

                </div>

                {/* CARD CONTENT */}
                <div className="flex flex-1 flex-col p-6">

                  <div className="flex items-start justify-between gap-3">

                    <h3 className="text-xl font-bold tracking-tight text-slate-800 transition-colors group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-400">
                      {project.title}
                    </h3>

                    <ArrowUpRight
                      size={20}
                      className="mt-1 shrink-0 text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-700 dark:group-hover:text-teal-400"
                    />

                  </div>

                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  <div className="mt-6 flex flex-wrap gap-2">

                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}

                    {project.technologies.length > 4 && (
                      <span className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}

                  </div>

                  {/* FOOTER */}
                  <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">

                    <span className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                      Explore case study
                    </span>

                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {project.status}
                    </span>

                  </div>

                </div>
              </Link>
            );
          })}

        </div>
      </div>
    </section>
  );
}


