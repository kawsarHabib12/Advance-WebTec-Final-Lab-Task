import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6">
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative w-full max-w-md rounded-2xl bg-white/95 p-8 text-center shadow-2xl ring-1 ring-white/20 backdrop-blur-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 text-white shadow-lg shadow-indigo-500/30">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path d="M8 6v6" />
            <path d="M15 6v6" />
            <path d="M2 12h19.6" />
            <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
            <circle cx="7" cy="18" r="2" />
            <path d="M9 18h5" />
            <circle cx="16" cy="18" r="2" />
          </svg>
        </div>

        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-700 ring-1 ring-indigo-200/70">
          Campus Transit Services
        </span>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          AIUB Student Portal
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Apply online for your monthly campus transport pass and receive an
          instant digital pass.
        </p>

        <div className="mt-5 flex items-center justify-center gap-3 text-xs font-medium text-slate-500">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
            1,500 Tk / month
          </span>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
            1–6 Months
          </span>
        </div>

        <Link
          href="/transport"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-150 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-sky-500 hover:shadow-xl"
        >
          <span>Apply for Transport Pass</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </main>
  );
}
