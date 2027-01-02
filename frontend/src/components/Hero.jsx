import { ArrowRight, Search, HeartPulse } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-teal-50 py-16 md:py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">

        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-teal-700 text-sm font-semibold mb-6 animate-fade-up">
          <HeartPulse size={17} />
          SMART HEALTHCARE PRICE COMPARISON
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6 animate-fade-up">
          Compare Healthcare Prices.
          <br />
          <span className="text-teal-600">
            Make Smarter Choices.
          </span>
        </h1>

        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto mb-8 animate-fade-up">
          Explore diagnostic services and compare sample prices across
          healthcare centres to make informed choices.
        </p>

        <a
          href="#services"
          className="inline-flex items-center gap-2 bg-teal-600 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:bg-teal-700 hover:shadow-lg hover:-translate-y-1"
        >
          <Search size={18} />
          Explore Services
          <ArrowRight size={18} />
        </a>

        <div className="mt-12 flex justify-center animate-float">
          <div className="bg-white shadow-md border border-teal-100 rounded-2xl px-8 py-5">
            <p className="text-gray-500 text-sm">
              Compare. Save. Choose Better.
            </p>

            <p className="text-teal-600 font-bold text-xl mt-1">
              Healthcare Made Smarter
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}