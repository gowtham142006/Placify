import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

function Home() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary-50/70 via-white to-slate-50 px-4 sm:px-6 lg:px-8 py-16">
      {/* Subtle background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-primary-200/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[460px] h-[460px] rounded-full bg-accent-400/15 blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 border border-primary-200/80 text-primary-700 text-xs sm:text-sm font-semibold mb-6 shadow-xs">
          <Sparkles className="w-4 h-4 text-primary-600" />
          <span>AI-Powered Placement Prediction</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.12] tracking-tight">
          Student Placement{" "}
          <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
            Prediction
          </span>
        </h1>

        {/* Concise Description */}
        <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
          Enter your academic and skill details to get an instant,
          machine-learning prediction of your placement outcome.
        </p>

        {/* Centered Primary Prediction Redirect Button */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4">
          <Link
            to="/prediction"
            className="group inline-flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-500 text-white font-bold text-lg shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary-500/30"
          >
            <span>Predict Placement</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>

          <Link
            to="/about"
            className="text-sm font-medium text-slate-500 hover:text-primary-600 transition-colors duration-200"
          >
            Learn more about the system &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
