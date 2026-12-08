
import {
  ArrowUpRight,
  BriefcaseBusiness,
//   Github,
//   Linkedin,
//   Mail,
//   Phone,
} from "lucide-react";


import { Link } from "react-router-dom";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3.01 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.02.75 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.96V9.01h2.97v9.33ZM6.45 7.74a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.89 10.6h-2.96v-4.54c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.62H9.17V9.01h2.84v1.27h.04c.4-.73 1.36-1.5 2.8-1.5 3 0 3.56 1.97 3.56 4.54v5.02h-.07Z" />
    </svg>
  );
}

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Replace these placeholders with your preferred contact details.
  const email = "bizuhan06@gmail.com";
  // const phone = "+251 919 855 616";
  const phoneLink = "+251919855616";

  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/bizuhan06abate/",
      icon: LinkedInIcon,
    },
    {
      label: "GitHub",
      href: "https://github.com/BizuhanAbate",
      icon: GitHubIcon,
    },
  ];

  return (
    <footer className="bg-[#1c1c1f] text-white">
      <div className="mx-auto max-w-6xl px-6">

        {/* Project CTA */}
        <section className="grid items-center gap-10 py-20 md:grid-cols-2 md:gap-14 lg:py-24">

          <div className="max-w-lg">
            <h2 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
              Have a project in
              <br />
              mind?
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-[#bdbdc3]">
              Tell me what you are building and I will come back with a
              plan, a timeline and a quote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            {/* bg-[#ff887c] */}
            {/* href="/contact" */}
            {/* <a
              href="/#project-start"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-teal-700 px-8 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500"
            > */}

            <Link to="/#project-start"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-teal-700 px-8 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500"
            >
              <BriefcaseBusiness size={17} />
              Contact me
              <ArrowUpRight size={16} />
            {/* </a> */}
</Link>

            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/80 px-8 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500"
            >
              Email me
            </a>

            <a
              href={`tel:${phoneLink}`}
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/80 px-8 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500"
            >
              Call me
            </a>
          </div>
        </section>

        {/* Divider */}
        <div className="h-px w-full bg-white/10" />

        {/* Footer information */}
        <section className="grid gap-10 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Identity */}
          <div>
            {/* <a href="/" className="group inline-flex items-center gap-2"> */}
            <div className="group inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-bold text-[#1c1c1f]">
                BA
              </span>
              <span className="text-xl font-bold tracking-tight">
                Bizuhan
              </span>

              </div>
            {/* </a> */}

            <p className="mt-3 max-w-[260px] text-sm leading-6 text-[#bdbdc3]">
              Software Developer, AI Researcher and Lecturer.
              Building meaningful digital solutions through technology.
            </p>
          </div>

          {/* Contact */}
          {/* <div>
            <h3 className="mb-3 text-sm font-semibold">Contact</h3>

            <div className="space-y-3 text-sm text-[#bdbdc3]">
              <a
                href={`tel:${phoneLink}`}
                className="block transition-colors hover:text-[#ff887c]"
              >
                {phone}
              </a>

              <a
                href={`mailto:${email}`}
                className="block break-all transition-colors hover:text-[#ff887c]"
              >
                {email}
              </a>
            </div>
          </div> */}

          {/* Social links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold">Find me on</h3>

            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:text-white hover:-translate-y-1 hover:bg-teal-500"
            
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Legal / additional links */}
          <div className="flex flex-wrap items-start gap-x-6 gap-y-3 text-sm text-[#bdbdc3] lg:justify-end">
            <a
              href="/"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="/"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </a>
          </div>
        </section>

        {/* Copyright */}
        <div className="pb-8 pt-7">
          <p className="text-xs text-[#85858d]">
            © {currentYear} Bizuhan Abate Tayu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
