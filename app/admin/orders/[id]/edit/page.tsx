"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getCurrentUser } from "../../../../lib/auth";
import {
  getSavedSenders,
  saveSender,
  getSavedReceivers,
  saveReceiver,
  type SavedSender,
} from "../../../../lib/saved-contacts";
import { getAllCountries, getStatesByCountry, getVietnameseProvinces } from "../../../../lib/countries-provinces";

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

function Step1SenderInfo({
  onNext,
  initialData,
}: {
  onNext: (data: Record<string, any>) => void;
  initialData?: Record<string, any>;
}) {
  const [user, setUser] = useState<any>(null);
  const [savedSenders, setSavedSenders] = useState<SavedSender[]>([]);
  const [provinces, setProvinces] = useState<Array<{ code: string; name: string }>>([]);
  const [formData, setFormData] = useState({
    assignedUserId: initialData?.assignedUserId || "",
    companyName: initialData?.companyName || "",
    contactName: initialData?.contactName || "",
    phone: initialData?.phone || "",
    province: initialData?.province || "",
    address1: initialData?.address1 || "",
    hasPickup: initialData?.hasPickup || false,
    pickupAddress: initialData?.pickupAddress || "",
    saveSender: false,
  });

  // Mock list of users - trong thực tế sẽ fetch từ API
  const mockUsers = [
    { id: "1", name: "Nguyễn Văn A", email: "user1@nnl.vn" },
    { id: "2", name: "Trần Thị B", email: "user2@nnl.vn" },
    { id: "3", name: "Lê Văn C", email: "user3@nnl.vn" },
    { id: "4", name: "Phạm Thị D", email: "user4@nnl.vn" },
  ];

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const senders = getSavedSenders(currentUser.id);
      setSavedSenders(senders);
    }
    // Load Vietnamese provinces
    const provincesList = getVietnameseProvinces();
    setProvinces(provincesList);
  }, []);

  const handleSelectSavedSender = (senderId: string) => {
    const sender = savedSenders.find((s) => s.id === senderId);
    if (sender) {
      setFormData({
        ...formData,
        companyName: sender.companyName,
        contactName: sender.contactName,
        phone: sender.phone,
        province: sender.province || "",
        address1: sender.address1 || "",
        hasPickup: sender.hasPickup || false,
        pickupAddress: sender.pickupAddress || "",
        saveSender: false,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (user && formData.saveSender) {
      saveSender(user.id, {
        companyName: formData.companyName,
        contactName: formData.contactName,
        phone: formData.phone,
        province: formData.province,
        address1: formData.address1,
        hasPickup: formData.hasPickup,
        pickupAddress: formData.pickupAddress,
        country: "",
        city: "",
        postalCode: "",
      });
    }
    
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0B3A8B]">
            Người gửi (Sender)
          </h2>
        </div>

        {/* User Assignment Field */}
        <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <label className="mb-2 block text-sm font-semibold text-gray-800">
            Chọn người dùng để assign đơn hàng
          </label>
          <select
            value={formData.assignedUserId}
            onChange={(e) =>
              setFormData({ ...formData, assignedUserId: e.target.value })
            }
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
          >
            <option value="">-- Không chọn (Khách lẻ) --</option>
            {mockUsers.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.email})
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-gray-600">
            Chọn người dùng để assign đơn hàng. Để trống nếu là khách lẻ.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column - Contact Info */}
          <div className="space-y-4">
            {user && savedSenders.length > 0 && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Chọn người gửi đã lưu
                </label>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      handleSelectSavedSender(e.target.value);
                    }
                  }}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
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
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Công ty
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                placeholder="Tên công ty"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Địa chỉ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.address1}
                onChange={(e) =>
                  setFormData({ ...formData, address1: e.target.value })
                }
                placeholder="Nhập địa chỉ"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            {user && (
              <>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-800">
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
                    <div className="peer h-6 w-11 rounded-full bg-gray-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#0B3A8B] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#0B3A8B] peer-focus:ring-offset-2"></div>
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
                    className="h-4 w-4 rounded border-gray-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
                  />
                  <label
                    htmlFor="saveSender"
                    className="text-sm font-medium text-gray-700"
                  >
                    Lưu thông tin người gửi
                  </label>
                </div>
              </>
            )}
          </div>

          {/* Right Column - Contact & Address Fields */}
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Tỉnh/Thành phố <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.province}
                onChange={(e) =>
                  setFormData({ ...formData, province: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              >
                <option value="">Chọn tỉnh/thành phố</option>
                {provinces.map((province) => (
                  <option key={province.code} value={province.name}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>

            {formData.hasPickup && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                />
              </div>
            )}
          </div>
        </div>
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

function Step2ReceiverInfo({
  onNext,
  onBack,
  assignedUserId,
  initialData,
}: {
  onNext: (data: Record<string, any>) => void;
  onBack: () => void;
  assignedUserId?: string;
  initialData?: Record<string, any>;
}) {
  const [user, setUser] = useState<any>(null);
  const [savedReceivers, setSavedReceivers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showReceiverDropdown, setShowReceiverDropdown] = useState(false);
  const [selectedReceiverId, setSelectedReceiverId] = useState<string>("");
  const [countries, setCountries] = useState<Array<{ code: string; name: string }>>([]);
  const [provinces, setProvinces] = useState<Array<{ code: string; name: string }>>([]);
  const [formData, setFormData] = useState({
    companyName: initialData?.receiverCompanyName || "",
    contactName: initialData?.receiverContactName || "",
    phone: initialData?.receiverPhone || "",
    country: initialData?.receiverCountry || "",
    province: initialData?.receiverProvince || "",
    city: initialData?.receiverCity || "",
    postalCode: initialData?.receiverPostalCode || "",
    address1: initialData?.receiverAddress1 || "",
    address2: initialData?.receiverAddress2 || "",
    saveReceiver: false,
    // Service fields (moved from Step3OrderInfo)
    serviceType: initialData?.serviceType || "",
    shippingService: initialData?.shippingService || "",
    signatureService: initialData?.signatureService || false,
  });

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      const userIdToLoad = assignedUserId || currentUser.id;
      const receivers = getSavedReceivers(userIdToLoad);
      setSavedReceivers(receivers);
    }
    // Load countries
    const countriesList = getAllCountries();
    setCountries(countriesList);
  }, [assignedUserId]);

  // Load provinces when country changes
  useEffect(() => {
    if (formData.country) {
      const provincesList = getStatesByCountry(formData.country);
      setProvinces(provincesList);
      // Reset province when country changes
      if (formData.province && !provincesList.find(p => p.code === formData.province || p.name === formData.province)) {
        setFormData({ ...formData, province: "" });
      }
    } else {
      setProvinces([]);
    }
  }, [formData.country]);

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

  const getReceiverDisplayAddress = (receiver: any) => {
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
    };
    
    onNext(stepData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#0B3A8B]">
            Người nhận (Receiver)
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column - Contact Info */}
          <div className="space-y-4">
            {user && assignedUserId && (
              <div className="relative receiver-dropdown-container">
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Chọn người nhận đã lưu
                </label>
                {savedReceivers.length > 0 ? (
                  <>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setShowReceiverDropdown(true);
                        }}
                        onFocus={() => setShowReceiverDropdown(true)}
                        placeholder="Tìm kiếm theo tên hoặc địa chỉ..."
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-10 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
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
                    {showReceiverDropdown && filteredReceivers.length > 0 && (
                      <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-gray-200 bg-white shadow-lg">
                        {filteredReceivers.map((receiver) => (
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
                        ))}
                      </div>
                    )}
                    {showReceiverDropdown && searchQuery && filteredReceivers.length === 0 && (
                      <div className="absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white p-4 text-center text-sm text-gray-500 shadow-lg">
                        Không tìm thấy người nhận nào
                      </div>
                    )}
                    {selectedReceiverId && (
                      <p className="mt-2 text-xs text-green-600">
                        Đã chọn người nhận: {
                          savedReceivers.find((r) => r.id === selectedReceiverId)?.contactName
                        }
                      </p>
                    )}
                  </>
                ) : (
                  <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                    Người dùng này chưa có người nhận đã lưu. Vui lòng nhập thông tin người nhận mới.
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Công ty
              </label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
                placeholder="Tên công ty"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>
          </div>

          {/* Right Column - Address Fields */}
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Quốc gia <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value, province: "" })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              >
                <option value="">Chọn quốc gia</option>
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Bang/Tỉnh <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.province}
                onChange={(e) =>
                  setFormData({ ...formData, province: e.target.value })
                }
                disabled={!formData.country}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">
                  {formData.country ? "Chọn tỉnh/tiểu bang" : "Vui lòng chọn quốc gia trước"}
                </option>
                {provinces.map((province) => (
                  <option key={province.code} value={province.name}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Mã Bưu chính <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.postalCode}
                onChange={(e) =>
                  setFormData({ ...formData, postalCode: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Thành Phố <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                placeholder="Nhập tên thành phố"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Địa chỉ (address) 2
              </label>
              <input
                type="text"
                value={formData.address2}
                onChange={(e) =>
                  setFormData({ ...formData, address2: e.target.value })
                }
                placeholder="Địa chỉ bổ sung (nếu có)"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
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
                className="h-4 w-4 rounded border-gray-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
              />
              <label
                htmlFor="saveReceiver"
                className="text-sm font-medium text-gray-700"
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
              className="h-4 w-4 rounded border-gray-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
            />
            <label
              htmlFor="signatureService"
              className="text-sm font-medium text-gray-700"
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
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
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
    packages: initialData?.packages || [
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
    goodsDetails: initialData?.goodsDetails || "",
    products: initialData?.products || [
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
        <div className="space-y-4 min-w-0">
          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-[#E3F2FD] px-4 py-3">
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
                <span className="font-medium text-gray-600">Công ty:</span>{" "}
                <span className="text-gray-800">
                  {previousData.companyName || "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ NNL"}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Tên người gửi:</span>{" "}
                <span className="text-gray-800">
                  {previousData.contactName || "Trần Thị Kim Oanh"}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Số Điện Thoại:</span>{" "}
                <span className="text-gray-800">
                  {previousData.phone || "02866837645"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-[#E3F2FD] px-4 py-3">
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
                <span className="font-medium text-gray-600">Công ty:</span>{" "}
                <span className="text-gray-800">
                  {previousData.receiverCompanyName || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Tên người nhận:</span>{" "}
                <span className="text-gray-800">
                  {previousData.receiverContactName || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Số Điện Thoại:</span>{" "}
                <span className="text-gray-800">
                  {previousData.receiverPhone || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Địa chỉ:</span>{" "}
                <span className="text-gray-800">
                  {previousData.receiverAddress1 || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Thành Phố:</span>{" "}
                <span className="text-gray-800">
                  {previousData.receiverCity || ""}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Quốc Gia:</span>{" "}
                <span className="text-gray-800">
                  {previousData.receiverCountry || ""}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 min-w-0">
          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-3">
              <svg
                className="h-5 w-5 text-gray-600"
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
              <h3 className="font-semibold text-gray-800">
                Thông tin kiện hàng
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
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
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                />
              </div>

              <div className="w-full">
                <table className="w-full text-sm table-fixed">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900 w-16">
                        Số Kiện
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900 w-24">
                        Loại
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        Chiều dài (Cm)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        Chiều rộng (Cm)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        Chiều cao (Cm)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        Trọng lượng (Kg)
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900 w-16">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.packages.map((pkg: { id: number; type: string; length: string; width: string; height: string; weight: string }) => (
                      <tr key={pkg.id} className="border-b border-gray-100">
                        <td className="px-3 py-2 text-gray-600">{pkg.id}</td>
                        <td className="px-3 py-2">
                          <select
                            value={pkg.type}
                            onChange={(e) =>
                              updatePackage(pkg.id, "type", e.target.value)
                            }
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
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
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.width}
                            onChange={(e) =>
                              updatePackage(pkg.id, "width", e.target.value)
                            }
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.height}
                            onChange={(e) =>
                              updatePackage(pkg.id, "height", e.target.value)
                            }
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={pkg.weight}
                            onChange={(e) =>
                              updatePackage(pkg.id, "weight", e.target.value)
                            }
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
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
                className="w-full rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-yellow-500"
              >
                + Thêm Kiện Hàng
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-3">
              <svg
                className="h-5 w-5 text-gray-600"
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
              <h3 className="font-semibold text-gray-800">
                Thông tin khai Invoice
              </h3>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Xuất khẩu dưới dạng <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formData.exportAs}
                  onChange={(e) =>
                    setFormData({ ...formData, exportAs: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                >
                  <option value="gift">
                    Quà tặng (không có giá trị thương mại)
                  </option>
                  <option value="sample">Mẫu</option>
                  <option value="commercial">Thương mại</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  CHI TIẾT HÀNG HÓA (TÊN SẢN PHẨM, VẬT LIỆU, TEM, ...)
                </label>
                <textarea
                  value={formData.goodsDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, goodsDetails: e.target.value })
                  }
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-[#0B3A8B] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B]/20"
                  placeholder="Nhập chi tiết hàng hóa..."
                />
              </div>

              <div className="w-full">
                <table className="w-full text-sm table-fixed">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        Mô tả
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900 w-24">
                        SỐ LƯỢNG
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900 w-20">
                        ĐƠN VỊ
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        GIÁ
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900">
                        Tổng giá trị
                      </th>
                      <th className="px-2 py-2 text-left text-xs font-bold text-gray-900 w-16">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.products.map((prod: { id: number; description: string; quantity: string; unit: string; price: string; totalValue: string }) => (
                      <tr key={prod.id} className="border-b border-gray-100">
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
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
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
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <select
                            value={prod.unit}
                            onChange={(e) =>
                              updateProduct(prod.id, "unit", e.target.value)
                            }
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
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
                            className="w-full rounded border border-gray-300 px-2 py-1 text-sm focus:border-[#0B3A8B] focus:outline-none"
                          />
                        </td>
                        <td className="px-3 py-2 text-gray-600">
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
                className="w-full rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-yellow-500"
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
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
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
  orderId,
}: {
  allFormData: Record<string, any>;
  orderId: string;
}) {
  const router = useRouter();
  const [isShipmentExpanded, setIsShipmentExpanded] = useState(true);

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-8">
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
            Đơn hàng đã được cập nhật thành công!
          </h2>
          <p className="mb-6 text-gray-600">
            Cảm ơn bạn đã sử dụng dịch vụ của NNL Logistics
          </p>
          <div className="mx-auto mb-8 max-w-md rounded-lg border-2 border-[#0B3A8B] bg-blue-50 p-6">
            <p className="mb-2 text-sm font-medium text-gray-600">
              Mã đơn hàng
            </p>
            <p className="text-2xl font-extrabold text-[#0B3A8B]">
              {orderId}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-blue-50 px-4 py-3">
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
                <span className="font-medium text-gray-600">Công ty:</span>{" "}
                <span className="text-gray-800">
                  {allFormData.companyName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">
                  Tên người gửi:
                </span>{" "}
                <span className="text-gray-800">
                  {allFormData.contactName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">
                  Số Điện Thoại:
                </span>{" "}
                <span className="text-gray-800">
                  {allFormData.phone || "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-blue-50 px-4 py-3">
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
                <span className="font-medium text-gray-600">Công ty:</span>{" "}
                <span className="text-gray-800">
                  {allFormData.receiverCompanyName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">
                  Tên người nhận:
                </span>{" "}
                <span className="text-gray-800">
                  {allFormData.receiverContactName || "—"}
                </span>
              </div>
              <div>
                <span className="font-medium text-gray-600">
                  Số Điện Thoại:
                </span>{" "}
                <span className="text-gray-800">
                  {allFormData.receiverPhone || "—"}
                </span>
              </div>
            </div>
          </div>

        </div>

        {allFormData.productName && (
          <div className="mt-6 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-200 bg-blue-50 px-4 py-3">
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
                  <span className="font-medium text-gray-600">
                    Tên hàng hóa:
                  </span>{" "}
                  <span className="text-gray-800">
                    {allFormData.productName}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => router.push("/admin/orders")}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B3A8B] px-8 py-3 text-sm font-semibold text-white hover:bg-[#0A347D]"
          >
            Về danh sách đơn hàng
          </button>
          <button
            onClick={() => router.push(`/admin/orders/${orderId}`)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-8 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Xem chi tiết đơn hàng
          </button>
        </div>
      </div>
    </div>
  );
}

interface Order {
  id: string;
  date: string;
  service: string;
  recipient: string;
  status: string;
  senderCompany?: string;
  senderName?: string;
  senderPhone?: string;
  recipientCompany?: string;
  recipientName?: string;
  recipientPhone?: string;
  recipientAddress?: string;
  recipientCity?: string;
  recipientPostCode?: string;
  recipientRegion?: string;
  recipientCountry?: string;
  serviceType?: string;
  brand?: string;
  signatureService?: string;
  goodsType?: string;
  exportAs?: string;
  packages?: any[];
}

export default function AdminEditOrderPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = params?.id as string;
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, any>>({});

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockOrder: Order = {
      id: orderId,
      date: "19-01-2026 16:03:50",
      service: "AIR-EU-DHL-PRIORITY",
      recipient: "Vu Chi Khanh My",
      status: "created",
      senderCompany: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ NNL",
      senderName: "Trần Thị Kim Oanh",
      senderPhone: "02866837645",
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
      packages: [
        {
          id: "1",
          type: "Carton",
          weight: 6,
          length: 36,
          width: 30,
          height: 30,
          items: [
            { name: "Áo thun", quantity: 4, unitPrice: 1 },
          ],
        },
      ],
    };

    // Pre-fill form data from order
    setFormData({
      assignedUserId: "",
      companyName: mockOrder.senderCompany || "",
      contactName: mockOrder.senderName || "",
      phone: mockOrder.senderPhone || "",
      country: "VN",
      province: "",
      city: "",
      postalCode: "",
      hasPickup: false,
      pickupAddress: "",
      receiverCompanyName: mockOrder.recipientCompany || "",
      receiverContactName: mockOrder.recipientName || "",
      receiverPhone: mockOrder.recipientPhone || "",
      receiverAddress1: mockOrder.recipientAddress || "",
      receiverCity: mockOrder.recipientCity || "",
      receiverProvince: mockOrder.recipientRegion || "",
      receiverCountry: mockOrder.recipientCountry || "",
      receiverPostalCode: mockOrder.recipientPostCode || "",
      serviceType: mockOrder.serviceType === "Chuyên tuyến" ? "chuyen-tuyen" : "epacket",
      shippingService: mockOrder.service || "",
      branch: mockOrder.brand || "",
      signatureService: mockOrder.signatureService === "Có",
      productName: mockOrder.goodsType || "",
      exportAs: mockOrder.exportAs?.toLowerCase().includes("gift") ? "gift" : 
                mockOrder.exportAs?.toLowerCase().includes("sample") ? "sample" : "commercial",
      invoiceValue: "",
      packages: mockOrder.packages?.map((pkg, idx) => ({
        id: idx + 1,
        type: pkg.type || "Carton",
        length: pkg.length?.toString() || "0",
        width: pkg.width?.toString() || "0",
        height: pkg.height?.toString() || "0",
        weight: pkg.weight?.toString() || "0",
      })) || [{ id: 1, type: "Carton", length: "0", width: "0", height: "0", weight: "0" }],
      products: mockOrder.packages?.flatMap((pkg) =>
        pkg.items?.map((item: any, idx: number) => ({
          id: idx + 1,
          description: item.name || "",
          quantity: item.quantity?.toString() || "0",
          unit: "Pcs",
          price: item.unitPrice?.toString() || "0",
          totalValue: (item.quantity * item.unitPrice)?.toString() || "0",
        })) || []
      ) || [{ id: 1, description: "", quantity: "0", unit: "Pcs", price: "0", totalValue: "0" }],
    });
    
    setLoading(false);
  }, [orderId]);

  const handleStepNext = (stepData: Record<string, any>) => {
    // Map Step2ReceiverInfo data to have receiver prefix
    if (currentStep === 2) {
      const receiverData = {
        receiverCompanyName: stepData.companyName || formData.receiverCompanyName,
        receiverContactName: stepData.contactName || formData.receiverContactName,
        receiverPhone: stepData.phone || formData.receiverPhone,
        receiverAddress1: stepData.address1 || formData.receiverAddress1,
        receiverAddress2: stepData.address2 || formData.receiverAddress2,
        receiverCity: stepData.city || formData.receiverCity,
        receiverProvince: stepData.province || formData.receiverProvince,
        receiverCountry: stepData.country || formData.receiverCountry,
        receiverPostalCode: stepData.postalCode || formData.receiverPostalCode,
      };
      setFormData({ ...formData, ...receiverData });
    } else {
      setFormData({ ...formData, ...stepData });
    }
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
      companyName: formData.companyName || "",
      contactName: formData.contactName || "",
      phone: formData.phone || "",
      receiverCompanyName: formData.receiverCompanyName || formData.companyName || "",
      receiverContactName: formData.receiverContactName || formData.contactName || "",
      receiverPhone: formData.receiverPhone || formData.phone || "",
      receiverAddress1: formData.receiverAddress1 || formData.address1 || "",
      receiverCity: formData.receiverCity || formData.city || "",
      receiverCountry: formData.receiverCountry || formData.country || "",
      // Service data from step 2 (moved from step 3)
      shippingService: formData.shippingService || "",
      signatureService: formData.signatureService || false,
      serviceType: formData.serviceType || "",
    };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-600">Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-wide text-[#0B3A8B]">
          Chỉnh sửa đơn hàng
        </h1>
        <p className="mt-3 text-base text-gray-600">
          Cập nhật thông tin đơn hàng #{orderId}
        </p>
      </div>

      <ProgressBar currentStep={currentStep} />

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
          assignedUserId={formData.assignedUserId}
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

      {currentStep === 4 && (
        <Step5Complete 
          allFormData={formData} 
          orderId={orderId}
        />
      )}
    </div>
  );
}
