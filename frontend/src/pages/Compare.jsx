import { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  ArrowUpDown,
  TrendingDown,
  Building2,
  Activity,
  ShieldCheck,
  Clock,
  SlidersHorizontal,
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  Home,
  LayoutDashboard,
  Sparkles,
  LogIn,
  Menu,
  X,
  RotateCcw,
  ArrowUpRight,
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";
import Footer from "../components/Footer";

// DEMO DIAGNOSTIC CENTRE DATA
const centres = [
  {
    name: "City Diagnostic Centre",
    location: "Dehradun",
    test: "Blood Test",
    price: 300,
    source: "Demo dataset",
    updated: "1 Jan 2027",
  },
  {
    name: "HealthCare Diagnostics",
    location: "Dehradun",
    test: "Blood Test",
    price: 450,
    source: "Demo dataset",
    updated: "1 Jan 2027",
  },
  {
    name: "Prime Pathology Lab",
    location: "Dehradun",
    test: "Blood Test",
    price: 350,
    source: "Demo dataset",
    updated: "1 Jan 2027",
  },
  {
    name: "City Diagnostic Centre",
    location: "Dehradun",
    test: "MRI Scan",
    price: 2500,
    source: "Demo dataset",
    updated: "1 Jan 2027",
  },
  {
    name: "HealthCare Diagnostics",
    location: "Dehradun",
    test: "MRI Scan",
    price: 3200,
    source: "Demo dataset",
    updated: "1 Jan 2027",
  },
  {
    name: "Prime Pathology Lab",
    location: "Dehradun",
    test: "X-Ray",
    price: 400,
    source: "Demo dataset",
    updated: "1 Jan 2027",
  },
];

// CUSTOM NAVBAR
function CompareNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/", icon: Home, end: true },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Compare Prices", path: "/compare", icon: Search },
    { name: "AI Assistant", path: "/ai-assistant", icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-20 items-center justify-between">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3"
          >
            <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-2.5 text-white shadow-lg shadow-blue-200 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
              <HeartPulse size={25} strokeWidth={2.3} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                Medi<span className="text-blue-600">Compare</span>
              </h1>
              <p className="text-[9px] font-bold tracking-[2px] text-slate-400">
                SMART HEALTHCARE
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-2xl border border-slate-100 bg-slate-50 p-1.5 lg:flex">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.end}
                  className={({ isActive }) =>
                    `group flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                        : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-sm"
                    }`
                  }
                >
                  <Icon size={16} className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
                  {link.name}
                </NavLink>
              );
            })}
          </nav>

          <Link
            to="/login"
            className="group hidden items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg lg:flex"
          >
            <LogIn size={17} className="transition-transform group-hover:translate-x-1" />
            Login
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl bg-blue-50 p-2.5 text-blue-700 transition-all duration-300 hover:rotate-3 hover:scale-110 hover:bg-blue-100 lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="animate-[fadeDown_0.25s_ease-out] pb-5 lg:hidden">
            <nav className="space-y-1 rounded-2xl border border-slate-100 bg-slate-50 p-3">
              {links.map((link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl p-3 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-600 hover:bg-white hover:text-blue-600"
                      }`
                    }
                  >
                    <Icon size={19} />
                    {link.name}
                  </NavLink>
                );
              })}

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-slate-900 p-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                <LogIn size={18} />
                Login / Sign Up
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// COMPARE PRICES PAGE
export default function Compare() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("low");
  const [selectedTest, setSelectedTest] = useState("All Tests");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");

  const tests = ["All Tests", ...new Set(centres.map((c) => c.test))];

  const locations = [
    "All Locations",
    ...new Set(centres.map((c) => c.location)),
  ];

  const filteredCentres = useMemo(() => {
    return centres
      .filter((centre) => {
        const matchesSearch = centre.name
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesTest =
          selectedTest === "All Tests" || centre.test === selectedTest;

        const matchesLocation =
          selectedLocation === "All Locations" ||
          centre.location === selectedLocation;

        return matchesSearch && matchesTest && matchesLocation;
      })
      .sort((a, b) =>
        sort === "low" ? a.price - b.price : b.price - a.price
      );
  }, [search, sort, selectedTest, selectedLocation]);

  const lowestPrice = filteredCentres.length
    ? Math.min(...filteredCentres.map((c) => c.price))
    : 0;

  const averagePrice = filteredCentres.length
    ? Math.round(
        filteredCentres.reduce((sum, c) => sum + c.price, 0) /
          filteredCentres.length
      )
    : 0;

  const resetFilters = () => {
    setSearch("");
    setSort("low");
    setSelectedTest("All Tests");
    setSelectedLocation("All Locations");
  };

  const summaryCards = [
    {
      title: "Lowest Available Price",
      value: `₹${lowestPrice.toLocaleString("en-IN")}`,
      icon: TrendingDown,
      color: "text-blue-600",
      background: "bg-blue-50",
    },
    {
      title: "Average Sample Price",
      value: `₹${averagePrice.toLocaleString("en-IN")}`,
      icon: Activity,
      color: "text-indigo-600",
      background: "bg-indigo-50",
    },
    {
      title: "Available Results",
      value: filteredCentres.length,
      icon: Building2,
      color: "text-sky-600",
      background: "bg-sky-50",
    },
  ];

  return (
    <>
      <CompareNavbar />

      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">

          {/* PAGE HEADING */}
          <section className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition-all hover:bg-blue-100">
              <Activity size={15} className="animate-pulse" />
              DIAGNOSTIC PRICE COMPARISON
            </div>

            <h1 className="text-3xl font-extrabold text-slate-900 md:text-5xl">
              Compare Prices.
              <span className="text-blue-600"> Choose Smarter.</span>
            </h1>

            <p className="mt-4 max-w-2xl leading-relaxed text-slate-500">
              Explore diagnostic services, compare sample prices across
              healthcare centres and discover affordable options in one place.
            </p>
          </section>

          {/* SUMMARY CARDS */}
          <section className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {summaryCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {card.title}
                      </p>

                      <h2 className="mt-2 text-3xl font-extrabold text-slate-900 transition-colors group-hover:text-blue-700">
                        {card.value}
                      </h2>
                    </div>

                    <div className={`${card.background} ${card.color} rounded-xl p-3 transition-all duration-300 group-hover:rotate-[-10deg] group-hover:scale-125`}>
                      <Icon size={24} />
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          {/* SEARCH AND FILTERS */}
          <section className="mb-9 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg md:p-7">

            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600 transition-transform duration-300 hover:rotate-12 hover:scale-110">
                <SlidersHorizontal size={20} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Find Diagnostic Services
                </h2>
                <p className="text-xs text-slate-400">
                  Search and refine your results
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

              {/* SEARCH */}
              <div className="lg:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Search Diagnostic Centre
                </label>

                <div className="group relative">
                  <Search
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-all duration-300 group-focus-within:scale-110 group-focus-within:text-blue-600"
                  />

                  <input
                    type="text"
                    placeholder="Search centre name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              </div>

              {/* TEST FILTER */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Diagnostic Test
                </label>

                <select
                  value={selectedTest}
                  onChange={(e) => setSelectedTest(e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                >
                  {tests.map((test) => (
                    <option key={test} value={test}>
                      {test}
                    </option>
                  ))}
                </select>
              </div>

              {/* SORT */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Sort By Price
                </label>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none transition-all duration-300 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                >
                  <option value="low">Lowest First</option>
                  <option value="high">Highest First</option>
                </select>
              </div>
            </div>

            {/* LOCATION AND RESET */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">

              <div className="flex items-center gap-2 text-sm text-slate-500">
                <MapPin size={17} className="text-blue-600" />

                <span>Location:</span>

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="cursor-pointer bg-transparent font-bold text-slate-800 outline-none"
                >
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={resetFilters}
                className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-800 active:scale-95"
              >
                <RotateCcw size={15} className="transition-transform duration-500 group-hover:-rotate-180" />
                Reset Filters
              </button>
            </div>
          </section>

          {/* RESULTS HEADING */}
          <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 md:text-2xl">
                Available Diagnostic Centres
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Showing {filteredCentres.length} sample results
              </p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
              <ShieldCheck size={15} />
              DEMO DATA ONLY
            </span>
          </section>

          {/* CENTRE RESULTS */}
          <section className="space-y-4">
            {filteredCentres.length > 0 ? (
              filteredCentres.map((centre, index) => (
                <div
                  key={`${centre.name}-${centre.test}`}
                  className={`group rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-6 ${
                    index === 0 && sort === "low"
                      ? "border-green-200 hover:border-green-300"
                      : "border-slate-200 hover:border-blue-200"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div className="flex gap-4">
                      <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white sm:flex">
                        <Building2 size={26} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                            {centre.name}
                          </h3>

                          {index === 0 && sort === "low" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">
                              <CheckCircle2 size={13} />
                              Lowest Price
                            </span>
                          )}
                        </div>

                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <MapPin size={15} className="text-blue-500" />
                            {centre.location}
                          </span>

                          <span className="flex items-center gap-1">
                            <Activity size={15} className="text-blue-500" />
                            {centre.test}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                          <span>Source: {centre.source}</span>

                          <span className="flex items-center gap-1">
                            <Clock size={13} />
                            Updated: {centre.updated}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-6 border-t border-slate-100 pt-4 md:justify-end md:border-t-0 md:pt-0">
                      <div className="md:text-right">
                        <p className="text-xs font-medium text-slate-500">
                          Sample Price
                        </p>

                        <p className={`mt-1 text-3xl font-extrabold transition-transform duration-300 group-hover:scale-105 ${
                          index === 0 && sort === "low"
                            ? "text-green-700"
                            : "text-blue-700"
                        }`}>
                          ₹{centre.price.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                        <ArrowUpDown size={20} />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                  <Search size={30} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-800">
                  No Centres Found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg active:scale-95"
                >
                  <RotateCcw size={16} />
                  Clear Filters
                </button>
              </div>
            )}
          </section>

          {/* AI ASSISTANT BANNER */}
          <section className="group relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-800 via-blue-700 to-indigo-600 p-7 text-white md:p-10">

            <div className="relative z-10 max-w-2xl">
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-blue-100">
                <Sparkles size={18} className="animate-pulse" />
                MEDICOMPARE AI ASSISTANT
              </div>

              <h2 className="text-2xl font-extrabold md:text-3xl">
                Need help finding an affordable option?
              </h2>

              <p className="mt-4 leading-relaxed text-blue-100">
                Let our AI Price Comparison Assistant summarise available
                sample prices and help you identify affordable diagnostic
                options.
              </p>

              <Link
                to="/ai-assistant"
                className="group/cta mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-bold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-blue-50 hover:shadow-xl active:scale-95"
              >
                Explore AI Assistant
                <ArrowRight size={18} className="transition-transform group-hover/cta:translate-x-2" />
              </Link>
            </div>

            <div className="pointer-events-none absolute -right-12 -bottom-24 h-64 w-64 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-125" />
            <div className="pointer-events-none absolute right-24 -top-20 h-44 w-44 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-125" />

            <Sparkles
              size={45}
              className="absolute right-12 top-12 text-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:scale-125"
            />
          </section>

          {/* PRICE DISCLAIMER */}
          <section className="mt-7 flex gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <ShieldCheck
              className="mt-0.5 shrink-0 text-blue-600"
              size={22}
            />

            <div>
              <h3 className="text-sm font-bold text-blue-900">
                Important Price Information
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-blue-800/80">
                All prices displayed on this page are illustrative demo data
                for the MediCompare project. They are not verified live
                hospital prices. Please confirm actual prices directly with
                the healthcare provider before making a decision.
              </p>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}