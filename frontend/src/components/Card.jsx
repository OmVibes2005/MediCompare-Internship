import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Card({
  title,
  description,
  price,
  label,
  link = "/compare",
}) {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-teal-200 hover:-translate-y-1 transition-all duration-300">

      <span className="inline-block text-xs font-bold tracking-wider text-teal-700 bg-teal-50 px-3 py-1.5 rounded-full">
        {label}
      </span>

      <h3 className="text-xl font-bold text-gray-900 mt-5 mb-2">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-6 min-h-12">
        {description}
      </p>

      {price && (
        <p className="text-2xl font-bold text-teal-700 mt-5">
          {price}
        </p>
      )}

      <div className="border-t border-gray-100 mt-5 pt-4">
        <Link
          to={link}
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition"
        >
          View Details
          <ArrowRight
            size={17}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>

    </div>
  );
}