import Link from "next/link";

function SocialIcon({ label }: { label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-[#0B3A8B] text-white hover:bg-[#0A347D]"
    >
      <span className="text-sm font-extrabold">{label.slice(0, 1)}</span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-white">
      {/* Upper footer */}
      <div className="border-t border-zinc-200 bg-[#EAF1FF]">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
            {/* Left: logo + menu + company info */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-[#0B3A8B] shadow-md">
                  <span className="text-2xl font-extrabold tracking-tight">NNL</span>
                </div>
                <div className="text-3xl font-extrabold tracking-tight text-[#0B3A8B]">
                  NNL
                  <span className="ml-2 text-[#0B3A8B]/80">Logistics</span>
                </div>
              </div>

              <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-zinc-700">
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/">
                  Trang chủ
                </Link>
                <span className="text-zinc-300">|</span>
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/about">
                  Về chúng tôi
                </Link>
                <span className="text-zinc-300">|</span>
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/services">
                  Dịch vụ
                </Link>
                <span className="text-zinc-300">|</span>
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/create-shipment">
                  Tạo vận đơn
                </Link>
                <span className="text-zinc-300">|</span>
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/track-shipment">
                  Kiểm tra vận đơn
                </Link>
                <span className="text-zinc-300">|</span>
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/news">
                  Tin tức
                </Link>
                <span className="text-zinc-300">|</span>
                <Link className="hover:text-[#0B3A8B] transition-colors" href="/contact">
                  Liên hệ
                </Link>
              </nav>

              <div className="space-y-4">
                <div className="text-lg font-extrabold tracking-wide text-[#0B3A8B]">
                  CÔNG TY CỔ PHẦN NNL LOGISTICS
                </div>
                <div className="space-y-3 text-sm text-zinc-700">
                  <div className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-zinc-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>09 Bằng Lăng 2, Phường An Hải, TP.HCM, Việt Nam</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                      <svg
                        className="h-5 w-5 text-zinc-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      <a
                        href="mailto:sales@nnl-logistics.vn"
                        className="hover:text-[#0B3A8B] transition-colors"
                      >
                        sales@nnl-logistics.vn
                      </a>
                    </div>
                    <span className="text-zinc-300">|</span>
                    <div className="flex items-center gap-2">
                      <svg
                        className="h-5 w-5 text-zinc-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                      <a
                        href="tel:0900000000"
                        className="hover:text-[#0B3A8B] transition-colors"
                      >
                        0900 000 000
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: hotline + socials */}
            <div className="flex flex-col items-start gap-6 lg:items-end">
              <div className="w-full max-w-sm rounded-2xl bg-[#0B3A8B] px-6 py-6 text-white shadow-lg">
                <div className="text-sm font-semibold text-white/90">
                  Tổng đài chăm sóc khách hàng
                </div>
                <a
                  href="tel:0900000000"
                  className="mt-3 block text-3xl font-extrabold tracking-tight hover:text-white/90 transition-colors"
                >
                  0900 000 000
                </a>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0B3A8B] shadow-sm hover:bg-[#0B3A8B] hover:text-white transition-colors"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="X (Twitter)"
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0B3A8B] shadow-sm hover:bg-[#0B3A8B] hover:text-white transition-colors"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="YouTube"
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0B3A8B] shadow-sm hover:bg-[#0B3A8B] hover:text-white transition-colors"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0B3A8B] shadow-sm hover:bg-[#0B3A8B] hover:text-white transition-colors"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-red-600">
        <div className="mx-auto max-w-6xl px-4 py-4 text-center text-sm font-semibold text-white md:px-6">
          © {new Date().getFullYear()} NNL Logistics. All rights reserved
        </div>
      </div>
    </footer>
  );
}

