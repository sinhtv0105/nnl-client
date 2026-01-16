import Link from "next/link";

export function CompanyIntro() {
  return (
    <section aria-label="Giới thiệu công ty" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-18">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white">
          {/* light-blue angled background like reference */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-24 -top-16 h-[120%] w-[70%] rotate-2 bg-[#EAF1FF]" />
          </div>

          <div className="relative grid gap-8 p-6 md:grid-cols-2 md:items-center md:gap-10 md:p-10">
            {/* Left image mock (skewed) */}
            <div className="relative">
              <div className="relative mx-auto w-full max-w-[520px] rotate-[-3deg] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm">
                {/* photo placeholder */}
                <div className="aspect-[4/3] w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.40),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.28),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
              </div>
            </div>

            {/* Right content */}
            <div className="md:pr-4">
              <h2 className="text-3xl font-extrabold tracking-wide text-[#0B3A8B] md:text-4xl">
                CÔNG TY CỔ PHẦN
                <br />
                NNL LOGISTICS
              </h2>
              <div className="mt-3 h-1 w-28 rounded-full bg-red-500" />
              <p className="mt-6 max-w-xl text-base leading-8 text-zinc-600">
                NNL Logistics cung cấp giải pháp logistics trọn gói cho doanh
                nghiệp: vận tải nội địa, giao nhận quốc tế, kho bãi và khai báo
                hải quan. Chúng tôi tập trung vào đúng hẹn, minh bạch và tối ưu
                chi phí trong vận hành.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#0B3A8B] px-7 py-4 text-sm font-bold text-white hover:bg-[#0A347D]"
              >
                Tìm hiểu thêm <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

