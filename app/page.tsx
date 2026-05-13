"use client";

import { FormEvent, useMemo, useState } from "react";

type Language = "en" | "hi";

type Scheme = {
  name: { en: string; hi: string };
  description: string;
  minAge: number;
  maxAge: number;
  maxIncome: number;
  daysRemaining: number;
  availableStates: string[];
  occupations: string[];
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
    name: { en: "National Startup Grant", hi: "राष्ट्रीय स्टार्टअप अनुदान" },
    description: "Funding support for young entrepreneurs starting new ventures.",
    minAge: 21,
    maxAge: 40,
    maxIncome: 1000000,
    daysRemaining: 22,
    availableStates: ["All India"],
    occupations: ["Entrepreneur", "Self-Employed", "Any"],
    requiredDocuments: [
      "Identity Proof (Aadhaar / Voter ID)",
      "Income Certificate",
      "Business Proposal Summary",
      "Bank Account Details",
    ],
  },
  {
    name: { en: "Student Laptop Subsidy", hi: "छात्र लैपटॉप सब्सिडी" },
    description: "Financial support for students to buy a laptop for studies.",
    minAge: 16,
    maxAge: 28,
    maxIncome: 500000,
    daysRemaining: 8,
    availableStates: ["All India"],
    occupations: ["Student"],
    requiredDocuments: [
      "Student ID Card",
      "Identity Proof",
      "Income Certificate",
      "Recent Admission or Enrollment Proof",
    ],
  },
  {
    name: { en: "Senior Citizen Pension", hi: "वरिष्ठ नागरिक पेंशन" },
    description: "Monthly pension support for elderly citizens with limited income.",
    minAge: 60,
    maxAge: 120,
    maxIncome: 500000,
    daysRemaining: 2,
    availableStates: ["All India"],
    occupations: ["Retired", "Any"],
    requiredDocuments: [
      "Age Proof",
      "Identity Proof",
      "Income Certificate",
      "Residence Proof",
    ],
  },
  {
    name: { en: "Skill Development Stipend", hi: "कौशल विकास वजीफा" },
    description: "Stipend for individuals enrolling in government skill programs.",
    minAge: 18,
    maxAge: 35,
    maxIncome: 200000,
    daysRemaining: 14,
    availableStates: ["Maharashtra", "Karnataka", "All India"],
    occupations: ["Student", "Job Seeker", "Any"],
    requiredDocuments: [
      "Identity Proof",
      "Income Certificate",
      "Skill Program Enrollment Letter",
      "Bank Account Details",
    ],
  },
  {
    name: { en: "Women Entrepreneurship Support", hi: "महिला उद्यमिता सहायता" },
    description: "Seed support for women-led small businesses and self-employment.",
    minAge: 21,
    maxAge: 50,
    maxIncome: 1000000,
    daysRemaining: 6,
    availableStates: ["Maharashtra", "Gujarat", "All India"],
    occupations: ["Entrepreneur", "Self-Employed", "Any"],
    requiredDocuments: [
      "Identity Proof",
      "Income Certificate",
      "Business Activity Proof",
      "Residence Proof",
    ],
  },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [age, setAge] = useState("");
  const [incomeRange, setIncomeRange] = useState("");
  const [stateName, setStateName] = useState("");
  const [occupation, setOccupation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [eligibleSchemes, setEligibleSchemes] = useState<Scheme[]>([]);
  const [expandedSchemeName, setExpandedSchemeName] = useState<string | null>(null);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [verifyingSchemeName, setVerifyingSchemeName] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isVerificationDone, setIsVerificationDone] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);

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

  const normalizedOccupation = occupation.trim();
  const normalizedState = stateName.trim();
  const profileRole = useMemo(() => {
    const occupationValue = occupation.trim().toLowerCase();
    if (
      occupationValue.includes("entrepreneur") ||
      occupationValue.includes("business") ||
      occupationValue.includes("self")
    ) {
      return language === "hi" ? "व्यवसाय मालिक" : "Business Owner";
    }

    return language === "hi" ? "छात्र" : "Student";
  }, [occupation, language]);
  const suggestedScheme = useMemo(() => {
    const occupationValue = occupation.trim().toLowerCase();
    const isBusinessOwner =
      occupationValue.includes("entrepreneur") ||
      occupationValue.includes("business") ||
      occupationValue.includes("self");

    if (isBusinessOwner) {
      return language === "hi" ? "राष्ट्रीय स्टार्टअप अनुदान" : "National Startup Grant";
    }

    return language === "hi" ? "छात्र लैपटॉप सब्सिडी" : "Student Laptop Subsidy";
  }, [occupation, language]);

  const buildAiInsight = (scheme: Scheme) =>
    language === "hi"
      ? `मैच हुआ क्योंकि आप ${normalizedState || "आपके राज्य"} में ${normalizedOccupation || "आपके पेशे"} से जुड़े हैं, आपकी आयु (${age}) ${scheme.minAge}-${scheme.maxAge} के बीच है, और आपकी चुनी हुई आय सीमा (${selectedIncomeLabel}) ${formatIncomeLimit(scheme.maxIncome)} की सीमा के भीतर है।`
      : `Matched because you are a ${normalizedOccupation || "profiled citizen"} in ${normalizedState || "your state"}, your age (${age}) fits ${scheme.minAge}-${scheme.maxAge}, and your selected income range (${selectedIncomeLabel}) is within the ${formatIncomeLimit(scheme.maxIncome)} limit.`;

  const copy = {
    en: {
      heroTitle: "Find government schemes you actually qualify for.",
      heroDescription:
        "Scheme AI uses your profile details and smart matching to help you discover relevant government benefits in minutes, without confusion.",
      getStarted: "Get Started",
      howItWorks: "How it works",
      statusBar:
        "Agent Status: Scanning MyGov, National Scholarship Portal, and 4 other sources for updates...",
      step1: "1. Enter your basic profile details.",
      step2: "2. Let Scheme AI identify schemes that fit your profile.",
      step3: "3. View personalized recommendations clearly.",
      onboardingTitle: "Quick Onboarding",
      onboardingSubtitle:
        "Fill these details so we can match you with suitable schemes.",
      age: "Age",
      income: "Income Range",
      state: "State",
      occupation: "Occupation",
      submit: "Submit",
      scanning: "Scanning schemes for you...",
      resultTitle: "Your Eligible Schemes",
      resultSubtitle:
        "Based on your age and income details, these are your matches.",
      aiInsight: "AI Insight",
      noMatch:
        "No schemes matched your current age and income combination. Please search again with updated details, and we will guide you further.",
      searchAgain: "Search Again",
      viewRequirements: "View Requirements",
      hideRequirements: "Hide Requirements",
      verifyWithId: "Verify with ID",
      docsTitle: "Recommended documents for this scheme:",
      endsIn: "Ends in",
      verifyModalTitle: "Upload your ID for AI Verification",
      verifyModalHint:
        "Upload a document to let Scheme AI securely verify your identity details.",
      extracting: "AI Extracting Details...",
      success:
        "Verification Successful: Identity and Age confirmed via [Aadhaar Redacted].",
      notifyMe: "Notify Me",
      notifySuccess:
        "Agent Activated: We will alert you via WhatsApp 48 hours before this deadline.",
      close: "Close",
      assistantTitle: "AI Assistant",
      assistantPrompt:
        "Hello! I noticed you are a {role} from {state}. Would you like me to help you draft the application for the {scheme}?",
    },
    hi: {
      heroTitle: "वे सरकारी योजनाएँ खोजें जिनके लिए आप वास्तव में पात्र हैं।",
      heroDescription:
        "Scheme AI आपकी प्रोफ़ाइल जानकारी और स्मार्ट मिलान का उपयोग करके कुछ ही मिनटों में आपके लिए उपयुक्त सरकारी लाभ ढूंढने में मदद करता है।",
      getStarted: "शुरू करें",
      howItWorks: "यह कैसे काम करता है",
      statusBar:
        "एजेंट स्थिति: MyGov, National Scholarship Portal और 4 अन्य स्रोतों से अपडेट स्कैन किए जा रहे हैं...",
      step1: "1. अपनी बुनियादी प्रोफ़ाइल जानकारी भरें।",
      step2: "2. Scheme AI आपके लिए उपयुक्त योजनाएँ पहचानता है।",
      step3: "3. व्यक्तिगत सुझाव स्पष्ट रूप से देखें।",
      onboardingTitle: "त्वरित ऑनबोर्डिंग",
      onboardingSubtitle:
        "इन जानकारियों को भरें ताकि हम आपके लिए उपयुक्त योजनाएँ मिला सकें।",
      age: "आयु",
      income: "आय सीमा",
      state: "राज्य",
      occupation: "पेशा",
      submit: "सबमिट करें",
      scanning: "आपके लिए योजनाएँ स्कैन की जा रही हैं...",
      resultTitle: "आपके लिए पात्र योजनाएँ",
      resultSubtitle:
        "आपकी आयु और आय के आधार पर ये योजनाएँ आपके लिए उपयुक्त हैं।",
      aiInsight: "AI जानकारी",
      noMatch:
        "आपकी वर्तमान आयु और आय के आधार पर कोई योजना नहीं मिली। कृपया विवरण बदलकर फिर से खोजें।",
      searchAgain: "फिर से खोजें",
      viewRequirements: "आवश्यकताएँ देखें",
      hideRequirements: "आवश्यकताएँ छिपाएँ",
      verifyWithId: "आईडी से सत्यापित करें",
      docsTitle: "इस योजना के लिए सुझाए गए दस्तावेज़:",
      endsIn: "समाप्ति",
      verifyModalTitle: "AI सत्यापन के लिए अपनी आईडी अपलोड करें",
      verifyModalHint:
        "दस्तावेज़ अपलोड करें ताकि Scheme AI सुरक्षित रूप से आपकी पहचान सत्यापित कर सके।",
      extracting: "AI विवरण निकाल रहा है...",
      success:
        "सत्यापन सफल: पहचान और आयु [Aadhaar Redacted] के माध्यम से पुष्टि हुई।",
      notifyMe: "मुझे सूचित करें",
      notifySuccess:
        "एजेंट सक्रिय: हम इस समय-सीमा से 48 घंटे पहले आपको WhatsApp पर सूचित करेंगे।",
      close: "बंद करें",
      assistantTitle: "AI सहायक",
      assistantPrompt:
        "नमस्ते! मैंने देखा कि आप {state} से एक {role} हैं। क्या आप चाहेंगे कि मैं {scheme} के लिए आवेदन ड्राफ्ट करने में मदद करूँ?",
    },
  } as const;

  const t = copy[language];
  const assistantMessage = t.assistantPrompt
    .replace("{role}", profileRole)
    .replace("{state}", normalizedState || (language === "hi" ? "आपके राज्य" : "your state"))
    .replace("{scheme}", suggestedScheme);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const numericAge = Number(age);
    if (!numericAge || !incomeRange) {
      return;
    }

    setIsLoading(true);

    window.setTimeout(() => {
      const normalizedState = stateName.trim().toLowerCase();
      const normalizedOccupation = occupation.trim().toLowerCase();

      const matches = DUMMY_SCHEMES.filter(
        (scheme) =>
          numericAge >= scheme.minAge &&
          numericAge <= scheme.maxAge &&
          selectedMaxIncome <= scheme.maxIncome &&
          scheme.availableStates.some(
            (schemeState) =>
              schemeState.toLowerCase() === "all india" ||
              schemeState.toLowerCase() === normalizedState,
          ) &&
          scheme.occupations.some(
            (schemeOccupation) =>
              schemeOccupation.toLowerCase() === "any" ||
              schemeOccupation.toLowerCase() === normalizedOccupation,
          ),
      );

      setEligibleSchemes(matches);
      setHasSubmitted(true);
      setIsLoading(false);
      setExpandedSchemeName(null);
    }, 2000);
  };

  const getDeadlineBadgeClasses = (daysRemaining: number) => {
    if (daysRemaining < 3) {
      return "border-red-400/40 bg-red-500/10 text-red-200";
    }

    if (daysRemaining < 10) {
      return "border-amber-400/40 bg-amber-500/10 text-amber-200";
    }

    if (daysRemaining > 15) {
      return "border-emerald-400/40 bg-emerald-500/10 text-emerald-200";
    }

    return "border-slate-400/40 bg-slate-500/10 text-slate-200";
  };

  const handleSearchAgain = () => {
    setHasSubmitted(false);
    setEligibleSchemes([]);
    setExpandedSchemeName(null);
    setIsLoading(false);
  };

  const openVerifyModal = (schemeName: string) => {
    setVerifyingSchemeName(schemeName);
    setIsVerifyModalOpen(true);
    setUploadProgress(0);
    setIsExtracting(false);
    setIsVerificationDone(false);
  };

  const closeVerifyModal = () => {
    setIsVerifyModalOpen(false);
    setVerifyingSchemeName("");
    setUploadProgress(0);
    setIsExtracting(false);
    setIsVerificationDone(false);
  };

  const handleSimulatedUpload = () => {
    setIsExtracting(true);
    setUploadProgress(0);
    setIsVerificationDone(false);

    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const nextProgress = Math.min(Math.round((elapsed / 3000) * 100), 100);
      setUploadProgress(nextProgress);

      if (nextProgress >= 100) {
        window.clearInterval(intervalId);
        setIsExtracting(false);
        setIsVerificationDone(true);
      }
    }, 120);
  };

  const handleNotifyMe = () => {
    setToastMessage(t.notifySuccess);
    window.setTimeout(() => {
      setToastMessage("");
    }, 2600);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-sky-200">
            Scheme AI • Government Scheme Matching
          </div>
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-1 text-xs">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`rounded-full px-3 py-1 font-medium transition ${
                language === "en" ? "bg-sky-500 text-slate-950" : "text-slate-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage("hi")}
              className={`rounded-full px-3 py-1 font-medium transition ${
                language === "hi" ? "bg-sky-500 text-slate-950" : "text-slate-200"
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5">
          <p className="animate-pulse text-center text-xs font-medium text-sky-200">
            {t.statusBar}
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{t.heroTitle}</h1>
            <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              {t.heroDescription}
            </p>
            <a
              href="#onboarding"
              className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              {t.getStarted}
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-sky-500/10">
            <h2 className="text-lg font-semibold">{t.howItWorks}</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-200">
              <p>{t.step1}</p>
              <p>{t.step2}</p>
              <p>{t.step3}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="onboarding" className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl sm:p-8">
          {!hasSubmitted ? (
            <>
              <h2 className="text-2xl font-semibold">{t.onboardingTitle}</h2>
              <p className="mt-2 text-sm text-slate-300">{t.onboardingSubtitle}</p>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-slate-200">{t.age}</span>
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
                  <span className="font-medium text-slate-200">{t.income}</span>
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
                  <span className="font-medium text-slate-200">{t.state}</span>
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
                  <span className="font-medium text-slate-200">{t.occupation}</span>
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
                  {isLoading ? t.scanning : t.submit}
                </button>
              </form>
            </>
          ) : (
            <div>
              <h2 className="text-2xl font-semibold">{t.resultTitle}</h2>
              <p className="mt-2 text-sm text-slate-300">{t.resultSubtitle}</p>

              {eligibleSchemes.length > 0 ? (
                <div className="mt-6 grid gap-4">
                  {eligibleSchemes.map((scheme) => (
                    <article
                      key={scheme.name.en}
                      className="rounded-xl border border-white/10 bg-slate-950 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-sky-300">
                          {scheme.name[language]}
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getDeadlineBadgeClasses(scheme.daysRemaining)}`}
                        >
                          {t.endsIn} {scheme.daysRemaining} {language === "hi" ? "दिन" : "days"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-300">{scheme.description}</p>
                      <div className="mt-3 inline-flex items-center rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-200">
                        {t.aiInsight}
                      </div>
                      <p className="mt-2 text-sm text-slate-300">{buildAiInsight(scheme)}</p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSchemeName((current) =>
                              current === scheme.name.en ? null : scheme.name.en,
                            )
                          }
                          className="rounded-lg border border-sky-400/50 bg-sky-500/10 px-3 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500/20"
                        >
                          {expandedSchemeName === scheme.name.en
                            ? t.hideRequirements
                            : t.viewRequirements}
                        </button>
                        <button
                          type="button"
                          onClick={() => openVerifyModal(scheme.name[language])}
                          className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/20"
                        >
                          {t.verifyWithId}
                        </button>
                        <button
                          type="button"
                          onClick={handleNotifyMe}
                          className="rounded-lg border border-violet-400/40 bg-violet-500/10 px-3 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-500/20"
                        >
                          {t.notifyMe}
                        </button>
                      </div>

                      {expandedSchemeName === scheme.name.en ? (
                        <div className="mt-4 rounded-lg border border-white/10 bg-slate-900/70 p-3">
                          <p className="text-sm font-medium text-slate-100">{t.docsTitle}</p>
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
                  {t.noMatch}
                </p>
              )}

              <button
                type="button"
                onClick={handleSearchAgain}
                className="mt-6 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
              >
                {t.searchAgain}
              </button>
            </div>
          )}
        </div>
      </section>

      {isVerifyModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-slate-900 p-6 shadow-2xl">
            <h3 className="text-lg font-semibold">{t.verifyModalTitle}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.verifyModalHint}</p>
            <p className="mt-3 text-xs text-slate-400">{verifyingSchemeName}</p>

            <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-slate-950/50 p-6 text-center text-sm text-slate-300 transition hover:border-sky-400/60">
              <span>Click to upload ID document</span>
              <span className="mt-1 text-xs text-slate-500">
                PDF, JPG, or PNG (simulation only)
              </span>
              <input
                type="file"
                className="hidden"
                onChange={handleSimulatedUpload}
                accept=".pdf,.png,.jpg,.jpeg"
              />
            </label>

            {isExtracting ? (
              <div className="mt-4">
                <p className="text-sm font-medium text-sky-200">{t.extracting}</p>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-sky-400 transition-all duration-150"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            ) : null}

            {isVerificationDone ? (
              <div className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                {t.success}
              </div>
            ) : null}

            <button
              type="button"
              onClick={closeVerifyModal}
              className="mt-5 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
            >
              {t.close}
            </button>
          </div>
        </div>
      ) : null}

      {toastMessage ? (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-violet-400/30 bg-slate-900/95 px-4 py-3 text-sm text-violet-100 shadow-xl">
          {toastMessage}
        </div>
      ) : null}

      {isChatOpen ? (
        <div className="fixed bottom-24 right-5 z-50 w-[320px] rounded-2xl border border-sky-400/30 bg-slate-900/95 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-sky-200">{t.assistantTitle}</p>
            <button
              type="button"
              onClick={() => setIsChatOpen(false)}
              className="text-xs text-slate-300 transition hover:text-sky-200"
            >
              {t.close}
            </button>
          </div>
          <div className="rounded-xl border border-sky-400/20 bg-sky-500/10 p-3 text-sm text-slate-100">
            {assistantMessage}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setIsChatOpen((current) => !current)}
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-sky-300/40 bg-sky-500 text-slate-950 shadow-xl transition hover:bg-sky-400"
        aria-label="Open AI Assistant Chat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H7l-4 4v-5.5A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      </button>
    </main>
  );
}
