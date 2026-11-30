import { FormEvent, useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Counts from 0 up to `to` on mount. Snaps straight to the value under reduced motion. */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const count = useMotionValue(reduce ? to : 0);
  const label = useTransform(count, (value) => `${Math.round(value)}${suffix}`);

  useEffect(() => {
    if (reduce) {
      count.set(to);
      return;
    }

    const controls = animate(count, to, {
      duration: 1.4,
      delay: 0.9,
      ease: EASE,
    });

    return () => controls.stop();
  }, [count, reduce, to]);

  return <motion.span>{label}</motion.span>;
}

export default function Login() {
  const reduce = useReducedMotion();
  const location = useLocation();

  // Where to land after signing in: whatever ProtectedRoute bounced us off of,
  // otherwise the app itself. Never "/", which is now the public landing page.
  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? "/app";

  // The landing page sets its own document.title, so reset it on the way in.
  useEffect(() => {
    document.title = "Sign in — TerraZone";
  }, []);

  const [session, setSession] = useState<Session | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Under reduced motion every variant collapses to a plain fade, so the page
  // still reads as "arriving" without any movement.
  const { stagger, rise, slideIn } = useMemo(() => {
    if (reduce) {
      const fade: Variants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2 } },
      };

      return {
        stagger: { hidden: {}, show: { transition: { staggerChildren: 0.03 } } } satisfies Variants,
        rise: fade,
        slideIn: fade,
      };
    }

    return {
      stagger: {
        hidden: {},
        show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
      } satisfies Variants,
      rise: {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
      } satisfies Variants,
      slideIn: {
        hidden: { opacity: 0, x: 32 },
        show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
      } satisfies Variants,
    };
  }, [reduce]);

  useEffect(() => {
    let isMounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!isMounted) return;
      setSession(data.session);
      setIsCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
      setIsCheckingSession(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const authAction =
      mode === "login"
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName.trim() || null,
                company: company.trim() || null,
                role: role.trim() || null,
              },
            },
          });

    const { error } = await authAction;

    if (error) {
      setMessage(error.message);
      setIsSubmitting(false);
      return;
    }

    setMessage(
      mode === "login"
        ? "Logged in successfully."
        : "Account created. Check your email if confirmation is enabled.",
    );

    setIsSubmitting(false);
  }

  if (isCheckingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
        <motion.p
          className="text-white/60"
          animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          Checking session...
        </motion.p>
      </div>
    );
  }

  if (session) {
    return <Navigate to={redirectTo} replace />;
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-black outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Ambient orange bloom, breathing slowly behind everything. */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(249,115,22,0.16),transparent_28%),linear-gradient(135deg,#050505,#080808_45%,#020202)]"
        initial={{ opacity: 0 }}
        animate={reduce ? { opacity: 1 } : { opacity: [0.75, 1, 0.75] }}
        transition={
          reduce
            ? { duration: 0.3 }
            : { duration: 9, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:42px_42px]"
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 0.14, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
      />

      <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_0.82fr]">
        <section className="hidden items-center justify-center px-16 lg:flex">
          <motion.div
            className="w-full max-w-2xl"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <div className="mb-8">
              <motion.p
                variants={rise}
                className="text-xs uppercase tracking-[0.32em] text-orange-400"
              >
                TerraZone private pilot
              </motion.p>

              <motion.h1
                variants={rise}
                className="mt-5 max-w-xl text-5xl font-semibold leading-tight tracking-[-0.04em] text-white"
              >
                Screen a parcel before the site visit.
              </motion.h1>

              <motion.p
                variants={rise}
                className="mt-5 max-w-lg text-base leading-7 text-white/55"
              >
                Access is limited while we test parcel analysis, report generation,
                and feedback loops with early users.
              </motion.p>
            </div>

            <motion.div
              variants={rise}
              className="rounded-[2rem] border border-white/10 bg-[#080808]/80 p-5 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/35">
                    Pilot workspace
                  </p>
                  <p className="mt-1 text-sm text-white/70">
                    Princeton, NJ sample parcel
                  </p>
                </div>

                <motion.span
                  className="rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 text-xs text-orange-300"
                  animate={
                    reduce
                      ? undefined
                      : { boxShadow: [
                          "0 0 0px rgba(249,115,22,0)",
                          "0 0 14px rgba(249,115,22,0.35)",
                          "0 0 0px rgba(249,115,22,0)",
                        ] }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  Protected
                </motion.span>
              </div>

              <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-black">
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />

                {/* Survey sweep, suggesting a live analysis pass. */}
                {!reduce && (
                  <motion.div
                    className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-orange-400/10 to-transparent"
                    initial={{ y: -96 }}
                    animate={{ y: 288 }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                      ease: "linear",
                    }}
                  />
                )}

                {/* Roads draw outward from their midpoints. */}
                <motion.div
                  className="absolute left-10 top-28 h-1 w-64 bg-white/10"
                  style={{ rotate: -12 }}
                  initial={reduce ? false : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
                />
                <motion.div
                  className="absolute left-24 top-10 h-52 w-1 bg-white/10"
                  style={{ rotate: 24 }}
                  initial={reduce ? false : { scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
                />
                <motion.div
                  className="absolute right-16 top-20 h-44 w-1 bg-white/10"
                  style={{ rotate: -18 }}
                  initial={reduce ? false : { scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
                />

                {/* The parcel itself settles in last and keeps a soft pulse. */}
                <motion.div
                  className="absolute left-14 top-14 h-28 w-40 rounded-xl border-2 border-orange-400 bg-orange-500/25"
                  initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: -8,
                    boxShadow: reduce
                      ? "0 0 40px rgba(249,115,22,0.25)"
                      : [
                          "0 0 20px rgba(249,115,22,0.15)",
                          "0 0 55px rgba(249,115,22,0.4)",
                          "0 0 20px rgba(249,115,22,0.15)",
                        ],
                  }}
                  transition={{
                    opacity: { duration: 0.7, delay: 0.75, ease: EASE },
                    scale: {
                      type: "spring",
                      stiffness: 180,
                      damping: 16,
                      delay: 0.75,
                    },
                    boxShadow: {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.2,
                    },
                  }}
                />

                <motion.div
                  className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/80 p-4 backdrop-blur"
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.95, ease: EASE }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-white/35">
                        Verdict preview
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        Conditional
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-white/40">Confidence</p>
                      <p className="mt-1 text-2xl font-bold tabular-nums text-orange-400">
                        <CountUp to={79} suffix="%" />
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.p variants={rise} className="mt-5 text-xs text-white/35">
              Sign in is required so feedback and report activity can be tied to
              pilot users.
            </motion.p>
          </motion.div>
        </section>

        <section className="flex items-center justify-center px-6 py-12">
          <motion.div
            layout
            className="w-full max-w-md rounded-[2rem] border border-white/10 bg-black/75 p-8 shadow-2xl backdrop-blur-xl"
            variants={slideIn}
            initial="hidden"
            animate="show"
            transition={{ layout: { duration: 0.35, ease: EASE } }}
          >
            <motion.div
              className="mb-8"
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.p
                variants={rise}
                className="text-xs uppercase tracking-[0.3em] text-orange-400"
              >
                Private access
              </motion.p>

              <AnimatePresence mode="wait" initial={false}>
                <motion.h2
                  key={mode}
                  className="mt-4 text-3xl font-semibold tracking-[-0.03em]"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  {mode === "login" ? "Sign in" : "Create account"}
                </motion.h2>
              </AnimatePresence>

              <motion.p
                variants={rise}
                className="mt-3 text-sm leading-6 text-white/55"
              >
                Sign in to run parcel analysis and submit pilot feedback.
              </motion.p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-white/65">Email</span>
                <motion.input
                  className={inputClass}
                  whileFocus={reduce ? undefined : { scale: 1.012 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/65">
                  Password
                </span>
                <motion.input
                  className={inputClass}
                  whileFocus={reduce ? undefined : { scale: 1.012 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  placeholder="••••••••"
                />
              </label>

              {/* Profile fields expand and collapse instead of popping in. */}
              <AnimatePresence initial={false}>
                {mode === "signup" && (
                  <motion.div
                    key="signup-fields"
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { duration: reduce ? 0 : 0.35, ease: EASE },
                      opacity: { duration: reduce ? 0.15 : 0.25, ease: EASE },
                    }}
                  >
                    <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <label className="block">
                        <span className="mb-2 block text-sm text-white/65">
                          Full name
                        </span>
                        <motion.input
                          className={inputClass}
                          whileFocus={reduce ? undefined : { scale: 1.012 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          type="text"
                          value={fullName}
                          onChange={(event) => setFullName(event.target.value)}
                          autoComplete="name"
                          placeholder="Your name"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-sm text-white/65">
                          Company
                        </span>
                        <motion.input
                          className={inputClass}
                          whileFocus={reduce ? undefined : { scale: 1.012 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          type="text"
                          value={company}
                          onChange={(event) => setCompany(event.target.value)}
                          placeholder="Company name"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-2 block text-sm text-white/65">
                          Role
                        </span>
                        <motion.input
                          className={inputClass}
                          whileFocus={reduce ? undefined : { scale: 1.012 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          type="text"
                          value={role}
                          onChange={(event) => setRole(event.target.value)}
                          placeholder="Developer, broker, consultant..."
                        />
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence initial={false}>
                {message && (
                  <motion.p
                    key={message}
                    className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white/70"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                className="w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-black transition-colors hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
                type="submit"
                disabled={isSubmitting}
                whileHover={reduce || isSubmitting ? undefined : { scale: 1.02 }}
                whileTap={reduce || isSubmitting ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isSubmitting ? "pending" : mode}
                    className="flex items-center justify-center gap-2"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    {isSubmitting && (
                      <motion.span
                        className="h-4 w-4 rounded-full border-2 border-black/25 border-t-black"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}
                    {isSubmitting
                      ? "Please wait..."
                      : mode === "login"
                        ? "Sign in"
                        : "Create account"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </form>

            <motion.button
              className="mt-6 text-sm text-white/55 transition-colors hover:text-white"
              type="button"
              whileHover={reduce ? undefined : { x: 3 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setMessage("");
              }}
            >
              {mode === "login"
                ? "Need pilot access? Create an account"
                : "Already have access? Sign in"}
            </motion.button>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
