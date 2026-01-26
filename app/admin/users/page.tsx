"use client";

import { useState } from "react";
import { MOCK_ACCOUNTS } from "@/app/lib/auth";

interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  city?: string;
  province?: string;
  country?: string;
  postalCode?: string;
}

interface UserWithPassword extends User {
  password: string;
  isLocked?: boolean;
}

export default function AdminUsers() {
  // Get users from MOCK_ACCOUNTS
  const [users, setUsers] = useState<UserWithPassword[]>(() => {
    return Object.values(MOCK_ACCOUNTS).map((account) => ({
      ...account.user,
      password: account.password,
      isLocked: false,
    }));
  });

  // Add more mock users for testing
  const [additionalUsers, setAdditionalUsers] = useState<UserWithPassword[]>([
    {
      id: "3",
      fullName: "Lê Văn A",
      email: "levana@example.com",
      phone: "0912345678",
      company: "Công ty ABC",
      password: "123456",
      isLocked: false,
    },
    {
      id: "4",
      fullName: "Phạm Thị B",
      email: "phamthib@example.com",
      phone: "0923456789",
      company: "Công ty DEF",
      password: "123456",
      isLocked: false,
    },
    {
      id: "5",
      fullName: "Hoàng Văn C",
      email: "hoangvanc@example.com",
      phone: "0934567890",
      company: "Công ty GHI",
      password: "123456",
      isLocked: true,
    },
  ]);

  const allUsers = [...users, ...additionalUsers];

  const [searchQuery, setSearchQuery] = useState("");
  const [editingUser, setEditingUser] = useState<UserWithPassword | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showLockConfirmModal, setShowLockConfirmModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [newUserData, setNewUserData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Filter users based on search query
  const filteredUsers = allUsers.filter((user) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase().trim();
    return (
      user.fullName.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.phone.toLowerCase().includes(query)
    );
  });

  const handleEdit = (user: UserWithPassword) => {
    setEditingUser(user);
  };

  const handleLockClick = () => {
    setShowLockConfirmModal(true);
  };

  const handleConfirmLock = () => {
    if (!editingUser) return;
    
    const userId = editingUser.id;
    const updatedUsers = additionalUsers.map((u) =>
      u.id === userId ? { ...u, isLocked: !u.isLocked } : u
    );
    setAdditionalUsers(updatedUsers);
    
    const updatedMainUsers = users.map((u) =>
      u.id === userId ? { ...u, isLocked: !u.isLocked } : u
    );
    setUsers(updatedMainUsers);

    // Update editingUser state
    const currentUser = [...users, ...additionalUsers].find((u) => u.id === userId);
    if (currentUser) {
      setEditingUser({ ...currentUser });
    }

    setShowLockConfirmModal(false);
    alert(currentUser?.isLocked ? "Đã mở khóa người dùng" : "Đã khóa người dùng");
  };

  const handleCancelLock = () => {
    setShowLockConfirmModal(false);
  };

  const handleOpenPasswordModal = () => {
    setShowPasswordModal(true);
    setPasswordData({
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleClosePasswordModal = () => {
    setShowPasswordModal(false);
    setPasswordData({
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleCancel = () => {
    setEditingUser(null);
    setShowAddForm(false);
    handleClosePasswordModal();
    setNewUserData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleAddUser = () => {
    setShowAddForm(true);
    setEditingUser(null);
    setNewUserData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleSubmitNewUser = (e: React.FormEvent) => {
    e.preventDefault();

    if (newUserData.password !== newUserData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    if (newUserData.password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    // Check if email already exists
    const emailExists = allUsers.some((u) => u.email === newUserData.email);
    if (emailExists) {
      alert("Email đã tồn tại trong hệ thống!");
      return;
    }

    // Create new user
    const newUser: UserWithPassword = {
      id: Date.now().toString(),
      fullName: newUserData.fullName,
      email: newUserData.email,
      phone: newUserData.phone,
      password: newUserData.password,
      isLocked: false,
    };

    setAdditionalUsers([...additionalUsers, newUser]);
    alert("Thêm người dùng thành công!");
    handleCancel();
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    // Update password in MOCK_ACCOUNTS if user exists there
    if (editingUser && MOCK_ACCOUNTS[editingUser.email as keyof typeof MOCK_ACCOUNTS]) {
      MOCK_ACCOUNTS[editingUser.email as keyof typeof MOCK_ACCOUNTS].password = passwordData.newPassword;
    }

    // Update in state
    const userExistsInMain = users.find((u) => u.id === editingUser?.id);
    if (userExistsInMain) {
      setUsers(
        users.map((u) =>
          u.id === editingUser?.id ? { ...u, password: passwordData.newPassword } : u
        )
      );
    } else {
      setAdditionalUsers(
        additionalUsers.map((u) =>
          u.id === editingUser?.id ? { ...u, password: passwordData.newPassword } : u
        )
      );
    }

    alert("Đổi mật khẩu thành công!");
    handleClosePasswordModal();
  };

  const currentUser = editingUser ? [...users, ...additionalUsers].find((u) => u.id === editingUser.id) : null;

  return (
    <div className="space-y-6">
      {showAddForm ? (
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleCancel}
            className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Quay lại
          </button>
          <h3 className="text-xl font-semibold text-[#1e3a5f]">Thêm người dùng mới</h3>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-[#1e3a5f]">Người dùng</h2>
          {!editingUser && (
            <button
              onClick={handleAddUser}
              className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Thêm người dùng
            </button>
          )}
        </div>
      )}

      {showAddForm ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmitNewUser} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={newUserData.fullName}
                  onChange={(e) => setNewUserData({ ...newUserData, fullName: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                  placeholder="Nhập họ và tên"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                  placeholder="Nhập email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={newUserData.phone}
                  onChange={(e) => setNewUserData({ ...newUserData, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                  placeholder="Nhập số điện thoại"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mật khẩu <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={newUserData.password}
                  onChange={(e) => setNewUserData({ ...newUserData, password: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                  minLength={6}
                  placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Xác nhận mật khẩu <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={newUserData.confirmPassword}
                  onChange={(e) => setNewUserData({ ...newUserData, confirmPassword: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                  minLength={6}
                  placeholder="Nhập lại mật khẩu"
                />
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
                Thêm người dùng
              </button>
            </div>
          </form>
        </div>
      ) : !editingUser && !showAddForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm theo tên, email hoặc số điện thoại..."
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
      )}

      {editingUser && currentUser ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <button
              type="button"
              onClick={() => setEditingUser(null)}
              className="text-gray-600 hover:text-gray-800 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Quay lại
            </button>
            <h3 className="text-xl font-semibold text-[#1e3a5f]">
              Thông tin người dùng: {currentUser.fullName}
            </h3>
          </div>

          <form className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={currentUser.fullName}
                  onChange={(e) => {
                    const updatedUser = { ...currentUser, fullName: e.target.value };
                    setEditingUser(updatedUser);
                    const userExistsInMain = users.find((u) => u.id === currentUser.id);
                    if (userExistsInMain) {
                      setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
                    } else {
                      setAdditionalUsers(additionalUsers.map((u) => (u.id === currentUser.id ? updatedUser : u)));
                    }
                  }}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={currentUser.email}
                  onChange={(e) => {
                    const updatedUser = { ...currentUser, email: e.target.value };
                    setEditingUser(updatedUser);
                    const userExistsInMain = users.find((u) => u.id === currentUser.id);
                    if (userExistsInMain) {
                      setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
                    } else {
                      setAdditionalUsers(additionalUsers.map((u) => (u.id === currentUser.id ? updatedUser : u)));
                    }
                  }}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={currentUser.phone}
                  onChange={(e) => {
                    const updatedUser = { ...currentUser, phone: e.target.value };
                    setEditingUser(updatedUser);
                    const userExistsInMain = users.find((u) => u.id === currentUser.id);
                    if (userExistsInMain) {
                      setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
                    } else {
                      setAdditionalUsers(additionalUsers.map((u) => (u.id === currentUser.id ? updatedUser : u)));
                    }
                  }}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  required
                />
              </div>
            </div>

            <div className="pt-4 border-t flex items-center justify-between">
              <button
                type="button"
                onClick={handleOpenPasswordModal}
                className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                Đổi mật khẩu
              </button>
              <button
                type="button"
                onClick={handleLockClick}
                className={`px-4 py-2 rounded text-sm font-medium flex items-center gap-2 ${
                  currentUser?.isLocked
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                {currentUser?.isLocked ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                    Mở khóa
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Khóa
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : !showAddForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">STT</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Tên</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Email</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Số điện thoại</th>
                <th className="px-4 py-3 text-center text-sm font-bold text-gray-900">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    {searchQuery ? "Không tìm thấy người dùng nào." : "Chưa có người dùng nào."}
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user, index) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-bold text-gray-900">{user.fullName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.phone}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center">
                        <button
                          onClick={() => handleEdit(user)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Xem thông tin"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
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

      {/* Password Change Modal */}
      {showPasswordModal && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-[#1e3a5f]">Đổi mật khẩu</h3>
                <button
                  onClick={handleClosePasswordModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editingUser.email}
                    disabled
                    className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mật khẩu mới <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    required
                    minLength={6}
                    placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Xác nhận mật khẩu <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    required
                    minLength={6}
                    placeholder="Nhập lại mật khẩu mới"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t">
                  <button
                    type="button"
                    onClick={handleClosePasswordModal}
                    className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700"
                  >
                    Đổi mật khẩu
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Lock Confirm Modal */}
      {showLockConfirmModal && editingUser && currentUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-[#1e3a5f">
                  {currentUser.isLocked ? "Mở khóa người dùng" : "Khóa người dùng"}
                </h3>
                <button
                  onClick={handleCancelLock}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <p className="text-gray-700">
                  Bạn có chắc chắn muốn {currentUser.isLocked ? "mở khóa" : "khóa"} người dùng{" "}
                  <span className="font-semibold">{currentUser.fullName}</span>?
                </p>
                {!currentUser.isLocked && (
                  <p className="text-sm text-red-600 mt-2">
                    Người dùng bị khóa sẽ không thể đăng nhập vào hệ thống.
                  </p>
                )}
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t">
                <button
                  type="button"
                  onClick={handleCancelLock}
                  className="px-4 py-2 border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleConfirmLock}
                  className={`px-4 py-2 rounded text-sm font-medium text-white ${
                    currentUser.isLocked
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {currentUser.isLocked ? "Mở khóa" : "Khóa"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
