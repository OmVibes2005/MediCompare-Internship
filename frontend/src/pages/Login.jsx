import { useState } from "react";
import { Link } from "react-router-dom";

import {
  HeartPulse,
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Activity,
} from "lucide-react";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const passwordStrength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : password.length < 10
      ? 2
      : 3;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && name.trim().length < 2) {
      setMessage("Please enter your full name.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    setMessage(
      isSignup
        ? "Demo account form submitted successfully!"
        : "Demo sign-in submitted successfully!"
    );
  };

  const switchMode = () => {
    setIsSignup(!isSignup);
    setShowPassword(false);
    setMessage("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4 sm:p-6">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl md:grid-cols-2">

        {/* LEFT BRANDING PANEL */}
        <div className="group relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-10 text-white md:flex lg:p-14">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/5 transition-transform duration-700 group-hover:scale-110" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl transition-transform duration-700 group-hover:scale-125" />

          {/* LOGO */}
          <Link to="/" className="relative z-10 flex items-center gap-3">

            <div className="rounded-2xl bg-white p-3 text-blue-700 shadow-lg transition-all duration-300 hover:rotate-[-10deg] hover:scale-110">
              <HeartPulse size={27} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight">
              MediCompare
            </span>

          </Link>

          {/* MAIN CONTENT */}
          <div className="relative z-10">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100">
              <Sparkles size={15} className="animate-pulse" />
              SMARTER HEALTHCARE COMPARISON
            </div>

            <h1 className="text-4xl font-extrabold leading-tight lg:text-5xl">
              Healthcare choices,
              <span className="block text-cyan-300">
                made simpler.
              </span>
            </h1>

            <p className="mt-6 max-w-md leading-8 text-blue-100">
              Explore diagnostic services, compare sample prices and
              discover affordable healthcare options with MediCompare.
            </p>

            {/* BENEFIT CARDS */}
            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:translate-x-2 hover:bg-white/15">
                <div className="rounded-xl bg-white/15 p-3">
                  <Activity size={22} className="text-cyan-300" />
                </div>

                <div>
                  <h3 className="text-sm font-bold">
                    Easy Price Comparison
                  </h3>
                  <p className="mt-1 text-xs text-blue-100">
                    Compare available diagnostic prices.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md transition-all duration-300 hover:translate-x-2 hover:bg-white/15">
                <div className="rounded-xl bg-white/15 p-3">
                  <ShieldCheck size={22} className="text-cyan-300" />
                </div>

                <div>
                  <h3 className="text-sm font-bold">
                    Transparent Information
                  </h3>
                  <p className="mt-1 text-xs text-blue-100">
                    Clearly labelled demonstration prices.
                  </p>
                </div>
              </div>

            </div>

          </div>

          <p className="relative z-10 text-xs text-blue-200">
            © 2027 MediCompare. Educational project.
          </p>

        </div>

        {/* RIGHT FORM PANEL */}
        <div className="p-7 sm:p-12 lg:p-14">

          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
          >
            <ArrowRight size={16} className="rotate-180 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          {/* HEADING */}
          <div className="mb-8 mt-10">

            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-transform duration-300 hover:rotate-12 hover:scale-110">
              {isSignup ? <User size={25} /> : <HeartPulse size={25} />}
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900">
              {isSignup ? "Create an account" : "Welcome back"}
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              {isSignup
                ? "Join MediCompare and explore smarter healthcare choices."
                : "Sign in to continue to MediCompare."}
            </p>

          </div>

          {/* SUCCESS / ERROR MESSAGE */}
          {message && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
              <p>{message}</p>
            </div>
          )}

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME */}
            {isSignup && (
              <div className="animate-[fadeUp_0.3s_ease-out]">

                <label className="text-sm font-bold text-slate-700">
                  Full Name
                </label>

                <div className="group relative mt-2">

                  <User
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                  />

                  <input
                    required
                    type="text"
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />

                </div>
              </div>
            )}

            {/* EMAIL */}
            <div>

              <label className="text-sm font-bold text-slate-700">
                Email Address
              </label>

              <div className="group relative mt-2">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                />

                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div>

              <label className="text-sm font-bold text-slate-700">
                Password
              </label>

              <div className="group relative mt-2">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600"
                />

                <input
                  required
                  minLength={6}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-all duration-300 hover:scale-110 hover:text-blue-600"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>

              </div>

              {/* PASSWORD STRENGTH */}
              {isSignup && password.length > 0 && (
                <div className="mt-3">

                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          passwordStrength >= level
                            ? level === 1
                              ? "bg-red-400"
                              : level === 2
                              ? "bg-amber-400"
                              : "bg-green-500"
                            : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    {passwordStrength === 1
                      ? "Enter at least 6 characters"
                      : passwordStrength === 2
                      ? "Good password"
                      : "Strong password"}
                  </p>

                </div>
              )}

            </div>

            {/* REMEMBER ME */}
            {!isSignup && (
              <div className="flex items-center justify-between gap-3 text-xs">

                <label className="flex cursor-pointer items-center gap-2 text-slate-500">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-blue-600"
                  />
                  Remember me
                </label>

                <span className="font-semibold text-blue-600">
                  Demo version
                </span>

              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl active:scale-95"
            >

              {isSignup ? "Create Account" : "Sign In"}

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />

            </button>

          </form>

          {/* SWITCH MODE */}
          <div className="mt-8 text-center text-sm text-slate-500">

            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={switchMode}
              className="ml-2 font-bold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </button>

          </div>

          {/* FOOTER NOTE */}
          <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400">
            <ShieldCheck size={15} />
            Secure-looking demo interface · Authentication not connected
          </div>

        </div>
      </div>
    </div>
  );
}