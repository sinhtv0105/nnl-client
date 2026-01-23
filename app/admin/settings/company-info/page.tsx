"use client";

import { useState } from "react";

interface CompanyInfo {
  nameVi: string;
  descriptionVi: string;
  addressVi: string;
  email: string;
  phone: string;
  consultationPhone: string;
  latitude: string;
  longitude: string;
}

export default function CompanyInfoPage() {
  const [formData, setFormData] = useState<CompanyInfo>({
    nameVi: "CÔNG TY CỔ PHẦN NNL LOGISTICS",
    descriptionVi: "NNL Logistics là doanh nghiệp hoạt động trong lĩnh vực vận tải và giao nhận. Chúng tôi cung cấp giải pháp logistics trọn gói cho doanh nghiệp: vận tải nội địa, giao nhận quốc tế, kho bãi và khai báo hải quan. Với định hướng tập trung vào chất lượng, đúng hẹn và minh bạch, NNL đồng hành cùng khách hàng tối ưu chi phí và kiểm soát rủi ro trong chuỗi cung ứng.",
    addressVi: "09 Bằng Lăng 2, Phường An Hải, TP.HCM, Việt Nam",
    email: "sales@nnl-logistics.vn",
    phone: "0900 000 000",
    consultationPhone: "0900 000 000",
    latitude: "0",
    longitude: "0"
  });

  const handleChange = (field: keyof CompanyInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log("Saving company info:", formData);
    alert("Đã lưu thành công!");
  };

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>
      <h3 className="text-xl font-semibold text-[#1e3a5f]">Thông tin công ty</h3>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="space-y-4">
          {/* Tên công ty - Full width */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Tên công ty
            </label>
            <input
              type="text"
              value={formData.nameVi}
              onChange={(e) => handleChange("nameVi", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Mô tả - Full width */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Mô tả
            </label>
            <textarea
              value={formData.descriptionVi}
              onChange={(e) => handleChange("descriptionVi", e.target.value)}
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              required
            />
          </div>

          {/* Số điện thoại và Địa chỉ - 2 cột */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Số điện thoại
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Địa chỉ
              </label>
              <input
                type="text"
                value={formData.addressVi}
                onChange={(e) => handleChange("addressVi", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Địa chỉ email và Số điện thoại tư vấn - 2 cột */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Địa chỉ mail
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Số điện thoại tư vấn
              </label>
              <input
                type="tel"
                value={formData.consultationPhone}
                onChange={(e) => handleChange("consultationPhone", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Vĩ độ và Kinh độ - 2 cột */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vĩ độ
              </label>
              <input
                type="text"
                value={formData.latitude}
                onChange={(e) => handleChange("latitude", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kinh độ
              </label>
              <input
                type="text"
                value={formData.longitude}
                onChange={(e) => handleChange("longitude", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button - Fixed at bottom right */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={handleSave}
          className="bg-[#1e3a5f] text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          Lưu
        </button>
      </div>
    </div>
  );
}
