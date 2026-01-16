type ActivityImage = {
  title: string;
  variant: "large" | "small";
};

function ActivityCard({ title, variant }: ActivityImage) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-zinc-200 shadow-sm ${
        variant === "large" ? "min-h-[320px] lg:min-h-[520px]" : "min-h-[220px] lg:min-h-[260px]"
      }`}
    >
      {/* image placeholder */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,196,0,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,180,255,0.25),transparent_55%),radial-gradient(circle_at_50%_75%,rgba(0,200,120,0.22),transparent_55%),linear-gradient(180deg,rgba(11,58,139,0.10),transparent_60%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.55))]" />

      <div className="absolute bottom-4 left-4 right-4">
        <div className="text-lg font-extrabold tracking-wide text-white">
          {title}
        </div>
      </div>
    </div>
  );
}

export function ActivityGallery() {
  return (
    <section aria-label="Hình ảnh hoạt động" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div>
          <h2 className="text-4xl font-extrabold tracking-wide text-[#0B3A8B] md:text-5xl">
            HÌNH ẢNH HOẠT ĐỘNG
          </h2>
          <div className="mt-4 h-1 w-80 rounded-full bg-red-500" />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <ActivityCard title="Seminar" variant="large" />
          <ActivityCard title="Marriott Resort Đà Nẵng" variant="small" />
        </div>
      </div>
    </section>
  );
}

