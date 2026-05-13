"use client";

import { FormEvent, useMemo, useState } from "react";

type Scheme = {
  name: string;
  description: string;
  minAge: number;
  maxAge: number;
  maxIncome: number;
  requiredDocuments: string[];
};

const INCOME_RANGES = [
  { value: "", label: "Select income range", maxIncome: 0 },
  { value: "under-2-lakh", label: "Under Rs. 2 Lakh", maxIncome: 200000 },
  { value: "2-5-lakh", label: "Rs. 2 Lakh - Rs. 5 Lakh", maxIncome: 500000 },
  {
    value: "5-10-lakh",
    label: "Rs. 5 Lakh - Rs. 10 Lakh",
    maxIncome: 1000000,
  },
  { value: "above-10-lakh", label: "Above Rs. 10 Lakh", maxIncome: Infinity },
];

const DUMMY_SCHEMES: Scheme[] = [
  {
    name: "National Startup Grant",
    description: "Funding support for young entrepreneurs starting new ventures.",
    minAge: 21,
    maxAge: 40,
    maxIncome: 1000000,
    requiredDocuments: [
      "Identity Proof (Aadhaar / Voter ID)",
      "Income Certificate",
      "Business Proposal Summary",
      "Bank Account Details",
    ],
  },
  {
    name: "Student Laptop Subsidy",
    description: "Financial support for students to buy a laptop for studies.",
    minAge: 16,
    maxAge: 28,
    maxIncome: 500000,
    requiredDocuments: [
      "Student ID Card",
      "Identity Proof",
      "Income Certificate",
      "Recent Admission or Enrollment Proof",
    ],
  },
  {
    name: "Senior Citizen Pension",
    description: "Monthly pension support for elderly citizens with limited income.",
    minAge: 60,
    maxAge: 120,
    maxIncome: 500000,
    requiredDocuments: [
      "Age Proof",
      "Identity Proof",
      "Income Certificate",
      "Residence Proof",
    ],
  },
  {
    name: "Skill Development Stipend",
    description: "Stipend for individuals enrolling in government skill programs.",
    minAge: 18,
    maxAge: 35,
    maxIncome: 200000,
    requiredDocuments: [
      "Identity Proof",
      "Income Certificate",
      "Skill Program Enrollment Letter",
      "Bank Account Details",
    ],
  },
  {
    name: "Women Entrepreneurship Support",
    description: "Seed support for women-led small businesses and self-employment.",
    minAge: 21,
    maxAge: 50,
    maxIncome: 1000000,
    requiredDocuments: [
      "Identity Proof",
      "Income Certificate",
      "Business Activity Proof",
      "Residence Proof",
    ],
  },
];

