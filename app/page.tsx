"use client";

import { FormEvent, useMemo, useState } from "react";

type Language = "en" | "hi";

type GenderRequirement = "Any" | "Female";

type Scheme = {
  name: { en: string; hi: string };
  description: string;
  minAge: number;
  maxAge: number;
  maxIncome: number;
  daysRemaining: number;
  availableStates: string[];
  occupations: string[];
  genderRequirement: GenderRequirement;
  requiredDocuments: string[];
};

const SELECT_FIELD_CLASS =
  "rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400";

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

const OCCUPATION_OPTIONS = [
  { value: "", labelEn: "Select occupation", labelHi: "पेशा चुनें" },
  { value: "Student", labelEn: "Student", labelHi: "छात्र" },
  { value: "Farmer", labelEn: "Farmer", labelHi: "किसान" },
  {
    value: "Self-Employed / Business",
    labelEn: "Self-Employed / Business",
    labelHi: "स्वरोजगार / व्यवसाय",
  },
  {
    value: "Salaried / Employed",
    labelEn: "Salaried / Employed",
    labelHi: "वेतनभोगी / नौकरीपेशा",
  },
  { value: "Unemployed", labelEn: "Unemployed", labelHi: "बेरोजगार" },
  { value: "Homemaker", labelEn: "Homemaker", labelHi: "गृहिणी" },
  {
    value: "Retired / Pensioner",
    labelEn: "Retired / Pensioner",
    labelHi: "सेवानिवृत्त / पेंशनभोगी",
  },
];

const GENDER_OPTIONS = [
  { value: "", labelEn: "Select gender", labelHi: "लिंग चुनें" },
  { value: "Male", labelEn: "Male", labelHi: "पुरुष" },
  { value: "Female", labelEn: "Female", labelHi: "महिला" },
  { value: "Other", labelEn: "Other", labelHi: "अन्य" },
];

