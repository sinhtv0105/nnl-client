export function TopBar() {
  return (
    <div className="border-b border-zinc-200/70 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-sm text-zinc-700 md:px-6">
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">Hotline:</span>
          <a className="font-medium text-zinc-900" href="tel:+84900000000">
            0900 000 000
          </a>
          <span className="text-zinc-300">|</span>
          <a className="hover:text-zinc-900" href="mailto:sales@nnl-logistics.vn">
            sales@nnl-logistics.vn
          </a>
        </div>
      </div>
    </div>
  );
}

