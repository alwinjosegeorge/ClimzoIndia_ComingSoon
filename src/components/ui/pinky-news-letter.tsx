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
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-sky-900 text-white select-none"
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
        className="absolute inset-0 bg-gradient-to-b from-sky-950/30 via-sky-900/10 to-slate-950/30"
      />

      {/* Top Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12 md:py-7">
        <div className="inline-flex items-center rounded-xl bg-white/85 px-3.5 py-1.5 backdrop-blur-md shadow-sm">
          <img
            src={climzoLogo}
            alt="Climzo Climate Solutions"
            className="h-8 md:h-9 w-auto object-contain"
          />
        </div>

        <nav className="flex items-center gap-6 md:gap-8 text-sm font-medium text-white/90">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-white transition-colors"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>
          <a
            href={callUrl}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 opacity-90" />
            <span>Call Us</span>
          </a>
        </nav>
      </header>

      {/* Center Hero */}
      <section className="relative z-10 flex-1 flex items-center justify-center px-6 pb-16 md:pb-24">
        <div className="w-full max-w-xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.08] drop-shadow-sm">
            A new perspective.
            <span
              className="block italic font-normal text-5xl sm:text-6xl md:text-[4.25rem] mt-1"
              style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
            >
              Coming soon.
            </span>
          </h1>

          <p className="mt-5 text-sm sm:text-base text-white/90 font-normal leading-relaxed max-w-md mx-auto">
            We&apos;re putting the finishing touches on CLIMZO.
            <br />
            Be first to know when we launch.
          </p>

          {/* Notify Me Form */}
          <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto">
            <div className="flex items-stretch rounded-lg overflow-hidden border border-white/45 bg-white/15 backdrop-blur-md shadow-lg focus-within:border-white/80 transition-colors">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                disabled={status === "submitting"}
                className="flex-1 min-w-0 bg-transparent px-4 py-3 text-sm text-white placeholder-white/80 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-medium text-slate-900 hover:bg-white/90 active:bg-white/80 transition-colors cursor-pointer disabled:opacity-60 shrink-0"
              >
                <span>{status === "submitting" ? "Sending..." : "Notify me"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {feedback ? (
              <p
                className={`mt-2.5 text-xs font-medium ${
                  status === "error" ? "text-red-200" : "text-emerald-100"
                }`}
              >
                {feedback}
              </p>
            ) : (
              <p className="mt-2.5 text-xs text-white/75">
                One email when we launch. Nothing more.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12 md:py-5 text-xs text-white/80">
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