const GOVERNMENT_SCHEMES: Scheme[] = [
  {
    name: { en: "PM-KISAN", hi: "पीएम-किसान" },
    description:
      "Direct income support for eligible farmer families with cultivable land holdings.",
    minAge: 18,
    maxAge: 59,
    maxIncome: 600000,
    daysRemaining: 21,
    availableStates: ["All India"],
    occupations: ["Farmer"],
    genderRequirement: "Any",
    requiredDocuments: [
      "Land ownership records",
      "Bank account details linked with Aadhaar",
      "Identity proof",
    ],
  },
  {
    name: { en: "Namo Drone Didi", hi: "नमो ड्रोन दीदी" },
    description:
      "Support for rural women to operate drones for agricultural applications.",
    minAge: 21,
    maxAge: 50,
    maxIncome: 900000,
    daysRemaining: 11,
    availableStates: ["All India"],
    occupations: ["Farmer", "Self-Employed / Business"],
    genderRequirement: "Female",
    requiredDocuments: [
      "Women-led enterprise / SHG linkage proof",
      "Training participation certificate (where applicable)",
      "Identity proof",
      "Bank account details",
    ],
  },
  {
    name: { en: "Mudra Yojana", hi: "मुद्रा योजना" },
    description:
      "Collateral-free loans for micro and small enterprises under Shishu, Kishor, and Tarun categories.",
    minAge: 21,
    maxAge: 65,
    maxIncome: Infinity,
    daysRemaining: 17,
    availableStates: ["All India"],
    occupations: ["Self-Employed / Business"],
    genderRequirement: "Any",
    requiredDocuments: [
      "Business profile / project outline",
      "Identity proof",
      "Address proof",
      "Bank statements (last 6 months, if requested)",
    ],
  },
  {
    name: { en: "Atal Pension Yojana", hi: "अटल पेंशन योजना" },
    description:
      "Defined pension benefit scheme promoting voluntary savings for retirement security.",
    minAge: 45,
    maxAge: 65,
    maxIncome: 1500000,
    daysRemaining: 45,
    availableStates: ["All India"],
    occupations: ["Retired / Pensioner"],
    genderRequirement: "Any",
    requiredDocuments: [
      "APY subscriber form",
      "Bank account with auto-debit mandate",
      "Identity proof",
      "Age proof",
    ],
  },
  {
    name: { en: "Post-Matric Scholarship", hi: "पोस्ट-मैट्रिक छात्रवृत्ति" },
    description:
      "Financial assistance for students pursuing post-matric education from recognised institutions.",
    minAge: 16,
    maxAge: 30,
    maxIncome: 250000,
    daysRemaining: 9,
    availableStates: ["All India"],
    occupations: ["Student"],
    genderRequirement: "Any",
    requiredDocuments: [
      "Income certificate",
      "Caste / category certificate (if applicable)",
      "Educational institution bonafide certificate",
      "Bank account details",
    ],
  },
  {
    name: { en: "Stand-Up India", hi: "स्टैंड-अप इंडिया" },
    description:
      "Bank loans for greenfield enterprises by women borrowers or SC/ST promoters.",
    minAge: 21,
    maxAge: 55,
    maxIncome: Infinity,
    daysRemaining: 5,
    availableStates: ["All India"],
    occupations: ["Self-Employed / Business"],
    genderRequirement: "Female",
    requiredDocuments: [
      "Business plan / project report",
      "Identity proof",
      "Collateral documents as per bank norms",
      "Educational qualification proof",
    ],
  },
  {
    name: { en: "PM Matru Vandana Yojana", hi: "पीएम मातृ वंदना योजना" },
    description:
      "Conditional maternity benefit for first pregnancy / childbirth under ministry norms.",
    minAge: 19,
    maxAge: 44,
    maxIncome: 1200000,
    daysRemaining: 13,
    availableStates: ["All India"],
    occupations: ["Homemaker", "Unemployed", "Salaried / Employed"],
    genderRequirement: "Female",
    requiredDocuments: [
      "MCP card / ANM registration",
      "Identity proof",
      "Bank account details",
      "Self-declaration as per scheme guidelines",
    ],
  },
  {
    name: { en: "MGNREGA", hi: "मनरेगा" },
    description:
      "Guaranteed wage employment on rural public works for households seeking manual work.",
    minAge: 18,
    maxAge: 59,
    maxIncome: 450000,
    daysRemaining: 365,
    availableStates: ["All India"],
    occupations: ["Unemployed", "Farmer"],
    genderRequirement: "Any",
    requiredDocuments: [
      "Job card application form",
      "Identity proof",
      "Household details",
      "Photograph for job card",
    ],
  },
  {
    name: { en: "Skill Development Stipend", hi: "कौशल विकास वजीफा" },
    description:
      "Financial support for candidates undergoing recognised skill training programmes.",
    minAge: 17,
    maxAge: 35,
    maxIncome: 320000,
    daysRemaining: 7,
    availableStates: ["All India"],
    occupations: ["Unemployed", "Student"],
    genderRequirement: "Any",
    requiredDocuments: [
      "Training centre enrolment proof",
      "Bank account details",
      "Identity proof",
      "Income certificate",
    ],
  },
  {
    name: {
      en: "Senior Citizen Savings Scheme",
      hi: "वरिष्ठ नागरिक बचत योजना",
    },
    description:
      "Government-backed savings instrument offering assured returns for senior citizens.",
    minAge: 60,
    maxAge: 95,
    maxIncome: Infinity,
    daysRemaining: 28,
    availableStates: ["All India"],
    occupations: ["Retired / Pensioner"],
    genderRequirement: "Any",
    requiredDocuments: [
      "Age proof",
      "Identity proof",
      "Permanent account number (PAN)",
      "Passport-size photographs",
    ],
  },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [age, setAge] = useState("");
  const [incomeRange, setIncomeRange] = useState("");
  const [stateName, setStateName] = useState("");
  const [occupation, setOccupation] = useState("");
  const [gender, setGender] = useState("");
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
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);
  const [notifyPhoneDraft, setNotifyPhoneDraft] = useState("");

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
      return language === "hi" ? "कोई विशेष आय सीमा नहीं" : "no specific income ceiling";
    }

    if (maxIncome === 200000) {
      return "₹2L";
    }

    if (maxIncome === 250000) {
      return "₹2.5L";
    }

    if (maxIncome === 320000) {
      return "₹3.2L";
    }

    if (maxIncome === 450000) {
      return "₹4.5L";
    }

    if (maxIncome === 500000) {
      return "₹5L";
    }

    if (maxIncome === 600000) {
      return "₹6L";
    }

    if (maxIncome === 900000) {
      return "₹9L";
    }

    if (maxIncome === 1000000) {
      return "₹10L";
    }

    if (maxIncome === 1200000) {
      return "₹12L";
    }

    if (maxIncome === 1500000) {
      return "₹15L";
    }

    return `₹${maxIncome.toLocaleString("en-IN")}`;
  };

  const normalizedOccupation = occupation.trim();
  const normalizedState = stateName.trim();
  const normalizedGender = gender.trim();

  const profileRole = useMemo(() => {
    switch (occupation) {
      case "Student":
        return language === "hi" ? "छात्र" : "Student";
      case "Farmer":
        return language === "hi" ? "किसान" : "Farmer";
      case "Self-Employed / Business":
        return language === "hi" ? "स्वरोजगार व्यक्ति" : "Business Owner";
      case "Salaried / Employed":
        return language === "hi" ? "वेतनभोगी" : "Salaried Professional";
      case "Unemployed":
        return language === "hi" ? "बेरोजगार व्यक्ति" : "Job Seeker";
      case "Homemaker":
        return language === "hi" ? "गृहिणी" : "Homemaker";
      case "Retired / Pensioner":
        return language === "hi" ? "सेवानिवृत्त व्यक्ति" : "Retired Citizen";
      default:
        return language === "hi" ? "उपयोगकर्ता" : "Citizen";
    }
  }, [occupation, language]);

  const suggestedScheme = useMemo(() => {
    switch (occupation) {
      case "Farmer":
        return language === "hi" ? "पीएम-किसान" : "PM-KISAN";
      case "Self-Employed / Business":
        return language === "hi" ? "मुद्रा योजना" : "Mudra Yojana";
      case "Student":
        return language === "hi" ? "पोस्ट-मैट्रिक छात्रवृत्ति" : "Post-Matric Scholarship";
      case "Unemployed":
        return language === "hi" ? "मनरेगा" : "MGNREGA";
      default:
        return language === "hi" ? "कौशल विकास वजीफा" : "Skill Development Stipend";
    }
  }, [occupation, language]);

  const genderMatchesScheme = (scheme: Scheme, userGender: string) => {
    if (scheme.genderRequirement === "Any") {
      return true;
    }
    if (scheme.genderRequirement === "Female") {
      return userGender === "Female";
    }
    return true;
  };

  const buildAiInsight = (scheme: Scheme) => {
    const genderPhrase =
      normalizedGender === "Female"
        ? language === "hi"
          ? "महिला"
          : "Female"
        : normalizedGender === "Male"
          ? language === "hi"
            ? "पुरुष"
            : "Male"
          : normalizedGender === "Other"
            ? language === "hi"
              ? "अन्य लिंग के"
              : "Other-gender"
            : language === "hi"
              ? "प्रोफाइल किए गए"
              : "profiled";

    const occPhrase =
      normalizedOccupation ||
      (language === "hi" ? "नागरिक" : "citizen");

    if (language === "hi") {
      return `मैच हुआ क्योंकि आप ${genderPhrase} ${occPhrase} हैं और ${normalizedState || "आपके राज्य"} से हैं। आपकी आयु (${age}) योजना की सीमा (${scheme.minAge}-${scheme.maxAge}) में है, आय सीमा (${selectedIncomeLabel}) ${formatIncomeLimit(scheme.maxIncome)} के भीतर है, और लिंग व पेशा इस योजना की शर्तों से मेल खाते हैं।`;
    }

    return `Matched because you are a ${genderPhrase} ${occPhrase} in ${normalizedState || "your state"}. Your age (${age}) falls within ${scheme.minAge}-${scheme.maxAge}, your income band (${selectedIncomeLabel}) is within the ${formatIncomeLimit(scheme.maxIncome)} threshold, and your gender and occupation align with this programme's eligibility rules.`;
  };

  const copy = {
    en: {
      heroTitle: "Find government schemes you actually qualify for.",
      heroDescription:
        "Scheme AI uses your profile details and smart matching to help you discover relevant government benefits in minutes, without confusion.",
      getStarted: "Get Started",
      howItWorks: "How it works",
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
      gender: "Gender",
      submit: "Submit",
      scanning: "Live scan in progress — comparing databases…",
      resultTitle: "Your Eligible Schemes",
      resultSubtitle:
        "Based on your age, income, gender, occupation, and state, these programmes fit your profile.",
      aiInsight: "AI Insight",
      noMatch:
        "No schemes matched your full profile yet. Adjust age, income, gender, occupation, or state and run another scan.",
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
      notifyModalTitle: "Where should the Agent send updates?",
      notifyModalHint:
        "Enter the WhatsApp number where you would like proactive deadline reminders.",
      whatsappPlaceholder: "+91 98765 43210",
      saveActivate: "Save & Activate",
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
      gender: "लिंग",
      submit: "सबमिट करें",
      scanning: "लाइव स्कैन — डेटाबेस से तुलना की जा रही है…",
      resultTitle: "आपके लिए पात्र योजनाएँ",
      resultSubtitle:
        "आयु, आय, लिंग, पेशा और राज्य के आधार पर ये कार्यक्रम उपयुक्त हैं।",
      aiInsight: "AI जानकारी",
      noMatch:
        "आपकी पूरी प्रोफ़ाइल से कोई योजना मेल नहीं खाई। विवरण बदलकर फिर से स्कैन करें।",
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
      notifyModalTitle: "एजेंट अपडेट कहाँ भेजे?",
      notifyModalHint:
        "वह WhatsApp नंबर दर्ज करें जहाँ आप समय पर रिमाइंडर चाहते हैं।",
      whatsappPlaceholder: "+91 98765 43210",
      saveActivate: "सहेजें और सक्रिय करें",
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
    if (!numericAge || !incomeRange || !occupation || !gender) {
      return;
    }

    setIsLoading(true);

    window.setTimeout(() => {
      const normalizedStateLower = stateName.trim().toLowerCase();

      const matches = GOVERNMENT_SCHEMES.filter((scheme) => {
        const ageOk =
          numericAge >= scheme.minAge && numericAge <= scheme.maxAge;
        const incomeOk = selectedMaxIncome <= scheme.maxIncome;
        const stateOk = scheme.availableStates.some(
          (schemeState) =>
            schemeState.toLowerCase() === "all india" ||
            schemeState.toLowerCase() === normalizedStateLower,
        );
        const occupationOk = scheme.occupations.includes(occupation);
        const genderOk = genderMatchesScheme(scheme, gender);

        return ageOk && incomeOk && stateOk && occupationOk && genderOk;
      });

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

  const showNotifyToast = () => {
    setToastMessage(t.notifySuccess);
    window.setTimeout(() => {
      setToastMessage("");
    }, 2600);
  };

  const handleNotifyMe = () => {
    if (whatsappPhone.trim()) {
      showNotifyToast();
      return;
    }
    setNotifyPhoneDraft("");
    setIsNotifyModalOpen(true);
  };

  const handleSaveNotifyPhone = () => {
    const trimmed = notifyPhoneDraft.trim();
    if (!trimmed) {
      return;
    }
    setWhatsappPhone(trimmed);
    setIsNotifyModalOpen(false);
    setNotifyPhoneDraft("");
    showNotifyToast();
  };

  const closeNotifyModal = () => {
    setIsNotifyModalOpen(false);
    setNotifyPhoneDraft("");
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
                    className={SELECT_FIELD_CLASS}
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
                  <select
                    value={occupation}
                    onChange={(event) => setOccupation(event.target.value)}
                    className={SELECT_FIELD_CLASS}
                    required
                  >
                    {OCCUPATION_OPTIONS.map((opt) => (
                      <option key={opt.value || "empty"} value={opt.value}>
                        {language === "hi" ? opt.labelHi : opt.labelEn}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 text-sm">
                  <span className="font-medium text-slate-200">{t.gender}</span>
                  <select
                    value={gender}
                    onChange={(event) => setGender(event.target.value)}
                    className={SELECT_FIELD_CLASS}
                    required
                  >
                    {GENDER_OPTIONS.map((opt) => (
                      <option key={opt.value || "empty"} value={opt.value}>
                        {language === "hi" ? opt.labelHi : opt.labelEn}
                      </option>
                    ))}
                  </select>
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
                          {t.endsIn} {scheme.daysRemaining}{" "}
                          {language === "hi" ? "दिन" : "days"}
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

      {isNotifyModalOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 px-4">
          <div className="w-full max-w-md rounded-2xl border border-violet-400/25 bg-slate-900 p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-violet-100">{t.notifyModalTitle}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.notifyModalHint}</p>
            <input
              type="tel"
              value={notifyPhoneDraft}
              onChange={(event) => setNotifyPhoneDraft(event.target.value)}
              placeholder={t.whatsappPlaceholder}
              className="mt-4 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
              autoComplete="tel"
            />
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleSaveNotifyPhone}
                className="flex-1 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                {t.saveActivate}
              </button>
              <button
                type="button"
                onClick={closeNotifyModal}
                className="flex-1 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10"
              >
                {t.close}
              </button>
            </div>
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
