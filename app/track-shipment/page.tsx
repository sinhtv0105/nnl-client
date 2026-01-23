"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";
import {
  getShipmentByTrackingNumber,
  type Shipment,
  type TrackingEvent,
} from "../lib/shipments";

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

function TrackingForm({
  onTrack,
  initialTrackingNumber,
}: {
  onTrack: (trackingNumber: string) => void;
  initialTrackingNumber?: string;
}) {
  const [trackingNumber, setTrackingNumber] = useState(
    initialTrackingNumber || ""
  );

  useEffect(() => {
    if (initialTrackingNumber) {
      setTrackingNumber(initialTrackingNumber);
    }
  }, [initialTrackingNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      onTrack(trackingNumber.trim());
    }
  };

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-2xl px-4 md:px-6">
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-center text-xl font-extrabold text-[#0B3A8B]">
            Tra cứu vận đơn
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="trackingNumber"
                className="mb-2 block text-sm font-semibold text-zinc-800"
              >
                Nhập số vận đơn
              </label>
              <input
                type="text"
                id="trackingNumber"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                placeholder="VD: NNL12345678"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#0B3A8B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2"
            >
              Tra cứu
            </button>
          </form>
          <div className="mt-6 text-center text-xs text-zinc-500">
            <p>Ví dụ số vận đơn để test:</p>
            <p className="mt-1 font-semibold">
              NNL12345678, NNL87654321, NNL11223344, NNL99887766
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrackingTimeline({ events }: { events: TrackingEvent[] }) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        );
      case "exported":
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
            <svg
              className="h-6 w-6 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        );
      case "imported":
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
            <svg
              className="h-6 w-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        );
      case "returned":
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
            <svg
              className="h-6 w-6 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        );
      default:
        return (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
            <svg
              className="h-6 w-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        );
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "created":
        return "Đã tạo đơn";
      case "imported":
        return "Đã nhập khẩu";
      case "exported":
        return "Đã xuất khẩu";
      case "delivered":
        return "Đã phát thành công";
      case "returned":
        return "Đã hoàn hàng";
      default:
        return "Đã tạo đơn";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-zinc-200" />

      <div className="space-y-8">
        {events.map((event, index) => (
          <div key={event.id} className="relative flex gap-6">
            {/* Icon */}
            <div className="relative z-10">{getStatusIcon(event.status)}</div>

            {/* Content */}
            <div className="flex-1 pb-8">
              <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-sm font-extrabold text-zinc-900">
                        {getStatusLabel(event.status)}
                      </span>
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-700">
                        {event.location}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-600">{event.description}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <div className="text-xs font-semibold text-zinc-500">
                      {formatDate(event.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShipmentDetails({ shipment }: { shipment: Shipment }) {
  const getStatusLabel = (status: string) => {
    const labels: Record<string, { text: string; color: string }> = {
      created: { text: "Đã tạo đơn", color: "bg-gray-100 text-gray-800" },
      imported: { text: "Đã nhập khẩu", color: "bg-blue-100 text-blue-800" },
      exported: { text: "Đã xuất khẩu", color: "bg-purple-100 text-purple-800" },
      delivered: { text: "Đã phát thành công", color: "bg-green-100 text-green-800" },
      returned: { text: "Đã hoàn hàng", color: "bg-red-100 text-red-800" },
    };
    return (
      labels[status] || { text: status, color: "bg-zinc-100 text-zinc-800" }
    );
  };

  const statusInfo = getStatusLabel(shipment.status);

  return (
    <section className="bg-zinc-50 py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        {/* Shipment Info Card */}
        <div className="mb-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg">
          <div className="mb-6 flex items-center justify-between border-b border-zinc-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0B3A8B]">
                Thông tin vận đơn
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                Số vận đơn:{" "}
                <span className="font-semibold text-zinc-900">
                  {shipment.trackingNumber}
                </span>
              </p>
            </div>
            <span
              className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${statusInfo.color}`}
            >
              {statusInfo.text}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-zinc-700">
                Người gửi
              </h3>
              <p className="text-sm text-zinc-800">{shipment.senderName}</p>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold text-zinc-700">
                Người nhận
              </h3>
              <p className="text-sm text-zinc-800">{shipment.receiverName}</p>
              <p className="mt-1 text-sm text-zinc-600">
                {shipment.receiverAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Tracking Timeline */}
        {shipment.trackingHistory && shipment.trackingHistory.length > 0 && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg">
            <h2 className="mb-6 text-xl font-extrabold text-[#0B3A8B]">
              Lịch sử vận chuyển
            </h2>
            <TrackingTimeline events={shipment.trackingHistory} />
          </div>
        )}
      </div>
    </section>
  );
}

function TrackShipmentContent() {
  const searchParams = useSearchParams();
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState<string>("");
  const [trackingNumber, setTrackingNumber] = useState("");

  // Get tracking number from URL query parameter
  const urlTrackingNumber = searchParams.get("tracking") || "";

  useEffect(() => {
    // Auto-track if tracking number is provided in URL
    if (urlTrackingNumber) {
      handleTrack(urlTrackingNumber);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlTrackingNumber]);

  const handleTrack = (trackingNum: string) => {
    setTrackingNumber(trackingNum);
    const found = getShipmentByTrackingNumber(trackingNum);
    if (found) {
      setShipment(found);
      setError("");
    } else {
      setShipment(null);
      setError("Không tìm thấy vận đơn với số vận đơn này.");
    }
  };

  return (
    <>
      <PageBanner title="KIỂM TRA VẬN ĐƠN" />
      <TrackingForm
        onTrack={handleTrack}
        initialTrackingNumber={urlTrackingNumber}
      />

      {error && (
        <section className="bg-white py-8">
          <div className="mx-auto max-w-2xl px-4 md:px-6">
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-center">
              <p className="text-sm font-semibold text-red-800">{error}</p>
              <p className="mt-2 text-xs text-red-600">
                Vui lòng kiểm tra lại số vận đơn hoặc liên hệ hotline để được hỗ
                trợ.
              </p>
            </div>
          </div>
        </section>
      )}

      {shipment && <ShipmentDetails shipment={shipment} />}
    </>
  );
}

export default function TrackShipmentPage() {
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
              {
                href: "/services/van-chuyen-trong-nuoc",
                label: "Vận chuyển trong nước",
              },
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
        <Suspense fallback={<div className="py-12 text-center">Đang tải...</div>}>
          <TrackShipmentContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
