"use client";

import { useState } from "react";

interface Activity {
  id: string;
  title: string;
  description: string;
  image: string; // URL hoặc base64
  createdAt: string;
  updatedAt: string;
}

export default function AdminActivities() {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "1",
      title: "Lễ khai trương chi nhánh mới tại Hà Nội",
      description: "Ngày 15/01/2026, công ty NNL đã tổ chức lễ khai trương chi nhánh mới tại Hà Nội. Sự kiện có sự tham gia của đông đảo khách hàng và đối tác.",
      image: "",
      createdAt: "2026-01-15",
      updatedAt: "2026-01-15",
    },
    {
      id: "2",
      title: "Hội thảo về xuất nhập khẩu 2026",
      description: "Công ty NNL đã tổ chức hội thảo về xuất nhập khẩu với sự tham gia của nhiều chuyên gia trong ngành. Hội thảo đã cung cấp nhiều thông tin hữu ích về quy trình và thủ tục xuất nhập khẩu.",
      image: "",
      createdAt: "2026-01-10",
      updatedAt: "2026-01-10",
    },
    {
      id: "3",
      title: "Hoạt động từ thiện tại trường học vùng cao",
      description: "Nhân dịp năm mới, công ty NNL đã tổ chức chương trình từ thiện tại các trường học vùng cao, trao tặng sách vở và dụng cụ học tập cho các em học sinh.",
      image: "",
      createdAt: "2026-01-05",
      updatedAt: "2026-01-05",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [formData, setFormData] = useState<Omit<Activity, "id" | "createdAt" | "updatedAt">>({
    title: "",
    description: "",
    image: "",
  });
  const [imagePreview, setImagePreview] = useState<string>("");

  const handleCreate = () => {
    setEditingActivity(null);
    setFormData({
      title: "",
      description: "",
      image: "",
    });
    setImagePreview("");
    setShowForm(true);
  };

  const handleEdit = (activity: Activity) => {
    setEditingActivity(activity);
    setFormData({
      title: activity.title,
      description: activity.description,
      image: activity.image,
    });
    setImagePreview(activity.image);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa hoạt động này?")) {
      setActivities(activities.filter((a) => a.id !== id));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, image: base64String });
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, image: url });
    setImagePreview(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingActivity) {
      // Update
      setActivities(
        activities.map((a) =>
          a.id === editingActivity.id
            ? {
                ...a,
                ...formData,
                updatedAt: new Date().toISOString().split("T")[0],
              }
            : a
        )
      );
    } else {
      // Create
      const newActivity: Activity = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
        updatedAt: new Date().toISOString().split("T")[0],
      };
      setActivities([...activities, newActivity]);
    }
    setShowForm(false);
    setEditingActivity(null);
    setFormData({
      title: "",
      description: "",
      image: "",
    });
    setImagePreview("");
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingActivity(null);
    setFormData({
      title: "",
      description: "",
      image: "",
    });
    setImagePreview("");
  };

  const handleBack = () => {
    handleCancel();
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
          {!showForm && <h2 className="text-3xl font-bold text-[#1e3a5f]">Hoạt động công ty</h2>}
        </div>
        {!showForm && (
          <button
            onClick={handleCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Thêm hoạt động mới
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-[#1e3a5f] mb-4">
            {editingActivity ? "Chỉnh sửa hoạt động" : "Thêm hoạt động mới"}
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
                Mô tả <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                rows={5}
                required
                placeholder="Mô tả về hoạt động"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hình ảnh <span className="text-red-500">*</span>
              </label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Tải lên từ máy tính</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div className="text-center text-gray-500 text-sm">hoặc</div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Nhập URL hình ảnh</label>
                  <input
                    type="url"
                    value={formData.image && !formData.image.startsWith("data:") ? formData.image : ""}
                    onChange={(e) => handleImageUrlChange(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                {imagePreview && (
                  <div className="mt-3">
                    <label className="block text-xs text-gray-600 mb-2">Xem trước</label>
                    <div className="border border-gray-300 rounded p-2">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="max-w-full h-auto max-h-64 mx-auto rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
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
                {editingActivity ? "Cập nhật" : "Tạo mới"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">STT</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Tiêu đề</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Mô tả</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Hình ảnh</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Ngày cập nhật</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {activities.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    Chưa có hoạt động nào. Nhấn "Thêm hoạt động mới" để tạo.
                  </td>
                </tr>
              ) : (
                activities.map((activity, index) => (
                  <tr key={activity.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-medium">{activity.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-md">
                      <div className="truncate" title={activity.description}>
                        {activity.description}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {activity.image ? (
                        <img
                          src={activity.image}
                          alt={activity.title}
                          className="w-16 h-16 object-cover rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <span className="text-gray-400 text-xs">Chưa có hình</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{activity.updatedAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleEdit(activity)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Sửa"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleDelete(activity.id)}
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
