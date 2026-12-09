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


<section className="relative isolate overflow-hidden bg-[#101E2B] px-6 py-20 sm:px-8 lg:py-28">

  <div className="mx-auto max-w-7xl">

    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

      {/* LEFT: INTRODUCTION */}
      <div className="flex h-full items-center">
        <div className="w-full max-w-xl">

          {/* Availability */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#78A6AD]" />
            <span className="text-xs font-medium tracking-wide text-[#B6C8D0]">
              Available for new projects
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#F1F5F7] sm:text-5xl lg:text-6xl">
            Have an idea?
            <span className="mt-2 block text-[#78A6AD]">
              Let's make it happen.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-[#AABBC5] sm:text-lg">
            Great things often begin with a simple conversation.
            Whether you have a clear vision or just an idea,
            let's explore what we can create together.
          </p>

          {/* Services */}
          <div className="mt-10 space-y-7">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#78A6AD]">
                <Code2 size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-[#F1F5F7]">
                  Software Development
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#AABBC5]">
                  Websites, web applications and modern digital experiences.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#78A6AD]">
                <Layers3 size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-[#F1F5F7]">
                  Technology Solutions
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#AABBC5]">
                  Practical solutions that connect technology with real-world needs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#78A6AD]">
                <BrainCircuit size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-[#F1F5F7]">
                  AI & Intelligent Systems
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#AABBC5]">
                  Machine learning, intelligent applications and data-driven ideas.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom message */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3 text-sm text-[#AABBC5]">
              <Sparkles size={18} className="text-[#78A6AD]" />
              Every great project starts with a conversation.
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT: PROJECT REQUEST FORM */}
      <div className="flex h-full w-full items-center">

        <ProjectRequestForm
          variant="light"
          title="Let's discuss your idea"
          description="Share a few details and let's explore what we can build."
          buttonLabel="Send inquiry"
          className="w-full rounded-2xl border border-white/10 bg-white p-7 shadow-2xl sm:p-10"
        />

      </div>

    </div>
  </div>

</section>

<section className="bg-[#F5F9FA]">

  {/* INTRODUCTION */}
  <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

    <div className="max-w-4xl">

      <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#183B45] sm:text-5xl lg:text-6xl">
        Good conversations
        <span className="block text-[#548B91]">
          can lead to extraordinary things.
        </span>
      </h2>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-[#687D85] sm:text-xl">
        Every connection is an opportunity to learn, grow, and create
        something meaningful.
      </p>

      <div className="mt-8 h-1 w-16 rounded-full bg-[#548B91]" />

    </div>

  </div>

  {/* SOCIAL CONNECTIONS */}
  <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">

    <div className="rounded-2xl bg-[#183B45] px-7 py-12 sm:px-12 lg:px-16 lg:py-14">

      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">

        {/* TEXT */}
        <div className="max-w-2xl">

          <h3 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Sometimes, all it takes is a simple hello.
          </h3>

          <p className="mt-5 text-sm leading-8 text-[#D5E2E5] sm:text-base">
            I believe knowledge grows when shared, ideas become stronger
            through discussion, and great things happen when people come
            together. So, if something on this portfolio resonates with
            you, don't hesitate to reach out. I'd be delighted to connect.
          </p>

        </div>

        {/* SOCIAL LINKS */}
        <div className="flex shrink-0 flex-wrap gap-3">

          <a
            href="https://github.com/BizuhanAbate"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#183B45]"
          >
            <FaGithub size={23} />
          </a>

          <a
            href="https://www.linkedin.com/in/bizuhan06abate/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#183B45]"
          >
            <FaLinkedinIn size={23} />
          </a>

          <a
            href={`mailto:${email}`}
            aria-label="Send email"
            className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#183B45]"
          >
            <Mail size={23} />
          </a>

        </div>

      </div>

    </div>

  </div>

</section>

    </main>
  );
};

export default Contact;

