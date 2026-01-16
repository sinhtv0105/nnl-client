"use client";

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, logout, type User } from "../../lib/auth";

type NavItem = { href: string; label: string };
type DropdownItem = { href: string; label: string; children?: DropdownItem[] };
type NavItemWithDropdown = { label: string; dropdown: DropdownItem[] };

export function Header({ nav }: { nav: (NavItem | NavItemWithDropdown)[] }) {
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const loadUser = () => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    };
    
    loadUser();
    
    // Listen for auth changes
    const handleAuthChange = () => {
      loadUser();
    };
    
    window.addEventListener("auth-change", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);
    
    return () => {
      window.removeEventListener("auth-change", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    setShowUserMenu(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-zinc-950 text-white">
            <span className="text-sm font-semibold tracking-tight">NNL</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">
              NNL Logistics
            </div>
            <div className="text-xs text-zinc-500">Delivering confidence</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-700 md:flex">
          {nav.map((item) => {
            if ("dropdown" in item) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="flex items-center gap-1 hover:text-zinc-950">
                    {item.label}
                    <span className="text-xs">▼</span>
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-2">
                      <div className="w-64 rounded-lg border border-zinc-200 bg-white shadow-lg py-2">
                        {item.dropdown.map((sub) => (
                          <div key={sub.href} className="relative group">
                            <div className="flex items-center">
                              <Link
                                href={sub.href}
                                className="block flex-1 px-4 py-3 hover:bg-zinc-50"
                              >
                                {sub.label}
                              </Link>
                              {sub.children && (
                                <span className="pr-2 text-xs text-zinc-400">›</span>
                              )}
                            </div>
                            {sub.children && (
                              <div className="absolute left-full top-0 pl-2">
                                <div className="hidden w-56 rounded-lg border border-zinc-200 bg-white shadow-lg py-2 group-hover:block">
                                  {sub.children.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      className="block px-4 py-2 hover:bg-zinc-50"
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                className="hover:text-zinc-950"
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
              >
                <div className="h-8 w-8 rounded-full bg-[#0B3A8B] flex items-center justify-center text-white text-xs font-semibold">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:inline">{user.fullName}</span>
                <span className="text-xs">▼</span>
              </button>
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-zinc-200 bg-white shadow-lg py-2">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                    onClick={() => setShowUserMenu(false)}
                  >
                    Thông tin tài khoản
                  </Link>
                  <Link
                    href="/shipments"
                    className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                    onClick={() => setShowUserMenu(false)}
                  >
                    Quản lý vận đơn
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-zinc-50"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 md:inline-flex"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="inline-flex rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Đăng ký
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

