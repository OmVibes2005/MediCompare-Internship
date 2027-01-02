import { useState } from "react";

import {
  HeartPulse,
  Menu,
  X,
  Home,
  LayoutDashboard,
  Search,
  Sparkles,
  LogIn,
  ChevronRight,
} from "lucide-react";

import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: Home, end: true },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Compare Prices", path: "/compare", icon: Search },
    { name: "AI Assistant", path: "/ai-assistant", icon: Sparkles },
  ];

  const navClass = ({ isActive }) =>
    `group relative flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-blue-50 text-blue-700 shadow-sm"
        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700 hover:-translate-y-0.5"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8">

        {/* DESKTOP NAVBAR */}
        <div className="flex min-h-[82px] items-center justify-between gap-6">

          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-3 text-white shadow-lg shadow-blue-200 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-blue-300">
              <HeartPulse
                size={25}
                strokeWidth={2.4}
                className="transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-700">
                Medi<span className="text-blue-600">Compare</span>
              </h1>

              <p className="text-[9px] font-bold tracking-[2.5px] text-slate-400">
                SMART HEALTHCARE
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden flex-1 items-center justify-start gap-1 pl-6 lg:flex">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.end}
                  className={navClass}
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={17}
                        className={`transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-125 ${
                          isActive ? "text-blue-600" : ""
                        }`}
                      />

                      <span>{link.name}</span>

                      {isActive && (
                        <span className="ml-1 h-1.5 w-1.5 animate-pulse rounded-full bg-blue-600" />
                      )}

                      <span className="absolute bottom-1 left-4 right-4 h-0.5 origin-left scale-x-0 rounded-full bg-blue-500 transition-transform duration-300 group-hover:scale-x-100" />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* LOGIN BUTTON */}
          <div className="hidden shrink-0 lg:block">
            <Link
              to="/login"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:shadow-blue-300 active:scale-95"
            >
              <LogIn
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

              Login

              <ChevronRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl border border-blue-100 p-2.5 text-slate-700 transition-all duration-300 hover:rotate-3 hover:scale-110 hover:bg-blue-50 hover:text-blue-700 active:scale-90 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            <span className="block transition-transform duration-300">
              {isOpen ? (
                <X size={25} className="rotate-90" />
              ) : (
                <Menu size={25} />
              )}
            </span>
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out lg:hidden ${
            isOpen
              ? "max-h-[450px] pb-5 opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-1 rounded-2xl border border-blue-50 bg-slate-50 p-3">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.end}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "translate-x-1 bg-white text-blue-700 shadow-sm"
                        : "text-slate-600 hover:translate-x-1 hover:bg-white hover:text-blue-700"
                    }`
                  }
                >
                  <Icon
                    size={19}
                    className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-125"
                  />

                  {link.name}

                  <ChevronRight
                    size={15}
                    className="ml-auto opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              );
            })}

            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="group mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-95"
            >
              <LogIn size={18} className="transition-transform group-hover:translate-x-1" />
              Login / Sign Up
              <ChevronRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

      </div>
    </header>
  );
}