
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "../../lib/supabase";

type ProjectRequestFormProps = {
  variant?: "light" | "dark";
  title?: string;
  description?: string;
  buttonLabel?: string;
  className?: string;
};

const projectTypes = [
  "Website",
  "Web application",
  "Mobile application",
  "SaaS / Digital platform",
  "AI / Machine Learning solution",
  "UI/UX design",
  "Other",
];

export default function ProjectRequestForm({
  variant = "light",
  title = "Start a project",
  description = "All fields marked * are required.",
  buttonLabel = "Send my request",
  className = "",
}: ProjectRequestFormProps) {
  const isDark = variant === "dark";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const inputStyle = isDark
    ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-[#ff887c]"
    : "border-[#dedee5] bg-white text-[#202024] placeholder:text-[#9999a5] focus:border-[#ff887c]";

  const labelStyle = isDark ? "text-white" : "text-[#202024]";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const { error } = await supabase
        .from("project_inquiries")
        .insert({
          name: name.trim(),
          email: email.trim(),
          project_type: projectType,
          message: message.trim() || null,
        });

      if (error) throw error;

      setStatus("success");
      setName("");
      setEmail("");
      setProjectType("");
      setMessage("");
    } catch (error) {
      console.error("Project inquiry submission failed:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`rounded-[28px] p-7 sm:p-10 ${
        isDark
          ? "bg-[#202024] text-white"
          : "bg-white text-[#202024] shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
      } ${className}`}
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
        <p
          className={`mt-1 text-sm ${
            isDark ? "text-white/60" : "text-[#666673]"
          }`}
        >
          {description}
        </p>
      </div>

      {status === "success" ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
          <CheckCircle2 className="mb-4 h-12 w-12 text-emerald-500" />
          <h4 className="text-xl font-bold">Request received!</h4>
          <p
            className={`mt-2 max-w-sm text-sm leading-6 ${
              isDark ? "text-white/60" : "text-[#666673]"
            }`}
          >
            Thank you for reaching out. I'll review your project details
            and get back to you.
          </p>
          <button
            type="button"
            onClick={() => setStatus(null)}
            className="mt-6 text-sm font-semibold text-[#e76e63] hover:underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={`mb-2 block text-sm font-semibold ${labelStyle}`}>
                Your name *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className={`h-[54px] w-full rounded-2xl border px-4 text-sm outline-none transition-colors ${inputStyle}`}
              />
            </div>

            <div>
              <label className={`mb-2 block text-sm font-semibold ${labelStyle}`}>
                Email *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className={`h-[54px] w-full rounded-2xl border px-4 text-sm outline-none transition-colors ${inputStyle}`}
              />
            </div>
          </div>

          <div>
            <label className={`mb-2 block text-sm font-semibold ${labelStyle}`}>
              Type of work *
            </label>
            <select
              required
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className={`h-[54px] w-full rounded-2xl border px-4 text-sm outline-none transition-colors ${inputStyle}`}
            >
              <option value="" disabled>
                Choose a project type
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type} className="bg-white text-black">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={`mb-2 block text-sm font-semibold ${labelStyle}`}>
              Tell me about it{" "}
              <span className="font-normal opacity-70">(optional)</span>
            </label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your idea, goals, or what you have in mind..."
              className={`w-full resize-y rounded-2xl border p-4 text-sm outline-none transition-colors ${inputStyle}`}
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-500" role="alert">
              Something went wrong while sending your request. Please try again.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[#1c1c1f] px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#343439] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Sending..." : buttonLabel}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>
      )}
    </div>
  );
}
