import Link from "next/link";
import { Footer } from "../../components/site/Footer";
import { Header } from "../../components/site/Header";
import { TopBar } from "../../components/site/TopBar";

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

function Breadcrumb({ title }: { title: string }) {
  return (
    <div className="text-sm text-zinc-600">
      <Link href="/" className="hover:text-zinc-900">
        Trang chủ
      </Link>{" "}
      <span className="text-zinc-400">›</span>{" "}
      <Link href="/services" className="hover:text-zinc-900">
        Dịch vụ
      </Link>{" "}
      <span className="text-zinc-400">›</span>{" "}
      <span className="font-semibold text-[#0B3A8B]">{title}</span>
    </div>
  );
}

const serviceData: Record<
  string,
  {
    title: string;
    content: string[];
    image?: string;
    sections?: {
      intro?: string;
      process?: { step: string; title: string; desc: string }[];
      services?: { title: string; desc: string }[];
      pricing?: { route: string; price: string; time: string }[];
      benefits?: string[];
      faq?: { q: string; a: string }[];
    };
  }
> = {
  "van-chuyen-trong-nuoc": {
    title: "Vận chuyển trong nước",
    content: [
      "NNL Logistics cung cấp dịch vụ vận tải nội địa chuyên nghiệp với mạng lưới tuyến cố định và linh hoạt trên toàn quốc. Chúng tôi đảm bảo giao nhận tận nơi, theo dõi trạng thái theo thời gian thực và cam kết SLA rõ ràng theo từng tuyến.",
      "Với đội xe đa dạng từ xe tải nhỏ đến container, NNL phục vụ mọi nhu cầu vận chuyển hàng hóa từ B2B đến B2C. Quy trình chuẩn hóa từ nhận hàng, điều xe, tracking đến giao nhận giúp khách hàng kiểm soát chi phí và thời gian hiệu quả.",
      "Chúng tôi hỗ trợ các loại hàng hóa đa dạng: hàng khô, hàng lạnh, hàng dễ vỡ, hàng có giá trị cao. Mỗi loại hàng được xử lý theo quy trình riêng để đảm bảo an toàn và chất lượng.",
    ],
    sections: {
      intro: "Với hơn 12 năm kinh nghiệm trong lĩnh vực logistics, NNL Logistics tự hào là đối tác tin cậy của hàng trăm doanh nghiệp trên cả nước. Chúng tôi chuyên cung cấp giải pháp vận tải nội địa toàn diện, từ vận chuyển hàng lẻ (LTL) đến hàng nguyên xe (FTL), đáp ứng mọi quy mô và yêu cầu đặc biệt của khách hàng.",
      process: [
        {
          step: "01",
          title: "Tiếp nhận yêu cầu",
          desc: "Khách hàng gửi thông tin tuyến, loại hàng, khối lượng và thời gian yêu cầu. Đội ngũ tư vấn sẽ phân tích và đề xuất phương án tối ưu trong vòng 2 giờ làm việc.",
        },
        {
          step: "02",
          title: "Báo giá & ký hợp đồng",
          desc: "Chúng tôi cung cấp bảng giá minh bạch theo tuyến, bao gồm chi phí vận chuyển, phụ phí (nếu có) và điều kiện thanh toán. Sau khi thống nhất, hai bên ký hợp đồng và xác nhận lịch vận chuyển.",
        },
        {
          step: "03",
          title: "Nhận hàng & điều xe",
          desc: "Đội ngũ nhân viên sẽ đến điểm nhận hàng theo lịch đã hẹn, kiểm tra số lượng, tình trạng hàng hóa và ký xác nhận. Xe được điều động phù hợp với loại hàng và tuyến đường.",
        },
        {
          step: "04",
          title: "Vận chuyển & theo dõi",
          desc: "Hàng hóa được vận chuyển theo tuyến đã cam kết. Khách hàng nhận cập nhật trạng thái qua hệ thống tracking hoặc SMS/Email tại các mốc: nhận hàng, đang vận chuyển, đến kho trung chuyển (nếu có), đang giao hàng.",
        },
        {
          step: "05",
          title: "Giao hàng & đối soát",
          desc: "Hàng được giao đến địa chỉ đã thỏa thuận, người nhận ký xác nhận. Sau khi hoàn tất, NNL gửi hóa đơn và báo cáo vận chuyển. Đối soát chi phí được thực hiện định kỳ theo thỏa thuận.",
        },
      ],
      services: [
        {
          title: "Vận chuyển hàng lẻ (LTL)",
          desc: "Phù hợp cho các lô hàng nhỏ, gom hàng từ nhiều khách hàng để tối ưu chi phí. Thời gian giao hàng từ 2-5 ngày tùy tuyến.",
        },
        {
          title: "Vận chuyển hàng nguyên xe (FTL)",
          desc: "Dành cho lô hàng lớn, chiếm toàn bộ hoặc phần lớn xe. Đảm bảo thời gian nhanh hơn và ít rủi ro hư hỏng do không phải bốc dỡ nhiều lần.",
        },
        {
          title: "Vận chuyển hàng lạnh",
          desc: "Sử dụng xe container lạnh, duy trì nhiệt độ từ -20°C đến +20°C. Phù hợp cho thực phẩm, dược phẩm, hóa chất cần bảo quản đặc biệt.",
        },
        {
          title: "Vận chuyển hàng dễ vỡ",
          desc: "Đóng gói chuyên nghiệp, sử dụng vật liệu chống sốc, vận chuyển cẩn thận. Có bảo hiểm hàng hóa tùy chọn.",
        },
        {
          title: "Vận chuyển hàng có giá trị cao",
          desc: "Áp dụng quy trình bảo mật nghiêm ngặt, có nhân viên áp tải (nếu yêu cầu), bảo hiểm đầy đủ và tracking 24/7.",
        },
        {
          title: "Vận chuyển nhanh (Express)",
          desc: "Dịch vụ giao hàng trong ngày hoặc qua đêm cho các tuyến nội thành và liên tỉnh gần. Phí cao hơn nhưng đảm bảo tốc độ.",
        },
      ],
      pricing: [
        { route: "TP.HCM → Hà Nội", price: "15.000 - 25.000 VNĐ/kg", time: "2-3 ngày" },
        { route: "TP.HCM → Đà Nẵng", price: "8.000 - 15.000 VNĐ/kg", time: "1-2 ngày" },
        { route: "TP.HCM → Cần Thơ", price: "5.000 - 10.000 VNĐ/kg", time: "1 ngày" },
        { route: "Hà Nội → Hải Phòng", price: "6.000 - 12.000 VNĐ/kg", time: "1 ngày" },
        { route: "Nội thành TP.HCM", price: "3.000 - 8.000 VNĐ/kg", time: "Trong ngày" },
      ],
      benefits: [
        "Mạng lưới rộng khắp: Phủ sóng 63 tỉnh thành với hơn 200 điểm giao nhận",
        "Đội xe đa dạng: Từ 500kg đến 30 tấn, đáp ứng mọi loại hàng hóa",
        "Tracking thời gian thực: Cập nhật trạng thái tại mọi mốc quan trọng",
        "SLA rõ ràng: Cam kết thời gian giao hàng theo từng tuyến, bồi thường nếu vi phạm",
        "Giá cả minh bạch: Bảng giá công khai, không phát sinh chi phí ẩn",
        "Hỗ trợ 24/7: Hotline luôn sẵn sàng xử lý yêu cầu và sự cố",
        "Bảo hiểm hàng hóa: Tùy chọn mua bảo hiểm để bảo vệ tài sản",
        "Đối soát nhanh: Hóa đơn và báo cáo được gửi ngay sau khi hoàn tất",
      ],
      faq: [
        {
          q: "Thời gian vận chuyển từ TP.HCM đến Hà Nội mất bao lâu?",
          a: "Thông thường từ 2-3 ngày làm việc, tùy thuộc vào loại hàng và phương thức vận chuyển. Với dịch vụ Express có thể giao trong 24-36 giờ.",
        },
        {
          q: "NNL có nhận vận chuyển hàng lẻ không?",
          a: "Có, chúng tôi cung cấp dịch vụ LTL (Less Than Truckload) phù hợp cho các lô hàng nhỏ. Hàng sẽ được gom với các lô hàng khác để tối ưu chi phí.",
        },
        {
          q: "Làm sao để theo dõi hàng hóa?",
          a: "Sau khi nhận hàng, bạn sẽ nhận được mã vận đơn. Bạn có thể tra cứu trên website hoặc nhận thông báo tự động qua SMS/Email tại các mốc: nhận hàng, đang vận chuyển, đến kho, đang giao, đã giao.",
        },
        {
          q: "Chi phí vận chuyển được tính như thế nào?",
          a: "Giá được tính dựa trên: khối lượng/thể tích (lấy giá trị lớn hơn), tuyến đường, loại hàng, và dịch vụ bổ sung (bảo hiểm, áp tải, giao ngoài giờ...). Chúng tôi sẽ báo giá chi tiết trước khi nhận hàng.",
        },
        {
          q: "NNL có bảo hiểm hàng hóa không?",
          a: "Có, khách hàng có thể mua bảo hiểm hàng hóa tùy chọn với mức phí 0.3-0.5% giá trị hàng. Trong trường hợp mất mát, hư hỏng, NNL sẽ hỗ trợ làm thủ tục bồi thường.",
        },
        {
          q: "Có thể yêu cầu giao hàng ngoài giờ hành chính không?",
          a: "Có, chúng tôi hỗ trợ giao hàng ngoài giờ (sau 18h, cuối tuần, ngày lễ) với phụ phí. Vui lòng thông báo trước khi đặt hàng.",
        },
      ],
    },
  },
  "van-chuyen-di-my": {
    title: "Vận chuyển đi Mỹ",
    content: [
      "Dịch vụ giao nhận quốc tế đi Mỹ của NNL Logistics bao gồm vận chuyển đường biển (FCL/LCL) và đường hàng không, phù hợp với mọi quy mô lô hàng từ cá nhân đến doanh nghiệp.",
      "Chúng tôi hỗ trợ đầy đủ thủ tục hải quan, chứng từ xuất nhập khẩu, tư vấn Incoterms và lựa chọn phương thức vận chuyển tối ưu. Đội ngũ chuyên nghiệp sẽ theo dõi lô hàng từ điểm xuất phát đến điểm đến cuối cùng.",
      "NNL có mạng lưới đối tác uy tín tại các cảng biển và sân bay lớn của Mỹ, đảm bảo thời gian vận chuyển nhanh chóng và chi phí cạnh tranh. Chúng tôi cung cấp bảo hiểm hàng hóa và hỗ trợ xử lý sự cố khi cần thiết.",
    ],
  },
  "van-chuyen-di-uc": {
    title: "Vận chuyển đi Úc",
    content: [
      "Dịch vụ giao nhận quốc tế đi Úc của NNL Logistics cung cấp giải pháp vận chuyển đường biển và hàng không với thời gian vận chuyển linh hoạt và chi phí hợp lý.",
      "Chúng tôi am hiểu các quy định hải quan và yêu cầu chứng từ của Úc, hỗ trợ khách hàng hoàn thiện thủ tục xuất nhập khẩu một cách nhanh chóng và chính xác. Đội ngũ tư vấn sẽ hướng dẫn lựa chọn Incoterms phù hợp và chuẩn bị bộ chứng từ đầy đủ.",
      "NNL đảm bảo tracking lô hàng theo thời gian thực, cập nhật trạng thái tại các mốc quan trọng: nhận hàng, xuất cảng, nhập cảng, thông quan và giao hàng. Khách hàng có thể theo dõi trực tuyến hoặc nhận thông báo qua email/SMS.",
    ],
  },
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const resolvedParams = await Promise.resolve(params);
  const service = serviceData[resolvedParams.slug];

  if (!service) {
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
        <main className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-zinc-950">Dịch vụ không tồn tại</h1>
          <Link href="/services" className="mt-4 inline-block text-[#0B3A8B] hover:underline">
            ← Quay lại danh sách dịch vụ
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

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
        <PageBanner title={service.title} />

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <Breadcrumb title={service.title} />

            <div className="mt-8">
              <div className="mb-8 aspect-video overflow-hidden rounded-2xl bg-zinc-100">
                <div className="h-full w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
              </div>

              <div className="prose prose-zinc max-w-none">
                {service.content.map((para, i) => (
                  <p key={i} className="mb-4 text-base leading-7 text-zinc-700">
                    {para}
                  </p>
                ))}

                {service.sections?.intro && (
                  <p className="mb-4 mt-8 text-base leading-7 text-zinc-700">
                    {service.sections.intro}
                  </p>
                )}
              </div>

              <div className="mt-10">
                <h3 className="text-lg font-extrabold text-[#0B3A8B]">
                  Liên hệ tư vấn
                </h3>
                <p className="mt-2 text-base leading-7 text-zinc-700">
                  Để nhận báo giá và tư vấn chi tiết về dịch vụ, vui lòng liên hệ:
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-base">
                  <a
                    href="tel:0900000000"
                    className="font-semibold text-[#0B3A8B] hover:underline"
                  >
                    📞 0900 000 000
                  </a>
                  <a
                    href="mailto:sales@nnl-logistics.vn"
                    className="font-semibold text-[#0B3A8B] hover:underline"
                  >
                    ✉️ sales@nnl-logistics.vn
                  </a>
                </div>
                <Link
                  href="/contact"
                  className="mt-4 inline-block rounded-lg bg-[#0B3A8B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
                >
                  Gửi yêu cầu tư vấn
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
