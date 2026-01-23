"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

interface TimelineEvent {
  id: string;
  status: string;
  location: string;
  description: string;
  timestamp: string;
}

interface ThirdPartyTracking {
  enabled: boolean;
  provider: "DHL" | "FedEx" | "UPS" | "";
  trackingNumber: string;
  timeline: TimelineEvent[];
}

interface PackageItem {
  id: string;
  name: string;
  unitType: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Package {
  id: string;
  hawbCode: string;
  type: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  convertedWeight: number;
  chargedWeight: number;
  status: string;
  trackingCode: string;
  items: PackageItem[];
}

interface Order {
  id: string;
  date: string;
  service: string;
  recipient: string;
  status: string;
  shippingProvider?: "DHL" | "FedEx" | "UPS" | "self" | null;
  trackingNumber?: string;
  timeline?: TimelineEvent[];
  // Thông tin người gửi
  senderCompany?: string;
  senderName?: string;
  senderPhone?: string;
  senderCountry?: string;
  senderProvince?: string;
  senderCity?: string;
  senderPostalCode?: string;
  senderAddress?: string;
  senderHasPickup?: boolean;
  senderPickupAddress?: string;
  // Thông tin người nhận
  recipientCompany?: string;
  recipientName?: string;
  recipientPhone?: string;
  recipientAddress?: string;
  recipientCity?: string;
  recipientPostCode?: string;
  recipientRegion?: string;
  recipientCountry?: string;
  // Thông tin dịch vụ
  serviceType?: string;
  brand?: string;
  signatureService?: string;
  // Thông tin thanh toán
  goodsType?: string;
  exportAs?: string;
  paymentStatus?: string;
  paymentMethod?: string;
  // Packages
  packages?: Package[];
}

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = params?.id as string;
  const [activeTab, setActiveTab] = useState<"batch" | "package">("batch");
  const [order, setOrder] = useState<Order | null>(null);
  const [manualTimeline, setManualTimeline] = useState<TimelineEvent[]>([]);
  const [thirdPartyTracking, setThirdPartyTracking] = useState<ThirdPartyTracking>({
    enabled: false,
    provider: "",
    trackingNumber: "",
    timeline: [],
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [newEvent, setNewEvent] = useState<Partial<TimelineEvent>>({
    status: "",
    location: "",
    description: "",
    timestamp: new Date().toISOString(),
  });
  const [showStatusModal, setShowStatusModal] = useState(false);

  useEffect(() => {
    // Đảm bảo 2 block "Thông tin người gửi" và "Thông tin người nhận" có cùng chiều cao
    const syncBlockHeights = () => {
      const senderBlock = document.getElementById('sender-info-block');
      const recipientBlock = document.getElementById('recipient-info-block');
      
      if (senderBlock && recipientBlock) {
        const senderHeight = senderBlock.offsetHeight;
        const recipientHeight = recipientBlock.offsetHeight;
        const maxHeight = Math.max(senderHeight, recipientHeight);
        
        senderBlock.style.height = `${maxHeight}px`;
        recipientBlock.style.height = `${maxHeight}px`;
      }
    };

    // Sync heights after order data is loaded
    if (order) {
      setTimeout(syncBlockHeights, 100);
    }
  }, [order]);

  useEffect(() => {
    // Mock data - trong thực tế sẽ fetch từ API
    const mockOrder: Order = {
      id: orderId,
      date: "19-01-2026 16:03:50",
      service: "AIR-EU-DHL-PRIORITY",
      recipient: "Vu Chi Khanh My",
      status: "created",
      senderCompany: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ NNL",
      senderName: "Trần Thị Kim Oanh",
      senderPhone: "02866837645",
      senderCountry: "VN",
      senderProvince: "Hồ Chí Minh",
      senderCity: "Quận 1",
      senderPostalCode: "700000",
      senderAddress: "123 Đường ABC, Phường XYZ",
      senderHasPickup: false,
      senderPickupAddress: "",
      recipientCompany: "Vu Chi Khanh My",
      recipientName: "Vu Chi Khanh My",
      recipientPhone: "0758818461",
      recipientAddress: "3 Allée du Seigle",
      recipientCity: "Montigny-le-Bretonneux",
      recipientPostCode: "78180",
      recipientRegion: "Yvelines",
      recipientCountry: "France",
      serviceType: "Chuyên tuyến",
      brand: "HCM",
      signatureService: "Không",
      goodsType: "HÀNG THƯỜNG",
      exportAs: "Gift (no commercial value)",
      paymentStatus: "Đã thanh toán",
      paymentMethod: "Thanh toán sau",
      packages: [
        {
          id: "1",
          hawbCode: orderId,
          type: "Carton",
          weight: 6,
          length: 36,
          width: 30,
          height: 30,
          convertedWeight: 5.4,
          chargedWeight: 6,
          status: "exported",
          trackingCode: "CT108245378DE",
          items: [
            { id: "1", name: "Áo thun", unitType: "Pcs", quantity: 4, unitPrice: 1, total: 4 },
            { id: "2", name: "Áo dệt kim", unitType: "Pcs", quantity: 2, unitPrice: 1.5, total: 3 },
            { id: "3", name: "Áo sơ mi tay dài", unitType: "Pcs", quantity: 2, unitPrice: 1.5, total: 3 },
            { id: "4", name: "Quần dài", unitType: "Pcs", quantity: 5, unitPrice: 2, total: 10 },
            { id: "5", name: "Áo polo", unitType: "Pcs", quantity: 2, unitPrice: 1, total: 2 },
            { id: "6", name: "Quần ngắn", unitType: "Pcs", quantity: 1, unitPrice: 2, total: 2 },
            { id: "7", name: "Áo lót", unitType: "Pcs", quantity: 2, unitPrice: 1, total: 2 },
            { id: "8", name: "Túi đeo chéo", unitType: "Pcs", quantity: 1, unitPrice: 2.5, total: 2.5 },
            { id: "9", name: "Băng keo", unitType: "Pcs", quantity: 2, unitPrice: 0.5, total: 1 },
            { id: "10", name: "Hộp đựng xà phòng", unitType: "Pcs", quantity: 1, unitPrice: 0.5, total: 0.5 },
            { id: "11", name: "Thùng rác mini", unitType: "Pcs", quantity: 1, unitPrice: 1, total: 1 },
            { id: "12", name: "Túi dán đựng đồ", unitType: "Pcs", quantity: 3, unitPrice: 0.5, total: 1.5 },
            { id: "13", name: "Giá đỡ điện thoại", unitType: "Pcs", quantity: 1, unitPrice: 1, total: 1 },
            { id: "14", name: "Phu kiện trang trí ô tô", unitType: "Pcs", quantity: 1, unitPrice: 1, total: 1 },
            { id: "15", name: "Quần lót", unitType: "Pcs", quantity: 10, unitPrice: 2, total: 20 },
          ],
        },
      ],
    };

    setOrder(mockOrder);
    // Khởi tạo từ order data
    if (mockOrder.shippingProvider && mockOrder.shippingProvider !== "self" && mockOrder.trackingNumber) {
      // Có tracking bên thứ 3
      setThirdPartyTracking({
        enabled: true,
        provider: mockOrder.shippingProvider as "DHL" | "FedEx" | "UPS",
        trackingNumber: mockOrder.trackingNumber,
        timeline: mockOrder.timeline?.filter((e) => e.description.includes(mockOrder.shippingProvider!)) || [],
      });
      // Timeline thủ công là phần còn lại
      setManualTimeline(mockOrder.timeline?.filter((e) => !e.description.includes(mockOrder.shippingProvider!)) || []);
    } else {
      // Chỉ có timeline thủ công
      setManualTimeline(mockOrder.timeline || []);
      setThirdPartyTracking({
        enabled: false,
        provider: "",
        trackingNumber: "",
        timeline: [],
      });
    }
  }, [orderId]);

  const mockFetchTrackingFromProvider = (provider: string, trackingNumber: string): TimelineEvent[] => {
    return [
      {
        id: "1",
        status: "exported",
        location: "Depot",
        description: `Package picked up by ${provider}`,
        timestamp: new Date().toISOString(),
      },
      {
        id: "2",
        status: "exported",
        location: "Transit Hub",
        description: `Package in transit via ${provider}`,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
    ];
  };

  // Lấy timeline kết hợp: timeline thủ công + timeline từ bên thứ 3
  const getCombinedTimeline = (): TimelineEvent[] => {
    const allTimelines: TimelineEvent[] = [];
    
    // Thêm timeline thủ công
    manualTimeline.forEach((event) => {
      allTimelines.push({
        ...event,
        description: `[Thủ công] ${event.description || event.status}`,
      });
    });
    
    // Thêm timeline từ bên thứ 3 nếu có
    if (thirdPartyTracking.enabled && thirdPartyTracking.provider) {
      thirdPartyTracking.timeline.forEach((event) => {
        allTimelines.push({
          ...event,
          description: `[${thirdPartyTracking.provider}] ${event.description || event.status}`,
        });
      });
    }
    
    // Sắp xếp theo timestamp (từ cũ đến mới)
    return allTimelines.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };

  const handleSaveShippingService = async () => {
    if (!order) return;

    const combinedTimeline = getCombinedTimeline();

    // Update order - trong thực tế sẽ call API
    setOrder({
      ...order,
      timeline: combinedTimeline,
      status: combinedTimeline.length > 0 ? "exported" : order.status,
    });

    alert("Đã lưu thay đổi thành công!");
  };

  const handleAddManualTimeline = () => {
    if (!newEvent.status || !newEvent.location) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }
    const event: TimelineEvent = {
      id: Date.now().toString(),
      status: newEvent.status,
      location: newEvent.location,
      description: newEvent.description || "",
      timestamp: newEvent.timestamp || new Date().toISOString(),
    };
    setManualTimeline([...manualTimeline, event]);
    setNewEvent({
      status: "",
      location: "",
      description: "",
      timestamp: new Date().toISOString(),
    });
    setShowAddForm(false);
  };

  const handleStartEdit = (eventId: string) => {
    setEditingEventId(eventId);
  };

  const handleCancelEdit = () => {
    setEditingEventId(null);
    setShowAddForm(false);
  };

  const handleUpdateManualTimelineEvent = (eventId: string, field: keyof TimelineEvent, value: string) => {
    setManualTimeline(
      manualTimeline.map((e) => (e.id === eventId ? { ...e, [field]: value } : e))
    );
  };

  const handleRemoveManualTimelineEvent = (eventId: string) => {
    setManualTimeline(manualTimeline.filter((e) => e.id !== eventId));
  };

  const handleSyncThirdPartyTracking = async () => {
    if (!thirdPartyTracking.enabled || !thirdPartyTracking.provider || !thirdPartyTracking.trackingNumber) return;

    const timeline = mockFetchTrackingFromProvider(thirdPartyTracking.provider, thirdPartyTracking.trackingNumber);
    setThirdPartyTracking({
      ...thirdPartyTracking,
      timeline,
    });
  };


  if (!order) {
    return <div className="p-6">Đang tải...</div>;
  }

  return (
    <div className="space-y-6 min-h-full">
      {/* Back Button */}
      <button
        onClick={() => router.push("/admin/orders")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span className="font-medium">Quay lại danh sách đơn hàng</span>
      </button>

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold text-[#1e3a5f]">Đơn hàng: {order.id}</h2>
          <div className="mt-2">
            <span className={`inline-block px-3 py-1 rounded text-sm font-medium ${
              order.status === "created" ? "bg-gray-600 text-white" :
              order.status === "imported" ? "bg-blue-600 text-white" :
              order.status === "exported" ? "bg-purple-600 text-white" :
              order.status === "delivered" ? "bg-green-600 text-white" :
              order.status === "returned" ? "bg-red-600 text-white" :
              "bg-gray-400 text-white"
            }`}>
              {order.status === "created" ? "Đã tạo đơn" :
               order.status === "imported" ? "Đã nhập khẩu" :
               order.status === "exported" ? "Đã xuất khẩu" :
               order.status === "delivered" ? "Đã phát thành công" :
               order.status === "returned" ? "Đã hoàn hàng" :
               order.status}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => router.push(`/admin/orders/${orderId}/edit`)}
            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Chỉnh sửa thông tin vận đơn
          </button>
          <button
            onClick={() => setShowStatusModal(true)}
            className="bg-[#1e3a5f] text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-[#1a3354]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Cập nhật trạng thái đơn hàng
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Label
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("batch")}
            className={`px-4 py-2 font-medium ${
              activeTab === "batch"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Thông tin lô hàng
          </button>
          <button
            onClick={() => setActiveTab("package")}
            className={`px-4 py-2 font-medium ${
              activeTab === "package"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Thông tin kiện hàng
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "batch" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <>
            {/* Left Column */}
            <div className="space-y-4 flex flex-col">
              {/* Sender Information */}
              <div className="bg-white rounded-lg border border-gray-200 p-4" id="sender-info-block">
                <h3 className="font-semibold mb-3">Thông tin người gửi</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-600">Công ty:</span>
                    <span className="font-medium ml-2">{order.senderCompany || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Người liên hệ:</span>
                    <span className="font-medium ml-2">{order.senderName || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Số Điện Thoại:</span>
                    <span className="font-medium ml-2">{order.senderPhone || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Quốc gia:</span>
                    <span className="font-medium ml-2">{order.senderCountry || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Tỉnh:</span>
                    <span className="font-medium ml-2">{order.senderProvince || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Thành Phố:</span>
                    <span className="font-medium ml-2">{order.senderCity || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Mã Bưu chính:</span>
                    <span className="font-medium ml-2">{order.senderPostalCode || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Địa chỉ:</span>
                    <span className="font-medium ml-2">{order.senderAddress || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Có pickup:</span>
                    <span className="font-medium ml-2">{order.senderHasPickup ? "Có" : "Không"}</span>
                  </div>
                  {order.senderHasPickup && order.senderPickupAddress && (
                    <div>
                      <span className="text-gray-600">Địa chỉ pickup:</span>
                      <span className="font-medium ml-2">{order.senderPickupAddress}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Shipping Service Setup */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-semibold mb-4">Thiết lập dịch vụ vận chuyển</h3>
                <div className="space-y-6">
                  {/* Timeline thủ công */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="block text-sm font-medium text-gray-700">
                        Timeline (Cập nhật thủ công)
                      </label>
                      <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        {showAddForm ? "Hủy" : "Thêm sự kiện"}
                      </button>
                    </div>

                    {/* Form thêm mới */}
                    {showAddForm && (
                      <div className="mb-4 border border-gray-200 rounded-lg p-4 bg-blue-50">
                        <h4 className="text-sm font-medium mb-3">Thêm sự kiện mới</h4>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">
                              Trạng thái <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={newEvent.status}
                              onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                              placeholder="Ví dụ: Đã nhận hàng"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">
                              Địa điểm <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={newEvent.location}
                              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                              placeholder="Ví dụ: Hồ Chí Minh"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-600 mb-1">Mô tả</label>
                            <input
                              type="text"
                              value={newEvent.description}
                              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                              placeholder="Mô tả chi tiết"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-600 mb-1">Thời gian</label>
                            <input
                              type="datetime-local"
                              value={newEvent.timestamp ? new Date(newEvent.timestamp).toISOString().slice(0, 16) : ""}
                              onChange={(e) =>
                                setNewEvent({
                                  ...newEvent,
                                  timestamp: new Date(e.target.value).toISOString(),
                                })
                              }
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={handleAddManualTimeline}
                            className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700"
                          >
                            Thêm
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="bg-gray-300 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-400"
                          >
                            Hủy
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Bảng hiển thị timeline */}
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">STT</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Trạng thái</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Địa điểm</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Mô tả</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">Thời gian</th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-700">Thao tác</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {manualTimeline.length === 0 ? (
                            <tr>
                              <td colSpan={6} className="px-4 py-8 text-center text-sm text-gray-500">
                                Chưa có sự kiện nào. Nhấn "Thêm sự kiện" để thêm.
                              </td>
                            </tr>
                          ) : (
                            manualTimeline.map((event, index) => (
                              <tr key={event.id} className="hover:bg-gray-50">
                                {editingEventId === event.id ? (
                                  <>
                                    <td className="px-4 py-3 text-sm">{index + 1}</td>
                                    <td className="px-4 py-3">
                                      <input
                                        type="text"
                                        value={event.status}
                                        onChange={(e) =>
                                          handleUpdateManualTimelineEvent(event.id, "status", e.target.value)
                                        }
                                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                      />
                                    </td>
                                    <td className="px-4 py-3">
                                      <input
                                        type="text"
                                        value={event.location}
                                        onChange={(e) =>
                                          handleUpdateManualTimelineEvent(event.id, "location", e.target.value)
                                        }
                                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                      />
                                    </td>
                                    <td className="px-4 py-3">
                                      <input
                                        type="text"
                                        value={event.description}
                                        onChange={(e) =>
                                          handleUpdateManualTimelineEvent(event.id, "description", e.target.value)
                                        }
                                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                      />
                                    </td>
                                    <td className="px-4 py-3">
                                      <input
                                        type="datetime-local"
                                        value={new Date(event.timestamp).toISOString().slice(0, 16)}
                                        onChange={(e) =>
                                          handleUpdateManualTimelineEvent(
                                            event.id,
                                            "timestamp",
                                            new Date(e.target.value).toISOString()
                                          )
                                        }
                                        className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                      />
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                      <button
                                        onClick={() => setEditingEventId(null)}
                                        className="text-green-600 hover:text-green-800 text-sm mr-2"
                                      >
                                        Lưu
                                      </button>
                                      <button
                                        onClick={handleCancelEdit}
                                        className="text-gray-600 hover:text-gray-800 text-sm"
                                      >
                                        Hủy
                                      </button>
                                    </td>
                                  </>
                                ) : (
                                  <>
                                    <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                                    <td className="px-4 py-3 text-sm">{event.status}</td>
                                    <td className="px-4 py-3 text-sm">{event.location}</td>
                                    <td className="px-4 py-3 text-sm">{event.description || "-"}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">
                                      {new Date(event.timestamp).toLocaleString("vi-VN")}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                      <div className="flex items-center justify-center gap-2">
                                        <button
                                          onClick={() => handleStartEdit(event.id)}
                                          className="text-blue-600 hover:text-blue-800 text-sm"
                                        >
                                          Sửa
                                        </button>
                                        <button
                                          onClick={() => handleRemoveManualTimelineEvent(event.id)}
                                          className="text-red-600 hover:text-red-800 text-sm"
                                        >
                                          Xóa
                                        </button>
                                      </div>
                                    </td>
                                  </>
                                )}
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Tiến độ vận chuyển */}
                  {getCombinedTimeline().length > 0 && (
                    <div className="border-t border-gray-300 pt-4">
                      <h4 className="font-medium text-sm mb-3">Tiến độ vận chuyển</h4>
                      <div className="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-3 bg-gray-50">
                        {getCombinedTimeline().map((event, idx) => (
                          <div
                            key={`${event.id}-${idx}`}
                            className="bg-white border border-gray-200 rounded p-3 text-sm"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="font-medium text-gray-800">{event.status}</div>
                                <div className="text-gray-600 text-xs mt-1">
                                  {event.location} - {event.description}
                                </div>
                                <div className="text-gray-500 text-xs mt-1">
                                  {new Date(event.timestamp).toLocaleString("vi-VN")}
                                </div>
                              </div>
                              <span
                                className={`text-xs px-2 py-1 rounded ${
                                  event.description.includes("[Thủ công]")
                                    ? "bg-green-100 text-green-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}
                              >
                                {event.description.includes("[Thủ công]") ? "Thủ công" : thirdPartyTracking.provider}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleSaveShippingService}
                    className="w-full bg-[#1e3a5f] text-white px-4 py-2 rounded hover:bg-[#1a3354]"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4 flex flex-col">
              {/* Recipient Information */}
              <div className="bg-white rounded-lg border border-gray-200 p-4" id="recipient-info-block">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Thông tin người nhận</h3>
                  {order.signatureService && (
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.signatureService === "Có" || order.signatureService === "Yes" || order.signatureService === true
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {order.signatureService === "Có" || order.signatureService === "Yes" || order.signatureService === true
                        ? "✓ Có chữ ký"
                        : "Không chữ ký"}
                    </span>
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-600">Công ty:</span>
                    <span className="font-medium ml-2">{order.recipientCompany || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Tên người nhận:</span>
                    <span className="font-medium ml-2">{order.recipientName || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Số Điện Thoại:</span>
                    <span className="font-medium ml-2">{order.recipientPhone || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Quốc gia:</span>
                    <span className="font-medium ml-2">{order.recipientCountry || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Khu vực:</span>
                    <span className="font-medium ml-2">{order.recipientRegion || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Thành Phố:</span>
                    <span className="font-medium ml-2">{order.recipientCity || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Mã Bưu chính:</span>
                    <span className="font-medium ml-2">{order.recipientPostCode || "—"}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Địa chỉ:</span>
                    <span className="font-medium ml-2">{order.recipientAddress || "—"}</span>
                  </div>
                </div>
              </div>

              {/* Third Party Tracking */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Thêm tracking bên thứ 3
                    </label>
                    <p className="text-xs text-gray-500">
                      Kích hoạt để thêm tracking từ DHL, FedEx hoặc UPS
                    </p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={thirdPartyTracking.enabled}
                      onChange={(e) => {
                        setThirdPartyTracking({
                          ...thirdPartyTracking,
                          enabled: e.target.checked,
                          provider: e.target.checked ? thirdPartyTracking.provider : "",
                          trackingNumber: e.target.checked ? thirdPartyTracking.trackingNumber : "",
                          timeline: e.target.checked ? thirdPartyTracking.timeline : [],
                        });
                      }}
                      className="peer sr-only"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-600 peer-focus:ring-offset-2"></div>
                  </label>
                </div>

                {thirdPartyTracking.enabled && (
                  <div className="mt-4 space-y-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Chọn dịch vụ bên thứ 3 <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={thirdPartyTracking.provider}
                        onChange={(e) =>
                          setThirdPartyTracking({
                            ...thirdPartyTracking,
                            provider: e.target.value as "DHL" | "FedEx" | "UPS" | "",
                            trackingNumber: "",
                            timeline: [],
                          })
                        }
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                      >
                        <option value="">-- Chọn dịch vụ --</option>
                        <option value="DHL">DHL</option>
                        <option value="FedEx">FedEx</option>
                        <option value="UPS">UPS</option>
                      </select>
                    </div>

                    {thirdPartyTracking.provider && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tracking Number <span className="text-red-500">*</span>
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={thirdPartyTracking.trackingNumber}
                            onChange={(e) =>
                              setThirdPartyTracking({
                                ...thirdPartyTracking,
                                trackingNumber: e.target.value,
                              })
                            }
                            placeholder="Nhập tracking number"
                            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                          />
                          <button
                            onClick={handleSyncThirdPartyTracking}
                            disabled={!thirdPartyTracking.trackingNumber}
                            className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed whitespace-nowrap"
                          >
                            Đồng bộ API
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Hệ thống sẽ tự động cập nhật timeline từ API của {thirdPartyTracking.provider}
                        </p>

                        {thirdPartyTracking.timeline.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-blue-300">
                            <p className="text-xs font-medium text-gray-700 mb-2">
                              Timeline từ {thirdPartyTracking.provider}:
                            </p>
                            <div className="space-y-1 max-h-40 overflow-y-auto">
                              {thirdPartyTracking.timeline.map((event) => (
                                <div
                                  key={event.id}
                                  className="text-xs text-gray-600 bg-white p-2 rounded border"
                                >
                                  <span className="font-medium">{event.status}</span> - {event.location} -{" "}
                                  {event.description}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        </div>
      ) : (
          <div className="w-full space-y-4">
            {/* Package Table */}
            {order.packages && order.packages.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto overflow-y-visible">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium">STT</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Mã đơn hàng</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Loại</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Trọng lượng (kg)</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Trọng lượng quy đổi</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Trọng lượng tính cước</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Trạng thái</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Mã vận đơn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.packages.map((pkg, idx) => (
                      <>
                        <tr key={pkg.id} className="border-b">
                          <td className="px-4 py-3 text-sm">{idx + 1}</td>
                          <td className="px-4 py-3 text-sm">{pkg.hawbCode}</td>
                          <td className="px-4 py-3 text-sm">{pkg.type === "Carton" ? "Thùng carton" : pkg.type}</td>
                          <td className="px-4 py-3 text-sm">{pkg.weight} kg</td>
                          <td className="px-4 py-3 text-sm">{pkg.length}(Dài) x {pkg.width}(Rộng) x {pkg.height}(Cao) / 6000 = {pkg.convertedWeight} kg</td>
                          <td className="px-4 py-3 text-sm">{pkg.chargedWeight} kg</td>
                          <td className="px-4 py-3">
                            <span className="bg-green-600 text-white px-3 py-1 rounded text-xs font-medium">{pkg.status}</span>
                          </td>
                          <td className="px-4 py-3 text-sm">{pkg.trackingCode}</td>
                        </tr>
                        {/* Items Table */}
                        <tr>
                          <td colSpan={8} className="px-4 py-4 bg-gray-50">
                            <div className="overflow-x-auto">
                              <table className="w-full min-w-full">
                                <thead>
                                  <tr>
                                    <th className="text-left text-sm font-medium py-2 px-2">STT</th>
                                    <th className="text-left text-sm font-medium py-2 px-2">Tên mặt hàng</th>
                                    <th className="text-left text-sm font-medium py-2 px-2">Loại đơn vị</th>
                                    <th className="text-left text-sm font-medium py-2 px-2">Số lượng</th>
                                    <th className="text-left text-sm font-medium py-2 px-2">Đơn giá</th>
                                    <th className="text-left text-sm font-medium py-2 px-2">Tổng cộng</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {pkg.items.map((item, itemIdx) => (
                                    <tr key={item.id} className="border-b">
                                      <td className="py-2 text-sm px-2">{itemIdx + 1}</td>
                                      <td className="py-2 text-sm px-2">{item.name}</td>
                                      <td className="py-2 text-sm px-2">{item.unitType}</td>
                                      <td className="py-2 text-sm px-2">{item.quantity}</td>
                                      <td className="py-2 text-sm px-2">{item.unitPrice}</td>
                                      <td className="py-2 text-sm px-2">{item.total}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      </>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      {/* Status Update Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-[#1e3a5f]">Cập nhật trạng thái đơn hàng</h3>
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trạng thái hiện tại: <span className="font-semibold text-[#1e3a5f]">{order.status}</span>
                </label>
                <select
                  value={order.status}
                  onChange={(e) => {
                    setOrder({
                      ...order,
                      status: e.target.value,
                    });
                  }}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="created">Đã tạo đơn</option>
                  <option value="imported">Đã nhập khẩu</option>
                  <option value="exported">Đã xuất khẩu</option>
                  <option value="delivered">Đã phát thành công</option>
                  <option value="returned">Đã hoàn hàng</option>
                </select>
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Hủy
                </button>
                <button
                  onClick={async () => {
                    // Trong thực tế sẽ call API để cập nhật
                    alert(`Đã cập nhật trạng thái đơn hàng thành: ${order.status}`);
                    setShowStatusModal(false);
                  }}
                  className="px-4 py-2 bg-[#1e3a5f] text-white rounded text-sm font-medium hover:bg-[#1a3354]"
                >
                  Lưu trạng thái
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
