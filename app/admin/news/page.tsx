"use client";

import { useState, useRef, useEffect } from "react";

interface News {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function AdminNews() {
  const [news, setNews] = useState<News[]>([
    {
      id: "1",
      title: "5 cách giảm chi phí vận tải mà vẫn đảm bảo đúng hẹn",
      shortDescription: "Gợi ý tối ưu tuyến, gom hàng, lựa chọn phương thức và thiết kế SLA/KPI để giảm chi phí nhưng vẫn kiểm soát lead time.",
      content: "<h2>5 cách giảm chi phí vận tải mà vẫn đảm bảo đúng hẹn</h2><p>Trong bối cảnh kinh tế hiện tại, việc tối ưu chi phí vận tải là một trong những ưu tiên hàng đầu của các doanh nghiệp. Tuy nhiên, giảm chi phí không có nghĩa là phải hy sinh chất lượng dịch vụ.</p><h3>1. Tối ưu tuyến vận chuyển</h3><p>Lựa chọn tuyến vận chuyển ngắn nhất và hiệu quả nhất có thể giúp giảm đáng kể chi phí nhiên liệu và thời gian.</p>",
      createdAt: "2026-01-09",
      updatedAt: "2026-01-09",
    },
    {
      id: "2",
      title: "Tối ưu lead time vận tải Bắc–Nam cho doanh nghiệp",
      shortDescription: "Phân tích các điểm nghẽn thường gặp, lựa chọn tuyến và lịch xe phù hợp để giảm thời gian giao hàng...",
      content: "<h2>Tối ưu lead time vận tải Bắc–Nam</h2><p>Vận tải Bắc–Nam là một trong những tuyến vận chuyển quan trọng nhất tại Việt Nam. Việc tối ưu lead time trên tuyến này có thể mang lại lợi ích đáng kể cho doanh nghiệp.</p>",
      createdAt: "2026-01-08",
      updatedAt: "2026-01-08",
    },
    {
      id: "3",
      title: "Checklist chứng từ xuất nhập khẩu cơ bản (2026)",
      shortDescription: "Gợi ý bộ chứng từ, lưu ý HS code/C/O và các lỗi phổ biến gây chậm thông quan...",
      content: "<h2>Checklist chứng từ xuất nhập khẩu cơ bản</h2><p>Chứng từ xuất nhập khẩu là yếu tố quan trọng trong quá trình thông quan hàng hóa. Một bộ chứng từ đầy đủ và chính xác sẽ giúp quá trình thông quan diễn ra suôn sẻ.</p>",
      createdAt: "2026-01-05",
      updatedAt: "2026-01-05",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [formData, setFormData] = useState<Omit<News, "id" | "createdAt" | "updatedAt">>({
    title: "",
    shortDescription: "",
    content: "",
  });

  const handleCreate = () => {
    setEditingNews(null);
    setFormData({
      title: "",
      shortDescription: "",
      content: "",
    });
    setShowForm(true);
  };

  const handleEdit = (newsItem: News) => {
    setEditingNews(newsItem);
    setFormData({
      title: newsItem.title,
      shortDescription: newsItem.shortDescription,
      content: newsItem.content,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa bài tin tức này?")) {
      setNews(news.filter((n) => n.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNews) {
      // Update
      setNews(
        news.map((n) =>
          n.id === editingNews.id
            ? {
                ...n,
                ...formData,
                updatedAt: new Date().toISOString().split("T")[0],
              }
            : n
        )
      );
    } else {
      // Create
      const newNews: News = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
        updatedAt: new Date().toISOString().split("T")[0],
      };
      setNews([...news, newNews]);
    }
    setShowForm(false);
    setEditingNews(null);
    setFormData({
      title: "",
      shortDescription: "",
      content: "",
    });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingNews(null);
    setFormData({
      title: "",
      shortDescription: "",
      content: "",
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
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          {showForm && (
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
          )}
          {!showForm && <h2 className="text-3xl font-bold text-[#1e3a5f]">Tin tức</h2>}
        </div>
        {!showForm && (
          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Thêm tin tức mới
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">
            {editingNews ? "Chỉnh sửa tin tức" : "Thêm tin tức mới"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả ngắn <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                rows={3}
                required
                placeholder="Mô tả ngắn gọn về tin tức"
              />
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
                {editingNews ? "Cập nhật" : "Tạo mới"}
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
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Tiêu đề</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Mô tả ngắn</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Ngày cập nhật</th>
                <th className="px-4 py-3 text-center text-sm font-bold text-gray-900">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {news.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    Chưa có tin tức nào. Nhấn "Thêm tin tức mới" để tạo.
                  </td>
                </tr>
              ) : (
                news.map((newsItem, index) => (
                  <tr key={newsItem.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-bold text-gray-900">{newsItem.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-md">
                      <div className="truncate" title={newsItem.shortDescription}>
                        {newsItem.shortDescription}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{newsItem.updatedAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleEdit(newsItem)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Sửa"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(newsItem.id)}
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
