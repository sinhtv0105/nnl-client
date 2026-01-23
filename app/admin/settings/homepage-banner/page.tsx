"use client";

import { useState, useRef } from "react";

interface Banner {
  id: string;
  image: string;
  titleEn: string;
  titleVi: string;
  url: string;
  isActive: boolean;
  displayOrder: number;
}

export default function HomepageBannerPage() {
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: '1',
      image: '',
      titleEn: 'DU LỊCH TRONG NƯỚC',
      titleVi: 'DU LỊCH TRONG NƯỚC',
      url: 'https://example.com',
      isActive: true,
      displayOrder: 1
    },
    {
      id: '2',
      image: '',
      titleEn: 'EXPLORE THE WORLD WITH VIBITI',
      titleVi: 'KHÁM PHÁ THẾ GIỚI CÙNG VIBITI',
      url: 'https://example.com',
      isActive: true,
      displayOrder: 3
    }
  ]);

  const handleImageUpload = (bannerId: string, file: File | null) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const imageUrl = reader.result as string;
      setBanners(banners =>
        banners.map(banner =>
          banner.id === bannerId ? { ...banner, image: imageUrl } : banner
        )
      );
    };
    reader.readAsDataURL(file);
  };

  const handleImageDelete = (bannerId: string) => {
    setBanners(banners =>
      banners.map(banner =>
        banner.id === bannerId ? { ...banner, image: '' } : banner
      )
    );
  };

  const handleFieldChange = (bannerId: string, field: keyof Banner, value: string | boolean | number) => {
    setBanners(banners =>
      banners.map(banner =>
        banner.id === bannerId ? { ...banner, [field]: value } : banner
      )
    );
  };

  const handleDeleteBanner = (bannerId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa banner này?')) {
      setBanners(banners => banners.filter(banner => banner.id !== bannerId));
    }
  };

  const handleAddBanner = () => {
    const newBanner: Banner = {
      id: Date.now().toString(),
      image: '',
      titleEn: '',
      titleVi: '',
      url: '',
      isActive: true,
      displayOrder: banners.length + 1
    };
    setBanners([...banners, newBanner]);
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log("Saving banners:", banners);
    alert("Đã lưu thành công!");
  };

  const BannerCard = ({ banner }: { banner: Banner }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4 shadow-sm">
        <div className="flex gap-6">
          {/* Image Upload Section */}
          <div className="flex-shrink-0">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hình ảnh
            </label>
            <div className="relative w-48 h-48 border border-gray-300 rounded-lg bg-gray-50 overflow-hidden">
              {banner.image ? (
                <>
                  <img
                    src={banner.image}
                    alt="Banner"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => handleImageDelete(banner.id)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 w-6 h-6 flex items-center justify-center"
                    title="Xóa hình ảnh"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-full flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 border-2 border-dashed border-gray-300 rounded-lg"
                >
                  <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-xs">Tải ảnh</span>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(banner.id, file);
                }}
              />
            </div>
          </div>

          {/* Form Fields */}
          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tiêu đề (Tiếng Anh)
              </label>
              <input
                type="text"
                value={banner.titleEn}
                onChange={(e) => handleFieldChange(banner.id, 'titleEn', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter English title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tiêu đề (Tiếng Việt)
              </label>
              <input
                type="text"
                value={banner.titleVi}
                onChange={(e) => handleFieldChange(banner.id, 'titleVi', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập tiêu đề tiếng Việt"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Đường dẫn URL
              </label>
              <input
                type="url"
                value={banner.url}
                onChange={(e) => handleFieldChange(banner.id, 'url', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com"
              />
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">
                  Trạng thái hoạt động
                </label>
                <button
                  type="button"
                  onClick={() => handleFieldChange(banner.id, 'isActive', !banner.isActive)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    banner.isActive ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      banner.isActive ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Thứ tự hiển thị
                </label>
                <input
                  type="number"
                  value={banner.displayOrder}
                  onChange={(e) => handleFieldChange(banner.id, 'displayOrder', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <div className="flex justify-end mt-4">
          <button
            onClick={() => handleDeleteBanner(banner.id)}
            className="text-red-600 hover:text-red-800 flex items-center gap-2"
          >
            <div className="w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
              </svg>
            </div>
            Xóa banner
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>
      <h3 className="text-xl font-semibold text-[#1e3a5f]">Quản lý banner</h3>
      <p className="text-sm text-gray-600">Kích thước đề xuất 1920x1080px</p>

      <div className="space-y-4">
        {banners.map((banner) => (
          <BannerCard key={banner.id} banner={banner} />
        ))}
      </div>

      {/* Add Button */}
      <div className="flex justify-center">
        <button
          onClick={handleAddBanner}
          className="bg-[#1e3a5f] text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          + Thêm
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
