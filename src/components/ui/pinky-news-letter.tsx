import { useState, type FormEvent } from "react"
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react"
import climzoLogo from "../../assets/climzo-logo.png"
import mountainBg from "../../assets/mountain-bg.jpg"

export default function NewsLetter() {
  const whatsappNumber = "919895889900";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const callUrl = `tel:+${whatsappNumber}`;

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@climzoindia.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: trimmed,
          _subject: "New Newsletter Subscription",
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === "false")) {
        throw new Error(data?.message || "Failed to send message.");
      }

      setStatus("success");
      setFeedback("Thank you! We'll notify you when we launch.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again.");
    }
  }

  return (
    <main
      className="relative min-h-dvh flex flex-col justify-between overflow-hidden bg-sky-900 text-white select-none"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background image */}
      <img
        src={mountainBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-sky-950/30 via-sky-900/15 to-slate-950/50"
      />

      {/* Top Header */}
      <header className="relative z-10 flex items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 md:px-12 md:py-7">
        <div className="inline-flex items-center shrink-0 rounded-xl bg-white/85 px-2.5 py-1 sm:px-3.5 sm:py-1.5 backdrop-blur-md shadow-sm">
          <img
            src={climzoLogo}
            alt="Climzo Climate Solutions"
            className="h-6 sm:h-8 md:h-9 w-auto object-contain"
          />
        </div>

        <nav className="flex items-center gap-3.5 sm:gap-6 md:gap-8 text-xs sm:text-sm font-medium text-white/95 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap hover:text-white transition-colors"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
          </a>
          <a
            href={callUrl}
            className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 opacity-90 shrink-0" />
            <span>Call Us</span>
          </a>
        </nav>
      </header>

      {/* Center Hero */}
      <section className="relative z-10 flex-1 flex items-center justify-center px-5 pb-10 sm:px-6 sm:pb-16 md:pb-24">
        <div className="w-full max-w-xl text-center">
          <h1 className="text-[2.1rem] sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.1] drop-shadow-sm">
            A new perspective.
            <span
              className="block italic font-normal text-[2.75rem] sm:text-6xl md:text-[4.25rem] mt-1"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Coming soon.
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[13px] sm:text-base text-white/90 font-normal leading-relaxed max-w-xs sm:max-w-md mx-auto drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
            We&apos;re putting the finishing touches on CLIMZO.
            <br />
            Be first to know when we launch.
          </p>

          {/* Notify Me Form */}
          <form onSubmit={handleSubmit} className="mt-7 sm:mt-8 max-w-md mx-auto">
            <div className="flex items-stretch rounded-lg overflow-hidden border border-white/45 bg-white/15 backdrop-blur-md shadow-lg focus-within:border-white/80 transition-colors">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                disabled={status === "submitting"}
                className="flex-1 min-w-0 bg-transparent px-3.5 sm:px-4 py-3 text-sm text-white placeholder-white/85 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-white px-4 sm:px-5 py-3 text-sm font-medium text-slate-900 hover:bg-white/90 active:bg-white/80 transition-colors cursor-pointer disabled:opacity-60 shrink-0 whitespace-nowrap"
              >
                <span>{status === "submitting" ? "Sending..." : "Notify me"}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {feedback ? (
              <p
                className={`mt-2.5 text-xs font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] ${
                  status === "error" ? "text-red-200" : "text-emerald-100"
                }`}
              >
                {feedback}
              </p>
            ) : (
              <p className="mt-2.5 text-xs text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
                One email when we launch. Nothing more.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6 md:px-12 md:py-5 text-xs text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
        <span>&copy; 2026 CLIMZO</span>
        <a
          href="mailto:info@climzoindia.com"
          className="hover:text-white transition-colors"
        >
          info@climzoindia.com
        </a>
      </footer>
    </main>
  );
}
