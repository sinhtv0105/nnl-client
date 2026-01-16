export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full px-4 py-6 md:px-6 md:py-8">
        <div className="grid overflow-hidden rounded-2xl border border-zinc-200 bg-white md:grid-cols-[420px_1fr]">
          {/* Left blue panel */}
          <div className="relative bg-[#0B3A8B] px-8 py-12 text-white md:px-10 md:py-16">
            <div className="mx-auto flex max-w-[320px] flex-col items-center text-center">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="opacity-95"
              >
                <path
                  d="M45 14c-10 3-18 10-23 20-2 5-3 10-3 15 9-6 18-13 26-22 3-4 5-8 5-13z"
                  fill="white"
                  opacity="0.95"
                />
                <path
                  d="M11 18c7 1 13 5 17 11 2 3 3 7 3 10-7-4-13-8-19-13-2-2-3-5-1-8z"
                  fill="white"
                  opacity="0.85"
                />
              </svg>

              <div className="mt-8 h-px w-full bg-white/50" />
              <h1 className="mt-10 text-3xl font-extrabold tracking-wide md:text-4xl">
                DỊCH VỤ
                <br />
                LOGISTICS
              </h1>
              <div className="mt-10 h-px w-full bg-white/50" />

              <a
                href="#san-pham-dich-vu"
                className="mt-10 inline-flex items-center gap-3 rounded-lg border border-white/70 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                Tìm hiểu thêm <span aria-hidden>→</span>
              </a>
            </div>

            {/* subtle curve dots */}
            <div className="pointer-events-none absolute inset-0 opacity-25">
              <div className="absolute -left-24 top-10 h-72 w-72 rounded-full border border-dashed border-white/40" />
              <div className="absolute -left-10 top-24 h-72 w-72 rounded-full border border-dashed border-white/30" />
            </div>
          </div>

          {/* Right slider mock */}
          <div className="relative min-h-[260px] bg-zinc-100 md:min-h-[420px]">
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10),transparent_45%),linear-gradient(0deg,rgba(11,58,139,0.08),transparent_55%)]" />
              {/* “photo” placeholder */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_70%_25%,rgba(0,180,255,0.25),transparent_50%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(255,255,255,0.65),rgba(255,255,255,0.15))] mix-blend-overlay" />
            </div>

            {/* Prev button (like screenshot) */}
            <button
              type="button"
              aria-label="Prev"
              className="absolute left-5 top-1/2 z-10 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-zinc-900/35 text-white backdrop-blur hover:bg-zinc-900/45"
            >
              ‹
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

