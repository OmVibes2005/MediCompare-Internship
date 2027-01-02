import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Activity,
  LayoutDashboard,
  Home as HomeIcon,
  GitCompare,
  Sparkles,
  LogIn,
  HeartPulse,
  ArrowRight,
  Search,
  ShieldCheck,
  CheckCircle2,
  Microscope,
  Stethoscope,
  Cross,
  Scan,
  Dna,
  Pause,
  Play,
  Menu,
  X,
} from "lucide-react";

import Footer from "../components/Footer";

const services = [
  {
    title: "Blood Test",
    label: "LABORATORY",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=700",
  },
  {
    title: "MRI Scan",
    label: "IMAGING",
    image:
      "https://images.unsplash.com/photo-1516069677018-378515003435?w=700",
  },
  {
    title: "X-Ray",
    label: "RADIOLOGY",
    image:
      "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=700",
  },
  {
    title: "CT Scan",
    label: "IMAGING",
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=700",
  },
  {
    title: "Ultrasound",
    label: "IMAGING",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=700",
  },
  {
    title: "ECG",
    label: "CARDIOLOGY",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700",
  },
];

const navigation = [
  { name: "Home", path: "/", icon: HomeIcon },
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Compare Prices", path: "/compare", icon: GitCompare },
  { name: "AI Assistant", path: "/ai-assistant", icon: Sparkles },
];

