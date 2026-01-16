import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";

function PageBanner({ title }: { title: string }) {
  return (
    <section className="relative overflow-hidden bg-[#0B3A8B]">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.22),transparent_55%),radial-gradient(circle_at_60%_10%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(255,255,255,0.14),transparent_60%)]" />
        <div className="absolute -left-40 -top-56 h-[520px] w-[820px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-56 bottom-0 h-[520px] w-[820px] rounded-full bg-white/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
        <h1 className="text-center text-3xl font-extrabold tracking-wide text-white md:text-5xl">
          {title}
        </h1>
      </div>
    </section>
  );
}

function ContactForm() {
  return (
    <form className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-zinc-800">
          Họ và tên *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
          placeholder="Nhập họ và tên của bạn"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-zinc-800">
          Số điện thoại *
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
          placeholder="Nhập số điện thoại"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-zinc-800">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
          placeholder="Nhập địa chỉ email"
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-zinc-800">
          Chủ đề *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
          placeholder="Nhập chủ đề liên hệ"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-zinc-800">
          Nội dung tin nhắn *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
          placeholder="Nhập nội dung tin nhắn của bạn"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-[#0B3A8B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0a2f6f] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/50"
      >
        Gửi tin nhắn
      </button>
    </form>
  );
}

function ContactInfo() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-wide text-[#0B3A8B] md:text-3xl">
          THÔNG TIN LIÊN HỆ
        </h2>
        <div className="mt-2 h-1 w-24 rounded-full bg-red-500" />
      </div>

      <div>
        <h3 className="text-lg font-bold text-zinc-800">
          CÔNG TY CỔ PHẦN NNL LOGISTICS
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
            <svg
              className="h-5 w-5 text-red-500"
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
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-800">Hotline</div>
            <a
              href="tel:0905118118"
              className="text-sm text-zinc-600 hover:text-[#0B3A8B]"
            >
              0905118118
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
            <svg
              className="h-5 w-5 text-red-500"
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
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-800">Email</div>
            <a
              href="mailto:sales@nnl-logistics.vn"
              className="text-sm text-zinc-600 hover:text-[#0B3A8B]"
            >
              sales@nnl-logistics.vn
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
            <svg
              className="h-5 w-5 text-red-500"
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
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-800">Trụ sở chính</div>
            <p className="text-sm text-zinc-600">
              09 Bằng Lăng 2, Phường An Hải, Đà Nẵng, Việt Nam.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="overflow-hidden rounded-lg border border-zinc-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.123456789!2d108.220000!3d16.050000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDAzJzAwLjAiTiAxMDjCsDEzJzEyLjAiRQ!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
            title="Bản đồ vị trí công ty"
          />
        </div>
        <div className="mt-2 flex gap-4 text-sm">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=9+Bằng+Lăng+2,+An+Hải,+Đà+Nẵng"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0B3A8B] hover:underline"
          >
            Chỉ đường
          </a>
          <a
            href="https://www.google.com/maps/place/9+Bằng+Lăng+2,+An+Hải,+Đà+Nẵng"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0B3A8B] hover:underline"
          >
            Xem bản đồ lớn hơn
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <TopBar />
      <Header
        nav={[
          { href: "/", label: "Trang chủ" },
          { href: "/about", label: "Về chúng tôi" },
          {
            label: "Dịch vụ",
            dropdown: [
              { href: "/services/van-chuyen-trong-nuoc", label: "Vận chuyển trong nước" },
              {
                href: "/services",
                label: "Vận chuyển nước ngoài",
                children: [
                  { href: "/services/van-chuyen-di-my", label: "Vận chuyển đi Mỹ" },
                  { href: "/services/van-chuyen-di-uc", label: "Vận chuyển đi Úc" },
                ],
              },
            ],
          },
          { href: "/create-shipment", label: "Tạo vận đơn" },
          { href: "/track-shipment", label: "Kiểm tra vận đơn" },
          { href: "/news", label: "Tin tức" },
          { href: "/contact", label: "Liên hệ" },
        ]}
      />

      <main>
        <PageBanner title="LIÊN HỆ" />
        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              {/* Left: Contact Information */}
              <div>
                <ContactInfo />
              </div>

              {/* Right: Contact Form */}
              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
