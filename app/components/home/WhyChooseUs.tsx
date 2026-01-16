export function WhyChooseUs() {
  return (
    <section aria-label="Tại sao chọn chúng tôi" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 md:px-6 md:pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B3A8B] px-6 py-12 md:px-10 md:py-14">
          {/* background world map-ish wash */}
          <div className="pointer-events-none absolute inset-0 opacity-25">
            <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute right-10 top-10 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_55%,rgba(255,255,255,0.16),transparent_60%),radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.10),transparent_60%)]" />
          </div>

          <div className="relative">
            <div className="text-center">
              <h2 className="text-2xl font-extrabold tracking-wide text-white md:text-3xl">
                TẠI SAO CHỌN CHÚNG TÔI
              </h2>
              <div className="mx-auto mt-3 h-1 w-48 rounded-full bg-white/80" />
              <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/85">
                NNL Logistics tập trung vào chuẩn hóa vận hành và minh bạch thông
                tin để doanh nghiệp kiểm soát đúng hẹn, chi phí và rủi ro trong
                chuỗi cung ứng.
              </p>
            </div>

            {/* simplified center mark (remove 6 circles to avoid layout issues) */}
            <div className="mt-10 flex justify-center">
              <div className="grid h-48 w-48 place-items-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                <div className="grid place-items-center gap-3 text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-[#0B3A8B]/10">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-7 w-7 text-[#0B3A8B]"
                      aria-hidden
                    >
                      <path
                        d="M3 7h13l2 3h3v6h-2a3 3 0 1 1-6 0H9a3 3 0 1 1-6 0H1V8a1 1 0 0 1 1-1h1Zm2 9a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm12 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0ZM3 9v5h.17a3 3 0 0 1 5.66 0H13V9H3Zm12 0v5h.17a3 3 0 0 1 5.66 0H21v-3h-2.2L17.5 9H15Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div className="text-3xl font-extrabold tracking-tight text-[#0B3A8B]">
                    NNL
                  </div>
                  <div className="text-xs font-semibold text-zinc-600">
                    Logistics
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

