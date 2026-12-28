import { useState, type FormEvent } from "react"
import { Phone } from "lucide-react"
import { Warp } from "@paper-design/shaders-react"
import climzoLogo from "../../assets/climzo-logo.png"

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
      setFeedback("Thank you! Your email has been sent.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background shader */}
      <div className="absolute inset-0">
        <Warp
          style={{ height: "100%", width: "100%" }}
          proportion={0.45}
          softness={1}
          distortion={0.25}
          swirl={0.8}
          swirlIterations={10}
          shape="checks"
          shapeScale={0.1}
          scale={1}
          rotation={0}
          speed={1}
          colors={["hsl(340, 100%, 20%)", "hsl(320, 100%, 75%)", "hsl(350, 90%, 30%)", "hsl(330, 100%, 80%)"]}
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-8">
        <div className="max-w-2xl w-full text-center space-y-8">
          <div className="flex justify-center">
            <img
              src={climzoLogo}
              alt="Climzo Climate Solutions"
              className="h-16 md:h-20 w-auto object-contain drop-shadow-md"
            />
          </div>

          <h1 className="text-white text-6xl md:text-7xl font-sans font-light italic">Coming Soon</h1>

          {/* Email input with submit button */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                disabled={status === "submitting"}
                className="w-full px-6 py-4 pr-20 text-lg bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-300 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                aria-label="Submit email"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group disabled:opacity-60 disabled:hover:scale-100"
              >
                <svg
                  className="w-5 h-5 text-gray-800 group-hover:translate-x-0.5 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {feedback && (
              <p
                className={`text-sm font-sans ${
                  status === "error" ? "text-red-200" : "text-emerald-200"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>

          {/* Description text */}
          <p className="text-white/90 text-lg font-sans font-light leading-relaxed">
            Don't miss out on the latest news and special content!
            <br />
            Sign up for our newsletter now and stay in the loop with every update.
          </p>

          {/* Contact & Call buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 backdrop-blur-md border border-white/20 hover:border-white/40 rounded-full text-white font-medium tracking-wide transition-all duration-300 shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-0.5 group"
            >
              <svg
                className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.488 1.459 5.407 1.46h.007c5.632 0 10.21-4.58 10.213-10.21.002-2.729-1.051-5.293-2.964-7.21C17.39 1.278 14.825.223 12.01.222 6.378.222 1.799 4.802 1.796 10.432c-.001 1.902.5 3.753 1.45 5.378l-.995 3.633 3.722-.975zm10.743-7.234c-.3-.149-1.772-.875-2.046-.975-.276-.101-.476-.149-.676.149-.2.3-.778.975-.953 1.173-.177.202-.353.224-.653.075-.3-.15-1.267-.467-2.414-1.492-.893-.797-1.496-1.782-1.672-2.08-.176-.3-.019-.462.13-.61.137-.133.3-.35.45-.524.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.524-.075-.15-.676-1.63-.926-2.235-.244-.589-.493-.51-.676-.519-.174-.008-.375-.01-.576-.01-.2 0-.527.074-.803.374-.276.3-1.052 1.028-1.052 2.507 0 1.479 1.076 2.903 1.226 3.102.15.2 2.117 3.235 5.128 4.536.717.31 1.277.495 1.713.635.72.23 1.375.197 1.892.12.577-.087 1.772-.725 2.022-1.425.25-.7.25-1.3.175-1.425-.075-.125-.275-.199-.575-.349z" />
              </svg>
              <span>Contact Us</span>
            </a>
            <a
              href={callUrl}
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 backdrop-blur-md border border-white/20 hover:border-white/40 rounded-full text-white font-medium tracking-wide transition-all duration-300 shadow-lg hover:shadow-sky-500/10 hover:-translate-y-0.5 group"
            >
              <Phone className="w-5 h-5 text-sky-300 group-hover:scale-110 transition-transform duration-300" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
