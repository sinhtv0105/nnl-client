"use client";

import { useParams } from "next/navigation";
import ContactChannelPage from "../contact-channel/page";
import CompanyInfoPage from "../company-info/page";
import StrategicPartnersPage from "../strategic-partners/page";
import HomepageBannerPage from "../homepage-banner/page";
import CompanyHistoryPage from "../company-history/page";
import StatisticsPage from "../statistics/page";
import NewsBannerPage from "../news-banner/page";

type SettingsTab =
  | "contact-channel"
  | "company-info"
  | "strategic-partners"
  | "homepage-banner"
  | "company-history"
  | "statistics"
  | "news-banner";

const settingsConfig: Record<SettingsTab, { title: string; description: string }> = {
  "contact-channel": {
    title: "Kênh liên hệ",
    description: "Cài đặt kênh liên hệ sẽ được hiển thị tại đây."
  },
  "company-info": {
    title: "Thông tin công ty",
    description: "Cài đặt thông tin công ty sẽ được hiển thị tại đây."
  },
  "strategic-partners": {
    title: "Đối tác chiến lược",
    description: "Cài đặt đối tác chiến lược sẽ được hiển thị tại đây."
  },
  "homepage-banner": {
    title: "Banner trang chủ",
    description: "Cài đặt banner trang chủ sẽ được hiển thị tại đây."
  },
  "company-history": {
    title: "Lịch sử công ty",
    description: "Quản lý các mốc lịch sử quan trọng của công ty."
  },
  "statistics": {
    title: "Cài đặt thống kê",
    description: "Quản lý các số liệu thống kê của công ty."
  },
  "news-banner": {
    title: "Cài đặt banner tin tức",
    description: "Quản lý banner hiển thị trên trang tin tức."
  }
};

export default function SettingsDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  // Handle contact-channel separately
  if (slug === "contact-channel") {
    return <ContactChannelPage />;
  }

  // Handle company-info separately
  if (slug === "company-info") {
    return <CompanyInfoPage />;
  }

  // Handle strategic-partners separately
  if (slug === "strategic-partners") {
    return <StrategicPartnersPage />;
  }

  // Handle homepage-banner separately
  if (slug === "homepage-banner") {
    return <HomepageBannerPage />;
  }

  // Handle company-history separately
  if (slug === "company-history") {
    return <CompanyHistoryPage />;
  }

  // Handle statistics separately
  if (slug === "statistics") {
    return <StatisticsPage />;
  }

  // Handle news-banner separately
  if (slug === "news-banner") {
    return <NewsBannerPage />;
  }

  // Validate slug
  const validSlugs: SettingsTab[] = [
    "contact-channel",
    "company-info",
    "strategic-partners",
    "homepage-banner",
    "company-history",
    "statistics",
    "news-banner"
  ];

  const currentTab = validSlugs.includes(slug as SettingsTab) ? slug as SettingsTab : "company-info";
  const config = settingsConfig[currentTab];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Cài đặt</h2>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-[#1e3a5f]">{config.title}</h3>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-gray-600">{config.description}</p>
        </div>
      </div>
    </div>
  );
}