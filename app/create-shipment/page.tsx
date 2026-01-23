"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";
import { getCurrentUser } from "../lib/auth";
import {
  getSavedSenders,
  saveSender,
  getSavedReceivers,
  saveReceiver,
  type SavedSender,
  type SavedReceiver,
} from "../lib/saved-contacts";

const steps = [
  { id: 1, label: "Thông tin người gửi", slug: "nguoi-gui" },
  { id: 2, label: "Thông tin người nhận", slug: "nguoi-nhan" },
  { id: 3, label: "Thông tin lô hàng", slug: "lo-hang" },
  { id: 4, label: "Hoàn thành", slug: "hoan-thanh" },
];

function ProgressBar({ currentStep }: { currentStep: number }) {
  return (
    <div className="mb-8 flex justify-center">
      <div className="flex items-center w-full max-w-4xl">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold ${
                  step.id <= currentStep
                    ? "border-[#0B3A8B] bg-[#0B3A8B] text-white"
                    : "border-zinc-300 bg-white text-zinc-400"
                }`}
              >
                {step.id < currentStep ? "✓" : step.id}
              </div>
              <span
                className={`mt-2 text-xs font-medium ${
                  step.id <= currentStep ? "text-[#0B3A8B]" : "text-zinc-400"
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`mx-2 h-0.5 flex-1 ${
                  step.id < currentStep ? "bg-[#0B3A8B]" : "bg-zinc-300"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Step2ReceiverInfo({
  onNext,
  onBack,
  initialData,
}: {
  onNext: (data: Record<string, any>) => void;
  onBack: () => void;
  initialData?: Record<string, any>;
}) {
  const [user, setUser] = useState<any>(null);
  const [savedReceivers, setSavedReceivers] = useState<SavedReceiver[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showReceiverDropdown, setShowReceiverDropdown] = useState(false);
  const [selectedReceiverId, setSelectedReceiverId] = useState<string>("");
  const [formData, setFormData] = useState({
    companyName: initialData?.receiverCompanyName || "",
    contactName: initialData?.receiverContactName || "",
    phone: initialData?.receiverPhone || "",
    country: initialData?.receiverCountry || "",
    province: initialData?.receiverProvince || "",
    city: initialData?.receiverCity || "",
    postalCode: initialData?.receiverPostalCode || "",
    address1: initialData?.receiverAddress1 || "",
    address2: "",
    saveReceiver: false,
    // Service fields (moved from Step3OrderInfo)
    serviceType: initialData?.serviceType || "",
    shippingService: initialData?.shippingService || "",
    signatureService: initialData?.signatureService || false,
    branch: initialData?.branch || "",
    referenceCode: initialData?.referenceCode || "",
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const receivers = getSavedReceivers(currentUser.id);
      setSavedReceivers(receivers);
    }
  }, []);

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.receiver-dropdown-container')) {
        setShowReceiverDropdown(false);
      }
    };

    if (showReceiverDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showReceiverDropdown]);

  // Filter receivers based on search query
  const filteredReceivers = savedReceivers.filter((receiver) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const fullAddress = [
      receiver.address1,
      receiver.address2,
      receiver.city,
      receiver.province,
      receiver.country,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    
    return (
      receiver.contactName.toLowerCase().includes(query) ||
      receiver.companyName?.toLowerCase().includes(query) ||
      fullAddress.includes(query)
    );
  });

  const handleSelectSavedReceiver = (receiverId: string) => {
    const receiver = savedReceivers.find((r) => r.id === receiverId);
    if (receiver) {
      setSelectedReceiverId(receiverId);
      setFormData({
        ...formData,
        companyName: receiver.companyName,
        contactName: receiver.contactName,
        phone: receiver.phone,
        country: receiver.country,
        province: receiver.province,
        city: receiver.city,
        postalCode: receiver.postalCode,
        address1: receiver.address1 || "",
        address2: receiver.address2 || "",
        saveReceiver: false,
      });
      setShowReceiverDropdown(false);
      setSearchQuery("");
    }
  };

  const getReceiverDisplayAddress = (receiver: SavedReceiver) => {
    const addressParts = [
      receiver.address1,
      receiver.address2,
      receiver.city,
      receiver.province,
    ].filter(Boolean);
    return addressParts.join(", ");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save receiver info if user is logged in and checkbox is checked
    if (user && formData.saveReceiver) {
      saveReceiver(user.id, {
        companyName: formData.companyName,
        contactName: formData.contactName,
        phone: formData.phone,
        country: formData.country,
        province: formData.province,
        city: formData.city,
        postalCode: formData.postalCode,
        address1: formData.address1,
        address2: formData.address2,
      });
    }
    
    // Format data with receiver prefix and include service fields
    const stepData = {
      receiverCompanyName: formData.companyName,
      receiverContactName: formData.contactName,
      receiverPhone: formData.phone,
      receiverCountry: formData.country,
      receiverProvince: formData.province,
      receiverCity: formData.city,
      receiverPostalCode: formData.postalCode,
      receiverAddress1: formData.address1,
      receiverAddress2: formData.address2,
      // Service fields
      serviceType: formData.serviceType,
      shippingService: formData.shippingService,
      signatureService: formData.signatureService,
      branch: formData.branch,
      referenceCode: formData.referenceCode,
    };
    
    onNext(stepData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0B3A8B]">
            Người nhận (Receiver)
          </h2>
        </div>

        {/* Chọn người nhận đã lưu - Full width searchable dropdown */}
        {user && savedReceivers.length > 0 && (
          <div className="mb-6 relative receiver-dropdown-container">
            <label className="mb-2 block text-sm font-semibold text-zinc-800">
              Chọn người nhận đã lưu
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowReceiverDropdown(true);
                }}
                onFocus={() => setShowReceiverDropdown(true)}
                placeholder="Tìm kiếm hoặc chọn người nhận đã lưu..."
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 pr-10 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
              <svg
                className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            {showReceiverDropdown && (
              <div className="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg">
                {filteredReceivers.length > 0 ? (
                  filteredReceivers.map((receiver) => (
                    <div
                      key={receiver.id}
                      onClick={() => handleSelectSavedReceiver(receiver.id)}
                      className={`cursor-pointer border-b border-gray-100 px-4 py-3 transition-colors hover:bg-blue-50 ${
                        selectedReceiverId === receiver.id ? "bg-blue-100" : ""
                      }`}
                    >
                      <div className="font-semibold text-gray-900">
                        {receiver.contactName}
                      </div>
                      <div className="mt-1 text-sm text-gray-600">
                        {getReceiverDisplayAddress(receiver)}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-gray-500">
                    {searchQuery ? "Không tìm thấy người nhận nào" : "Không có người nhận nào"}
                  </div>
                )}
              </div>
            )}
            {selectedReceiverId && (
              <p className="mt-2 text-xs text-green-600">
                Đã chọn: {savedReceivers.find((r) => r.id === selectedReceiverId)?.contactName}
              </p>
            )}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Công ty
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                placeholder="Tên công ty"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Tỉnh <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.province}
                onChange={(e) =>
                  setFormData({ ...formData, province: e.target.value })
                }
                placeholder="Mở danh sách để chọn khu vực có sẵn"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Mã Bưu chính <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.postalCode}
                onChange={(e) =>
                  setFormData({ ...formData, postalCode: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Địa chỉ (address) 1<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.address1}
                onChange={(e) =>
                  setFormData({ ...formData, address1: e.target.value })
                }
                placeholder="Nhập địa chỉ người nhận"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Địa chỉ (address) 2
              </label>
              <input
                type="text"
                value={formData.address2}
                onChange={(e) =>
                  setFormData({ ...formData, address2: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Người Liên hệ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.contactName}
                onChange={(e) =>
                  setFormData({ ...formData, contactName: e.target.value })
                }
                placeholder="Tên người nhận"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Số Điện thoại <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Số điện thoại người nhận"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Quốc gia <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              >
                <option value="">Chọn quốc gia</option>
                <option value="VN">Việt Nam</option>
                <option value="US">Mỹ</option>
                <option value="AU">Úc</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Thành Phố <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                placeholder="Mở danh sách để chọn thành phố có sẵn"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Chọn chi nhánh
              </label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) =>
                  setFormData({ ...formData, branch: e.target.value })
                }
                placeholder="HCM"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Reference Code
              </label>
              <input
                type="text"
                value={formData.referenceCode}
                onChange={(e) =>
                  setFormData({ ...formData, referenceCode: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {user && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="saveReceiver"
                checked={formData.saveReceiver}
                onChange={(e) =>
                  setFormData({ ...formData, saveReceiver: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
              />
              <label
                htmlFor="saveReceiver"
                className="text-sm font-medium text-zinc-700"
              >
                Lưu thông tin người nhận
              </label>
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="signatureService"
              checked={formData.signatureService}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  signatureService: e.target.checked,
                })
              }
              className="h-4 w-4 rounded border-zinc-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
            />
            <label
              htmlFor="signatureService"
              className="text-sm font-medium text-zinc-700"
            >
              Dịch vụ chữ ký người nhận
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-8 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
        >
          ← Quay lại
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-8 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
        >
          Bước Kế <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}

function Step4ShipmentInfo({
  onNext,
  onBack,
  previousData,
  initialData,
}: {
  onNext: (data: Record<string, any>) => void;
  onBack: () => void;
  previousData: Record<string, any>;
  initialData?: Record<string, any>;
}) {
  const [formData, setFormData] = useState({
    productName: initialData?.productName || "",
    invoiceValue: initialData?.invoiceValue || "",
    packages: initialData?.packages && initialData.packages.length > 0 
      ? initialData.packages.map((pkg: any, idx: number) => ({
          id: pkg.id || idx + 1,
          type: pkg.type || "Carton",
          length: pkg.length?.toString() || "0",
          width: pkg.width?.toString() || "0",
          height: pkg.height?.toString() || "0",
          weight: pkg.weight?.toString() || "0",
        }))
      : [
          {
            id: 1,
            type: "Carton",
            length: "0",
            width: "0",
            height: "0",
            weight: "0",
          },
        ],
    exportAs: initialData?.exportAs || "gift",
    goodsDetails: "",
    products: initialData?.products && initialData.products.length > 0
      ? initialData.products.map((prod: any, idx: number) => ({
          id: prod.id || idx + 1,
          description: prod.description || "",
          quantity: prod.quantity?.toString() || "0",
          unit: prod.unit || "Pcs",
          price: prod.price?.toString() || "0",
          totalValue: prod.totalValue?.toString() || "0",
        }))
      : [
          {
            id: 1,
            description: "",
            quantity: "0",
            unit: "Pcs",
            price: "0",
            totalValue: "0",
          },
        ],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const addPackage = () => {
    setFormData({
      ...formData,
      packages: [
        ...formData.packages,
        {
          id: formData.packages.length + 1,
          type: "Carton",
          length: "0",
          width: "0",
          height: "0",
          weight: "0",
        },
      ],
    });
  };

  const removePackage = (id: number) => {
    setFormData({
      ...formData,
      packages: formData.packages.filter((pkg: { id: number; type: string; length: string; width: string; height: string; weight: string }) => pkg.id !== id),
    });
  };

  const updatePackage = (id: number, field: string, value: string) => {
    setFormData({
      ...formData,
      packages: formData.packages.map((pkg: { id: number; type: string; length: string; width: string; height: string; weight: string }) =>
        pkg.id === id ? { ...pkg, [field]: value } : pkg
      ),
    });
  };

  const addProduct = () => {
    setFormData({
      ...formData,
      products: [
        ...formData.products,
        {
          id: formData.products.length + 1,
          description: "",
          quantity: "0",
          unit: "Pcs",
          price: "0",
          totalValue: "0",
        },
      ],
    });
  };

  const removeProduct = (id: number) => {
    setFormData({
      ...formData,
      products: formData.products.filter((prod: { id: number; description: string; quantity: string; unit: string; price: string; totalValue: string }) => prod.id !== id),
    });
  };

  const updateProduct = (id: number, field: string, value: string) => {
    setFormData({
      ...formData,
      products: formData.products.map((prod: { id: number; description: string; quantity: string; unit: string; price: string; totalValue: string }) => {
        if (prod.id === id) {
          const updated = { ...prod, [field]: value };
          if (field === "quantity" || field === "price") {
            updated.totalValue = (
              parseFloat(updated.quantity || "0") *
              parseFloat(updated.price || "0")
            ).toString();
          }
          return updated;
        }
        return prod;
      }),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Left Column - Summary */}
        <div className="space-y-4 min-w-0">
          {/* Sender Information */}
          <div className="rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-[#E3F2FD] px-4 py-3">
              <svg
                className="h-5 w-5 text-[#0B3A8B]"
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
              <h3 className="font-semibold text-[#0B3A8B]">
                Thông tin người gửi
              </h3>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div>
                <span className="font-medium text-zinc-600">Công ty:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.companyName || "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ NNL"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Tên người gửi:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.contactName || "Trần Thị Kim Oanh"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Số Điện Thoại:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.phone || "02866837645"}
                </span>
              </div>
            </div>
          </div>

          {/* Receiver Information */}
          <div className="rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-[#E3F2FD] px-4 py-3">
              <svg
                className="h-5 w-5 text-[#0B3A8B]"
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
              <h3 className="font-semibold text-[#0B3A8B]">
                Thông tin người nhận
              </h3>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div>
                <span className="font-medium text-zinc-600">Công ty:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.receiverCompanyName || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Tên người nhận:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.receiverContactName || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Số Điện Thoại:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.receiverPhone || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Địa chỉ:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.receiverAddress1 || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Thành Phố:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.receiverCity || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Quốc Gia:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.receiverCountry || ""}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Shipment Details */}
        <div className="space-y-6 min-w-0">
          {/* Package Information */}
          <div className="rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3">
              <svg
                className="h-5 w-5 text-zinc-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="font-semibold text-zinc-800">
                Thông tin kiện hàng
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Tên hàng hóa <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.productName}
                  onChange={(e) =>
                    setFormData({ ...formData, productName: e.target.value })
                  }
                  placeholder="Nhập tên hàng hóa"
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Invoice Value <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.invoiceValue}
                  onChange={(e) =>
                    setFormData({ ...formData, invoiceValue: e.target.value })
                  }
                  placeholder="Nhập giá trị kiện hàng"
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                />
              </div>

              <div className="w-full">
                <table className="w-full text-sm table-fixed">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50">
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700 w-16">
                        Số Kiện
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700 w-24">
                        Loại
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        Chiều dài (Cm)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        Chiều rộng (Cm)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        Chiều cao (Cm)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        Trọng lượng (Kg)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700 w-16">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.packages.map((pkg: { id: number; type: string; length: string; width: string; height: string; weight: string }) => (
                      <tr key={pkg.id} className="border-b border-zinc-100">
                        <td className="px-3 py-2 text-zinc-600">{pkg.id}</td>
                        <td className="px-3 py-2">
                          <select
                            value={pkg.type}
                            onChange={(e) =>
                              updatePackage(pkg.id, "type", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          >
                            <option value="Carton">Carton</option>
                            <option value="Envelope">Envelope</option>
                            <option value="Pallet">Pallet</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.length}
                            onChange={(e) =>
                              updatePackage(pkg.id, "length", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.width}
                            onChange={(e) =>
                              updatePackage(pkg.id, "width", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.height}
                            onChange={(e) =>
                              updatePackage(pkg.id, "height", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.weight}
                            onChange={(e) =>
                              updatePackage(pkg.id, "weight", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => removePackage(pkg.id)}
                            className="text-red-500 hover:text-red-700"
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
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={addPackage}
                className="w-full rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-yellow-500"
              >
                + Thêm Kiện Hàng
              </button>
            </div>
          </div>

          {/* Invoice Declaration */}
          <div className="rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3">
              <svg
                className="h-5 w-5 text-zinc-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="font-semibold text-zinc-800">
                Thông tin khai Invoice
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Xuất khẩu dưới dạng <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formData.exportAs}
                  onChange={(e) =>
                    setFormData({ ...formData, exportAs: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                >
                  <option value="gift">
                    Quà tặng (không có giá trị thương mại)
                  </option>
                  <option value="sample">Mẫu</option>
                  <option value="commercial">Thương mại</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  CHI TIẾT HÀNG HÓA (TÊN SẢN PHẨM, VẬT LIỆU, TEM, ...)
                </label>
                <textarea
                  value={formData.goodsDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, goodsDetails: e.target.value })
                  }
                  rows={4}
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                  placeholder="Nhập chi tiết hàng hóa..."
                />
              </div>

              <div className="w-full">
                <table className="w-full text-sm table-fixed">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50">
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        Mô tả
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700 w-24">
                        SỐ LƯỢNG
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700 w-20">
                        ĐƠN VỊ
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        GIÁ
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700">
                        Tổng giá trị
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-semibold text-zinc-700 w-16">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.products.map((prod: { id: number; description: string; quantity: string; unit: string; price: string; totalValue: string }) => (
                      <tr key={prod.id} className="border-b border-zinc-100">
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={prod.description}
                            onChange={(e) =>
                              updateProduct(
                                prod.id,
                                "description",
                                e.target.value
                              )
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                              placeholder="Mô tả sản phẩm"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={prod.quantity}
                            onChange={(e) =>
                              updateProduct(prod.id, "quantity", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={prod.unit}
                            onChange={(e) =>
                              updateProduct(prod.id, "unit", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          >
                            <option value="Pcs">Pcs</option>
                            <option value="Kg">Kg</option>
                            <option value="Box">Box</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={prod.price}
                            onChange={(e) =>
                              updateProduct(prod.id, "price", e.target.value)
                            }
                            className="w-full rounded border border-zinc-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2 text-zinc-600">
                          {prod.totalValue}
                        </td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => removeProduct(prod.id)}
                            className="text-red-500 hover:text-red-700"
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
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={addProduct}
                className="w-full rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-800 hover:bg-yellow-500"
              >
                + Thêm Sản Phẩm
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-8 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
        >
          ← Quay lại
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-8 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
        >
          Hoàn Thành
        </button>
      </div>
    </form>
  );
}

function Step5Complete({
  allFormData,
}: {
  allFormData: Record<string, any>;
}) {
  const [isShipmentExpanded, setIsShipmentExpanded] = useState(true);
  
  // Generate mock tracking number
  const trackingNumber = `NNL${Date.now().toString().slice(-8)}`;

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { text: string; color: string }> = {
      created: { text: "Đã tạo đơn", color: "bg-gray-100 text-gray-800" },
      imported: { text: "Đã nhập khẩu", color: "bg-blue-100 text-blue-800" },
      exported: { text: "Đã xuất khẩu", color: "bg-purple-100 text-purple-800" },
      delivered: { text: "Đã phát thành công", color: "bg-green-100 text-green-800" },
      returned: { text: "Đã hoàn hàng", color: "bg-red-100 text-red-800" },
    };
    return labels[status] || { text: "Đã tạo đơn", color: "bg-gray-100 text-gray-800" };
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) {
      return new Date().toLocaleString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handlePrintShipment = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const statusInfo = getStatusLabel("created");
    const formattedDate = formatDate();

    // Format service type
    const serviceType = allFormData.serviceType === "chuyen-tuyen"
      ? "Chuyên tuyến"
      : allFormData.serviceType === "epacket"
      ? "Epacket"
      : allFormData.serviceType || "—";

    // Format shipping service
    const shippingService = allFormData.shippingService === "nhanh"
      ? "Nhanh"
      : allFormData.shippingService === "thuong"
      ? "Thường"
      : allFormData.shippingService || "—";

    // Format export as
    const exportAs = allFormData.exportAs === "gift"
      ? "Quà tặng (không có giá trị thương mại)"
      : allFormData.exportAs === "sample"
      ? "Mẫu"
      : allFormData.exportAs === "commercial"
      ? "Thương mại"
      : "—";

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Vận đơn ${trackingNumber}</title>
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
                <div class="info-value">${trackingNumber}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Ngày tạo:</div>
                <div class="info-value">${formattedDate}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Trạng thái:</div>
                <div class="info-value">
                  <span class="status-badge" style="background-color: #fef3c7; color: #92400e;">${statusInfo.text}</span>
                </div>
              </div>
              <div class="info-item">
                <div class="info-label">Loại dịch vụ:</div>
                <div class="info-value">${serviceType}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Dịch vụ vận chuyển:</div>
                <div class="info-value">${shippingService}</div>
              </div>
              ${allFormData.branch ? `
              <div class="info-item">
                <div class="info-label">Chi nhánh:</div>
                <div class="info-value">${allFormData.branch}</div>
              </div>
              ` : ''}
            </div>
          </div>

          <div class="info-section">
            <h2>Thông tin người gửi</h2>
            <div class="info-item">
              <div class="info-label">Công ty:</div>
              <div class="info-value">${allFormData.companyName || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Tên người gửi:</div>
              <div class="info-value">${allFormData.contactName || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Số điện thoại:</div>
              <div class="info-value">${allFormData.phone || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Tỉnh:</div>
              <div class="info-value">${allFormData.province || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Thành phố:</div>
              <div class="info-value">${allFormData.city || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Quốc gia:</div>
              <div class="info-value">${allFormData.country || "—"}</div>
            </div>
            ${allFormData.postalCode ? `
            <div class="info-item">
              <div class="info-label">Mã bưu chính:</div>
              <div class="info-value">${allFormData.postalCode}</div>
            </div>
            ` : ''}
          </div>

          <div class="info-section">
            <h2>Thông tin người nhận</h2>
            <div class="info-item">
              <div class="info-label">Công ty:</div>
              <div class="info-value">${allFormData.receiverCompanyName || allFormData.companyName || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Tên người nhận:</div>
              <div class="info-value">${allFormData.receiverContactName || allFormData.contactName || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Số điện thoại:</div>
              <div class="info-value">${allFormData.receiverPhone || allFormData.phone || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Địa chỉ:</div>
              <div class="info-value">${allFormData.address1 || "—"}</div>
            </div>
            ${allFormData.address2 ? `
            <div class="info-item">
              <div class="info-label">Địa chỉ 2:</div>
              <div class="info-value">${allFormData.address2}</div>
            </div>
            ` : ''}
            <div class="info-item">
              <div class="info-label">Thành phố:</div>
              <div class="info-value">${allFormData.receiverCity || allFormData.city || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Tỉnh:</div>
              <div class="info-value">${allFormData.receiverProvince || allFormData.province || "—"}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Quốc gia:</div>
              <div class="info-value">${allFormData.receiverCountry || allFormData.country || "—"}</div>
            </div>
            ${allFormData.receiverPostalCode || allFormData.postalCode ? `
            <div class="info-item">
              <div class="info-label">Mã bưu chính:</div>
              <div class="info-value">${allFormData.receiverPostalCode || allFormData.postalCode || "—"}</div>
            </div>
            ` : ''}
          </div>

          ${allFormData.packages && allFormData.packages.length > 0 ? `
          <div class="info-section">
            <h2>Thông tin kiện hàng</h2>
            <table class="table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Loại</th>
                  <th>Dài (cm)</th>
                  <th>Rộng (cm)</th>
                  <th>Cao (cm)</th>
                  <th>Trọng lượng (kg)</th>
                </tr>
              </thead>
              <tbody>
                ${allFormData.packages.map((pkg: any, index: number) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${pkg.type || "—"}</td>
                    <td>${pkg.length || "0"}</td>
                    <td>${pkg.width || "0"}</td>
                    <td>${pkg.height || "0"}</td>
                    <td>${pkg.weight || "0"}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${allFormData.products && allFormData.products.length > 0 && allFormData.products.some((p: any) => p.description || p.quantity !== "0" || p.price !== "0") ? `
          <div class="info-section">
            <h2>Thông tin sản phẩm</h2>
            <table class="table">
              <thead>
                <tr>
                  <th>Mô tả</th>
                  <th>Số lượng</th>
                  <th>Đơn vị</th>
                  <th>Giá</th>
                  <th>Tổng giá trị</th>
                </tr>
              </thead>
              <tbody>
                ${allFormData.products.map((product: any) => `
                  <tr>
                    <td>${product.description || "—"}</td>
                    <td>${product.quantity || "0"}</td>
                    <td>${product.unit || "—"}</td>
                    <td>${product.price ? product.price.toLocaleString('vi-VN') + ' đ' : "0 đ"}</td>
                    <td>${product.totalValue ? product.totalValue.toLocaleString('vi-VN') + ' đ' : "0 đ"}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${allFormData.productName ? `
          <div class="info-section">
            <h2>Thông tin hàng hóa</h2>
            <div class="info-item">
              <div class="info-label">Tên hàng hóa:</div>
              <div class="info-value">${allFormData.productName}</div>
            </div>
            ${allFormData.invoiceValue ? `
            <div class="info-item">
              <div class="info-label">Invoice Value:</div>
              <div class="info-value">${allFormData.invoiceValue}</div>
            </div>
            ` : ''}
            ${allFormData.exportAs ? `
            <div class="info-item">
              <div class="info-label">Xuất khẩu dưới dạng:</div>
              <div class="info-value">${exportAs}</div>
            </div>
            ` : ''}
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

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-zinc-200 bg-white p-8">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-12 w-12 text-green-600"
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
          <h2 className="mb-2 text-2xl font-extrabold text-[#0B3A8B]">
            Đơn hàng đã được tạo thành công!
          </h2>
          <p className="mb-6 text-zinc-600">
            Cảm ơn bạn đã sử dụng dịch vụ của NNL Logistics
          </p>
          <div className="mx-auto mb-8 max-w-md rounded-lg border-2 border-[#0B3A8B] bg-blue-50 p-6">
            <p className="mb-2 text-sm font-medium text-zinc-600">
              Số vận đơn
            </p>
            <p className="text-2xl font-extrabold text-[#0B3A8B]">
              {trackingNumber}
            </p>
          </div>
        </div>

        {/* 3 Cards in one row */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {/* Sender Information */}
          <div className="rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-blue-50 px-4 py-3">
              <svg
                className="h-5 w-5 text-blue-600"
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
              <h3 className="text-sm font-semibold text-blue-900">
                Thông tin người gửi
              </h3>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div>
                <span className="font-medium text-zinc-600">Công ty:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.companyName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Tên người gửi:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.contactName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Số Điện Thoại:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.phone || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Tỉnh:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.province || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Thành Phố:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.city || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Quốc gia:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.country || "—"}
                </span>
              </div>
            </div>
          </div>

          {/* Receiver Information */}
          <div className="rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-blue-50 px-4 py-3">
              <svg
                className="h-5 w-5 text-blue-600"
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
              <h3 className="text-sm font-semibold text-blue-900">
                Thông tin người nhận
              </h3>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div>
                <span className="font-medium text-zinc-600">Công ty:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.companyName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Tên người nhận:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.contactName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Số Điện Thoại:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.phone || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Địa chỉ:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.address1 || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Thành Phố:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.city || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Quốc Gia:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.country || "—"}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Shipment Information - Full width with collapse */}
        {allFormData.productName && (
          <div className="mt-6 rounded-lg border border-zinc-200 bg-white">
            <div className="flex items-center justify-between border-b border-zinc-200 bg-blue-50 px-4 py-3">
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-blue-600"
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
                <h3 className="text-sm font-semibold text-blue-900">
                  Thông tin lô hàng
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsShipmentExpanded(!isShipmentExpanded)}
                className="text-blue-600 hover:text-blue-800 transition-transform"
                aria-label={isShipmentExpanded ? "Thu gọn" : "Mở rộng"}
              >
                <svg
                  className={`h-5 w-5 transition-transform ${
                    isShipmentExpanded ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
            {isShipmentExpanded && (
              <div className="space-y-4 p-4 text-sm">
                  <div>
                    <span className="font-medium text-zinc-600">
                      Tên hàng hóa:
                    </span>{" "}
                    <span className="text-zinc-800">
                      {allFormData.productName}
                    </span>
                  </div>
                  {allFormData.invoiceValue && (
                    <div>
                      <span className="font-medium text-zinc-600">
                        Invoice Value:
                      </span>{" "}
                      <span className="text-zinc-800">
                        {allFormData.invoiceValue}
                      </span>
                    </div>
                  )}
                  {allFormData.exportAs && (
                    <div>
                      <span className="font-medium text-zinc-600">
                        Xuất khẩu dưới dạng:
                      </span>{" "}
                      <span className="text-zinc-800">
                        {allFormData.exportAs === "gift"
                          ? "Quà tặng (không có giá trị thương mại)"
                          : allFormData.exportAs === "sample"
                          ? "Mẫu"
                          : "Thương mại"}
                      </span>
                    </div>
                  )}

                  {/* Packages List */}
                  {allFormData.packages && allFormData.packages.length > 0 && (
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-semibold text-zinc-700">
                          Danh sách kiện hàng ({allFormData.packages.length})
                        </span>
                      </div>
                      <div className="max-h-48 overflow-y-auto rounded border border-zinc-200">
                        <table className="w-full text-xs">
                          <thead className="sticky top-0 bg-zinc-50">
                            <tr>
                              <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                STT
                              </th>
                              <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                Loại
                              </th>
                              <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                Dài (Cm)
                              </th>
                              <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                Rộng (Cm)
                              </th>
                              <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                Cao (Cm)
                              </th>
                              <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                Trọng lượng (Kg)
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {allFormData.packages.map((pkg: any, index: number) => (
                              <tr
                                key={pkg.id || index}
                                className="border-b border-zinc-100"
                              >
                                <td className="px-2 py-2 text-zinc-600">
                                  {index + 1}
                                </td>
                                <td className="px-2 py-2 text-zinc-800">
                                  {pkg.type || "—"}
                                </td>
                                <td className="px-2 py-2 text-zinc-800">
                                  {pkg.length || "0"}
                                </td>
                                <td className="px-2 py-2 text-zinc-800">
                                  {pkg.width || "0"}
                                </td>
                                <td className="px-2 py-2 text-zinc-800">
                                  {pkg.height || "0"}
                                </td>
                                <td className="px-2 py-2 text-zinc-800">
                                  {pkg.weight || "0"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Products List */}
                  {allFormData.products &&
                    allFormData.products.length > 0 &&
                    allFormData.products.some(
                      (p: any) => p.description || p.quantity !== "0" || p.price !== "0"
                    ) && (
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-semibold text-zinc-700">
                            Danh sách sản phẩm ({allFormData.products.length})
                          </span>
                        </div>
                        <div className="max-h-48 overflow-y-auto rounded border border-zinc-200">
                          <table className="w-full text-xs">
                            <thead className="sticky top-0 bg-zinc-50">
                              <tr>
                                <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                  Mô tả
                                </th>
                                <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                  Số lượng
                                </th>
                                <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                  Đơn vị
                                </th>
                                <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                  Giá
                                </th>
                                <th className="px-2 py-2 text-left font-semibold text-zinc-700">
                                  Tổng giá trị
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {allFormData.products.map((prod: any, index: number) => (
                                <tr
                                  key={prod.id || index}
                                  className="border-b border-zinc-100"
                                >
                                  <td className="px-2 py-2 text-zinc-800">
                                    {prod.description || "—"}
                                  </td>
                                  <td className="px-2 py-2 text-zinc-800">
                                    {prod.quantity || "0"}
                                  </td>
                                  <td className="px-2 py-2 text-zinc-800">
                                    {prod.unit || "—"}
                                  </td>
                                  <td className="px-2 py-2 text-zinc-800">
                                    {prod.price || "0"}
                                  </td>
                                  <td className="px-2 py-2 text-zinc-800">
                                    {prod.totalValue || "0"}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={handlePrintShipment}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-8 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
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
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            In vận đơn
          </button>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-8 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] transition-colors"
          >
            Tạo vận đơn mới
          </button>
          <button
            onClick={() => (window.location.href = "/")}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-8 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}

function Step1SenderInfo({
  onNext,
}: {
  onNext: (data: Record<string, any>) => void;
}) {
  const [user, setUser] = useState<any>(null);
  const [savedSenders, setSavedSenders] = useState<SavedSender[]>([]);
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    phone: "",
    country: "",
    province: "",
    city: "",
    postalCode: "",
    hasPickup: false,
    pickupAddress: "",
    saveSender: false,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const senders = getSavedSenders(currentUser.id);
      setSavedSenders(senders);
    }
  }, []);

  const handleSelectSavedSender = (senderId: string) => {
    const sender = savedSenders.find((s) => s.id === senderId);
    if (sender) {
      setFormData({
        companyName: sender.companyName,
        contactName: sender.contactName,
        phone: sender.phone,
        country: sender.country,
        province: sender.province,
        city: sender.city,
        postalCode: sender.postalCode,
        hasPickup: sender.hasPickup || false,
        pickupAddress: sender.pickupAddress || "",
        saveSender: false,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save sender info if user is logged in and checkbox is checked
    if (user && formData.saveSender) {
      saveSender(user.id, {
        companyName: formData.companyName,
        contactName: formData.contactName,
        phone: formData.phone,
        country: formData.country,
        province: formData.province,
        city: formData.city,
        postalCode: formData.postalCode,
        hasPickup: formData.hasPickup,
        pickupAddress: formData.pickupAddress,
      });
    }
    
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0B3A8B]">
            Người gửi (Sender)
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-4">
            {user && savedSenders.length > 0 && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Chọn người gửi đã lưu
                </label>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      handleSelectSavedSender(e.target.value);
                    }
                  }}
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                >
                  <option value="">-- Chọn người gửi đã lưu --</option>
                  {savedSenders.map((sender) => (
                    <option key={sender.id} value={sender.id}>
                      {sender.contactName} - {sender.companyName || sender.phone}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Công ty
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                placeholder="Tên công ty"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Số Điện thoại <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Số điện thoại người gửi"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Tỉnh <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.province}
                onChange={(e) =>
                  setFormData({ ...formData, province: e.target.value })
                }
                placeholder="Mở danh sách để chọn khu vực có sẵn"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            {formData.hasPickup && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Địa chỉ pickup <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required={formData.hasPickup}
                  value={formData.pickupAddress}
                  onChange={(e) =>
                    setFormData({ ...formData, pickupAddress: e.target.value })
                  }
                  placeholder="Nhập địa chỉ pickup"
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                />
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Người Liên hệ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.contactName}
                onChange={(e) =>
                  setFormData({ ...formData, contactName: e.target.value })
                }
                placeholder="Tên người gửi"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Quốc gia <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              >
                <option value="">Chọn quốc gia</option>
                <option value="VN">Việt Nam</option>
                <option value="US">Mỹ</option>
                <option value="AU">Úc</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Thành Phố <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                placeholder="Mở danh sách để chọn thành phố có sẵn"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-zinc-800">
                Mã Bưu chính <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.postalCode}
                onChange={(e) =>
                  setFormData({ ...formData, postalCode: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

          </div>
        </div>

        {user && (
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-zinc-800">
                Có pickup
              </span>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={formData.hasPickup}
                  onChange={(e) =>
                    setFormData({ ...formData, hasPickup: e.target.checked })
                  }
                  className="peer sr-only"
                />
                <div className="peer h-6 w-11 rounded-full bg-zinc-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-zinc-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#0B3A8B] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#0B3A8B] peer-focus:ring-offset-2"></div>
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="saveSender"
                checked={formData.saveSender}
                onChange={(e) =>
                  setFormData({ ...formData, saveSender: e.target.checked })
                }
                className="h-4 w-4 rounded border-zinc-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
              />
              <label
                htmlFor="saveSender"
                className="text-sm font-medium text-zinc-700"
              >
                Lưu thông tin người gửi
              </label>
            </div>
          </div>
        )}

        {!user && (
          <div className="mt-6">
            <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <span className="text-sm font-semibold text-zinc-800">
                Có pickup
              </span>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={formData.hasPickup}
                  onChange={(e) =>
                    setFormData({ ...formData, hasPickup: e.target.checked })
                  }
                  className="peer sr-only"
                />
                <div className="peer h-6 w-11 rounded-full bg-zinc-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-zinc-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#0B3A8B] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#0B3A8B] peer-focus:ring-offset-2"></div>
              </label>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-8 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
        >
          Bước Kế <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  );
}

export default function CreateShipmentPage() {
  const searchParams = useSearchParams();
  const isEditMode = searchParams.get("edit") === "true";
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isLoadingData, setIsLoadingData] = useState(isEditMode);

  // Load edit data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      const editData = sessionStorage.getItem("editOrderData");
      const editOrderId = sessionStorage.getItem("editOrderId");
      if (editData) {
        try {
          const parsedData = JSON.parse(editData);
          setFormData(parsedData);
          setIsLoadingData(false);
        } catch (e) {
          console.error("Error parsing edit data:", e);
          setIsLoadingData(false);
        }
      } else {
        setIsLoadingData(false);
      }
    }
  }, [isEditMode]);

  const handleStepNext = (stepData: Record<string, any>) => {
    setFormData({ ...formData, ...stepData });
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStepBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getPreviousDataForStep4 = () => {
    return {
      // Sender data from step 1
      companyName: formData.companyName || "",
      contactName: formData.contactName || "",
      phone: formData.phone || "",
      // Receiver data from step 2 (same keys, will be merged)
      receiverCompanyName: formData.receiverCompanyName || formData.companyName || "",
      receiverContactName: formData.receiverContactName || formData.contactName || "",
      receiverPhone: formData.receiverPhone || formData.phone || "",
      receiverAddress1: formData.receiverAddress1 || formData.address1 || "",
      receiverCity: formData.receiverCity || formData.city || "",
      receiverCountry: formData.receiverCountry || formData.country || "",
      // Service data from step 2 (moved from step 3)
      shippingService: formData.shippingService || "",
      branch: formData.branch || "",
      signatureService: formData.signatureService || false,
      serviceType: formData.serviceType || "",
      referenceCode: formData.referenceCode || "",
    };
  };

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
        <div className="mx-auto max-w-[95%] px-4 md:px-6">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold tracking-wide text-[#0B3A8B]">
              {isEditMode ? "Chỉnh sửa vận đơn" : "Tạo vận đơn"}
            </h1>
            <p className="mt-3 text-base text-zinc-600">
              {isEditMode 
                ? "Chỉnh sửa thông tin vận đơn hiện tại"
                : "Vui lòng điền đầy đủ thông tin để tạo vận đơn mới"}
            </p>
          </div>

          <ProgressBar currentStep={currentStep} />

          {isLoadingData ? (
            <div className="text-center py-12">
              <p className="text-zinc-600">Đang tải dữ liệu...</p>
            </div>
          ) : (
            <>
              {currentStep === 1 && (
                <Step1SenderInfo 
                  onNext={handleStepNext} 
                  initialData={formData}
                />
              )}

              {currentStep === 2 && (
                <Step2ReceiverInfo
                  onNext={handleStepNext}
                  onBack={handleStepBack}
                  initialData={formData}
                />
              )}

              {currentStep === 3 && (
                <Step4ShipmentInfo
                  onNext={handleStepNext}
                  onBack={handleStepBack}
                  previousData={getPreviousDataForStep4()}
                  initialData={formData}
                />
              )}
            </>
          )}

          {currentStep === 4 && (
            <Step5Complete allFormData={formData} />
          )}

          {currentStep > 4 && (
            <div className="mt-8 text-center">
              <p className="text-zinc-600">Bước {currentStep} - Đang phát triển...</p>
              <button
                onClick={handleStepBack}
                className="mt-4 rounded-lg border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                ← Quay lại
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
