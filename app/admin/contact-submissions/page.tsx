"use client";

import { useState } from "react";

interface ContactSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function AdminContactSubmissions() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([
    {
      id: "1",
      name: "Nguyễn Văn A",
      phone: "0912345678",
      email: "nguyenvana@example.com",
      subject: "Tư vấn dịch vụ vận chuyển",
      message: "Tôi muốn tư vấn về dịch vụ vận chuyển hàng hóa từ Việt Nam sang Mỹ. Vui lòng liên hệ lại với tôi.",
      createdAt: "2024-01-20T10:30:00Z",
    },
    {
      id: "2",
      name: "Trần Thị B",
      phone: "0923456789",
      email: "tranthib@example.com",
      subject: "Yêu cầu báo giá",
      message: "Công ty chúng tôi cần vận chuyển 100 kiện hàng từ Hà Nội đến TP.HCM. Vui lòng gửi báo giá chi tiết.",
      createdAt: "2024-01-19T14:20:00Z",
    },
    {
      id: "3",
      name: "Lê Văn C",
      phone: "0934567890",
      email: "levanc@example.com",
      subject: "Hỗ trợ kỹ thuật",
      message: "Tôi gặp vấn đề khi tạo vận đơn trên website. Vui lòng hỗ trợ tôi.",
      createdAt: "2024-01-18T09:15:00Z",
    },
    {
      id: "4",
      name: "Phạm Thị D",
      phone: "0945678901",
      email: "phamthid@example.com",
      subject: "Đăng ký hợp tác",
      message: "Công ty chúng tôi muốn hợp tác với NNL Logistics trong việc cung cấp dịch vụ logistics. Vui lòng liên hệ để trao đổi chi tiết.",
      createdAt: "2024-01-17T16:45:00Z",
    },
    {
      id: "5",
      name: "Hoàng Văn E",
      phone: "0956789012",
      email: "hoangvane@example.com",
      subject: "Khiếu nại dịch vụ",
      message: "Đơn hàng của tôi bị chậm trễ so với cam kết. Tôi muốn được giải thích và bồi thường.",
      createdAt: "2024-01-16T11:20:00Z",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const filteredSubmissions = submissions.filter((submission) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      submission.name.toLowerCase().includes(query) ||
      submission.email.toLowerCase().includes(query) ||
      submission.phone.toLowerCase().includes(query) ||
      submission.subject.toLowerCase().includes(query) ||
      submission.message.toLowerCase().includes(query)
    );
  });

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa submission này?")) {
      setSubmissions(submissions.filter((s) => s.id !== id));
      if (selectedSubmission?.id === id) {
        setSelectedSubmission(null);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-[#1e3a5f]">Quản lý liên hệ</h2>
      </div>

      {selectedSubmission ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <button
              type="button"
              onClick={() => setSelectedSubmission(null)}
              className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Quay lại
            </button>
            <h3 className="text-xl font-semibold text-[#1e3a5f]">
              Chi tiết liên hệ: {selectedSubmission.name}
            </h3>
          </div>

          <div className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Họ và tên</label>
                <input
                  type="text"
                  value={selectedSubmission.name}
                  disabled
                  className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
                <input
                  type="tel"
                  value={selectedSubmission.phone}
                  disabled
                  className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={selectedSubmission.email}
                  disabled
                  className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Chủ đề</label>
                <input
                  type="text"
                  value={selectedSubmission.subject}
                  disabled
                  className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Nội dung tin nhắn</label>
                <textarea
                  value={selectedSubmission.message}
                  disabled
                  rows={6}
                  className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Ngày gửi</label>
                <input
                  type="text"
                  value={formatDate(selectedSubmission.createdAt)}
                  disabled
                  className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                />
              </div>
            </div>

            <div className="pt-4 border-t flex justify-end">
              <button
                onClick={() => handleDelete(selectedSubmission.id)}
                className="bg-red-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-red-700 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Xóa submission
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm theo tên, email, số điện thoại, chủ đề hoặc nội dung..."
                className="flex-1 border-0 focus:outline-none focus:ring-0 text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">STT</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Họ và tên</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Số điện thoại</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Chủ đề</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Ngày gửi</th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSubmissions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                      {searchQuery ? "Không tìm thấy submission nào." : "Chưa có submission nào."}
                    </td>
                  </tr>
                ) : (
                  filteredSubmissions.map((submission, index) => (
                    <tr key={submission.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                      <td className="px-4 py-3 text-sm font-medium">{submission.name}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{submission.email}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{submission.phone}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 max-w-xs">
                        <div className="truncate" title={submission.subject}>
                          {submission.subject}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{formatDate(submission.createdAt)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => setSelectedSubmission(submission)}
                            className="text-blue-600 hover:text-blue-800 p-1"
                            title="Xem chi tiết"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(submission.id)}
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
        </>
      )}
    </div>
  );
}
