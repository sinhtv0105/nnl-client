"use client";

import { useState, useRef, useCallback } from "react";

interface Partner {
  id: string;
  logo: string;
  name: string;
}

export default function StrategicPartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([
    {
      id: '1',
      logo: '',
      name: 'BIDV'
    },
    {
      id: '2',
      logo: '',
      name: 'AGRIBANK'
    },
    {
      id: '3',
      logo: '',
      name: 'INTERCONTINENTAL'
    },
    {
      id: '4',
      logo: '',
      name: 'HOA PHAT'
    },
    {
      id: '5',
      logo: '',
      name: 'DRC'
    }
  ]);

  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    
    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      alert('Chỉ hỗ trợ file JPG, PNG, GIF');
      return;
    }

    // Validate file size (20MB)
    if (file.size > 20 * 1024 * 1024) {
      alert('Kích thước file tối đa là 20MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const logoUrl = reader.result as string;
      const newPartner: Partner = {
        id: Date.now().toString(),
        logo: logoUrl,
        name: ''
      };
      setPartners([...partners, newPartner]);
    };
    reader.readAsDataURL(file);
  }, [partners]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileUpload(e.target.files);
  };

  const handleDeletePartner = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa đối tác này?')) {
      setPartners(partners.filter(p => p.id !== id));
    }
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log("Saving partners:", partners);
    alert("Đã cập nhật đối tác thành công!");
  };

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>
      <h3 className="text-xl font-semibold text-[#1e3a5f]">Đối tác</h3>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {/* Upload Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          }`}
        >
          <div className="space-y-2">
            <p className="text-gray-700 font-medium">
              Nhấp hoặc kéo thả file để tải lên!
            </p>
            <p className="text-sm text-gray-500">
              Hỗ trợ: JPG, PNG, GIF. Kích thước tối đa: 20MB mỗi ảnh
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif"
            className="hidden"
            onChange={handleFileInputChange}
          />
        </div>

        {/* Existing Partners */}
        {partners.length > 0 && (
          <div className="mt-8">
            <h4 className="text-sm font-medium text-gray-700 mb-4">Logo đối tác hiện có:</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="relative border border-gray-200 rounded-lg bg-white p-4 aspect-square flex items-center justify-center group"
                >
                  {partner.logo ? (
                    <>
                      <img
                        src={partner.logo}
                        alt={partner.name || 'Partner logo'}
                        className="max-w-full max-h-full object-contain"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeletePartner(partner.id);
                        }}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center"
                        title="Xóa"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <div className="text-gray-400 text-sm text-center">
                      {partner.name || 'Chưa có logo'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Save Button - Fixed at bottom right */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={handleSave}
          className="bg-[#1e3a5f] text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          Cập nhật đối tác
        </button>
      </div>
    </div>
  );
}
