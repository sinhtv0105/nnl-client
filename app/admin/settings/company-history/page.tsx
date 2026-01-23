"use client";

import { useState } from "react";

interface CompanyHistory {
  id: string;
  year: string;
  titleVi: string;
  titleEn: string;
  descriptionVi: string;
  descriptionEn: string;
}

export default function CompanyHistoryPage() {
  const [histories, setHistories] = useState<CompanyHistory[]>([
    {
      id: '1',
      year: '',
      titleVi: '',
      titleEn: '',
      descriptionVi: '',
      descriptionEn: ''
    }
  ]);

  const handleFieldChange = (historyId: string, field: keyof CompanyHistory, value: string) => {
    setHistories(histories =>
      histories.map(history =>
        history.id === historyId ? { ...history, [field]: value } : history
      )
    );
  };

  const handleDeleteHistory = (historyId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa lịch sử công ty này?')) {
      setHistories(histories => histories.filter(history => history.id !== historyId));
    }
  };

  const handleAddHistory = () => {
    const newHistory: CompanyHistory = {
      id: Date.now().toString(),
      year: '',
      titleVi: '',
      titleEn: '',
      descriptionVi: '',
      descriptionEn: ''
    };
    setHistories([...histories, newHistory]);
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log("Saving company history:", histories);
    alert("Đã lưu thành công!");
  };

  const HistoryCard = ({ history }: { history: CompanyHistory }) => {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Năm
              </label>
              <input
                type="text"
                value={history.year}
                onChange={(e) => handleFieldChange(history.id, 'year', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập năm..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Tiêu đề (Tiếng Việt)
              </label>
              <input
                type="text"
                value={history.titleVi}
                onChange={(e) => handleFieldChange(history.id, 'titleVi', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tiêu đề (Tiếng Việt)"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Mô tả (Tiếng Việt)
              </label>
              <textarea
                value={history.descriptionVi}
                onChange={(e) => handleFieldChange(history.id, 'descriptionVi', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Mô tả (Tiếng Việt)"
                required
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Tiêu đề (Tiếng Anh)
              </label>
              <input
                type="text"
                value={history.titleEn}
                onChange={(e) => handleFieldChange(history.id, 'titleEn', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tiêu đề (Tiếng Anh)"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Mô tả (Tiếng Anh)
              </label>
              <textarea
                value={history.descriptionEn}
                onChange={(e) => handleFieldChange(history.id, 'descriptionEn', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Mô tả (Tiếng Anh)"
                required
              />
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <div className="flex justify-end mt-4">
          <button
            onClick={() => handleDeleteHistory(history.id)}
            className="text-red-600 hover:text-red-800 flex items-center gap-2"
          >
            <div className="w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
              </svg>
            </div>
            Xóa lịch sử công ty
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>
      <h3 className="text-xl font-semibold text-[#1e3a5f]">Lịch sử công ty</h3>

      <div className="space-y-4">
        {histories.map((history) => (
          <HistoryCard key={history.id} history={history} />
        ))}
      </div>

      {/* Add Button */}
      <div className="flex justify-center">
        <button
          onClick={handleAddHistory}
          className="bg-[#1e3a5f] text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Thêm lịch sử công ty
        </button>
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