export default function Home() {
  const [age, setAge] = useState("");
  const [incomeRange, setIncomeRange] = useState("");
  const [stateName, setStateName] = useState("");
  const [occupation, setOccupation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [eligibleSchemes, setEligibleSchemes] = useState<Scheme[]>([]);
  const [expandedSchemeName, setExpandedSchemeName] = useState<string | null>(null);

  const selectedMaxIncome = useMemo(() => {
    const selectedRange = INCOME_RANGES.find((range) => range.value === incomeRange);
    return selectedRange?.maxIncome ?? 0;
  }, [incomeRange]);
  const selectedIncomeLabel = useMemo(() => {
    const selectedRange = INCOME_RANGES.find((range) => range.value === incomeRange);
    return selectedRange?.label ?? "";
  }, [incomeRange]);

  const formatIncomeLimit = (maxIncome: number) => {
    if (maxIncome === Infinity) {
      return "no specific income ceiling";
    }

    if (maxIncome === 200000) {
      return "₹2L";
    }

    if (maxIncome === 500000) {
      return "₹5L";
    }

    if (maxIncome === 1000000) {
      return "₹10L";
    }

    return `₹${maxIncome.toLocaleString("en-IN")}`;
  };

  const buildAiInsight = (scheme: Scheme) =>
    `Matched because your age (${age}) fits ${scheme.minAge}-${scheme.maxAge}, and your selected income range (${selectedIncomeLabel}) is within the ${formatIncomeLimit(scheme.maxIncome)} limit.`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const numericAge = Number(age);
    if (!numericAge || !incomeRange) {
      return;
    }

    setIsLoading(true);

    window.setTimeout(() => {
      const matches = DUMMY_SCHEMES.filter(
        (scheme) =>
          numericAge >= scheme.minAge &&
          numericAge <= scheme.maxAge &&
          selectedMaxIncome <= scheme.maxIncome,
      );

      setEligibleSchemes(matches);
      setHasSubmitted(true);
      setIsLoading(false);
      setExpandedSchemeName(null);
    }, 2000);
  };

  const handleSearchAgain = () => {
    setHasSubmitted(false);
    setEligibleSchemes([]);
    setExpandedSchemeName(null);
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-sky-200">
          Scheme AI • Government Scheme Matching
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
              Find government schemes you actually qualify for.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Scheme AI uses your profile details and smart matching to help you
              discover relevant government benefits in minutes, without
              confusion.
            </p>
            <a
              href="#onboarding"
              className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Get Started
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-sky-500/10">
            <h2 className="text-lg font-semibold">How it works</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-200">
              <p>1. Enter your basic profile details.</p>
              <p>2. Let Scheme AI identify schemes that fit your profile.</p>
              <p>3. View personalized recommendations clearly.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="onboarding" className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl sm:p-8">
          {!hasSubmitted ? (
            <>
              <h2 className="text-2xl font-semibold">Quick Onboarding</h2>
              <p className="mt-2 text-sm text-slate-300">
                Fill these details so we can match you with suitable schemes.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-slate-200">Age</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 32"
                    value={age}
                    onChange={(event) => setAge(event.target.value)}
                    className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
                    required
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-slate-200">Income Range</span>
                  <select
                    value={incomeRange}
                    onChange={(event) => setIncomeRange(event.target.value)}
                    className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400"
                    required
                  >
                    {INCOME_RANGES.map((range) => (
                      <option key={range.value || "empty"} value={range.value}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-slate-200">State</span>
                  <input
                    type="text"
                    placeholder="e.g. Maharashtra"
                    value={stateName}
                    onChange={(event) => setStateName(event.target.value)}
                    className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
                    required
                  />
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-slate-200">Occupation</span>
                  <input
                    type="text"
                    placeholder="e.g. Student"
                    value={occupation}
                    onChange={(event) => setOccupation(event.target.value)}
                    className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="sm:col-span-2 mt-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  {isLoading ? "Scanning schemes for you..." : "Submit"}
                </button>
              </form>
            </>
          ) : (
            <div>
              <h2 className="text-2xl font-semibold">Your Eligible Schemes</h2>
              <p className="mt-2 text-sm text-slate-300">
                Based on your age and income details, these are your matches.
              </p>

              {eligibleSchemes.length > 0 ? (
                <div className="mt-6 grid gap-4">
                  {eligibleSchemes.map((scheme) => (
                    <article
                      key={scheme.name}
                      className="rounded-xl border border-white/10 bg-slate-950 p-4"
                    >
                      <h3 className="text-base font-semibold text-sky-300">{scheme.name}</h3>
                      <p className="mt-1 text-sm text-slate-300">{scheme.description}</p>
                      <div className="mt-3 inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                        AI Insight
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{buildAiInsight(scheme)}</p>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSchemeName((current) =>
                            current === scheme.name ? null : scheme.name,
                          )
                        }
                        className="mt-4 rounded-lg border border-sky-400/50 bg-sky-500/10 px-3 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500/20"
                      >
                        {expandedSchemeName === scheme.name
                          ? "Hide Requirements"
                          : "View Requirements"}
                      </button>

                      {expandedSchemeName === scheme.name ? (
                        <div className="mt-4 rounded-lg border border-white/10 bg-slate-900/70 p-3">
                          <p className="text-sm font-medium text-slate-100">
                            Recommended documents for this scheme:
                          </p>
                          <ul className="mt-2 space-y-1 text-sm text-slate-300">
                            {scheme.requiredDocuments.map((document) => (
                              <li key={document}>• {document}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-xl border border-white/10 bg-slate-950 p-4 text-sm text-slate-300">
                  No schemes matched your current age and income combination. Please
                  search again with updated details, and we will guide you further.
                </p>
              )}

              <button
                type="button"
                onClick={handleSearchAgain}
                className="mt-6 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                Search Again
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
