import { HeartPulse, Mail, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16 px-6 pt-12 pb-6">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-700">

          {/* BRAND */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-teal-600 p-2 rounded-lg text-white">
                <HeartPulse size={22} />
              </div>

              <h2 className="text-xl font-bold text-white">
                Medi<span className="text-teal-400">Compare</span>
              </h2>
            </Link>

            <p className="text-sm text-slate-400 leading-6 max-w-sm">
              Making diagnostic price comparison simpler.
              Explore available healthcare service prices
              and make informed choices.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <Link to="/" className="hover:text-teal-400 transition">
                Home
              </Link>

              <Link to="/dashboard" className="hover:text-teal-400 transition">
                Dashboard
              </Link>

              <Link to="/compare" className="hover:text-teal-400 transition">
                Compare Prices
              </Link>

              <Link to="/ai-assistant" className="hover:text-teal-400 transition">
                AI Assistant
              </Link>
            </div>
          </div>

          {/* PROJECT INFORMATION */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Project Information
            </h3>

            <p className="text-sm text-slate-400 leading-6">
              MediCompare is an educational project designed
              to demonstrate diagnostic service price comparison
              and AI-powered price summaries.
            </p>

            <div className="flex items-center gap-2 mt-4 text-sm text-teal-400">
              <Mail size={16} />
              <span>Healthcare price transparency</span>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6">

          <p className="text-xs text-slate-500 text-center">
            © 2027 MediCompare. All rights reserved.
          </p>

          <a
            href="#"
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-teal-400 transition"
          >
            Back to top
            <ArrowUp size={15} />
          </a>

        </div>

        <p className="text-center text-[11px] text-slate-500 mt-5">
          Demonstration prices only. Verify actual prices with healthcare providers.
        </p>

      </div>
    </footer>
  );
}