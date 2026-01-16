"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";
import { getCurrentUser } from "../lib/auth";
import { getShipmentsByUserId, type Shipment } from "../lib/shipments";

export default function ShipmentsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const userShipments = getShipmentsByUserId(currentUser.id);
      setShipments(userShipments);
    } else {
      router.push("/login");
    }
  }, [router]);

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { text: string; color: string }> = {
      pending: { text: "Chờ xử lý", color: "bg-yellow-100 text-yellow-800" },
      in_transit: { text: "Đang vận chuyển", color: "bg-blue-100 text-blue-800" },
      delivered: { text: "Đã giao", color: "bg-green-100 text-green-800" },
      cancelled: { text: "Đã hủy", color: "bg-red-100 text-red-800" },
    };
    return labels[status] || { text: status, color: "bg-zinc-100 text-zinc-800" };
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

  const filteredShipments =
    filterStatus === "all"
      ? shipments
      : shipments.filter((s) => s.status === filterStatus);

  if (!user) {
    return null; // Will redirect to login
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

      <main className="bg-zinc-50 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
            {/* Sidebar */}
            <div className="space-y-2">
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <nav className="space-y-1">
                  <Link
                    href="/profile"
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      pathname === "/profile"
                        ? "bg-[#0B3A8B] text-white"
                        : "text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Thông tin tài khoản
                  </Link>
                  <Link
                    href="/shipments"
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      pathname === "/shipments"
                        ? "bg-[#0B3A8B] text-white"
                        : "text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                      />
                    </svg>
                    Quản lý vận đơn
                  </Link>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0B3A8B]">
                    Quản lý vận đơn
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Xem và quản lý các vận đơn đã tạo
                  </p>
                </div>
                <Link
                  href="/create-shipment"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Tạo vận đơn mới
                </Link>
              </div>

              {/* Filter */}
              <div className="mb-6 flex gap-2">
            <button
              onClick={() => setFilterStatus("all")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "all"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilterStatus("pending")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "pending"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Chờ xử lý
            </button>
            <button
              onClick={() => setFilterStatus("in_transit")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "in_transit"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đang vận chuyển
            </button>
            <button
              onClick={() => setFilterStatus("delivered")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "delivered"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đã giao
            </button>
              </div>

              {/* Shipments Table */}
              {filteredShipments.length === 0 ? (
            <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center">
              <svg
                className="mx-auto h-12 w-12 text-zinc-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p className="mt-4 text-sm font-semibold text-zinc-700">
                Chưa có vận đơn nào
              </p>
              <p className="mt-2 text-sm text-zinc-600">
                Tạo vận đơn mới để bắt đầu
              </p>
              <Link
                href="/create-shipment"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
              >
                Tạo vận đơn mới
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white">
              <table className="w-full">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Số vận đơn
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Người nhận
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Địa chỉ
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Loại dịch vụ
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Dịch vụ vận chuyển
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Trạng thái
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Ngày tạo
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-700">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 bg-white">
                  {filteredShipments.map((shipment) => {
                    const statusInfo = getStatusLabel(shipment.status);
                    return (
                      <tr
                        key={shipment.id}
                        className="hover:bg-zinc-50 transition-colors"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <Link
                            href={`/track-shipment?tracking=${shipment.trackingNumber}`}
                            className="text-sm font-semibold text-[#0B3A8B] hover:text-[#0A347D] hover:underline"
                          >
                            {shipment.trackingNumber}
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-zinc-800">
                            {shipment.receiverName}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-sm text-zinc-600 max-w-xs truncate block">
                            {shipment.receiverAddress}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="text-sm text-zinc-800">
                            {shipment.serviceType}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="text-sm text-zinc-800">
                            {shipment.shippingService}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusInfo.color}`}
                          >
                            {statusInfo.text}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="text-sm text-zinc-600">
                            {formatDate(shipment.createdAt)}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <Link
                            href={`/track-shipment?tracking=${shipment.trackingNumber}`}
                            className="text-sm font-semibold text-[#0B3A8B] hover:text-[#0A347D] hover:underline"
                          >
                            Xem chi tiết
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
