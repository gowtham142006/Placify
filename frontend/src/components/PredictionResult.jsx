import {
    CheckCircle2,
    AlertTriangle,
    TrendingUp,
    SlidersHorizontal,
    RotateCcw,
    Sparkles,
} from "lucide-react";

/**
 * Displays the prediction result returned from Spring Boot.
 *
 * Expected props.result shape:
 * {
 *   prediction: boolean,
 *   message: string,
 *   placementProbability: number, // 0.0–1.0
 *   threshold: number             // e.g. 0.55
 * }
 */
function PredictionResult({ result, onReset }) {
    if (!result) return null;

    const isPlaced = result.prediction === true;

    const hasProbability = typeof result.placementProbability === "number";
    const clampedProbability = hasProbability
        ? Math.min(Math.max(result.placementProbability, 0), 1)
        : 0;
    const probabilityPercentValue = clampedProbability * 100;
    const probabilityDisplay = hasProbability
        ? `${probabilityPercentValue.toFixed(2)}%`
        : "—";

    const hasThreshold = typeof result.threshold === "number";
    const clampedThreshold = hasThreshold
        ? Math.min(Math.max(result.threshold, 0), 1)
        : null;
    const thresholdPercentValue =
        clampedThreshold !== null
            ? Number((clampedThreshold * 100).toFixed(2))
            : null;
    const thresholdDisplay =
        thresholdPercentValue !== null ? `${thresholdPercentValue}%` : "—";

    // Circular gauge SVG geometry
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset =
        circumference - (probabilityPercentValue / 100) * circumference;

    return (
        <section
            aria-live="polite"
            className="mt-10 pt-8 border-t border-slate-100 animate-result-enter"
        >
            {/* Section Eyebrow */}
            <div className="flex items-center justify-between flex-wrap gap-2 mb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-700 text-xs font-semibold tracking-wide uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-primary-600" />
                    AI Prediction Result
                </div>
                <span className="text-xs font-medium text-slate-400">
                    Based on 14 academic &amp; skill inputs
                </span>
            </div>

            {/* A. Prediction Status Banner */}
            <div
                className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 shadow-sm transition-all duration-300 ${
                    isPlaced
                        ? "border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70"
                        : "border-amber-200/90 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/60"
                }`}
            >
                {/* Top accent bar */}
                <div
                    className={`absolute inset-x-0 top-0 h-1 ${
                        isPlaced
                            ? "bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-500"
                            : "bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500"
                    }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-center gap-5 text-center sm:text-left">
                    {/* Status Icon */}
                    <div className="flex justify-center sm:justify-start shrink-0">
                        <div
                            className={`flex items-center justify-center w-16 h-16 rounded-2xl shadow-sm ring-4 ${
                                isPlaced
                                    ? "bg-emerald-100 text-emerald-600 ring-emerald-50"
                                    : "bg-amber-100 text-amber-600 ring-amber-50"
                            }`}
                        >
                            {isPlaced ? (
                                <CheckCircle2 className="w-8 h-8" strokeWidth={2.2} />
                            ) : (
                                <AlertTriangle className="w-8 h-8" strokeWidth={2.2} />
                            )}
                        </div>
                    </div>

                    {/* Heading & Message */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-1.5">
                            <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                    isPlaced
                                        ? "bg-emerald-100/90 text-emerald-800"
                                        : "bg-amber-100/90 text-amber-800"
                                }`}
                            >
                                {isPlaced ? "Placed" : "Not Placed"}
                            </span>
                            {result.message && (
                                <span className="text-xs font-medium text-slate-500">
                                    • {result.message}
                                </span>
                            )}
                        </div>

                        <h3
                            className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                                isPlaced ? "text-emerald-950" : "text-amber-950"
                            }`}
                        >
                            {isPlaced
                                ? "Likely to be Placed"
                                : "Less Likely to be Placed"}
                        </h3>

                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                            {isPlaced
                                ? "Your profile meets or exceeds the model's placement threshold. Keep strengthening your core skills and interview readiness."
                                : "Your current profile falls below the placement threshold. Improving key technical, aptitude, or interview scores can boost your outcome."}
                        </p>
                    </div>
                </div>
            </div>

            {/* B & D. Metrics Grid (Placement Probability + Decision Threshold) */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* B. Placement Probability Card */}
                <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-primary-200/80 transition-all duration-300 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                            <div className="flex items-center gap-2.5">
                                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-50 text-primary-600">
                                    <TrendingUp className="w-4.5 h-4.5" strokeWidth={2.2} />
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">
                                        Placement Probability
                                    </h4>
                                    <p className="text-xs text-slate-400">
                                        Predicted likelihood score
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Circular Gauge + Prominent Percentage */}
                        <div className="flex items-center gap-5">
                            <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                                <svg
                                    className="w-24 h-24 -rotate-90"
                                    viewBox="0 0 88 88"
                                    aria-hidden="true"
                                >
                                    <circle
                                        cx="44"
                                        cy="44"
                                        r={radius}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        className="text-slate-100"
                                    />
                                    {hasProbability && (
                                        <circle
                                            cx="44"
                                            cy="44"
                                            r={radius}
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            strokeLinecap="round"
                                            strokeDasharray={circumference}
                                            strokeDashoffset={strokeDashoffset}
                                            className={`transition-all duration-700 ease-out ${
                                                isPlaced
                                                    ? "text-emerald-500"
                                                    : "text-amber-500"
                                            }`}
                                        />
                                    )}
                                </svg>
                                <span
                                    className={`absolute text-xs font-bold tabular-nums ${
                                        isPlaced ? "text-emerald-700" : "text-amber-700"
                                    }`}
                                >
                                    {hasProbability
                                        ? `${Math.round(probabilityPercentValue)}%`
                                        : "—"}
                                </span>
                            </div>

                            <div>
                                <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                                    {probabilityDisplay}
                                </p>
                                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                                    Model-estimated chance of receiving a campus placement offer.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Linear Progress Bar with Threshold Reference */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between text-xs font-medium text-slate-400 mb-1.5">
                            <span>0%</span>
                            {thresholdPercentValue !== null && (
                                <span className="text-primary-600 font-semibold">
                                    Threshold: {thresholdDisplay}
                                </span>
                            )}
                            <span>100%</span>
                        </div>
                        <div className="relative w-full h-2.5 rounded-full bg-slate-100 overflow-visible">
                            <div
                                className={`h-full rounded-full transition-all duration-700 ease-out ${
                                    isPlaced
                                        ? "bg-gradient-to-r from-primary-500 via-emerald-400 to-emerald-500"
                                        : "bg-gradient-to-r from-amber-400 to-orange-500"
                                }`}
                                style={{
                                    width: `${hasProbability ? probabilityPercentValue : 0}%`,
                                }}
                            />
                            {thresholdPercentValue !== null && (
                                <div
                                    title={`Decision Threshold: ${thresholdDisplay}`}
                                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-0.5 h-4 bg-primary-700 rounded-full ring-2 ring-white"
                                    style={{ left: `${thresholdPercentValue}%` }}
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* D. Decision Threshold Card */}
                <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-primary-200/80 transition-all duration-300 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                            <div className="flex items-center gap-2.5">
                                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-violet-50 text-accent-600">
                                    <SlidersHorizontal className="w-4.5 h-4.5" strokeWidth={2.2} />
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-800">
                                        Decision Threshold
                                    </h4>
                                    <p className="text-xs text-slate-400">
                                        Classification cutoff rule
                                    </p>
                                </div>
                            </div>
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs font-semibold">
                                Cutoff
                            </span>
                        </div>

                        <div className="flex items-baseline gap-3">
                            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight tabular-nums">
                                {thresholdDisplay}
                            </p>
                            <span className="text-xs font-semibold text-primary-600 bg-primary-50/80 px-2 py-0.5 rounded-md">
                                Minimum for Placed
                            </span>
                        </div>

                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                            A probability at or above this threshold is classified as Placed.
                        </p>
                    </div>

                    {/* Distinct Zone Visual Indicator */}
                    <div className="mt-6">
                        <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                            <span className="text-slate-400">
                                &lt; {thresholdDisplay} Not Placed
                            </span>
                            <span className="text-primary-600 font-semibold">
                                &ge; {thresholdDisplay} Placed
                            </span>
                        </div>
                        <div className="relative w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                            <div
                                className="h-full bg-slate-200/90"
                                style={{
                                    width: `${thresholdPercentValue ?? 50}%`,
                                }}
                            />
                            <div className="h-full flex-1 bg-gradient-to-r from-primary-500 to-accent-500" />
                            {thresholdPercentValue !== null && (
                                <div
                                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow"
                                    style={{ left: `${thresholdPercentValue}%` }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* E. Predict Again Button */}
            {onReset && (
                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={onReset}
                        className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm shadow-sm hover:border-primary-300 hover:bg-primary-50/60 hover:text-primary-700 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-primary-500/20 cursor-pointer"
                    >
                        <RotateCcw
                            className="w-4 h-4 text-slate-500 group-hover:text-primary-600 group-hover:-rotate-45 transition-all duration-300"
                            strokeWidth={2.2}
                        />
                        Predict Again
                    </button>
                </div>
            )}
        </section>
    );
}

export default PredictionResult;
