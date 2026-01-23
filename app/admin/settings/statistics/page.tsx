"use client";

import { useState } from "react";

interface Statistics {
  totalEmployees: string;
  memberCompanies: string;
  yearsInBusiness: string;
  majorProjects: string;
  customersServed: string;
}

export default function StatisticsPage() {
  const [formData, setFormData] = useState<Statistics>({
    totalEmployees: "250",
    memberCompanies: "5",
    yearsInBusiness: "10",
    majorProjects: "135",
    customersServed: "13752"
  });

  const handleChange = (field: keyof Statistics, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log("Saving statistics:", formData);
    alert("Đã lưu thành công!");
  };

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>
      <h3 className="text-xl font-semibold text-[#1e3a5f]">Quản lý thống kê</h3>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Row 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Tổng số nhân viên
            </label>
            <input
              type="number"
              value={formData.totalEmployees}
              onChange={(e) => handleChange("totalEmployees", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Công ty thành viên
            </label>
            <input
              type="number"
              value={formData.memberCompanies}
              onChange={(e) => handleChange("memberCompanies", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Năm kinh doanh
            </label>
            <input
              type="number"
              value={formData.yearsInBusiness}
              onChange={(e) => handleChange("yearsInBusiness", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Row 2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Dự án lớn
            </label>
            <input
              type="number"
              value={formData.majorProjects}
              onChange={(e) => handleChange("majorProjects", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <span className="text-red-500">*</span> Khách hàng đã phục vụ
            </label>
            <input
              type="number"
              value={formData.customersServed}
              onChange={(e) => handleChange("customersServed", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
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
