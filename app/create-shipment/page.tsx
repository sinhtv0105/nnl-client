"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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
  { id: 3, label: "Thông tin đơn hàng", slug: "don-hang" },
  { id: 4, label: "Thông tin lô hàng", slug: "lo-hang" },
  { id: 5, label: "Hoàn thành", slug: "hoan-thanh" },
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
}: {
  onNext: (data: Record<string, any>) => void;
  onBack: () => void;
}) {
  const [user, setUser] = useState<any>(null);
  const [savedReceivers, setSavedReceivers] = useState<SavedReceiver[]>([]);
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    phone: "",
    country: "",
    province: "",
    city: "",
    postalCode: "",
    address1: "",
    address2: "",
    address3: "",
    saveReceiver: false,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const receivers = getSavedReceivers(currentUser.id);
      setSavedReceivers(receivers);
    }
  }, []);

  const handleSelectSavedReceiver = (receiverId: string) => {
    const receiver = savedReceivers.find((r) => r.id === receiverId);
    if (receiver) {
      setFormData({
        companyName: receiver.companyName,
        contactName: receiver.contactName,
        phone: receiver.phone,
        country: receiver.country,
        province: receiver.province,
        city: receiver.city,
        postalCode: receiver.postalCode,
        address1: receiver.address1 || "",
        address2: receiver.address2 || "",
        address3: receiver.address3 || "",
        saveReceiver: false,
      });
    }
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
        address3: formData.address3,
      });
    }
    
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border border-zinc-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0B3A8B]">
            Người nhận (Receiver)
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-4">
            {user && savedReceivers.length > 0 && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Chọn người nhận đã lưu
                </label>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      handleSelectSavedReceiver(e.target.value);
                    }
                  }}
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                >
                  <option value="">-- Chọn người nhận đã lưu --</option>
                  {savedReceivers.map((receiver) => (
                    <option key={receiver.id} value={receiver.id}>
                      {receiver.contactName} - {receiver.companyName || receiver.phone}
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
                Địa chỉ (address) 3
              </label>
              <input
                type="text"
                value={formData.address3}
                onChange={(e) =>
                  setFormData({ ...formData, address3: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>
          </div>
        </div>

        {user && (
          <div className="mt-6 flex items-center gap-2">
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

function Step3OrderInfo({
  onNext,
  onBack,
}: {
  onNext: (data: Record<string, any>) => void;
  onBack: () => void;
}) {
  const [formData, setFormData] = useState({
    serviceType: "",
    shippingService: "",
    signatureService: false,
    branch: "",
    referenceCode: "",
    termsAccepted: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border border-zinc-200 bg-white">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-[#0B3A8B] px-6 py-4">
          <h2 className="text-xl font-extrabold text-white">
            Thông tin đơn hàng
          </h2>
          <button
            type="button"
            className="text-white hover:text-zinc-200"
            aria-label="Collapse"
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
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Loại dịch vụ
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) =>
                    setFormData({ ...formData, serviceType: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                >
                  <option value="">Chọn loại dịch vụ</option>
                  <option value="chuyen-tuyen">Chuyên tuyến</option>
                  <option value="epacket">Epacket</option>
                </select>
              </div>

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

            {/* Right Column */}
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-zinc-800">
                  Dịch vụ vận chuyển (Services){" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formData.shippingService}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      shippingService: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                >
                  <option value="">Chọn dịch vụ vận chuyển</option>
                  <option value="nhanh">Nhanh</option>
                  <option value="thuong">Thường</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="termsAccepted"
                required
                checked={formData.termsAccepted}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    termsAccepted: e.target.checked,
                  })
                }
                className="h-4 w-4 rounded border-zinc-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
              />
              <label
                htmlFor="termsAccepted"
                className="text-sm font-medium text-zinc-700"
              >
                Tuân Thủ Điều Khoản Sử Dụng Dịch Vụ của NNL!
              </label>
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
}: {
  onNext: (data: Record<string, any>) => void;
  onBack: () => void;
  previousData: Record<string, any>;
}) {
  const [formData, setFormData] = useState({
    productName: "",
    invoiceValue: "",
    packages: [
      {
        id: 1,
        type: "Carton",
        length: "0",
        width: "0",
        height: "0",
        weight: "0",
      },
    ],
    exportAs: "gift",
    goodsDetails: "",
    products: [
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
      packages: formData.packages.filter((pkg) => pkg.id !== id),
    });
  };

  const updatePackage = (id: number, field: string, value: string) => {
    setFormData({
      ...formData,
      packages: formData.packages.map((pkg) =>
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
      products: formData.products.filter((prod) => prod.id !== id),
    });
  };

  const updateProduct = (id: number, field: string, value: string) => {
    setFormData({
      ...formData,
      products: formData.products.map((prod) => {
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

          {/* Service Information */}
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
                Thông tin dịch vụ
              </h3>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div>
                <span className="font-medium text-zinc-600">Dịch vụ:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.shippingService || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Brand:</span>{" "}
                <span className="text-zinc-800">
                  {previousData.branch || "HCM"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Dịch vụ chữ ký người nhận:
                </span>{" "}
                <span className="text-zinc-800">
                  {previousData.signatureService ? "Có" : "Không"}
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
                    {formData.packages.map((pkg) => (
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
                    {formData.products.map((prod) => (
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

          {/* Service Information */}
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
                Thông tin dịch vụ
              </h3>
            </div>
            <div className="space-y-2 p-4 text-sm">
              <div>
                <span className="font-medium text-zinc-600">
                  Loại dịch vụ:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.serviceType === "chuyen-tuyen"
                    ? "Chuyên tuyến"
                    : allFormData.serviceType === "epacket"
                    ? "Epacket"
                    : "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Dịch vụ vận chuyển:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.shippingService === "nhanh"
                    ? "Nhanh"
                    : allFormData.shippingService === "thuong"
                    ? "Thường"
                    : "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">Chi nhánh:</span>{" "}
                <span className="text-zinc-800">
                  {allFormData.branch || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-zinc-600">
                  Dịch vụ chữ ký người nhận:
                </span>{" "}
                <span className="text-zinc-800">
                  {allFormData.signatureService ? "Có" : "Không"}
                </span>
              </div>
              {allFormData.referenceCode && (
                <div>
                  <span className="font-medium text-zinc-600">
                    Reference Code:
                  </span>{" "}
                  <span className="text-zinc-800">
                    {allFormData.referenceCode}
                  </span>
                </div>
              )}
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

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-8 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
          >
            Tạo vận đơn mới
          </button>
          <button
            onClick={() => (window.location.href = "/")}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-8 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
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
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, any>>({});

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
      receiverCompanyName: formData.companyName || "",
      receiverContactName: formData.contactName || "",
      receiverPhone: formData.phone || "",
      receiverAddress1: formData.address1 || "",
      receiverCity: formData.city || "",
      receiverCountry: formData.country || "",
      // Service data from step 3
      shippingService: formData.shippingService || "",
      branch: formData.branch || "",
      signatureService: formData.signatureService || false,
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
              Tạo vận đơn
            </h1>
            <p className="mt-3 text-base text-zinc-600">
              Vui lòng điền đầy đủ thông tin để tạo vận đơn mới
            </p>
          </div>

          <ProgressBar currentStep={currentStep} />

          {currentStep === 1 && (
            <Step1SenderInfo onNext={handleStepNext} />
          )}

          {currentStep === 2 && (
            <Step2ReceiverInfo
              onNext={handleStepNext}
              onBack={handleStepBack}
            />
          )}

          {currentStep === 3 && (
            <Step3OrderInfo
              onNext={handleStepNext}
              onBack={handleStepBack}
            />
          )}

          {currentStep === 4 && (
            <Step4ShipmentInfo
              onNext={handleStepNext}
              onBack={handleStepBack}
              previousData={getPreviousDataForStep4()}
            />
          )}

          {currentStep === 5 && (
            <Step5Complete allFormData={formData} />
          )}

          {currentStep > 5 && (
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