function Home() {
  const location = useLocation();
  const [isPaused, setIsPaused] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes scrollImages {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 25px rgba(59,130,246,.15);
          }
          50% {
            box-shadow: 0 0 55px rgba(59,130,246,.35);
          }
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          15% { transform: scale(1.08); }
          30% { transform: scale(1); }
          45% { transform: scale(1.05); }
        }

        .float-animation {
          animation: float 4s ease-in-out infinite;
        }

        .moving-track {
          display: flex;
          width: max-content;
          animation: scrollImages 35s linear infinite;
        }

        .moving-track.paused {
          animation-play-state: paused;
        }

        .fade-up {
          animation: fadeUp .8s ease-out both;
        }

        .pulse-glow {
          animation: pulseGlow 4s ease-in-out infinite;
        }

        .heartbeat {
          animation: heartbeat 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .float-animation,
          .moving-track,
          .fade-up,
          .pulse-glow,
          .heartbeat {
            animation: none !important;
          }
        }
      `}</style>

      {/* SIDEBAR */}

      <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-5 py-7 max-lg:hidden">

        <Link to="/" className="group mb-10 flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md transition-all duration-300 group-hover:rotate-[-10deg] group-hover:scale-110 group-hover:bg-blue-700">
            <HeartPulse size={26} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              Medi<span className="text-blue-600">Compare</span>
            </h1>

            <p className="text-xs text-slate-400">
              Healthcare comparison
            </p>
          </div>

        </Link>

        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
          Main Menu
        </p>

        <nav className="flex flex-col gap-2">

          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                    : "text-slate-600 hover:translate-x-1 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <Icon
                  size={19}
                  className={`transition-all duration-300 group-hover:scale-125 ${
                    active ? "text-white" : ""
                  }`}
                />

                {item.name}

                {active && (
                  <span className="absolute right-3 h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </Link>
            );
          })}

        </nav>

        {/* SIDEBAR CARD */}

        <div className="group mt-auto rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-all duration-300 group-hover:rotate-12 group-hover:bg-blue-600 group-hover:text-white">
            <ShieldCheck size={22} />
          </div>

          <h3 className="font-bold text-slate-800">
            Compare smarter
          </h3>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Explore diagnostic prices and available healthcare options.
          </p>

          <Link
            to="/compare"
            className="group/link mt-4 flex items-center gap-2 text-sm font-bold text-blue-600"
          >
            Get started

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover/link:translate-x-1"
            />
          </Link>

        </div>

        {/* LOGIN */}

        <Link
          to="/login"
          className="group mt-5 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-all duration-300 hover:translate-x-1 hover:bg-blue-50 hover:text-blue-600"
        >
          <LogIn size={19} className="transition-transform group-hover:scale-110" />
          Login / Signup
        </Link>

      </aside>

      {/* MAIN CONTENT */}

      <main className="ml-64 max-lg:ml-0">

        {/* TOP BAR */}

        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200 bg-white/90 px-8 py-4 backdrop-blur-lg max-sm:px-4">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="hidden rounded-xl bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100 max-lg:block"
              aria-label="Toggle navigation"
            >
              {mobileMenu ? <X size={21} /> : <Menu size={21} />}
            </button>

            <div>
              <p className="text-sm text-slate-400">
                Welcome to MediCompare
              </p>

              <h2 className="font-bold text-slate-800">
                Find better healthcare options
              </h2>
            </div>

          </div>

          <Link
            to="/compare"
            className="group flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg max-sm:px-3"
          >
            <Search size={17} className="transition-transform group-hover:scale-125" />

            <span className="max-sm:hidden">
              Compare Prices
            </span>
          </Link>

        </header>

        {/* MOBILE NAVIGATION */}

        {mobileMenu && (
          <div className="absolute left-0 right-0 top-[73px] z-40 border-b border-slate-200 bg-white p-4 shadow-xl lg:hidden">

            <nav className="flex flex-col gap-2">

              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenu(false)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      location.pathname === item.path
                        ? "bg-blue-600 text-white"
                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={19} />
                    {item.name}
                  </Link>
                );
              })}

              <Link
                to="/login"
                onClick={() => setMobileMenu(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-600"
              >
                <LogIn size={19} />
                Login / Signup
              </Link>

            </nav>

          </div>
        )}

        {/* HERO SECTION */}

        <section className="px-8 pb-6 pt-8 max-sm:px-4 fade-up">

          <div className="relative isolate overflow-hidden rounded-[30px] bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 shadow-xl">

            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10 transition-transform duration-700 hover:scale-110" />

            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative grid min-h-[440px] items-center gap-10 p-8 md:grid-cols-2 md:p-12">

              {/* HERO CONTENT */}

              <div className="relative z-10 text-white">

                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-cyan-200">
                  <Sparkles size={16} className="animate-pulse" />
                  SMART HEALTHCARE COMPARISON
                </span>

                <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                  Better Healthcare.

                  <span className="mt-2 block text-cyan-300">
                    Smarter Choices.
                  </span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-blue-100 md:text-base">
                  Compare diagnostic service prices, explore available
                  centres and discover affordable healthcare options
                  with MediCompare.
                </p>

                {/* BUTTONS */}

                <div className="mt-8 flex flex-wrap gap-4">

                  <Link
                    to="/compare"
                    className="group flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-cyan-50 hover:shadow-xl"
                  >
                    Compare Prices

                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </Link>

                  <Link
                    to="/ai-assistant"
                    className="group flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
                  >
                    <Sparkles size={18} className="transition-transform group-hover:rotate-12" />
                    AI Assistant
                  </Link>

                </div>

                {/* FEATURES */}

                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">

                  <span className="flex items-center gap-2 text-xs text-blue-100">
                    <ShieldCheck size={16} className="text-cyan-300" />
                    Transparent Prices
                  </span>

                  <span className="flex items-center gap-2 text-xs text-blue-100">
                    <CheckCircle2 size={16} className="text-cyan-300" />
                    Source-labelled Data
                  </span>

                </div>

              </div>

              {/* HERO ILLUSTRATION */}

              <div className="relative mx-auto flex min-h-[350px] w-full max-w-[440px] items-center justify-center">

                <div className="absolute h-[310px] w-[310px] rounded-full border border-white/20 bg-blue-400/10 backdrop-blur-sm transition-transform duration-700 hover:scale-105 md:h-[360px] md:w-[360px]" />

                <div className="absolute h-[250px] w-[250px] rounded-full border border-cyan-200/30 bg-gradient-to-br from-blue-400/30 to-blue-950/20 md:h-[290px] md:w-[290px]" />

                <div className="relative z-10 flex h-52 w-52 items-center justify-center rounded-[55px] border border-white/40 bg-gradient-to-br from-white via-blue-100 to-blue-300 shadow-2xl shadow-blue-950/40 pulse-glow transition-transform duration-500 hover:rotate-3 hover:scale-105 md:h-60 md:w-60">

                  <div className="absolute inset-3 rounded-[45px] border border-blue-300/50 md:rounded-[55px]" />

                  <div className="heartbeat relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-800 text-white shadow-xl md:h-40 md:w-40">
                    <HeartPulse size={88} strokeWidth={1.5} />
                  </div>

                  <div className="absolute -inset-4 -z-10 rounded-full bg-cyan-300/20 blur-2xl" />

                </div>

                {/* FLOATING ICONS */}

                <div className="float-animation absolute left-0 top-10 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/50 bg-white text-blue-600 shadow-xl transition-transform hover:scale-110">
                  <Stethoscope size={30} />
                </div>

                <div
                  className="float-animation absolute right-0 top-16 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/50 bg-white text-cyan-600 shadow-xl transition-transform hover:scale-110"
                  style={{ animationDelay: "1s" }}
                >
                  <Microscope size={30} />
                </div>

                <div
                  className="float-animation absolute bottom-12 left-5 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/50 bg-white text-indigo-600 shadow-xl transition-transform hover:scale-110"
                  style={{ animationDelay: "2s" }}
                >
                  <Scan size={30} />
                </div>

                <div
                  className="float-animation absolute bottom-8 right-5 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/50 bg-white text-blue-600 shadow-xl transition-transform hover:scale-110"
                  style={{ animationDelay: "1.5s" }}
                >
                  <Dna size={30} />
                </div>

                <div className="absolute left-1/2 top-0 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-white">
                  <Cross size={21} />
                </div>

                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-5 py-2 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                  YOUR HEALTH, YOUR CHOICE
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* QUICK FEATURES */}

        <section className="px-8 pt-9 max-sm:px-4">

          <div className="grid gap-4 sm:grid-cols-3">

            <div className="group flex cursor-default items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                <GitCompare size={23} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Easy Comparison
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Compare diagnostic prices
                </p>
              </div>

              <ArrowRight size={17} className="ml-auto text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600" />

            </div>

            <div className="group flex cursor-default items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-xl">

              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-600 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-cyan-600 group-hover:text-white">
                <Sparkles size={23} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  AI Assistance
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Understand price options
                </p>
              </div>

              <ArrowRight size={17} className="ml-auto text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-cyan-600" />

            </div>

            <div className="group flex cursor-default items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl">

              <div className="rounded-xl bg-green-50 p-3 text-green-600 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-green-600 group-hover:text-white">
                <ShieldCheck size={23} />
              </div>

              <div>
                <h3 className="font-bold text-slate-800">
                  Transparent Data
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Sources and update dates
                </p>
              </div>

              <ArrowRight size={17} className="ml-auto text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-green-600" />

            </div>

          </div>

        </section>

        {/* DIAGNOSTIC SERVICES */}

        <section className="overflow-hidden py-12">

          <div className="mb-6 flex items-end justify-between px-8 max-sm:px-4">

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Discover More
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Explore Diagnostic Services
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Click any service to compare available prices.
              </p>
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 max-sm:px-3"
            >
              {isPaused ? <Play size={15} /> : <Pause size={15} />}

              <span className="max-sm:hidden">
                {isPaused ? "Resume" : "Pause"}
              </span>
            </button>

          </div>

          <div className="overflow-hidden">

            <div className={`moving-track gap-5 ${isPaused ? "paused" : ""}`}>

              {[...services, ...services].map((service, index) => (

                <Link
                  to="/compare"
                  key={`${service.title}-${index}`}
                  className="group w-72 shrink-0 overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  <div className="relative overflow-hidden">

                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="absolute bottom-3 left-3 translate-y-3 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-blue-700 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Compare now
                    </span>

                  </div>

                  <div className="flex items-center justify-between p-5">

                    <div>
                      <h3 className="font-bold text-slate-800">
                        {service.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {service.label}
                      </p>
                    </div>

                    <div className="rounded-full bg-blue-50 p-2 text-blue-600 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-blue-600 group-hover:text-white">
                      <ArrowRight size={18} />
                    </div>

                  </div>

                </Link>

              ))}

            </div>

          </div>

        </section>

        {/* AI ASSISTANT BANNER */}

        <section className="px-8 py-10 max-sm:px-4">

          <div className="group relative flex flex-col items-center justify-between gap-7 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 to-blue-600 p-8 text-white shadow-lg md:flex-row md:p-12">

            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10 transition-transform duration-700 group-hover:scale-125" />

            <div className="relative z-10">

              <div className="flex items-center gap-2 text-sm font-semibold text-blue-100">
                <Sparkles size={18} className="animate-pulse" />
                AI POWERED
              </div>

              <h2 className="mt-4 text-3xl font-extrabold">
                Meet Your AI Price Assistant
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100">
                Get a simple summary of the cheapest suitable diagnostic
                options using available price information.
              </p>

            </div>

            <Link
              to="/ai-assistant"
              className="group/button relative z-10 shrink-0 rounded-xl bg-white px-7 py-4 font-bold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-blue-50 hover:shadow-xl"
            >
              Try AI Assistant

              <ArrowRight
                className="ml-2 inline transition-transform duration-300 group-hover/button:translate-x-1"
                size={18}
              />
            </Link>

          </div>

        </section>

        {/* DEMO DATA NOTICE */}

        <section className="px-8 pb-10 max-sm:px-4">

          <div className="group flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 transition-all duration-300 hover:border-amber-300 hover:shadow-md">

            <ShieldCheck
              className="shrink-0 text-amber-600 transition-transform duration-300 group-hover:scale-110"
              size={22}
            />

            <div>
              <h3 className="font-bold text-slate-900">
                Important Price Information
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                MediCompare currently uses sample demonstration prices.
                They are not live quotations or verified medical service
                offers. Always confirm actual prices directly with the
                diagnostic centre.
              </p>
            </div>

          </div>

        </section>

        {/* FOOTER */}

        <Footer />

      </main>

    </div>
  );
}

export default Home;