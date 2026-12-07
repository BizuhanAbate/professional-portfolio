import {
  Mail,
  // ArrowUpRight,
  // MapPin,
  // MessageCircle,
  // Phone,
    Code2,
  Layers3,
  BrainCircuit,
  Sparkles,
  // Send,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import ProjectRequestForm from "../components/forms/ProjectRequestForm";

const Contact = () => {
const email = "bizuhan06@gmail.com";
// const phone = "+251 904 119 893";
// const phoneLink = "+251904119893";
// const whatsappNumber = "251904119893";
// const telegramUsername = "BizuhanAb";

// const contactItems = [
//   {
//     icon: Mail,
//     title: "Email",
//     description: "For academic, professional, and general inquiries.",
//     value: email,
//     action: "Send an email",
//     link: `mailto:${email}`,
//   },
//   {
//     icon: Phone,
//     title: "Phone",
//     description: "For direct communication and professional inquiries.",
//     value: phone,
//     action: "Call me",
//     link: `tel:${phoneLink}`,
//   },
//   {
//     icon: MessageCircle,
//     title: "WhatsApp",
//     description: "Reach out for a quick and convenient conversation.",
//     value: "Message me on WhatsApp",
//     action: "Start a conversation",
//     link: `https://wa.me/${whatsappNumber}`,
//   },
//   {
//     icon: FaTelegramPlane,
//     title: "Telegram",
//     description: "Connect with me directly on Telegram.",
//     value: `@${telegramUsername}`,
//     action: "Message me on Telegram",
//     link: `https://t.me/${telegramUsername}`,
//   },
//   {
//     icon: MapPin,
//     title: "Location",
//     description: "Based in Addis Ababa, Ethiopia.",
//     value: "Addis Ababa, Ethiopia",
//     action: "View location",
//     link: "https://www.google.com/maps/search/?api=1&query=Addis+Ababa+Ethiopia",
//   },
// ];

  return (
    <main>

{/* The Contact Form Section */}
<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#092F32] via-[#0D4142] to-[#092B35] px-6 py-20 sm:px-8 lg:py-28">

  {/* Background decorative gradients */}
  <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-teal-500/10 blur-[120px]" />
  <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />

  <div className="mx-auto max-w-7xl">

    {/* Equal two-column layout */}
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

      {/* LEFT: Introduction */}
      <div className="flex h-full items-center">
        <div className="w-full max-w-xl">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
            <span className="text-xs font-semibold tracking-wider text-teal-300">
              LET'S CONNECT
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Have an idea?
            <span className="mt-2 block text-teal-400">
              Let's make it happen.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
            Great things often begin with a simple conversation.
            Whether you have a clear vision or just an idea,
            let's explore what we can create together.
          </p>

          {/* Additional introduction */}
          <div className="mt-10 space-y-6">

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-teal-400">
                <Code2 size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Software Development
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-200">
                  Websites, web applications and modern digital experiences.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-teal-400">
                <Layers3 size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Technology Solutions
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-200">
                  Practical solutions that connect technology with real-world needs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-teal-400">
                <BrainCircuit size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  AI & Intelligent Systems
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-200">
                  Machine learning, intelligent applications and data-driven ideas.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom message */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <Sparkles size={18} className="text-teal-400" />
              Every great project starts with a conversation.
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT: Project request form */}
      <div className="relative flex h-full w-full items-center">

        <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[34px] bg-gradient-to-br from-teal-400/15 via-transparent to-cyan-400/10 blur-xl" />

        <ProjectRequestForm
          variant="light"
          title="Let's discuss your idea"
          description="Share a few details and let's explore what we can build."
          buttonLabel="Send inquiry"
          className="w-full rounded-[28px] p-7 sm:p-10"
        />

      </div>

    </div>
  </div>
</section>

<section className="relative overflow-hidden bg-gradient-to-b from-[#F0F7F5] via-white to-[#F8FAFC]"> 

  {/* <section className="relative overflow-hidden bg-[#f4f8f7] px-5 py-24 md:px-8 md:py-28"> */}

  {/* Decorative background elements */}
  <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />
  <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-emerald-100/40 blur-3xl" />

  <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">

    {/* INTRODUCTION */}
    <div className="mx-auto max-w-4xl ">
      <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
        Good conversations  
        <span className="block bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-500 bg-clip-text text-transparent">
         can lead to extraordinary things.
        </span>
      </h2>

    

      <p className="mt-5 text-lg font-medium italic text-teal-800 sm:text-xl">
        "Every connection is an opportunity to learn, grow, and create something meaningful."
      </p>

      <div className="mx-auto mt-9 flex items-center justify-center gap-3">
        <div className="h-px w-12 bg-teal-200" />
        <div className="h-2 w-2 rotate-45 bg-teal-600" />
        <div className="h-px w-12 bg-teal-200" />
      </div>

    </div>
        </div>
{/* SOCIAL CONNECTIONS */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
      {/* optional background color:
      bg-slate-950  */}
       <div className=" relative overflow-hidden rounded-3xl bg-slate-900 px-7 py-12 shadow-xl shadow-teal-900/10 sm:px-12 lg:px-16 lg:py-14"> 
    {/* <div className="mt-20 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#103C3D] via-[#115E59] to-[#0F766E] px-7 py-12 text-center shadow-xl shadow-teal-900/10 sm:px-14 sm:py-16"> */}
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border border-teal-500/20" />
          <div className="absolute -right-8 -top-20 h-52 w-52 rounded-full border border-teal-500/20" />

          <div className="relative flex flex-col justify-between gap-9 md:flex-row md:items-center">

            <div className="max-w-xl">

        <h3 className="mx-auto mt-7 max-w-2xl justify-center text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
        Sometimes, all it takes is a simple hello.
      </h3>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-teal-50/85 sm:text-base">
        I believe knowledge grows when shared, ideas become stronger through
        discussion, and great things happen when people come together.
        So, if something on this portfolio resonates with you, don't hesitate
        to reach out. I'd be delighted to connect.
      </p>

            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/BizuhanAbate"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-all hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-700"
              >
                <FaGithub size={23} />
              </a>

              <a
                href="https://www.linkedin.com/in/bizuhan06abate/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-all hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-700"
              >
                <FaLinkedinIn size={23} />
              </a>

              <a
                href={`mailto:${email}`}
                aria-label="Send email"
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-all hover:-translate-y-1 hover:border-teal-400 hover:bg-teal-700"
              >
                <Mail size={23} />
              </a>
            </div>

          </div>
        </div>
      </section>

</section>

    </main>
  );
};

export default Contact;

