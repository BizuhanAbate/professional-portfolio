
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers3,
  Lightbulb,
  Target,
//   Workflow,
  Code2,
} from "lucide-react";

import { projects } from "../data/projects";





export default function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-32 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Project not found
        </h1>
        <p className="mt-3 text-slate-600">
          The project you are looking for does not exist.
        </p>
        <Link
          to="/#projects"
          className="mt-7 inline-flex items-center gap-2 font-semibold text-teal-700"
        >
          <ArrowLeft size={17} />
          Back to projects
        </Link>
      </main>
    );
  }

  // const Icon = project.icon;

  // const nextProject = projects.find(
  //   (item) => item.slug === project.nextProject
  // );

  return (
    <main className="min-h-screen bg-white">

{/* Hero Section */}
<section className="relative overflow-hidden bg-[#173B3A] px-6 py-16 sm:px-8 lg:py-14">
  <div className="mx-auto max-w-7xl">

    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-8">

      {/* Left: Project Information */}
      <div className="max-w-xl">

        <Link
          to="/projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#B9D1C8] transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#D5E6DF]">
            {project.category}
          </span>

          <span className="text-xs font-medium text-[#B9D1C8]">
            {project.status}
          </span>
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>

        <p className="mt-5 text-lg font-medium leading-relaxed text-[#C2D8CF] sm:text-xl">
          {project.subtitle}
        </p>

        <p className="mt-6 max-w-lg text-base leading-8 text-[#D5E2DC]/80">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-[#D5E6DF]"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>

      {/* Right: Project Preview Gallery */}
      <div className="relative mx-auto w-full max-w-2xl">

        {project.images?.length ? (
          <div className="relative">

            <div
              id="project-preview-gallery"
              onScroll={(e) => {
                const gallery = e.currentTarget;
                const index = Math.round(
                  gallery.scrollLeft / gallery.clientWidth
                );

                const counter = document.getElementById(
                  "project-image-counter"
                );

                if (counter) {
                  counter.textContent = `${index + 1} / ${project.images.length}`;
                }
              }}
              className="flex aspect-[5/4] overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-2xl bg-[#E8EFEB] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {project.images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="relative h-full min-w-full snap-center overflow-hidden"
                >
                  <img
                    src={image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
                  />

                  <img
                    src={image}
                    alt={`${project.title} preview ${index + 1}`}
                    loading="lazy"
                    className="relative z-10 h-full w-full object-contain p-2 sm:p-3"
                  />
                </div>
              ))}
            </div>

            {/* Image counter */}
            <div className="absolute bottom-4 left-4 z-20 rounded-full bg-[#173B3A]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <span id="project-image-counter">
                1 / {project.images.length}
              </span>
            </div>

            {/* Navigation */}
            {project.images.length > 1 && (
              <div className="absolute bottom-3 right-3 z-20 flex gap-2">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => {
                    const gallery = document.getElementById(
                      "project-preview-gallery"
                    );
                    gallery?.scrollBy({
                      left: -(gallery.clientWidth),
                      behavior: "smooth",
                    });
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173B3A]/80 text-white shadow-lg backdrop-blur-md transition hover:bg-[#173B3A]"
                >
                  <ArrowLeft size={18} />
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => {
                    const gallery = document.getElementById(
                      "project-preview-gallery"
                    );
                    gallery?.scrollBy({
                      left: gallery.clientWidth,
                      behavior: "smooth",
                    });
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173B3A]/80 text-white shadow-lg backdrop-blur-md transition hover:bg-[#173B3A]"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="flex aspect-[5/4] items-center justify-center rounded-2xl bg-[#E8EFEB] text-[#8A9F96]">
            <div className="flex flex-col items-center gap-3">
              <Layers3 size={40} />
              <span className="text-sm">Project preview coming soon</span>
            </div>
          </div>
        )}

        <p className="mt-4 text-center text-xs font-medium tracking-[0.2em] text-[#AFC5BB]">
          PROJECT PREVIEW
        </p>

      </div>
    </div>
  </div>
</section>


      {/* PROJECT OVERVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54877F]">
              Overview
            </p>

            <h2 className="mt-5 font-[Manrope] text-3xl font-bold leading-tight tracking-tight text-[#263B3A] sm:text-4xl">
              Understanding the project.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-[#687B77]">
              {project.overview}
            </p>

            <div className="mt-9 rounded-2xl border border-[#E2EAE6] bg-[#F1F5F3] p-7 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#54877F]">
                My role
              </p>

              <p className="mt-4 leading-8 text-[#405652]">
                {project.role}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PROBLEM AND SOLUTION */}
      <section className="bg-[#F1F5F3] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54877F]">
            Approach
          </p>

          <h2 className="mt-4 font-[Manrope] text-3xl font-bold tracking-tight text-[#263B3A] sm:text-4xl">
            From challenge to solution.
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-[#687B77]">
            Understanding the problem, identifying opportunities, and
            developing a practical solution through thoughtful engineering.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* Challenge */}
            <div className="rounded-2xl border border-[#E2EAE6] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#173B3A]/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EFEB] text-[#54877F]">
                <Target size={23} />
              </div>

              <h3 className="mt-7 font-[Manrope] text-xl font-bold text-[#263B3A]">
                The challenge
              </h3>

              <p className="mt-4 leading-8 text-[#687B77]">
                {project.problem}
              </p>
            </div>

            {/* Solution */}
            <div className="rounded-2xl border border-[#E2EAE6] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#173B3A]/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5EFEB] text-[#54877F]">
                <Lightbulb size={23} />
              </div>

              <h3 className="mt-7 font-[Manrope] text-xl font-bold text-[#263B3A]">
                The solution
              </h3>

              <p className="mt-4 leading-8 text-[#687B77]">
                {project.solution}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54877F]">
          Functionality
        </p>

        <h2 className="mt-4 font-[Manrope] text-3xl font-bold tracking-tight text-[#263B3A] sm:text-4xl">
          Key features and capabilities.
        </h2>

        <p className="mt-4 max-w-2xl leading-8 text-[#687B77]">
          A closer look at the core functionalities and capabilities
          developed as part of this project.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {project.features.map((feature, index) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-[#E2EAE6] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B7CEC5] hover:shadow-xl hover:shadow-[#173B3A]/5"
            >
              <span className="text-sm font-bold tracking-wider text-[#54877F]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 font-[Manrope] text-lg font-bold text-[#263B3A]">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#687B77]">
                {feature.description}
              </p>
            </article>
          ))}

        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#173B3A] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A9C9BE]">
            Technology
          </p>

          <h2 className="mt-4 font-[Manrope] text-3xl font-bold tracking-tight sm:text-4xl">
            Tools behind the solution.
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-[#B5C9C1]">
            Technologies and tools selected to bring the project to life
            and deliver its intended functionality.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {project.technologies.map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-5 transition hover:border-[#A9C9BE]/30 hover:bg-white/[0.08]"
              >
                <Code2 className="shrink-0 text-[#A9C9BE]" size={22} />

                <span className="font-medium text-[#E0EAE5]">
                  {tech}
                </span>
              </div>
            ))}

          </div>

          {/* Technical architecture */}
          <div className="mt-16 border-t border-white/10 pt-12">

            <h3 className="flex items-center gap-3 font-[Manrope] text-xl font-bold">
              <Layers3 className="text-[#A9C9BE]" size={23} />
              Technical architecture
            </h3>

            <div className="mt-7 flex flex-wrap items-center gap-3">

              {project.architecture.map((item, index) => (
                <div key={item} className="flex items-center gap-3">

                  <span className="rounded-lg border border-[#A9C9BE]/20 bg-white/[0.06] px-4 py-3 text-sm font-medium text-[#D3E3DB]">
                    {item}
                  </span>

                  {index !== project.architecture.length - 1 && (
                    <ArrowRight size={16} className="text-[#8EAAA0]" />
                  )}

                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* CHALLENGES */}
      {project.challenges.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54877F]">
            Development journey
          </p>

          <h2 className="mt-4 font-[Manrope] text-3xl font-bold tracking-tight text-[#263B3A] sm:text-4xl">
            Challenges and problem-solving.
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-[#687B77]">
            Every development process comes with its own challenges.
            Here are some of the key obstacles and how they were approached.
          </p>

          <div className="mt-12 space-y-5">

            {project.challenges.map((challenge, index) => (
              <div
                key={challenge.title}
                className="grid gap-6 rounded-2xl border border-[#E2EAE6] bg-white p-7 transition hover:shadow-lg hover:shadow-[#173B3A]/5 md:grid-cols-[0.7fr_1.3fr] sm:p-8"
              >
                <div>
                  <span className="text-xs font-bold tracking-[0.15em] text-[#54877F]">
                    CHALLENGE {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#263B3A]">
                    {challenge.title}
                  </h3>
                </div>

                <div>
                  <p className="leading-8 text-[#687B77]">
                    {challenge.description}
                  </p>

                  <p className="mt-6 text-sm font-bold text-[#54877F]">
                    My approach
                  </p>

                  <p className="mt-2 leading-8 text-[#687B77]">
                    {challenge.approach}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </section>
      )}

      {/* OUTCOMES */}
      <section className="bg-[#F1F5F3] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#54877F]">
            Outcomes
          </p>

          <h2 className="mt-4 font-[Manrope] text-3xl font-bold tracking-tight text-[#263B3A] sm:text-4xl">
            What the project achieved.
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-[#687B77]">
            The results, contributions, and value delivered through
            the completed work.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">

            {project.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-start gap-4 rounded-xl border border-[#E2EAE6] bg-white p-6 transition hover:shadow-md hover:shadow-[#173B3A]/5"
              >
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#54877F]"
                />

                <p className="leading-7 text-[#526761]">
                  {outcome}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* PROJECT LINKS */}
      {(
        project.links.github ||
        project.links.live ||
        project.links.publication
      ) && (
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
          <div className="rounded-3xl bg-[#173B3A] p-8 text-white sm:p-12 lg:p-14">

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A9C9BE]">
              Explore further
            </p>

            <h2 className="mt-5 max-w-2xl font-[Manrope] text-3xl font-bold tracking-tight sm:text-4xl">
              Interested in the details?
            </h2>

            <p className="mt-5 max-w-2xl leading-8 text-[#C0D2CA]">
              Explore the implementation, source code, live application,
              or published research to learn more about this work.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E5EFEB] px-5 py-3.5 text-sm font-bold text-[#173B3A] transition hover:bg-white"
                >
                  GitHub
                  <ExternalLink size={16} />
                </a>
              )}

              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Live website
                  <ArrowUpRight size={17} />
                </a>
              )}

              {project.links.publication && (
                <a
                  href={project.links.publication}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Read publication
                  <ExternalLink size={16} />
                </a>
              )}

            </div>
          </div>
        </section>
      )}

      {/* BACK TO PROJECTS */}
      {/* <section className="border-t border-[#E2EAE6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-9 sm:px-8 lg:px-10">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A9B95]">
              Continue exploring
            </p>

            <p className="mt-2 font-[Manrope] text-lg font-bold text-[#263B3A]">
              Discover more of my work.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#D8E4DE] px-5 py-3 text-sm font-semibold text-[#456E66] transition hover:border-[#54877F] hover:bg-[#E5EFEB]"
          >
            All projects
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </section> */}



    </main>
  );
}
