"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminSettings() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to default settings page
    router.replace("/admin/settings/contact-channel");
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1e3a5f] mx-auto"></div>
        <p className="mt-2 text-gray-600">Đang chuyển hướng...</p>
      </div>
    </div>
  );
}
