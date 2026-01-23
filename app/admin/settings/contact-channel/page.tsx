"use client";

import { useState, useRef } from "react";

interface ContactChannel {
  id: string;
  icon: string;
  name: string;
  url: string;
}

export default function ContactChannelPage() {
  // Contact channels state
  const [contactChannels, setContactChannels] = useState<ContactChannel[]>([
    {
      id: '1',
      icon: '',
      name: 'Hotline',
      url: 'tel:+84123456789'
    },
    {
      id: '2',
      icon: '',
      name: 'Email',
      url: 'mailto:contact@nnl.vn'
    }
  ]);

  // Consultation channels state
  const [consultationChannels, setConsultationChannels] = useState<ContactChannel[]>([
    {
      id: '1',
      icon: '',
      name: 'zalo',
      url: 'https://zalo.me/vibiti.demo'
    },
    {
      id: '2',
      icon: '',
      name: 'phone',
      url: '0905118118'
    }
  ]);

  const handleIconUpload = (type: 'contact' | 'consultation', id: string, file: File | null) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const iconUrl = reader.result as string;
      if (type === 'contact') {
        setContactChannels(channels =>
          channels.map(ch => ch.id === id ? { ...ch, icon: iconUrl } : ch)
        );
      } else {
        setConsultationChannels(channels =>
          channels.map(ch => ch.id === id ? { ...ch, icon: iconUrl } : ch)
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleIconDelete = (type: 'contact' | 'consultation', id: string) => {
    if (type === 'contact') {
      setContactChannels(channels =>
        channels.map(ch => ch.id === id ? { ...ch, icon: '' } : ch)
      );
    } else {
      setConsultationChannels(channels =>
        channels.map(ch => ch.id === id ? { ...ch, icon: '' } : ch)
      );
    }
  };

  const handleFieldChange = (type: 'contact' | 'consultation', id: string, field: 'name' | 'url', value: string) => {
    if (type === 'contact') {
      setContactChannels(channels =>
        channels.map(ch => ch.id === id ? { ...ch, [field]: value } : ch)
      );
    } else {
      setConsultationChannels(channels =>
        channels.map(ch => ch.id === id ? { ...ch, [field]: value } : ch)
      );
    }
  };

  const handleDelete = (type: 'contact' | 'consultation', id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa kênh này?')) {
      if (type === 'contact') {
        setContactChannels(channels => channels.filter(ch => ch.id !== id));
      } else {
        setConsultationChannels(channels => channels.filter(ch => ch.id !== id));
      }
    }
  };

  const handleAdd = (type: 'contact' | 'consultation') => {
    const newChannel: ContactChannel = {
      id: Date.now().toString(),
      icon: '',
      name: '',
      url: ''
    };

    if (type === 'contact') {
      setContactChannels([...contactChannels, newChannel]);
    } else {
      setConsultationChannels([...consultationChannels, newChannel]);
    }
  };

  const handleSave = () => {
    // Here you would typically save to backend
    alert('Đã lưu thành công!');
  };

  const ChannelCard = ({
    channel,
    type
  }: {
    channel: ContactChannel;
    type: 'contact' | 'consultation'
  }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-4">
        <div className="flex gap-6">
          {/* Icon Upload Section */}
          <div className="flex-shrink-0">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="text-red-500">*</span> Tải icon (512x512px)
            </label>
            <div className={`relative w-32 h-32 rounded-lg flex items-center justify-center bg-white overflow-hidden ${
              channel.icon ? 'border border-gray-300' : 'border-2 border-dashed border-gray-300'
            }`}>
              {channel.icon ? (
                <>
                  <img
                    src={channel.icon}
                    alt="Channel icon"
                    className="w-full h-full object-contain rounded-lg p-2"
                  />
                  <button
                    onClick={() => handleIconDelete(type, channel.id)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 w-5 h-5 flex items-center justify-center"
                    title="Xóa icon"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-full flex flex-col items-center justify-center text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-xs">Tải icon</span>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleIconUpload(type, channel.id, file);
                }}
              />
            </div>
          </div>

          {/* Form Fields */}
          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Tên kênh {type === 'contact' ? 'liên hệ' : 'tư vấn'}
              </label>
              <input
                type="text"
                value={channel.name}
                onChange={(e) => handleFieldChange(type, channel.id, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập tên kênh"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="text-red-500">*</span> Đường dẫn kênh {type === 'contact' ? 'liên hệ' : 'tư vấn'}
              </label>
              <input
                type="text"
                value={channel.url}
                onChange={(e) => handleFieldChange(type, channel.id, 'url', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nhập đường dẫn"
              />
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <div className="flex justify-end mt-4">
          <button
            onClick={() => handleDelete(type, channel.id)}
            className="text-red-600 hover:text-red-800 flex items-center gap-2"
          >
            <div className="w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
              </svg>
            </div>
            Xóa social
          </button>
        </div>
      </div>
    );
  };

  const ChannelSection = ({
    title,
    channels,
    type
  }: {
    title: string;
    channels: ContactChannel[];
    type: 'contact' | 'consultation'
  }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-[#1e3a5f] mb-6">{title}</h3>

      <div className="space-y-4">
        {channels.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} type={type} />
        ))}
      </div>

      {/* Add Button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={() => handleAdd(type)}
          className="bg-[#1e3a5f] text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          + Thêm
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-20">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>
      <h3 className="text-xl font-semibold text-[#1e3a5f]">Kênh liên hệ</h3>

      <div className="space-y-6">
        <ChannelSection
          title="Quản lý kênh liên hệ"
          channels={contactChannels}
          type="contact"
        />

        <ChannelSection
          title="Quản lý kênh tư vấn"
          channels={consultationChannels}
          type="consultation"
        />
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