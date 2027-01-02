import { useMemo, useState } from "react";

import {
  Sparkles,
  MapPin,
  Activity,
  Search,
  ArrowRight,
  TrendingDown,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Bot,
  Lightbulb,
  RotateCcw,
  FlaskConical,
  Scan,
  Microscope,
  Clock,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const diagnosticData = [
  { id: 1, centre: "City Diagnostic Centre", test: "Blood Test", location: "Dehradun", price: 300 },
  { id: 2, centre: "Prime Pathology Lab", test: "Blood Test", location: "Dehradun", price: 350 },
  { id: 3, centre: "HealthCare Diagnostics", test: "Blood Test", location: "Dehradun", price: 450 },
  { id: 4, centre: "City Diagnostic Centre", test: "MRI Scan", location: "Dehradun", price: 2500 },
  { id: 5, centre: "HealthCare Diagnostics", test: "MRI Scan", location: "Dehradun", price: 3200 },
  { id: 6, centre: "Prime Pathology Lab", test: "X-Ray", location: "Dehradun", price: 400 },
  { id: 7, centre: "City Diagnostic Centre", test: "CT Scan", location: "Dehradun", price: 1800 },
  { id: 8, centre: "Prime Pathology Lab", test: "Ultrasound", location: "Dehradun", price: 800 },
];

const features = [
  {
    title: "Smart Price Comparison",
    description: "Compare available sample prices across diagnostic centres.",
    icon: TrendingDown,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "AI-Powered Summary",
    description: "Get easy-to-understand summaries of available options.",
    icon: Sparkles,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Transparent Information",
    description: "View sample prices and understand their demo-data status.",
    icon: ShieldCheck,
    color: "bg-cyan-50 text-cyan-700",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose a Test",
    description: "Select the diagnostic service and your preferred location.",
    icon: Activity,
  },
  {
    number: "02",
    title: "Compare Prices",
    description: "Available sample prices are arranged for easy comparison.",
    icon: Search,
  },
  {
    number: "03",
    title: "Get a Summary",
    description: "Review the lowest listed price and comparison summary.",
    icon: Lightbulb,
  },
];

export default function AIRecommendations() {
  const [selectedTest, setSelectedTest] = useState("Blood Test");
  const [selectedLocation, setSelectedLocation] = useState("Dehradun");
  const [showResults, setShowResults] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const results = useMemo(() => {
    return diagnosticData
      .filter(
        (item) =>
          item.test === selectedTest &&
          item.location === selectedLocation
      )
      .sort((a, b) => a.price - b.price);
  }, [selectedTest, selectedLocation]);

  const cheapest = results.length > 0 ? results[0] : null;

  const averagePrice =
    results.length > 0
      ? Math.round(
          results.reduce((sum, item) => sum + item.price, 0) /
            results.length
        )
      : 0;

  const savings =
    results.length > 1
      ? results[results.length - 1].price - results[0].price
      : 0;

  const handleGenerate = () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setShowResults(false);

    setTimeout(() => {
      setShowResults(true);
      setIsGenerating(false);
    }, 900);
  };

  const handleReset = () => {
    setSelectedTest("Blood Test");
    setSelectedLocation("Dehradun");
    setShowResults(false);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="group relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 px-6 py-20 text-white md:py-24">

        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border-[45px] border-white/5 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />

        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 lg:flex-row">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
              <Sparkles size={17} className="animate-pulse text-cyan-300" />
              Intelligent Healthcare Assistance
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              AI-Powered Price
              <span className="block text-cyan-300">
                Comparison Assistant
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
              Compare diagnostic service prices and discover affordable
              options. Let MediCompare help you understand your available
              choices through intelligent price summaries.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#ai-search"
                className="group/btn inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-cyan-50 hover:shadow-2xl active:scale-95"
              >
                <Sparkles size={19} className="transition-transform group-hover/btn:rotate-12 group-hover/btn:scale-125" />
                Get AI Recommendations
                <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-2" />
              </a>

            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-blue-100">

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

          {/* HERO VISUAL */}
          <div className="relative hidden w-full max-w-sm lg:block">

            <div className="animate-[float_4s_ease-in-out_infinite] rounded-3xl border border-white/20 bg-white/10 p-7 shadow-2xl backdrop-blur-xl">

              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg transition-transform duration-300 hover:rotate-12 hover:scale-110">
                  <Bot size={27} />
                </div>

                <span className="rounded-full bg-green-400/20 px-3 py-1 text-xs font-bold text-green-200">
                  Ready to assist
                </span>
              </div>

              <p className="text-sm font-medium text-blue-100">
                Your smarter healthcare companion
              </p>

              <h3 className="mt-2 text-2xl font-extrabold">
                Compare smarter.
                <br />
                Save better.
              </h3>

              <div className="mt-7 space-y-3">

                <div className="flex items-center justify-between rounded-xl bg-white/10 p-4 transition-all duration-300 hover:translate-x-1 hover:bg-white/20">
                  <span className="text-sm">Blood Test</span>
                  <span className="font-bold text-cyan-300">₹300</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-white/10 p-4 transition-all duration-300 hover:translate-x-1 hover:bg-white/20">
                  <span className="text-sm">MRI Scan</span>
                  <span className="font-bold text-cyan-300">₹2,500</span>
                </div>

              </div>

              <p className="mt-4 text-center text-[10px] text-blue-200">
                Illustrative demo prices
              </p>

            </div>

          </div>

        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-14">

        {/* FEATURES */}
        <section className="mb-16 grid gap-6 md:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >

                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:shadow-md`}>
                  <Icon size={26} />
                </div>

                <h3 className="font-bold text-slate-800 transition-colors group-hover:text-blue-700">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </section>

        {/* AI SELECTION SECTION */}
        <section
          id="ai-search"
          className="scroll-mt-28 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg md:p-10"
        >

          <div className="mb-9">

            <div className="mb-4 flex items-center gap-3">

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-all duration-300 hover:rotate-12 hover:scale-110">
                <Bot size={24} />
              </div>

              <div>
                <p className="text-sm font-bold text-blue-600">
                  AI Recommendation Engine
                </p>
                <p className="text-xs text-slate-400">
                  Intelligent price comparison
                </p>
              </div>

            </div>

            <h2 className="text-2xl font-extrabold text-slate-800 md:text-3xl">
              Find the Right Diagnostic Option
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Select a diagnostic service and location to generate a
              comparison summary.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {/* TEST SELECTOR */}
            <div>

              <label className="mb-3 block text-sm font-bold text-slate-700">
                Select Diagnostic Test
              </label>

              <div className="group relative">

                <Activity
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500 transition-transform duration-300 group-hover:scale-125"
                  size={20}
                />

                <select
                  value={selectedTest}
                  onChange={(e) => {
                    setSelectedTest(e.target.value);
                    setShowResults(false);
                  }}
                  className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-12 py-4 text-sm font-medium text-slate-700 outline-none transition-all duration-300 hover:border-blue-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                >
                  <option>Blood Test</option>
                  <option>MRI Scan</option>
                  <option>X-Ray</option>
                  <option>CT Scan</option>
                  <option>Ultrasound</option>
                </select>

              </div>

            </div>

            {/* LOCATION SELECTOR */}
            <div>

              <label className="mb-3 block text-sm font-bold text-slate-700">
                Select Location
              </label>

              <div className="group relative">

                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500 transition-transform duration-300 group-hover:-translate-y-2"
                  size={20}
                />

                <select
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value);
                    setShowResults(false);
                  }}
                  className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-12 py-4 text-sm font-medium text-slate-700 outline-none transition-all duration-300 hover:border-blue-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                >
                  <option>Dehradun</option>
                </select>

              </div>

            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-blue-300 active:scale-95 disabled:cursor-wait disabled:opacity-70"
            >

              {isGenerating ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Generating Summary...
                </>
              ) : (
                <>
                  <Sparkles size={19} className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
                  Generate AI Summary
                  <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-2" />
                </>
              )}

            </button>

            <button
              onClick={handleReset}
              disabled={isGenerating}
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-4 font-semibold text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 active:scale-95 disabled:opacity-50"
            >
              <RotateCcw size={17} className="transition-transform duration-500 group-hover:-rotate-180" />
              Reset
            </button>

          </div>

        </section>

        {/* RESULTS */}
        {showResults && (

          <section className="mt-10 animate-[fadeUp_0.6s_ease-out] space-y-6">

            {cheapest ? (
              <>

                {/* AI SUMMARY */}
                <div className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-7 md:p-9">

                  <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-200/30 blur-3xl transition-transform duration-700 group-hover:scale-150" />

                  <div className="relative flex items-start gap-5">

                    <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-4 text-white shadow-lg transition-all duration-300 hover:rotate-6 hover:scale-110">
                      <Sparkles size={26} />
                    </div>

                    <div className="flex-1">

                      <p className="text-sm font-bold text-blue-700">
                        MediCompare AI Summary
                      </p>

                      <h2 className="mt-2 text-xl font-extrabold text-slate-800 md:text-2xl">
                        Your Price Comparison is Ready!
                      </h2>

                      <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
                        For <strong>{selectedTest}</strong> in{" "}
                        <strong>{selectedLocation}</strong>,{" "}
                        <strong>{cheapest.centre}</strong> has the lowest
                        listed sample price of{" "}
                        <strong className="text-green-700">
                          ₹{cheapest.price.toLocaleString("en-IN")}
                        </strong>
                        . The average price across available centres is{" "}
                        <strong>
                          ₹{averagePrice.toLocaleString("en-IN")}
                        </strong>
                        .
                        {savings > 0 &&
                          ` The difference between the lowest and highest listed price is ₹${savings.toLocaleString("en-IN")}.`}
                      </p>

                      <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                        <CheckCircle2 size={15} />
                        Lowest listed sample price identified
                      </div>

                    </div>

                  </div>

                </div>

                {/* STATISTICS */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {[
                    {
                      label: "Lowest Sample Price",
                      value: cheapest.price,
                      note: cheapest.centre,
                      color: "text-green-600",
                      icon: TrendingDown,
                    },
                    {
                      label: "Average Sample Price",
                      value: averagePrice,
                      note: `Across ${results.length} available records`,
                      color: "text-blue-600",
                      icon: Activity,
                    },
                    {
                      label: "Potential Price Difference",
                      value: savings,
                      note: "Lowest to highest listed price",
                      color: "text-purple-600",
                      icon: Building2,
                    },
                  ].map((stat) => {
                    const Icon = stat.icon;

                    return (
                      <div
                        key={stat.label}
                        className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                      >

                        <div className="flex items-center justify-between">

                          <p className="text-sm font-medium text-slate-500">
                            {stat.label}
                          </p>

                          <Icon
                            size={20}
                            className="text-blue-500 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
                          />

                        </div>

                        <h3 className={`mt-4 text-3xl font-extrabold ${stat.color}`}>
                          ₹{stat.value.toLocaleString("en-IN")}
                        </h3>

                        <p className="mt-2 text-xs text-slate-400">
                          {stat.note}
                        </p>

                      </div>
                    );
                  })}

                </div>

                {/* RECOMMENDATIONS */}
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">

                  <div className="mb-7">

                    <p className="mb-2 text-xs font-bold tracking-widest text-blue-600">
                      PRICE BREAKDOWN
                    </p>

                    <h2 className="text-xl font-extrabold text-slate-800">
                      Recommended Diagnostic Centres
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Available sample prices arranged from lowest to highest.
                    </p>

                  </div>

                  <div className="space-y-4">

                    {results.map((item, index) => (

                      <div
                        key={item.id}
                        className={`group flex flex-col justify-between gap-5 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center ${
                          index === 0
                            ? "border-green-200 bg-green-50/50 hover:border-green-300"
                            : "border-slate-100 bg-white hover:border-blue-200"
                        }`}
                      >

                        <div className="flex items-center gap-4">

                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 ${
                              index === 0
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-50 text-blue-600"
                            }`}
                          >
                            {index === 0 ? (
                              <CheckCircle2 size={23} />
                            ) : (
                              <Building2 size={23} />
                            )}
                          </div>

                          <div>

                            <div className="flex flex-wrap items-center gap-2">

                              <h3 className="font-bold text-slate-800">
                                {item.centre}
                              </h3>

                              {index === 0 && (
                                <span className="rounded-full bg-green-100 px-3 py-1 text-[10px] font-bold text-green-700">
                                  LOWEST PRICE
                                </span>
                              )}

                            </div>

                            <p className="mt-1 text-sm text-slate-500">
                              {item.test} · {item.location}
                            </p>

                          </div>

                        </div>

                        <div className="sm:text-right">

                          <p className="text-xs text-slate-400">
                            Sample Price
                          </p>

                          <p className={`mt-1 text-2xl font-extrabold ${
                            index === 0 ? "text-green-700" : "text-slate-800"
                          }`}>
                            ₹{item.price.toLocaleString("en-IN")}
                          </p>

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              </>
            ) : (

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">

                <Search className="mx-auto text-amber-600" size={32} />

                <h3 className="mt-4 font-bold text-slate-800">
                  No matching records found
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  There are currently no sample prices for this selection.
                </p>

              </div>

            )}

          </section>

        )}

        {/* HOW IT WORKS */}
        <section className="mt-20">

          <div className="mb-9 text-center">

            <p className="text-xs font-bold uppercase tracking-[2px] text-blue-600">
              Simple Process
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-slate-800 md:text-3xl">
              How MediCompare AI Works
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-4xl font-extrabold text-blue-100 transition-colors duration-300 group-hover:text-blue-200">
                      {step.number}
                    </span>

                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icon size={23} />
                    </div>

                  </div>

                  <h3 className="mt-6 font-bold text-slate-800 transition-colors group-hover:text-blue-700">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>

        </section>

        {/* DISCLAIMER */}
        <div className="mt-14 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">

          <ShieldCheck
            size={23}
            className="mt-0.5 shrink-0 text-amber-600"
          />

          <div>

            <h3 className="font-bold text-amber-800">
              Demo Data & Information Disclaimer
            </h3>

            <p className="mt-2 text-sm leading-7 text-amber-700">
              This version uses sample diagnostic prices for demonstration.
              Recommendations are calculated from the available price records
              and are not live hospital quotations. Confirm prices directly
              with the diagnostic centre. MediCompare does not provide
              medical diagnosis or treatment advice.
            </p>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}