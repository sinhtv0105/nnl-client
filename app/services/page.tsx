import Link from "next/link";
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

const services = [
  {
    slug: "van-chuyen-trong-nuoc",
    title: "Vận chuyển trong nước",
    excerpt: "Dịch vụ vận tải nội địa tuyến cố định và liên tỉnh, giao nhận tận nơi, theo dõi trạng thái và cam kết SLA theo tuyến.",
  },
  {
    slug: "van-chuyen-di-my",
    title: "Vận chuyển đi Mỹ",
    excerpt: "Dịch vụ giao nhận quốc tế đường biển và hàng không đi Mỹ, hỗ trợ thủ tục hải quan và chứng từ.",
  },
  {
    slug: "van-chuyen-di-uc",
    title: "Vận chuyển đi Úc",
    excerpt: "Dịch vụ giao nhận quốc tế đường biển và hàng không đi Úc, hỗ trợ thủ tục hải quan và chứng từ.",
  },
];

export default function ServicesPage() {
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
        <PageBanner title="DỊCH VỤ KHÁC" />

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group rounded-2xl border border-zinc-200 bg-white p-6 hover:border-[#0B3A8B] hover:shadow-md"
                >
                  <div className="mb-4 aspect-video overflow-hidden rounded-xl bg-zinc-100">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0B3A8B] group-hover:text-[#0A347D]">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">{s.excerpt}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-red-600 group-hover:text-red-700">
                    Tìm hiểu thêm <span aria-hidden>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
