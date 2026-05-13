export default function Home() {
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
          <h2 className="text-2xl font-semibold">Quick Onboarding</h2>
          <p className="mt-2 text-sm text-slate-300">
            Fill these details so we can match you with suitable schemes.
          </p>

          <form className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-slate-200">Age</span>
              <input
                type="number"
                placeholder="e.g. 32"
                className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-slate-200">Income Range</span>
              <select className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-sky-400">
                <option value="">Select income range</option>
                <option value="under-2-lakh">Under Rs. 2 Lakh</option>
                <option value="2-5-lakh">Rs. 2 Lakh - Rs. 5 Lakh</option>
                <option value="5-10-lakh">Rs. 5 Lakh - Rs. 10 Lakh</option>
                <option value="above-10-lakh">Above Rs. 10 Lakh</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-slate-200">State</span>
              <input
                type="text"
                placeholder="e.g. Maharashtra"
                className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="font-medium text-slate-200">Occupation</span>
              <input
                type="text"
                placeholder="e.g. Student"
                className="rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
              />
            </label>

            <button
              type="button"
              className="sm:col-span-2 mt-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Continue
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
