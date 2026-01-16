export type ProductServiceItem = {
  title: string;
  desc: string;
};

function ArrowButton({ dir }: { dir: "left" | "right" }) {
  return (
    <button
      type="button"
      aria-label={dir === "left" ? "Prev" : "Next"}
      className="grid h-14 w-14 place-items-center rounded-full border-2 border-[#0B3A8B] bg-transparent text-[#0B3A8B] hover:bg-[#0B3A8B]/5"
    >
      <span className="text-2xl leading-none">{dir === "left" ? "←" : "→"}</span>
    </button>
  );
}

function Card({ item }: { item: ProductServiceItem }) {
  return (
    <div className="flex h-full min-w-0 flex-col">
      <div className="overflow-hidden rounded-2xl bg-zinc-200">
        {/* image placeholder */}
        <div className="aspect-[4/3] w-full bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
      </div>
      <div className="mt-6 min-h-[72px] break-words text-2xl font-extrabold leading-tight tracking-wide text-[#0B3A8B]">
        {item.title}
      </div>
      <p className="mt-3 min-h-[84px] break-words line-clamp-3 text-sm leading-7 text-zinc-600">
        {item.desc}
      </p>
      <a
        href="#lien-he"
        className="mt-auto inline-flex w-fit items-center gap-3 rounded-xl bg-[#0B3A8B] px-7 py-4 text-sm font-bold text-white hover:bg-[#0A347D]"
      >
        Tìm hiểu thêm <span aria-hidden>→</span>
      </a>
    </div>
  );
}

export function ProductsServices({
  title = "SẢN PHẨM VÀ\nDỊCH VỤ",
  items = [
    {
      title: "DỊCH VỤ VẬN CHUYỂN",
      desc: "Vận tải nội địa tuyến cố định và liên tỉnh, giao nhận tận nơi, theo dõi trạng thái và cam kết SLA theo tuyến.",
    },
    {
      title: "GIAO NHẬN QUỐC TẾ",
      desc: "Forwarding đường biển/đường hàng không, tư vấn Incoterms, lịch tàu/bay, theo dõi lô hàng và xử lý chứng từ.",
    },
    {
      title: "KHO BÃI & FULFILLMENT",
      desc: "Lưu kho, quản lý tồn, picking/packing, phân loại và đối soát theo yêu cầu, phù hợp DN thương mại điện tử & phân phối.",
    },
  ],
}: {
  title?: string;
  items?: ProductServiceItem[];
}) {
  return (
    <section
      id="san-pham-dich-vu"
      aria-label="Sản phẩm và dịch vụ"
      className="bg-[#EAF1FF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-start">
          {/* Left title + arrows */}
          <div>
            <h2 className="whitespace-pre-line text-4xl font-extrabold tracking-wide text-[#0B3A8B] md:text-5xl">
              {title}
            </h2>
            <div className="mt-4 h-1 w-56 rounded-full bg-red-500" />
            <div className="mt-14 flex items-center gap-6">
              <ArrowButton dir="left" />
              <ArrowButton dir="right" />
            </div>
          </div>

          {/* Cards */}
          <div className="grid items-stretch gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 3).map((it) => (
              <Card key={it.title} item={it} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

