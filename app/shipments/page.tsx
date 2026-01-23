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
      created: { text: "Đã tạo đơn", color: "bg-gray-100 text-gray-800" },
      imported: { text: "Đã nhập khẩu", color: "bg-blue-100 text-blue-800" },
      exported: { text: "Đã xuất khẩu", color: "bg-purple-100 text-purple-800" },
      delivered: { text: "Đã phát thành công", color: "bg-green-100 text-green-800" },
      returned: { text: "Đã hoàn hàng", color: "bg-red-100 text-red-800" },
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

  const handlePrintShipment = (shipment: Shipment) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const statusInfo = getStatusLabel(shipment.status);
    const formattedDate = formatDate(shipment.createdAt);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Vận đơn ${shipment.trackingNumber}</title>
          <meta charset="UTF-8">
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
              color: #333;
            }
            .header {
              text-align: center;
              margin-bottom: 40px;
              border-bottom: 3px solid #0B3A8B;
              padding-bottom: 20px;
            }
            .header h1 {
              color: #0B3A8B;
              font-size: 28px;
              margin-bottom: 10px;
            }
            .header .company {
              font-size: 18px;
              font-weight: bold;
              color: #666;
            }
            .info-section {
              margin-bottom: 30px;
            }
            .info-section h2 {
              color: #0B3A8B;
              font-size: 18px;
              margin-bottom: 15px;
              border-bottom: 2px solid #0B3A8B;
              padding-bottom: 5px;
            }
            .info-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin-bottom: 20px;
            }
            .info-item {
              margin-bottom: 10px;
            }
            .info-label {
              font-weight: bold;
              color: #555;
              margin-bottom: 5px;
            }
            .info-value {
              color: #333;
            }
            .table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 15px;
            }
            .table th,
            .table td {
              border: 1px solid #ddd;
              padding: 10px;
              text-align: left;
            }
            .table th {
              background-color: #0B3A8B;
              color: white;
              font-weight: bold;
            }
            .table tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            .status-badge {
              display: inline-block;
              padding: 5px 15px;
              border-radius: 20px;
              font-weight: bold;
              font-size: 14px;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              color: #666;
              font-size: 12px;
              border-top: 1px solid #ddd;
              padding-top: 20px;
            }
            @media print {
              body {
                padding: 20px;
              }
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>VẬN ĐƠN VẬN CHUYỂN</h1>
            <div class="company">CÔNG TY CỔ PHẦN NNL LOGISTICS</div>
          </div>

          <div class="info-section">
            <h2>Thông tin vận đơn</h2>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Số vận đơn:</div>
                <div class="info-value">${shipment.trackingNumber}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Ngày tạo:</div>
                <div class="info-value">${formattedDate}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Trạng thái:</div>
                <div class="info-value">
                  <span class="status-badge" style="background-color: ${statusInfo.color.includes('yellow') ? '#fef3c7' : statusInfo.color.includes('blue') ? '#dbeafe' : statusInfo.color.includes('green') ? '#d1fae5' : '#fee2e2'}; color: ${statusInfo.color.includes('yellow') ? '#92400e' : statusInfo.color.includes('blue') ? '#1e40af' : statusInfo.color.includes('green') ? '#065f46' : '#991b1b'};">${statusInfo.text}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-label">Loại dịch vụ:</div>
                <div class="info-value">${shipment.serviceType}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Dịch vụ vận chuyển:</div>
                <div class="info-value">${shipment.shippingService}</div>
              </div>
            </div>
          </div>

          <div class="info-section">
            <h2>Thông tin người gửi</h2>
            <div class="info-item">
              <div class="info-label">Tên người gửi:</div>
              <div class="info-value">${shipment.senderName}</div>
            </div>
          </div>

          <div class="info-section">
            <h2>Thông tin người nhận</h2>
            <div class="info-item">
              <div class="info-label">Tên người nhận:</div>
              <div class="info-value">${shipment.receiverName}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Địa chỉ:</div>
              <div class="info-value">${shipment.receiverAddress}</div>
            </div>
          </div>

          ${shipment.packages && shipment.packages.length > 0 ? `
          <div class="info-section">
            <h2>Thông tin kiện hàng</h2>
            <table class="table">
              <thead>
                <tr>
                  <th>Loại</th>
                  <th>Kích thước (cm)</th>
                  <th>Cân nặng (kg)</th>
                </tr>
              </thead>
              <tbody>
                ${shipment.packages.map(pkg => `
                  <tr>
                    <td>${pkg.type}</td>
                    <td>${pkg.length} x ${pkg.width} x ${pkg.height}</td>
                    <td>${pkg.weight}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${shipment.products && shipment.products.length > 0 ? `
          <div class="info-section">
            <h2>Thông tin sản phẩm</h2>
            <table class="table">
              <thead>
                <tr>
                  <th>Mô tả</th>
                  <th>Số lượng</th>
                  <th>Đơn vị</th>
                  <th>Giá</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                ${shipment.products.map(product => `
                  <tr>
                    <td>${product.description}</td>
                    <td>${product.quantity}</td>
                    <td>${product.unit}</td>
                    <td>${product.price.toLocaleString('vi-VN')} đ</td>
                    <td>${product.totalValue.toLocaleString('vi-VN')} đ</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          <div class="footer">
            <p>Vận đơn này được tạo bởi hệ thống NNL Logistics</p>
            <p>Ngày in: ${new Date().toLocaleString('vi-VN')}</p>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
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
              onClick={() => setFilterStatus("created")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "created"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đã tạo đơn
            </button>
            <button
              onClick={() => setFilterStatus("imported")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "imported"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đã nhập khẩu
            </button>
            <button
              onClick={() => setFilterStatus("exported")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "exported"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đã xuất khẩu
            </button>
            <button
              onClick={() => setFilterStatus("delivered")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "delivered"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đã phát thành công
            </button>
            <button
              onClick={() => setFilterStatus("returned")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterStatus === "returned"
                  ? "bg-[#0B3A8B] text-white"
                  : "bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              Đã hoàn hàng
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
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/track-shipment?tracking=${shipment.trackingNumber}`}
                              className="text-sm font-semibold text-[#0B3A8B] hover:text-[#0A347D] hover:underline"
                            >
                              Xem chi tiết
                            </Link>
                            <button
                              onClick={() => handlePrintShipment(shipment)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
                              title="In vận đơn"
                            >
                              <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                                />
                              </svg>
                              In vận đơn
                            </button>
                          </div>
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
