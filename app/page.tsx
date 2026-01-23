"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Hero } from "./components/home/Hero";
import { ActivityGallery } from "./components/home/ActivityGallery";
import { CompanyIntro } from "./components/home/CompanyIntro";
import { LatestNews } from "./components/home/LatestNews";
import { ProductsServices } from "./components/home/ProductsServices";
import { StatsStrip } from "./components/home/StatsStrip";
import { StrategicPartners } from "./components/home/StrategicPartners";
import { WhyChooseUs } from "./components/home/WhyChooseUs";
import { Footer } from "./components/site/Footer";
import { Header } from "./components/site/Header";
import { TopBar } from "./components/site/TopBar";
import { getCurrentUser, isAdmin } from "./lib/auth";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = getCurrentUser();
    if (user && isAdmin(user)) {
      router.push("/admin");
    }
  }, [router]);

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

      <main>
        <Hero />
        <StatsStrip
          stats={[
            { value: "24/7", label: "Hỗ trợ vận hành" },
            { value: "98%", label: "Tỷ lệ đúng hẹn" },
            { value: "12+", label: "Năm kinh nghiệm" },
            { value: "500+", label: "Khách hàng doanh nghiệp" },
          ]}
        />
        <CompanyIntro />
        <WhyChooseUs />
        <ProductsServices />
        <ActivityGallery />
        <LatestNews />
        <StrategicPartners />

      </main>

      <Footer />
    </div>
  );
}
