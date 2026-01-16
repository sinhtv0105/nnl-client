type NewsItem = {
  title: string;
  date: string;
  excerpt: string;
};

function Thumb({ variant }: { variant: "large" | "small" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-zinc-200 ${
        variant === "large" ? "min-h-[320px] lg:min-h-[420px]" : "h-36 w-56 shrink-0"
      }`}
    >
      <div className="h-full w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
    </div>
  );
}

function DateRow({ date }: { date: string }) {
  return (
    <div className="mt-3 flex items-center gap-2 text-sm text-zinc-600">
      <span aria-hidden>🗓</span>
      <span>{date}</span>
    </div>
  );
}

export function LatestNews({
  featured = {
    title: "5 cách giảm chi phí vận tải mà vẫn đảm bảo đúng hẹn",
    date: "09/01/2026",
    excerpt:
      "Gợi ý tối ưu tuyến, gom hàng, lựa chọn phương thức và thiết kế SLA/KPI để giảm chi phí nhưng vẫn kiểm soát lead time.",
  },
  items = [
    {
      title: "Tối ưu lead time vận tải Bắc–Nam cho doanh nghiệp",
      date: "08/01/2026",
      excerpt:
        "Phân tích các điểm nghẽn thường gặp, lựa chọn tuyến và lịch xe phù hợp để giảm thời gian giao hàng...",
    },
    {
      title: "Checklist chứng từ xuất nhập khẩu cơ bản (2026)",
      date: "05/01/2026",
      excerpt:
        "Gợi ý bộ chứng từ, lưu ý HS code/C/O và các lỗi phổ biến gây chậm thông quan...",
    },
    {
      title: "Kinh nghiệm quản lý tồn kho & fulfillment cho kênh phân phối",
      date: "02/01/2026",
      excerpt:
        "Cách thiết kế quy trình nhập/xuất kho, picking/packing và đối soát để giảm sai lệch...",
    },
  ],
}: {
  featured?: NewsItem;
  items?: NewsItem[];
}) {
  return (
    <section aria-label="Tin tức mới nhất" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-[#0B3A8B] md:text-5xl">
            TIN TỨC MỚI NHẤT
          </h2>
          <div className="mt-4 h-1 w-72 rounded-full bg-red-500" />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Featured */}
          <article>
            <Thumb variant="large" />
            <h3 className="mt-6 text-3xl font-extrabold tracking-wide text-[#0B3A8B]">
              {featured.title}
            </h3>
            <DateRow date={featured.date} />
            <p className="mt-3 text-sm leading-7 text-zinc-600">{featured.excerpt}</p>
            <a
              href="/news"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700"
            >
              Đọc thêm <span aria-hidden>→</span>
            </a>
          </article>

          {/* Right list */}
          <div className="grid gap-8">
            {items.slice(0, 3).map((n) => (
              <article key={n.title} className="grid gap-4 sm:grid-cols-[224px_1fr]">
                <div className="sm:pt-1">
                  <Thumb variant="small" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-extrabold text-[#0B3A8B]">
                    {n.title}
                  </h3>
                  <DateRow date={n.date} />
                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-600">
                    {n.excerpt}
                  </p>
                  <a
                    href="/news"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700"
                  >
                    Đọc thêm <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href="/news"
            className="inline-flex items-center justify-center rounded-xl bg-[#0B3A8B] px-10 py-4 text-sm font-bold text-white hover:bg-[#0A347D]"
          >
            Xem thêm
          </a>
        </div>
      </div>
    </section>
  );
}

