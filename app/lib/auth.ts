// Mock authentication utilities
export interface User {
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

// Mock user accounts
export const MOCK_ACCOUNTS = {
  "admin@nnl.vn": {
    password: "123456",
    user: {
      id: "1",
      fullName: "Nguyễn Văn Admin",
      email: "admin@nnl.vn",
      phone: "0900123456",
      company: "CÔNG TY TNHH THƯƠNG MẠI DỊCH VỤ NNL",
      address: "123 Đường ABC",
      city: "Hồ Chí Minh",
      province: "Hồ Chí Minh",
      country: "VN",
      postalCode: "700000",
    },
  },
  "user@nnl.vn": {
    password: "123456",
    user: {
      id: "2",
      fullName: "Trần Thị User",
      email: "user@nnl.vn",
      phone: "0900654321",
      company: "Công ty XYZ",
      address: "456 Đường DEF",
      city: "Hà Nội",
      province: "Hà Nội",
      country: "VN",
      postalCode: "100000",
    },
  },
};

export function login(email: string, password: string): User | null {
  const account = MOCK_ACCOUNTS[email as keyof typeof MOCK_ACCOUNTS];
  if (account && account.password === password) {
    return account.user;
  }
  return null;
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem("currentUser");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
  } else {
    localStorage.removeItem("currentUser");
  }
}

export function logout(): void {
  setCurrentUser(null);
}

export function isAdmin(user: User | null): boolean {
  return user?.email === "admin@nnl.vn";
}