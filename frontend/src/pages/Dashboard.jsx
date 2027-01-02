import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Activity,
  Building2,
  HeartPulse,
  ArrowUpRight,
  TrendingDown,
  MapPin,
  Sparkles,
  LayoutDashboard,
  ClipboardList,
  Settings,
  HelpCircle,
  Menu,
  X,
  Bell,
  ChevronDown,
  ArrowRight,
  Microscope,
  Scan,
  Stethoscope,
  FlaskConical,
  ShieldCheck,
  CheckCircle2,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const services = [
    {
      name: "Blood Test",
      category: "PATHOLOGY",
      price: "₹300",
      icon: FlaskConical,
      color: "bg-blue-50 text-blue-700",
    },
    {
      name: "MRI Scan",
      category: "IMAGING",
      price: "₹2,500",
      icon: Scan,
      color: "bg-indigo-50 text-indigo-700",
    },
    {
      name: "CT Scan",
      category: "IMAGING",
      price: "₹1,500",
      icon: Activity,
      color: "bg-violet-50 text-violet-700",
    },
    {
      name: "X-Ray",
      category: "RADIOLOGY",
      price: "₹400",
      icon: HeartPulse,
      color: "bg-sky-50 text-sky-700",
    },
    {
      name: "Ultrasound",
      category: "IMAGING",
      price: "₹800",
      icon: Microscope,
      color: "bg-cyan-50 text-cyan-700",
    },
    {
      name: "ECG",
      category: "CARDIOLOGY",
      price: "₹250",
      icon: Stethoscope,
      color: "bg-blue-50 text-blue-700",
    },
  ];

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Compare Prices", icon: ClipboardList, path: "/compare" },
    { name: "AI Assistant", icon: Sparkles, path: "/ai-assistant" },
  ];

  const statistics = [
    {
      title: "Diagnostic Services",
      value: "06",
      icon: Activity,
      note: "Available categories",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Healthcare Centres",
      value: "05",
      icon: Building2,
      note: "Sample centres",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Price Comparison",
      value: "Easy",
      icon: TrendingDown,
      note: "Compare available prices",
      color: "bg-cyan-50 text-cyan-700",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[260px] flex-col border-r border-slate-200 bg-white p-6 transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >

        {/* LOGO */}
        <div className="mb-12 flex items-center justify-between">

          <Link to="/" className="group flex items-center gap-3">

            <div className="rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 p-2.5 text-white shadow-lg shadow-blue-600/20 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <HeartPulse size={23} className="transition-transform duration-300 group-hover:scale-110" />
            </div>

            <span className="text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
              Medi<span className="text-blue-600">Compare</span>
            </span>

          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-lg p-2 transition-all hover:rotate-90 hover:bg-blue-50 hover:text-blue-600 lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        <p className="mb-4 text-[10px] font-bold tracking-[2px] text-slate-400">
          WORKSPACE
        </p>

        {/* NAVIGATION */}
        <nav className="space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 hover:translate-x-1
                ${
                  active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <Icon
                  size={19}
                  className="shrink-0 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-125"
                />

                {item.name}

                {item.name === "AI Assistant" && (
                  <span className="ml-auto rounded-full bg-indigo-100 px-2 py-1 text-[9px] text-indigo-700 transition-transform group-hover:scale-110">
                    AI
                  </span>
                )}

                {active && (
                  <span className="absolute right-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-l-full bg-white" />
                )}
              </Link>
            );
          })}

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="mt-auto">

          <div className="group mb-6 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100">

            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
              <HelpCircle size={20} />
            </div>

            <p className="text-sm font-bold text-slate-800">
              Need assistance?
            </p>

            <p className="mb-3 mt-1 text-xs leading-relaxed text-slate-500">
              Explore our healthcare comparison platform.
            </p>

            <Link
              to="/"
              className="group/link flex items-center gap-1 text-xs font-bold text-blue-700"
            >
              Learn more
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1" />
            </Link>

          </div>

          <Link
            to="/"
            className="group flex items-center gap-3 text-sm font-semibold text-slate-500 transition-all duration-300 hover:translate-x-1 hover:text-blue-600"
          >
            <Settings size={19} className="transition-transform duration-500 group-hover:rotate-90" />
            Back to Home
          </Link>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[260px]">

        {/* TOP BAR */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur-lg md:px-10">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 transition-all duration-300 hover:rotate-3 hover:scale-110 hover:bg-blue-50 hover:text-blue-600 active:scale-90 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-xs text-slate-400">
                Workspace / Overview
              </p>

              <p className="text-sm font-bold text-slate-800">
                Dashboard
              </p>
            </div>

          </div>

          <div className="flex items-center gap-3 md:gap-5">

            <button
              aria-label="Notifications"
              className="group relative rounded-lg p-2 text-slate-500 transition-all duration-300 hover:scale-110 hover:bg-blue-50 hover:text-blue-600 active:scale-95"
            >
              <Bell size={20} className="transition-transform duration-300 group-hover:rotate-12" />
              <span className="absolute right-1 top-1 h-2 w-2 animate-pulse rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            <div className="group hidden cursor-pointer items-center gap-3 border-l border-slate-200 pl-5 sm:flex">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                G
              </div>

              <div>
                <p className="text-sm font-bold text-slate-800">
                  MediCompare User
                </p>

                <p className="text-[11px] text-slate-400">
                  Guest Account
                </p>
              </div>

              <ChevronDown size={16} className="text-slate-400 transition-transform duration-300 group-hover:translate-y-1" />

            </div>

          </div>

        </header>

        {/* DASHBOARD BODY */}
        <div className="mx-auto max-w-[1450px] px-5 py-9 md:px-10">

          {/* WELCOME SECTION */}
          <section className="mb-9 flex flex-col justify-between gap-6 xl:flex-row xl:items-end">

            <div>

              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />

                <p className="text-[11px] font-bold tracking-[2px] text-blue-700">
                  HEALTHCARE OVERVIEW
                </p>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-[40px]">
                Welcome to{" "}
                <span className="text-blue-600">
                  MediCompare.
                </span>
              </h1>

              <p className="mt-3 text-sm text-slate-500 md:text-base">
                Compare diagnostic prices and explore affordable healthcare options.
              </p>

            </div>

            <div className="group flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">

              <MapPin size={18} className="text-blue-600 transition-transform duration-300 group-hover:-translate-y-1" />

              <span className="font-semibold">
                Dehradun, Uttarakhand
              </span>

              <ChevronDown size={15} className="text-slate-400 transition-transform group-hover:translate-y-1" />

            </div>

          </section>

          {/* QUICK ACTIONS */}
          <section className="mb-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

            {[
              {
                title: "Compare Prices",
                description: "Find affordable diagnostic options",
                icon: TrendingDown,
                color: "bg-blue-50 text-blue-600",
                path: "/compare",
              },
              {
                title: "AI Assistant",
                description: "Get intelligent price summaries",
                icon: Sparkles,
                color: "bg-purple-50 text-purple-600",
                path: "/ai-assistant",
              },
              {
                title: "Explore Services",
                description: "Browse diagnostic categories",
                icon: Activity,
                color: "bg-cyan-50 text-cyan-700",
                path: "/compare",
              },
            ].map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.path}
                  className="group flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">

                    <div className={`rounded-xl p-3 ${action.color} transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:shadow-md`}>
                      <Icon size={23} className="transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800 transition-colors group-hover:text-blue-700">
                        {action.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {action.description}
                      </p>
                    </div>

                  </div>

                  <ArrowRight
                    className="text-slate-300 transition-all duration-300 group-hover:translate-x-2 group-hover:text-blue-600"
                    size={20}
                  />
                </Link>
              );
            })}

          </section>

          {/* STATISTICS */}
          <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <p className="text-sm font-medium text-slate-500">
                        {item.title}
                      </p>

                      <h2 className="mt-4 text-3xl font-extrabold text-slate-900 transition-colors group-hover:text-blue-700">
                        {item.value}
                      </h2>

                      <p className="mt-2 text-xs text-slate-400">
                        {item.note}
                      </p>

                    </div>

                    <div className={`rounded-xl p-3 ${item.color} transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-125 group-hover:shadow-lg`}>
                      <Icon size={23} />
                    </div>

                  </div>

                </div>
              );
            })}

          </section>

          {/* AI ASSISTANT BANNER */}
          <section className="group relative mb-11 overflow-hidden rounded-[25px] bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-7 text-white shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/20 md:p-10">

            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />

            <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />

            <div className="relative z-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-center">

              <div className="max-w-2xl">

                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5">

                  <Sparkles size={15} className="animate-pulse text-cyan-300" />

                  <span className="text-[10px] font-bold tracking-widest text-blue-100">
                    AI POWERED COMPARISON
                  </span>

                </div>

                <h2 className="text-2xl font-extrabold leading-tight md:text-3xl">
                  Find affordable diagnostic options,
                  <br className="hidden md:block" />
                  with the power of AI.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100">
                  Let our AI Price Comparison Assistant summarise suitable
                  diagnostic options using available sample prices and your
                  selected location.
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-blue-100">

                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan-300" />
                    Smart price summaries
                  </span>

                  <span className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-cyan-300" />
                    Transparent information
                  </span>

                </div>

              </div>

              <Link
                to="/ai-assistant"
                className="group/btn inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-cyan-50 hover:shadow-xl active:scale-95"
              >
                <Sparkles size={18} className="transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:scale-125" />
                Explore AI Assistant
                <ArrowRight size={17} className="transition-transform duration-300 group-hover/btn:translate-x-2" />
              </Link>

            </div>

          </section>

          {/* DIAGNOSTIC SERVICES */}
          <section className="mb-11">

            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

              <div>

                <p className="mb-2 text-[10px] font-bold tracking-[2px] text-blue-600">
                  EXPLORE SERVICES
                </p>

                <h2 className="text-2xl font-extrabold text-slate-900">
                  Diagnostic Categories
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Browse diagnostic services and their sample starting prices.
                </p>

              </div>

              <Link
                to="/compare"
                className="group flex items-center gap-2 text-sm font-bold text-blue-700 transition-colors hover:text-blue-900"
              >
                View all services
                <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>

            </div>

            {/* SERVICE CARDS */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.name}
                    className="group rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                  >

                    <div className="mb-6 flex items-start justify-between">

                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.color} transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-125 group-hover:shadow-lg`}>
                        <Icon size={23} className="transition-transform duration-300 group-hover:scale-110" />
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                      />

                    </div>

                    <p className="text-[9px] font-bold tracking-[1.5px] text-slate-400">
                      {service.category}
                    </p>

                    <h3 className="mt-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                      {service.name}
                    </h3>

                    <div className="mt-5 flex items-end justify-between">

                      <div>

                        <p className="text-[11px] text-slate-400">
                          Sample starting price
                        </p>

                        <p className="mt-1 text-xl font-extrabold text-blue-700">
                          {service.price}
                        </p>

                      </div>

                      <Link
                        to="/compare"
                        className="rounded-lg px-3 py-2 text-xs font-bold text-slate-600 transition-all duration-300 hover:bg-blue-600 hover:text-white active:scale-95"
                      >
                        Compare →
                      </Link>

                    </div>

                    <p className="mt-4 border-t border-slate-100 pt-3 text-[10px] text-slate-400">
                      Demo data · Illustrative price
                    </p>

                  </div>
                );
              })}

            </div>

          </section>

          {/* INFORMATION CARDS */}
          <section className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                <Clock size={22} />
              </div>

              <div>

                <h3 className="font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                  Price transparency
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Displayed sample prices include source information and
                  last-updated details in the comparison dataset.
                </p>

              </div>

            </div>

            <div className="group flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

              <div className="rounded-xl bg-cyan-50 p-3 text-cyan-700 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                <ShieldCheck size={22} />
              </div>

              <div>

                <h3 className="font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                  Informed decisions
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Compare available information before choosing a diagnostic
                  centre. Confirm prices directly with the provider.
                </p>

              </div>

            </div>

          </section>

          {/* FOOTER NOTE */}
          <p className="pb-5 text-center text-[11px] text-slate-400">
            MediCompare · Demo prices for educational purposes only.
            Prices are illustrative, not verified live market rates.
          </p>

        </div>

      </main>

    </div>
  );
}