"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { getCurrentUser, isAdmin, logout } from "../lib/auth";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  {
    label: "Bảng điều khiển",
    href: "/admin",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    label: "Đơn hàng",
    href: "/admin/orders",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Sản phẩm & Dịch vụ",
    href: "/admin/products-services",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    label: "Người dùng",
    href: "/admin/users",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    label: "Liên hệ",
    href: "/admin/contact-submissions",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Tin tức",
    href: "/admin/news",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
      </svg>
    ),
  },
  {
    label: "Hoạt động công ty",
    href: "/admin/activities",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Cài đặt",
    href: "/admin/settings",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    hasSubmenu: true,
    submenu: [
      { label: "Cài đặt trang chủ", href: "/admin/settings/homepage-banner" },
      { label: "Lịch sử công ty", href: "/admin/settings/company-history" },
      { label: "Cài đặt thống kê", href: "/admin/settings/statistics" },
      { label: "Kênh liên hệ", href: "/admin/settings/contact-channel" },
      { label: "Thông tin công ty", href: "/admin/settings/company-info" },
      { label: "Đối tác chiến lược", href: "/admin/settings/strategic-partners" },
      { label: "Cài đặt banner tin tức", href: "/admin/settings/news-banner" },
    ],
  },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<{email: string} | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(() => {
    // Initialize expanded menus based on current pathname
    const initialSet = new Set<string>();
    
    if (pathname?.startsWith("/admin/settings")) {
      initialSet.add("Cài đặt");
    }
    
    return initialSet;
  });

  const handleAuthChange = useCallback(() => {
    const updatedUser = getCurrentUser();
    if (!updatedUser || !isAdmin(updatedUser)) {
      router.push("/login");
    } else {
      setUser(updatedUser);
    }
  }, [router]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || !isAdmin(currentUser)) {
      router.push("/login");
      return;
    }
    setUser(currentUser);

    window.addEventListener("auth-change", handleAuthChange);
    return () => window.removeEventListener("auth-change", handleAuthChange);
  }, [router, handleAuthChange]);

  // Update expanded menus when pathname changes
  useEffect(() => {
    setExpandedMenus(prev => {
      const newSet: Set<string> = new Set();
      
      // Expand "Cài đặt" if on settings pages
      if (pathname?.startsWith("/admin/settings")) {
        newSet.add("Cài đặt");
      }
      
      // Only update if different to avoid unnecessary re-renders
      if (prev.size !== newSet.size || ![...prev].every(item => newSet.has(item))) {
        return newSet;
      }
      return prev;
    });
  }, [pathname]);

  const handleLogout = () => {
    logout();
    window.dispatchEvent(new CustomEvent("auth-change"));
    router.push("/login");
  };

  const toggleSubmenu = (menuLabel: string) => {
    const newExpanded = new Set(expandedMenus);
    if (newExpanded.has(menuLabel)) {
      newExpanded.delete(menuLabel);
    } else {
      newExpanded.add(menuLabel);
    }
    setExpandedMenus(newExpanded);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-[#1e3a5f] text-white transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-blue-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center font-bold text-white">
              N
            </div>
            {sidebarOpen && (
              <span className="text-xl font-bold text-white">NNL</span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-blue-700 rounded"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));
            const isSubmenuActive = item.hasSubmenu && item.submenu?.some(subItem =>
              pathname === subItem.href || pathname?.startsWith(subItem.href)
            );

            return (
              <div key={item.href || item.label}>
                <button
                  onClick={() => {
                    if (item.hasSubmenu) {
                      toggleSubmenu(item.label);
                    } else {
                      router.push(item.href);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 mx-2 rounded-lg mb-1 transition-colors ${
                    isActive || isSubmenuActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-blue-700 hover:text-white"
                  }`}
                >
                  {item.icon}
                  {sidebarOpen && <span className="text-sm font-medium flex-1 text-left">{item.label}</span>}
                  {sidebarOpen && item.hasSubmenu && (
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        expandedMenus.has(item.label) ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </button>
                {item.hasSubmenu && expandedMenus.has(item.label) && item.submenu && sidebarOpen && (
                  <div className="ml-6 mb-1 overflow-hidden">
                    {item.submenu.map((subItem) => {
                      const isSubActive = pathname === subItem.href || pathname?.startsWith(subItem.href);
                      return (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className={`flex items-center gap-2 px-3 py-2 mx-1 rounded-lg mb-1 transition-colors text-sm overflow-hidden ${
                            isSubActive
                              ? "bg-blue-500 text-white"
                              : "text-gray-400 hover:bg-blue-600 hover:text-white"
                          }`}
                        >
                          <span className="w-2 h-2 bg-current rounded-full flex-shrink-0"></span>
                          <span className="truncate text-left">{subItem.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-blue-700">
          <div className="flex items-center gap-3 mb-2">
            <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            {sidebarOpen && (
              <div className="flex-1">
                <p className="text-sm text-gray-300">{user.email}</p>
              </div>
            )}
          </div>
          {sidebarOpen && (
            <button
              onClick={handleLogout}
              className="w-full text-left text-sm text-gray-300 hover:text-white px-1 py-1"
            >
              Đăng xuất
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl font-semibold text-gray-800">
              {menuItems.find((item) => 
                pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href))
              )?.label || "Bảng điều khiển"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-white text-xs">
              N
            </div>
            <span className="text-sm font-medium text-gray-700">Quản trị viên</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
