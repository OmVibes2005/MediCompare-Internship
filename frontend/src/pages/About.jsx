import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-20 min-h-96">
        <h1 className="text-4xl font-bold text-gray-900">About MediCompare</h1>
        <p className="text-gray-600 mt-4">
          MediCompare helps users explore and compare sample diagnostic service prices across healthcare centres.
        </p>
      </main>
      <Footer />
    </>
  );
}