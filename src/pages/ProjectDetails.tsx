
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

  const Icon = project.icon;

  // const nextProject = projects.find(
  //   (item) => item.slug === project.nextProject
  // );

  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#0d1b2c] text-white">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-teal-400/20" />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-teal-400/20" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:px-10 lg:pb-28">

          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-teal-300"
          >
            <ArrowLeft size={16} />
            Back to all projects
          </Link>

          <div className="mt-20 grid items-center gap-14 lg:grid-cols-[1.4fr_0.6fr]">

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-1.5 text-xs font-semibold text-teal-300">
                  {project.category}
                </span>

                <span className="text-xs text-slate-400">
                  {project.status}
                </span>
              </div>
{/* 
              <p className="mt-8 text-sm font-semibold tracking-[0.25em] text-teal-400">
                PROJECT {project.number}
              </p> */}

              <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                {project.subtitle}
              </p>

              <p className="mt-5 max-w-2xl leading-8 text-slate-400">
                {project.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-[3rem] border border-teal-400/20 bg-gradient-to-br from-teal-400/20 to-blue-500/5 shadow-2xl shadow-teal-950/30 sm:h-80 sm:w-80">

                <div className="absolute inset-5 rounded-[2.5rem] border border-white/10" />

                <Icon
                  size={105}
                  strokeWidth={1}
                  className="text-teal-300"
                />

                <span className="absolute bottom-7 right-7 text-5xl font-black text-white/10">
                  {project.number}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Overview
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900">
              Understanding the project.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-slate-600">
              {project.overview}
            </p>

            <div className="mt-9 rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
                My role
              </p>
              <p className="mt-3 leading-7 text-slate-800">
                {project.role}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PROBLEM AND SOLUTION */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Approach
          </p>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            From challenge to solution.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <Target size={23} />
              </div>

              <h3 className="mt-7 text-xl font-bold text-slate-900">
                The challenge
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {project.problem}
              </p>
            </div>

            <div className="rounded-3xl border border-teal-100 bg-white p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Lightbulb size={23} />
              </div>

              <h3 className="mt-7 text-xl font-bold text-slate-900">
                The solution
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {project.solution}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
          Functionality
        </p>

        <h2 className="mt-4 text-3xl font-bold text-slate-900">
          Key features and capabilities.
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {project.features.map((feature, index) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5"
            >
              <span className="text-sm font-bold text-teal-700">
                0{index + 1}
              </span>

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}

        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-[#0d1b2c] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-400">
            Technology
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            Tools behind the solution.
          </h2>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {project.technologies.map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <Code2 className="shrink-0 text-teal-400" size={22} />
                <span className="font-medium text-slate-200">
                  {tech}
                </span>
              </div>
            ))}

          </div>

          <div className="mt-12">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <Layers3 className="text-teal-400" />
              Technical architecture
            </h3>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.architecture.map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="rounded-lg border border-teal-400/20 bg-teal-400/10 px-4 py-3 text-sm text-teal-200">
                    {item}
                  </span>

                  {index !== project.architecture.length - 1 && (
                    <ArrowRight size={16} className="text-slate-500" />
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CHALLENGES */}
      {project.challenges.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Development journey
          </p>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Challenges and problem-solving.
          </h2>

          <div className="mt-12 space-y-5">
            {project.challenges.map((challenge, index) => (
              <div
                key={challenge.title}
                className="grid gap-6 rounded-2xl border border-slate-200 p-7 md:grid-cols-[0.7fr_1.3fr]"
              >
                <div>
                  <span className="text-sm font-bold text-teal-700">
                    CHALLENGE 0{index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-slate-900">
                    {challenge.title}
                  </h3>
                </div>

                <div>
                  <p className="leading-7 text-slate-600">
                    {challenge.description}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-teal-800">
                    My approach
                  </p>

                  <p className="mt-2 leading-7 text-slate-600">
                    {challenge.approach}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* OUTCOMES */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Outcomes
          </p>

          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            What the project achieved.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {project.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6"
              >
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-teal-600"
                />
                <p className="leading-7 text-slate-700">
                  {outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT LINKS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

        <div className="rounded-3xl bg-gradient-to-br from-teal-800 to-[#0d1b2c] p-8 text-white sm:p-12">

          <h2 className="text-3xl font-bold">
            Explore the project further.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-teal-50/80">
            Discover additional resources, implementation details,
            and related project materials.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-teal-50"
              >
                GitHub <ExternalLink size={16} />
              </a>
            )}

            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Live website <ArrowUpRight size={16} />
              </a>
            )}

            {project.links.publication && (
              <a
                href={project.links.publication}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Read publication <ExternalLink size={16} />
              </a>
            )}

          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      {/* <section className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">

          <p className="text-sm font-semibold text-slate-500">
            CONTINUE EXPLORING
          </p>

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group mt-6 flex items-center justify-between gap-6"
            >
              <div>
                <p className="text-sm text-teal-700">
                  Next project
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900 transition group-hover:text-teal-700 sm:text-3xl">
                  {nextProject.title}
                </h2>
              </div>

              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-200 transition group-hover:border-teal-500 group-hover:bg-teal-50">
                <ArrowUpRight size={25} />
              </span>
            </Link>
          )}

        </div>
      </section> */}

    </main>
  );
}
