import { Mail } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

type Status = "idle" | "sending" | "done" | "error";

// Email capture on the Start page. Submissions are stored on the site's backend
// (a Durable Object) via POST /api/signup; the owner gets an email for each new one.
export function SignupForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data: unknown = await res.json().catch(() => null);
      const duplicate =
        typeof data === "object" && data !== null && "duplicate" in data && (data as { duplicate?: boolean }).duplicate === true;
      if (res.ok) {
        setStatus("done");
        setMessage(duplicate ? "You are already on the list." : "You are on the list — thank you!");
      } else {
        setStatus("error");
        setMessage(
          typeof data === "object" && data !== null && "error" in data && typeof (data as { error?: string }).error === "string"
            ? (data as { error: string }).error
            : "That did not work. Please try again.",
        );
      }
    } catch {
      setStatus("error");
      setMessage("That did not work. Please try again.");
    }
  }

  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 rounded-full border border-hairline bg-white p-1.5 pl-5 shadow-[0_10px_30px_rgba(15,28,46,0.08)]"
      >
        <Mail className="h-5 w-5 shrink-0 text-bodymuted" aria-hidden="true" />
        <label htmlFor="signup-email" className="sr-only">
          Email address
        </label>
        <input
          id="signup-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-bodymuted/70"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 rounded-full bg-flame px-6 py-2.5 text-base font-bold text-white transition hover:brightness-105 disabled:opacity-60"
        >
          {status === "sending" ? "Signing up…" : "Sign up"}
        </button>
      </form>
      {message !== "" ? (
        <p role="status" className={`mt-3 px-2 text-sm font-semibold ${status === "error" ? "text-flame" : "text-ink"}`}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
