import Link from "next/link";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";

type Post = {
  title: string;
  date: string;
  excerpt: string;
};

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

function Breadcrumb() {
  return (
    <div className="text-sm text-zinc-600">
      <Link href="/" className="hover:text-zinc-900">
        Trang chủ
      </Link>{" "}
      <span className="text-zinc-400">›</span>{" "}
      <span className="font-semibold text-[#0B3A8B]">Tin tức</span>
    </div>
  );
}

function Thumb() {
  return (
    <div className="overflow-hidden rounded-2xl bg-zinc-200">
      <div className="aspect-[16/10] w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
    </div>
  );
}

function DateRow({ date }: { date: string }) {
  return (
    <div className="mt-2 flex items-center gap-2 text-sm text-zinc-600">
      <span aria-hidden>🗓</span>
      <span>{date}</span>
    </div>
  );
}

function PostRow({ post, bigImage }: { post: Post; bigImage?: boolean }) {
  return (
    <article className={`grid gap-6 ${bigImage ? "lg:grid-cols-[420px_1fr]" : "lg:grid-cols-[420px_1fr]"}`}>
      <div className={bigImage ? "" : ""}>
        <Thumb />
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-extrabold text-[#0B3A8B] md:text-2xl">
          {post.title}
        </h3>
        <DateRow date={post.date} />
        <p className="mt-3 text-sm leading-7 text-zinc-600">{post.excerpt}</p>
        <a
          href="#"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700"
        >
          Đọc thêm <span aria-hidden>→</span>
        </a>
      </div>
    </article>
  );
}

function SidebarCard({
  title,
  posts,
}: {
  title: string;
  posts: Post[];
}) {
  return (
    <aside className="rounded-2xl bg-zinc-100 p-6">
      <div className="text-2xl font-extrabold text-[#0B3A8B]">{title}</div>
      <div className="mt-2 h-1 w-28 rounded-full bg-[#0B3A8B]" />
      <div className="mt-6 grid gap-6">
        {posts.map((p) => (
          <div key={p.title} className="grid gap-4 sm:grid-cols-[112px_1fr]">
            <div className="overflow-hidden rounded-xl bg-zinc-200">
              <div className="aspect-[4/3] w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
            </div>
            <div className="min-w-0">
              <div className="line-clamp-2 text-sm font-extrabold text-[#0B3A8B]">
                {p.title}
              </div>
              <DateRow date={p.date} />
              <a
                href="#"
                className="mt-1 inline-flex items-center gap-2 text-xs font-bold text-red-600 hover:text-red-700"
              >
                Đọc thêm <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default function NewsPage() {
  const posts: Post[] = [
    {
      title: "5 cách giảm chi phí vận tải mà vẫn đảm bảo đúng hẹn",
      date: "09/01/2026",
      excerpt:
        "Gợi ý tối ưu tuyến, gom hàng, lựa chọn phương thức và thiết kế SLA/KPI để giảm chi phí nhưng vẫn kiểm soát lead time.",
    },
    {
      title: "Tối ưu lead time vận tải Bắc–Nam cho doanh nghiệp",
      date: "08/01/2026",
      excerpt:
        "Phân tích các điểm nghẽn thường gặp, lựa chọn tuyến và lịch xe phù hợp để giảm thời gian giao hàng; cách thiết lập điểm chạm cập nhật trạng thái...",
    },
    {
      title: "Checklist chứng từ xuất nhập khẩu cơ bản (2026)",
      date: "05/01/2026",
      excerpt:
        "Gợi ý bộ chứng từ, lưu ý HS code/C/O và các lỗi phổ biến gây chậm thông quan; cách chuẩn hóa thông tin để giảm phát sinh...",
    },
  ];

  const newest: Post[] = [
    posts[0],
    posts[1],
    posts[2],
    {
      title: "Kinh nghiệm quản lý tồn kho & fulfillment cho kênh phân phối",
      date: "02/01/2026",
      excerpt: "",
    },
  ];

  const mostViewed: Post[] = [
    {
      title: "Thiết kế SLA vận chuyển: KPI nào cần theo dõi?",
      date: "29/12/2025",
      excerpt: "",
    },
  ];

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
        <PageBanner title="TIN TỨC" />

        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
          <Breadcrumb />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <section className="grid gap-10">
              {posts.map((p) => (
                <PostRow key={p.title} post={p} />
              ))}
            </section>

            <div className="grid gap-10">
              <SidebarCard title="Tin mới nhất" posts={newest} />
              <SidebarCard title="Tin xem nhiều nhất" posts={mostViewed} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

