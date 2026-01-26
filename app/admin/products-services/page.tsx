"use client";

import { useState, useRef, useEffect } from "react";

interface Service {
  id: string;
  name: string;
  shortDescription: string;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AdminProductsServices() {
  const [services, setServices] = useState<Service[]>([
    {
      id: "1",
      name: "Dịch vụ vận chuyển nội địa",
      shortDescription: "Vận tải nội địa tuyến cố định và liên tỉnh, giao nhận tận nơi, theo dõi trạng thái và cam kết SLA theo tuyến.",
      content: "<h2>Dịch vụ vận chuyển nội địa</h2><p>Chúng tôi cung cấp dịch vụ vận chuyển nội địa chuyên nghiệp với các tuyến cố định và liên tỉnh. Dịch vụ của chúng tôi bao gồm:</p><ul><li>Giao nhận tận nơi</li><li>Theo dõi trạng thái real-time</li><li>Cam kết SLA theo tuyến</li><li>Hỗ trợ 24/7</li></ul>",
      isActive: true,
      createdAt: "2026-01-15",
      updatedAt: "2026-01-20",
    },
    {
      id: "2",
      name: "Giao nhận quốc tế",
      shortDescription: "Forwarding đường biển/đường hàng không, tư vấn Incoterms, lịch tàu/bay, theo dõi lô hàng và xử lý chứng từ.",
      content: "<h2>Giao nhận quốc tế</h2><p>Dịch vụ forwarding quốc tế chuyên nghiệp với nhiều lựa chọn vận chuyển:</p><ul><li>Forwarding đường biển</li><li>Forwarding đường hàng không</li><li>Tư vấn Incoterms</li><li>Lịch tàu/bay cập nhật</li><li>Theo dõi lô hàng</li><li>Xử lý chứng từ</li></ul>",
      isActive: true,
      createdAt: "2026-01-10",
      updatedAt: "2026-01-18",
    },
    {
      id: "3",
      name: "Kho bãi & Fulfillment",
      shortDescription: "Lưu kho, quản lý tồn, picking/packing, phân loại và đối soát theo yêu cầu, phù hợp DN thương mại điện tử & phân phối.",
      content: "<h2>Kho bãi & Fulfillment</h2><p>Giải pháp kho bãi và fulfillment toàn diện cho doanh nghiệp:</p><ul><li>Lưu kho an toàn</li><li>Quản lý tồn kho</li><li>Picking/Packing</li><li>Phân loại hàng hóa</li><li>Đối soát theo yêu cầu</li><li>Phù hợp cho thương mại điện tử</li></ul>",
      isActive: false,
      createdAt: "2026-01-05",
      updatedAt: "2026-01-12",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState<Omit<Service, "id" | "createdAt" | "updatedAt">>({
    name: "",
    shortDescription: "",
    content: "",
    isActive: true,
  });

  const handleCreate = () => {
    setEditingService(null);
    setFormData({
      name: "",
      shortDescription: "",
      content: "",
      isActive: true,
    });
    setShowForm(true);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      shortDescription: service.shortDescription,
      content: service.content,
      isActive: service.isActive,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa dịch vụ này?")) {
      setServices(services.filter((s) => s.id !== id));
    }
  };

  const handleToggleActive = (id: string) => {
    setServices(
      services.map((s) =>
        s.id === id
          ? { ...s, isActive: !s.isActive, updatedAt: new Date().toISOString().split("T")[0] }
          : s
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingService) {
      // Update
      setServices(
        services.map((s) =>
          s.id === editingService.id
            ? {
                ...s,
                ...formData,
                updatedAt: new Date().toISOString().split("T")[0],
              }
            : s
        )
      );
    } else {
      // Create
      const newService: Service = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
        updatedAt: new Date().toISOString().split("T")[0],
      };
      setServices([...services, newService]);
    }
    setShowForm(false);
    setEditingService(null);
    setFormData({
      name: "",
      shortDescription: "",
      content: "",
      isActive: true,
    });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingService(null);
    setFormData({
      name: "",
      shortDescription: "",
      content: "",
      isActive: true,
    });
  };

  const handleBack = () => {
    handleCancel();
  };

  // Editor component
  const Editor = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => {
    const editorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (editorRef.current && editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value;
      }
    }, [value]);

    const handleInput = () => {
      if (editorRef.current) {
        onChange(editorRef.current.innerHTML);
      }
    };

    const execCommand = (command: string, value?: string) => {
      document.execCommand(command, false, value);
      editorRef.current?.focus();
      handleInput();
    };

    return (
      <div className="border border-gray-300 rounded">
        {/* Toolbar */}
        <div className="border-b border-gray-300 bg-gray-50 p-2 flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => execCommand("bold")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm font-bold"
            title="Bold"
          >
            B
          </button>
          <button
            type="button"
            onClick={() => execCommand("italic")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm italic"
            title="Italic"
          >
            I
          </button>
          <button
            type="button"
            onClick={() => execCommand("underline")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm underline"
            title="Underline"
          >
            U
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1" />
          <button
            type="button"
            onClick={() => execCommand("formatBlock", "h2")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Heading 2"
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => execCommand("formatBlock", "h3")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Heading 3"
          >
            H3
          </button>
          <button
            type="button"
            onClick={() => execCommand("formatBlock", "p")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Paragraph"
          >
            P
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1" />
          <button
            type="button"
            onClick={() => execCommand("insertUnorderedList")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Bullet List"
          >
            •
          </button>
          <button
            type="button"
            onClick={() => execCommand("insertOrderedList")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Numbered List"
          >
            1.
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1" />
          <button
            type="button"
            onClick={() => execCommand("justifyLeft")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Align Left"
          >
            ⬅
          </button>
          <button
            type="button"
            onClick={() => execCommand("justifyCenter")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Align Center"
          >
            ⬌
          </button>
          <button
            type="button"
            onClick={() => execCommand("justifyRight")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Align Right"
          >
            ➡
          </button>
          <div className="w-px h-6 bg-gray-300 mx-1" />
          <button
            type="button"
            onClick={() => execCommand("removeFormat")}
            className="px-2 py-1 hover:bg-gray-200 rounded text-sm"
            title="Remove Format"
          >
            Clear
          </button>
        </div>
        {/* Editor */}
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          className="min-h-[400px] p-4 focus:outline-none"
          style={{ whiteSpace: "pre-wrap" }}
        />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {showForm ? (
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Quay lại
          </button>
          <h3 className="text-xl font-semibold text-[#1e3a5f]">
            {editingService ? "Chỉnh sửa dịch vụ" : "Thêm dịch vụ mới"}
          </h3>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-[#1e3a5f]">Sản phẩm & Dịch vụ</h2>
          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Thêm dịch vụ mới
          </button>
        </div>
      )}

      {showForm ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên dịch vụ <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả ngắn (SEO) <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                rows={3}
                required
                placeholder="Mô tả ngắn gọn về dịch vụ, tối đa 160 ký tự cho SEO"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.shortDescription.length}/160 ký tự
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nội dung <span className="text-red-500">*</span>
              </label>
              <Editor
                value={formData.content}
                onChange={(value) => setFormData({ ...formData, content: value })}
              />
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="relative w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                <span className="ml-3 text-sm font-medium text-gray-700">
                  {formData.isActive ? "Đang bật" : "Đang tắt"}
                </span>
              </label>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700"
              >
                {editingService ? "Cập nhật" : "Tạo mới"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">STT</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Tên dịch vụ</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Mô tả ngắn</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Ngày cập nhật</th>
                <th className="px-4 py-3 text-center text-sm font-bold text-gray-900">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {services.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    Chưa có dịch vụ nào. Nhấn "Thêm dịch vụ mới" để tạo.
                  </td>
                </tr>
              ) : (
                services.map((service, index) => (
                  <tr key={service.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-bold text-gray-900">{service.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-md">
                      <div className="truncate" title={service.shortDescription}>
                        {service.shortDescription}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{service.updatedAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleEdit(service)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Sửa"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Xóa"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
