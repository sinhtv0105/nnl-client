"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";
import { getCurrentUser, logout, type User } from "../lib/auth";

export default function ProfilePage() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser as any);
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    logout();
    window.dispatchEvent(new CustomEvent("auth-change"));
    router.push("/login");
  };

  const handleOpenPasswordModal = () => {
    setShowPasswordModal(true);
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setErrors({});
  };

  const handleClosePasswordModal = () => {
    setShowPasswordModal(false);
    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setErrors({});
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!passwordForm.currentPassword) {
      newErrors.currentPassword = "Vui lòng nhập mật khẩu hiện tại";
    }

    if (!passwordForm.newPassword) {
      newErrors.newPassword = "Vui lòng nhập mật khẩu mới";
    } else if (passwordForm.newPassword.length < 6) {
      newErrors.newPassword = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    if (!passwordForm.confirmPassword) {
      newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
    } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    // Mock API call - in production, this would call an API
    setTimeout(() => {
      setIsLoading(false);
      alert("Đổi mật khẩu thành công! (Mock)");
      handleClosePasswordModal();
    }, 500);
  };

  if (!user) {
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <TopBar />
      <Header
        nav={[
          { href: "/", label: "Trang chủ" },
          { href: "/about", label: "Về chúng tôi" },
          {
            label: "Dịch vụ",
            dropdown: [
              { href: "/services/van-chuyen-trong-nuoc", label: "Vận chuyển trong nước" },
              {
                href: "/services",
                label: "Vận chuyển nước ngoài",
                children: [
                  { href: "/services/van-chuyen-di-my", label: "Vận chuyển đi Mỹ" },
                  { href: "/services/van-chuyen-di-uc", label: "Vận chuyển đi Úc" },
                ],
              },
            ],
          },
          { href: "/create-shipment", label: "Tạo vận đơn" },
          { href: "/track-shipment", label: "Kiểm tra vận đơn" },
          { href: "/news", label: "Tin tức" },
          { href: "/contact", label: "Liên hệ" },
        ]}
      />

      <main className="bg-zinc-50 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
            {/* Sidebar */}
            <div className="space-y-2">
              <div className="rounded-lg border border-zinc-200 bg-white p-4">
                <nav className="space-y-1">
                  <Link
                    href="/profile"
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      pathname === "/profile"
                        ? "bg-[#0B3A8B] text-white"
                        : "text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Thông tin tài khoản
                  </Link>
                  <Link
                    href="/shipments"
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      pathname === "/shipments"
                        ? "bg-[#0B3A8B] text-white"
                        : "text-zinc-700 hover:bg-zinc-50"
                    }`}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                      />
                    </svg>
                    Quản lý vận đơn
                  </Link>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="rounded-lg border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0B3A8B]">
                    Thông tin tài khoản
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Xem thông tin tài khoản của bạn
                  </p>
                </div>
                <button
                  onClick={handleOpenPasswordModal}
                  className="rounded-lg bg-[#0B3A8B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0A347D]"
                >
                  Đổi mật khẩu
                </button>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-zinc-600">
                    Họ và tên
                  </label>
                  <p className="mt-1 text-sm text-zinc-800">{user.fullName}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-zinc-600">
                    Email
                  </label>
                  <p className="mt-1 text-sm text-zinc-800">{user.email}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-zinc-600">
                    Số điện thoại
                  </label>
                  <p className="mt-1 text-sm text-zinc-800">{user.phone}</p>
                </div>

                {user.company && (
                  <div>
                    <label className="text-sm font-semibold text-zinc-600">
                      Công ty
                    </label>
                    <p className="mt-1 text-sm text-zinc-800">{user.company}</p>
                  </div>
                )}

                {user.address && (
                  <div>
                    <label className="text-sm font-semibold text-zinc-600">
                      Địa chỉ
                    </label>
                    <p className="mt-1 text-sm text-zinc-800">{user.address}</p>
                  </div>
                )}

                {user.city && (
                  <div>
                    <label className="text-sm font-semibold text-zinc-600">
                      Thành phố
                    </label>
                    <p className="mt-1 text-sm text-zinc-800">{user.city}</p>
                  </div>
                )}

                {user.province && (
                  <div>
                    <label className="text-sm font-semibold text-zinc-600">
                      Tỉnh
                    </label>
                    <p className="mt-1 text-sm text-zinc-800">{user.province}</p>
                  </div>
                )}

                {user.country && (
                  <div>
                    <label className="text-sm font-semibold text-zinc-600">
                      Quốc gia
                    </label>
                    <p className="mt-1 text-sm text-zinc-800">{user.country}</p>
                  </div>
                )}

                {user.postalCode && (
                  <div>
                    <label className="text-sm font-semibold text-zinc-600">
                      Mã bưu chính
                    </label>
                    <p className="mt-1 text-sm text-zinc-800">{user.postalCode}</p>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 border-t border-zinc-200 pt-6">
                <button
                  onClick={handleLogout}
                  className="rounded-lg border border-red-300 bg-white px-6 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  Đăng xuất
                </button>
              </div>
            </div>
            </div>
          </div>
        </div>
      </main>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border border-zinc-200 bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-[#0B3A8B]">
                Đổi mật khẩu
              </h3>
              <button
                onClick={handleClosePasswordModal}
                className="text-zinc-400 hover:text-zinc-600"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label
                  htmlFor="modal-currentPassword"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Mật khẩu hiện tại <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="modal-currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={(e) => {
                    setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value,
                    });
                    if (errors.currentPassword)
                      setErrors({ ...errors, currentPassword: "" });
                  }}
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.currentPassword
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.currentPassword && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.currentPassword}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-newPassword"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Mật khẩu mới <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="modal-newPassword"
                  value={passwordForm.newPassword}
                  onChange={(e) => {
                    setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value,
                    });
                    if (errors.newPassword)
                      setErrors({ ...errors, newPassword: "" });
                  }}
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.newPassword
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.newPassword && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.newPassword}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-confirmPassword"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Xác nhận mật khẩu mới <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="modal-confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => {
                    setPasswordForm({
                      ...passwordForm,
                      confirmPassword: e.target.value,
                    });
                    if (errors.confirmPassword)
                      setErrors({ ...errors, confirmPassword: "" });
                  }}
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.confirmPassword
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleClosePasswordModal}
                  className="rounded-lg border border-zinc-300 bg-white px-6 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="rounded-lg bg-[#0B3A8B] px-6 py-2 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Đang lưu..." : "Đổi mật khẩu"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
