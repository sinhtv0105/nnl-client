"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";
import { login, setCurrentUser, isAdmin } from "../lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Vui lòng nhập email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!formData.password) {
      newErrors.password = "Vui lòng nhập mật khẩu";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    // Mock login
    const user = login(formData.email, formData.password);
    
    setTimeout(() => {
      setIsLoading(false);
      if (user) {
        setCurrentUser(user);
        // Trigger custom event to update header
        window.dispatchEvent(new CustomEvent("auth-change"));
        // Redirect admin to admin dashboard
        if (isAdmin(user)) {
          router.push("/admin");
        } else {
          router.push("/profile");
        }
        router.refresh();
      } else {
        setErrors({ password: "Email hoặc mật khẩu không đúng" });
      }
    }, 500);
  };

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
        <div className="mx-auto max-w-md px-4 md:px-6">
          <div className="rounded-lg border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-extrabold text-[#0B3A8B]">
                Đăng nhập
              </h1>
              <p className="mt-2 text-sm text-zinc-600">
                Vui lòng đăng nhập để tiếp tục
              </p>
              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-left">
                <p className="text-xs font-semibold text-blue-900 mb-2">Tài khoản demo:</p>
                <p className="text-xs text-blue-800">Email: admin@nnl.vn | Password: 123456</p>
                <p className="text-xs text-blue-800">Email: user@nnl.vn | Password: 123456</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: "" });
                  }}
                  placeholder="Nhập email của bạn"
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Mật khẩu <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  id="password"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    if (errors.password) setErrors({ ...errors, password: "" });
                  }}
                  placeholder="Nhập mật khẩu"
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.password
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.password && (
                  <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-zinc-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
                  />
                  <span className="text-sm text-zinc-600">Ghi nhớ đăng nhập</span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-[#0B3A8B] hover:underline"
                >
                  Quên mật khẩu?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#0B3A8B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2"
              >
                Đăng nhập
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-zinc-600">
                Chưa có tài khoản?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-[#0B3A8B] hover:underline"
                >
                  Đăng ký ngay
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
