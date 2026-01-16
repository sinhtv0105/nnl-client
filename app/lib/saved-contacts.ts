// Utility to manage saved sender and receiver contacts

export interface SavedContact {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  country: string;
  province: string;
  city: string;
  postalCode: string;
  address1?: string;
  address2?: string;
  address3?: string;
  createdAt: string;
}

export interface SavedSender extends SavedContact {
  hasPickup?: boolean;
  pickupAddress?: string;
}

export interface SavedReceiver extends SavedContact {}

// Get saved senders for a user
export function getSavedSenders(userId: string): SavedSender[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(`savedSenders_${userId}`);
    if (!saved) return [];
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

// Save sender info
export function saveSender(userId: string, sender: Omit<SavedSender, "id" | "createdAt">): void {
  if (typeof window === "undefined") return;
  const senders = getSavedSenders(userId);
  const newSender: SavedSender = {
    ...sender,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  senders.push(newSender);
  localStorage.setItem(`savedSenders_${userId}`, JSON.stringify(senders));
}

// Get saved receivers for a user
export function getSavedReceivers(userId: string): SavedReceiver[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(`savedReceivers_${userId}`);
    if (!saved) return [];
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

// Save receiver info
export function saveReceiver(
  userId: string,
  receiver: Omit<SavedReceiver, "id" | "createdAt">
): void {
  if (typeof window === "undefined") return;
  const receivers = getSavedReceivers(userId);
  const newReceiver: SavedReceiver = {
    ...receiver,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  receivers.push(newReceiver);
  localStorage.setItem(`savedReceivers_${userId}`, JSON.stringify(receivers));
}
