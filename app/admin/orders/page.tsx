"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface TimelineEvent {
  id: string;
  status: string;
  location: string;
  description: string;
  timestamp: string;
}

interface Order {
  id: string;
  date: string;
  service: string;
  senderName?: string;
  recipient: string;
  status: string;
  paymentStatus?: string;
  hasDetails?: boolean;
  shippingProvider?: "DHL" | "FedEx" | "UPS" | "self" | null;
  trackingNumber?: string;
  timeline?: TimelineEvent[];
}

export default function AdminOrders() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("2025-12-01");
  const [endDate, setEndDate] = useState("2026-01-31");


  // Mock data - convert to state for editing
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "2024101321",
      date: "19-01-2026 16:03:50",
      service: "KSN-CAD",
      senderName: "Trần Thị Kim Oanh",
      recipient: "Michele Le",
      status: "created",
      hasDetails: false,
    },
    {
      id: "2024101198",
      date: "19-01-2026 15:45:32",
      service: "AIR-EU-DHL-PRIORITY",
      senderName: "Nguyễn Văn A",
      recipient: "LE THI DIEM",
      status: "exported",
      hasDetails: true,
    },
    {
      id: "2024094570",
      date: "18-01-2026 14:20:15",
      service: "AIR-USA-ECONOMY",
      senderName: "Trần Thị B",
      recipient: "PHẠM THỊ XI",
      status: "delivered",
      hasDetails: true,
    },
    {
      id: "2024093055",
      date: "18-01-2026 13:10:22",
      service: "AIR-AU",
      senderName: "Lê Văn C",
      recipient: "Kim Ha",
      status: "exported",
      hasDetails: true,
    },
    {
      id: "2024092446",
      date: "17-01-2026 11:30:45",
      service: "KSN-UK",
      senderName: "Trần Thị Kim Oanh",
      recipient: "Vu Chi Khanh My",
      status: "created",
      hasDetails: true,
    },
    {
      id: "2024091234",
      date: "17-01-2026 10:15:30",
      service: "AIR-EU-DHL-PRIORITY",
      senderName: "Phạm Thị D",
      recipient: "VO NGOC DIEP NGUYEN",
      status: "delivered",
      hasDetails: false,
    },
    {
      id: "2024089876",
      date: "16-01-2026 09:45:12",
      service: "KSN-CAD",
      senderName: "Nguyễn Văn A",
      recipient: "Phuong Le",
      status: "exported",
      hasDetails: false,
    },
    {
      id: "2024087654",
      date: "16-01-2026 08:20:55",
      service: "AIR-USA-ECONOMY",
      senderName: "Trần Thị B",
      recipient: "DIEM PHAN",
      status: "created",
      hasDetails: false,
    },
    {
      id: "2024085432",
      date: "15-01-2026 16:50:33",
      service: "AIR-AU",
      senderName: "Lê Văn C",
      recipient: "Nhu Nguyen",
      status: "delivered",
      hasDetails: false,
    },
    {
      id: "2024083210",
      date: "15-01-2026 15:25:18",
      service: "KSN-UK",
      senderName: "Phạm Thị D",
      recipient: "THANH TRUC NGUYEN",
      status: "exported",
      paymentStatus: "Ex",
      hasDetails: false,
    },
  ]);

  const getStatusButtonClass = (status: string) => {
    switch (status) {
      case "created":
        return "bg-gray-600 text-white";
      case "imported":
        return "bg-blue-600 text-white";
      case "exported":
        return "bg-purple-600 text-white";
      case "delivered":
        return "bg-green-600 text-white";
      case "returned":
        return "bg-red-600 text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      created: "Đã tạo đơn",
      imported: "Đã nhập khẩu",
      exported: "Đã xuất khẩu",
      delivered: "Đã phát thành công",
      returned: "Đã hoàn hàng",
    };
    return labels[status] || status;
  };

  const formatDate = (dateString: string) => {
    const [date, time] = dateString.split(" ");
    const [day, month, year] = date.split("-");
    return `${day}/${month}/${year} ${time}`;
  };

  const handleOrderClick = (orderId: string) => {
    router.push(`/admin/orders/${orderId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-[#1e3a5f]">Quản lý đơn hàng</h2>
        <button
          onClick={() => router.push("/admin/orders/create")}
          className="bg-green-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tạo đơn hàng
        </button>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Row 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Từ ngày đến ngày
            </label>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
              <span className="text-gray-500">-</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trạng thái
            </label>
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm">
              <option>Tất cả</option>
              <option value="created">Đã tạo đơn</option>
              <option value="imported">Đã nhập khẩu</option>
              <option value="exported">Đã xuất khẩu</option>
              <option value="delivered">Đã phát thành công</option>
              <option value="returned">Đã hoàn hàng</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Row 2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tìm kiếm theo
            </label>
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm">
              <option>Tất cả</option>
              <option>ID Bill</option>
              <option>Người nhận</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tìm kiếm
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập nội dung bạn muốn tìm kiếm"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-4">
          <button className="bg-green-600 text-white px-6 py-2 rounded text-sm hover:bg-green-700 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Xuất File Excel
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0d9488] text-white">
                <th className="px-4 py-3 text-left text-sm font-medium">ID Bill</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Ngày</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Người Gửi</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Người Nhận</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order, index) => (
                <>
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={() => handleOrderClick(order.id)}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {order.id}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(order.date)}</td>
                    <td className="px-4 py-3 text-sm">{order.senderName || "—"}</td>
                    <td className="px-4 py-3 text-sm">{order.recipient}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded text-xs font-medium ${getStatusButtonClass(order.status)}`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                  </tr>
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
