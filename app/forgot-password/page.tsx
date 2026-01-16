"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "otp" | "reset">("email");
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Vui lòng nhập email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    // Mock API call - in production, this would call an API
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
      alert("Mã OTP đã được gửi đến email của bạn! (Mock: OTP = 123456)");
    }, 1000);
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.otp) {
      newErrors.otp = "Vui lòng nhập mã OTP";
    } else if (formData.otp !== "123456") {
      // Mock OTP - in production, verify with backend
      newErrors.otp = "Mã OTP không đúng";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStep("reset");
    setErrors({});
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.newPassword) {
      newErrors.newPassword = "Vui lòng nhập mật khẩu mới";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Mock API call - in production, this would call an API
    alert("Đặt lại mật khẩu thành công! (Mock)");
    router.push("/login");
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
                {step === "email"
                  ? "Quên mật khẩu"
                  : step === "otp"
                  ? "Xác minh OTP"
                  : "Đặt lại mật khẩu"}
              </h1>
              <p className="mt-2 text-sm text-zinc-600">
                {step === "email"
                  ? "Nhập email để nhận mã OTP"
                  : step === "otp"
                  ? "Nhập mã OTP đã được gửi đến email của bạn"
                  : "Nhập mật khẩu mới"}
              </p>
            </div>

            {/* Step 1: Enter Email */}
            {step === "email" && (
              <form onSubmit={handleSendOTP} className="space-y-5">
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

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-lg bg-[#0B3A8B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Đang gửi..." : "Gửi mã OTP"}
                </button>
              </form>
            )}

            {/* Step 2: Verify OTP */}
            {step === "otp" && (
              <form onSubmit={handleVerifyOTP} className="space-y-5">
                <div>
                  <label
                    htmlFor="otp"
                    className="mb-2 block text-sm font-semibold text-zinc-800"
                  >
                    Mã OTP <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="otp"
                    value={formData.otp}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        otp: e.target.value.replace(/\D/g, "").slice(0, 6),
                      });
                      if (errors.otp) setErrors({ ...errors, otp: "" });
                    }}
                    placeholder="Nhập mã OTP 6 số"
                    maxLength={6}
                    className={`w-full rounded-lg border px-4 py-3 text-center text-lg tracking-widest focus:outline-none focus:ring-2 ${
                      errors.otp
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                        : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                    }`}
                  />
                  {errors.otp && (
                    <p className="mt-1 text-xs text-red-500">{errors.otp}</p>
                  )}
                  <p className="mt-2 text-xs text-zinc-500">
                    Mã OTP đã được gửi đến: {formData.email}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("email")}
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                  >
                    Quay lại
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-[#0B3A8B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2"
                  >
                    Xác minh
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Reset Password */}
            {step === "reset" && (
              <form onSubmit={handleResetPassword} className="space-y-5">
                <div>
                  <label
                    htmlFor="newPassword"
                    className="mb-2 block text-sm font-semibold text-zinc-800"
                  >
                    Mật khẩu mới <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    value={formData.newPassword}
                    onChange={(e) => {
                      setFormData({ ...formData, newPassword: e.target.value });
                      if (errors.newPassword)
                        setErrors({ ...errors, newPassword: "" });
                    }}
                    placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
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
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-semibold text-zinc-800"
                  >
                    Xác nhận mật khẩu <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      });
                      if (errors.confirmPassword)
                        setErrors({ ...errors, confirmPassword: "" });
                    }}
                    placeholder="Nhập lại mật khẩu mới"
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

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0B3A8B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2"
                >
                  Đặt lại mật khẩu
                </button>
              </form>
            )}

            <div className="mt-6 text-center">
              <Link
                href="/login"
                className="text-sm font-medium text-[#0B3A8B] hover:underline"
              >
                ← Quay lại đăng nhập
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
