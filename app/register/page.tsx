"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { TopBar } from "../components/site/TopBar";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState<"form" | "otp">("form");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    otp: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Vui lòng nhập họ tên";
    }

    if (!formData.email) {
      newErrors.email = "Vui lòng nhập email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!formData.phone) {
      newErrors.phone = "Vui lòng nhập số điện thoại";
    } else if (!/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Số điện thoại không hợp lệ";
    }

    if (!formData.password) {
      newErrors.password = "Vui lòng nhập mật khẩu";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "Vui lòng đồng ý với điều khoản sử dụng";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    // Mock API call to send OTP - in production, this would call an API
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

    // Mock register - in production, this would call an API
    alert("Đăng ký thành công! (Mock)");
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
                {step === "form" ? "Đăng ký tài khoản" : "Xác minh email"}
              </h1>
              <p className="mt-2 text-sm text-zinc-600">
                {step === "form"
                  ? "Tạo tài khoản để sử dụng dịch vụ của chúng tôi"
                  : "Nhập mã OTP đã được gửi đến email của bạn"}
              </p>
            </div>

            {/* Step 1: Registration Form */}
            {step === "form" && (
              <form onSubmit={handleSubmitForm} className="space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: "" });
                  }}
                  placeholder="Nhập họ và tên"
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
                )}
              </div>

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
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-zinc-800"
                >
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: "" });
                  }}
                  placeholder="Nhập số điện thoại"
                  className={`w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
                      : "border-zinc-300 focus:border-[#0B3A8B] focus:ring-[#0B3A8B]/20"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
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
                  placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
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
                    setFormData({ ...formData, confirmPassword: e.target.value });
                    if (errors.confirmPassword)
                      setErrors({ ...errors, confirmPassword: "" });
                  }}
                  placeholder="Nhập lại mật khẩu"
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

              <div>
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        agreeToTerms: e.target.checked,
                      });
                      if (errors.agreeToTerms)
                        setErrors({ ...errors, agreeToTerms: "" });
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-[#0B3A8B] focus:ring-[#0B3A8B]"
                  />
                  <span className="text-sm text-zinc-600">
                    Tôi đồng ý với{" "}
                    <Link
                      href="/terms"
                      className="font-medium text-[#0B3A8B] hover:underline"
                    >
                      Điều khoản sử dụng
                    </Link>{" "}
                    và{" "}
                    <Link
                      href="/privacy"
                      className="font-medium text-[#0B3A8B] hover:underline"
                    >
                      Chính sách bảo mật
                    </Link>{" "}
                    <span className="text-red-500">*</span>
                  </span>
                </label>
                {errors.agreeToTerms && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.agreeToTerms}
                  </p>
                )}
              </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-lg bg-[#0B3A8B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Đang gửi OTP..." : "Tiếp tục"}
                </button>
              </form>
            )}

            {/* Step 2: OTP Verification */}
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
                  <button
                    type="button"
                    onClick={handleSubmitForm}
                    className="mt-2 text-xs font-medium text-[#0B3A8B] hover:underline"
                  >
                    Gửi lại mã OTP
                  </button>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                  >
                    Quay lại
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-[#0B3A8B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0A347D] focus:outline-none focus:ring-2 focus:ring-[#0B3A8B] focus:ring-offset-2"
                  >
                    Xác minh & Đăng ký
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-zinc-600">
                Đã có tài khoản?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#0B3A8B] hover:underline"
                >
                  Đăng nhập ngay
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
