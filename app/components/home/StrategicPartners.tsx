"use client";

export function StrategicPartners() {
  const partners = ["EVN HCMC", "HÒA PHÁT", "AGRIBANK", "DRC", "BIDV"];
  // Duplicate partners for seamless loop
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section aria-label="Đối tác chiến lược" className="bg-[#EAF1FF]">
      <div className="w-full px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div>
            <h2 className="text-3xl font-extrabold tracking-wide text-[#0B3A8B] md:text-4xl">
              ĐỐI TÁC CHIẾN LƯỢC
            </h2>
            <div className="mt-4 h-1 w-56 rounded-full bg-red-500" />
          </div>
        </div>

        <div className="mt-12 w-full overflow-hidden">
          <div
            className="flex gap-8"
            style={{
              animation: "partner-scroll 30s linear infinite",
            }}
          >
            {duplicatedPartners.map((p, index) => (
              <div
                key={`${p}-${index}`}
                className="flex-shrink-0 grid h-20 min-w-[200px] place-items-center rounded-2xl bg-transparent text-center text-sm font-extrabold text-[#0B3A8B]"
              >
                <span className="opacity-90">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

