import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";
import { StrategicPartners } from "../components/home/StrategicPartners";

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

function AboutIntro() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
        <div className="grid overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm md:grid-cols-2">
          {/* Left blue panel */}
          <div className="bg-[#0B3A8B] p-8 text-white md:p-10">
            <h2 className="text-xl font-extrabold tracking-wide md:text-2xl">
              CÔNG TY CỔ PHẦN
              <br />
              NNL LOGISTICS
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-red-500/90" />
            <p className="mt-5 text-sm leading-7 text-white/90">
              NNL Logistics là doanh nghiệp hoạt động trong lĩnh vực vận tải và
              giao nhận. Chúng tôi cung cấp giải pháp logistics trọn gói cho
              doanh nghiệp: vận tải nội địa, giao nhận quốc tế, kho bãi và khai
              báo hải quan.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/90">
              Với định hướng tập trung vào chất lượng, đúng hẹn và minh bạch, NNL
              đồng hành cùng khách hàng tối ưu chi phí và kiểm soát rủi ro trong
              chuỗi cung ứng.
            </p>
          </div>

          {/* Right “cards slider” mock */}
          <div className="bg-gradient-to-b from-zinc-50 to-white p-8 md:p-10">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { title: "Vận tải nội địa", subtitle: "Linehaul & last-mile" },
                { title: "Kho bãi", subtitle: "Fulfillment & tồn kho" },
                { title: "Giao nhận QT", subtitle: "Air/Sea forwarding" },
              ].map((c) => (
                <div
                  key={c.title}
                  className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,58,139,0.15),transparent_60%)]" />
                  <div className="relative p-4">
                    <div className="text-xs font-semibold text-zinc-500">
                      {c.subtitle}
                    </div>
                    <div className="mt-1 text-sm font-bold text-zinc-950">
                      {c.title}
                    </div>
                    <div className="mt-8 h-10 rounded-xl bg-zinc-100" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700"
                aria-label="Prev"
              >
                ←
              </button>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700"
                aria-label="Next"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-18">
        <div className="mx-auto grid max-w-4xl items-start gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-10">
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="mx-auto w-fit rounded-full bg-blue-100 px-6 py-2 text-sm font-extrabold text-blue-700">
              TẦM NHÌN
            </div>
            <p className="mt-5 text-center text-sm leading-7 text-zinc-600">
              Trở thành đối tác logistics đáng tin cậy cho doanh nghiệp tại Việt
              Nam, mang đến giải pháp tối ưu chi phí và nâng cao chất lượng dịch
              vụ giao nhận.
            </p>
          </div>

          <div className="hidden h-full items-center justify-center md:flex">
            <div className="h-px w-14 bg-zinc-200" />
            <div className="-ml-2 -mr-2 grid h-8 w-8 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-600">
              →
            </div>
            <div className="h-px w-14 bg-zinc-200" />
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="mx-auto w-fit rounded-full bg-red-100 px-6 py-2 text-sm font-extrabold text-red-700">
              SỨ MỆNH
            </div>
            <p className="mt-5 text-center text-sm leading-7 text-zinc-600">
              Mang đến cho khách hàng trải nghiệm logistics minh bạch, đúng hẹn
              và an toàn; đồng thời cải tiến liên tục dựa trên dữ liệu vận hành
              để nâng cao hiệu quả.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CoreValues() {
  const values = [
    {
      title: "Chất lượng – Uy tín – Hài lòng",
      desc: "Chuẩn hóa quy trình và cam kết chất lượng dịch vụ trên từng chuyến hàng.",
    },
    {
      title: "Tận tâm – Đam mê – Trí tuệ",
      desc: "Lấy khách hàng làm trung tâm, xử lý nhanh và chủ động phương án.",
    },
    {
      title: "Hợp tác – Chia sẻ – Chân thành",
      desc: "Phối hợp minh bạch với đối tác, cùng nhau phát triển bền vững.",
    },
    {
      title: "Sáng tạo – Cải tiến – Hiệu quả",
      desc: "Ứng dụng công nghệ, tối ưu tuyến, giảm chi phí phát sinh.",
    },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-16 md:px-6 md:pb-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-3">
            <h2 className="text-2xl font-extrabold tracking-wide text-zinc-800 md:text-3xl">
              GIÁ TRỊ CỐT LÕI
            </h2>
          </div>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-red-500/70" />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-blue-700">
                ✦
              </div>
              <div className="mt-5 text-center text-sm font-extrabold text-zinc-800">
                {v.title}
              </div>
              <p className="mt-3 text-center text-xs leading-6 text-zinc-600">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function AboutPage() {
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
        <PageBanner title="VỀ CHÚNG TÔI" />
        <AboutIntro />
        <VisionMission />
        <CoreValues />
        <StrategicPartners />
      </main>

      <Footer />
    </div>
  );
}

