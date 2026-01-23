// Mock shipment data management
export interface TrackingEvent {
  id: string;
  status: string;
  location: string;
  description: string;
  timestamp: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  senderName: string;
  receiverName: string;
  receiverAddress: string;
  serviceType: string;
  shippingService: string;
  status: "created" | "imported" | "exported" | "delivered" | "returned";
  createdAt: string;
  trackingHistory?: TrackingEvent[];
  packages?: Array<{
    type: string;
    length: number;
    width: number;
    height: number;
    weight: number;
  }>;
  products?: Array<{
    description: string;
    quantity: number;
    unit: string;
    price: number;
    totalValue: number;
  }>;
}

// Mock shipments data
// Tất cả hàng được gửi từ Việt Nam (tạo đơn từ VN), chuyển đi nước khác
// Tất cả đều là xuất khẩu (exported) - từ VN gửi đi nước ngoài
export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: "1",
    trackingNumber: "NNL12345678",
    senderName: "Nguyễn Văn A",
    receiverName: "John Smith",
    receiverAddress: "123 Main Street, New York, NY 10001, USA",
    serviceType: "Chuyên tuyến",
    shippingService: "Nhanh",
    status: "delivered",
    createdAt: "2024-01-15T10:30:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "delivered",
        location: "New York, USA",
        description: "Đã phát thành công",
        timestamp: "2024-01-20T14:30:00Z",
      },
      {
        id: "2",
        status: "exported",
        location: "Sân bay Nội Bài, Hà Nội",
        description: "Đã xuất khẩu - Hàng đã rời Việt Nam",
        timestamp: "2024-01-18T08:00:00Z",
      },
      {
        id: "3",
        status: "created",
        location: "Hà Nội, Việt Nam",
        description: "Đã tạo đơn",
        timestamp: "2024-01-15T10:30:00Z",
      },
    ],
    packages: [
      {
        type: "Hộp",
        length: 30,
        width: 20,
        height: 15,
        weight: 2.5,
      },
    ],
    products: [
      {
        description: "Sản phẩm A",
        quantity: 10,
        unit: "Cái",
        price: 50000,
        totalValue: 500000,
      },
    ],
  },
  {
    id: "2",
    trackingNumber: "NNL87654321",
    senderName: "Trần Thị B",
    receiverName: "Michael Brown",
    receiverAddress: "456 Oak Avenue, Los Angeles, CA 90001, USA",
    serviceType: "Epacket",
    shippingService: "Thường",
    status: "delivered",
    createdAt: "2024-01-10T14:20:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "delivered",
        location: "Los Angeles, USA",
        description: "Đã phát thành công",
        timestamp: "2024-01-15T16:45:00Z",
      },
      {
        id: "2",
        status: "exported",
        location: "Sân bay Tân Sơn Nhất, TP.HCM",
        description: "Đã xuất khẩu - Hàng đã rời Việt Nam",
        timestamp: "2024-01-13T09:00:00Z",
      },
      {
        id: "3",
        status: "created",
        location: "TP.HCM, Việt Nam",
        description: "Đã tạo đơn",
        timestamp: "2024-01-10T14:20:00Z",
      },
    ],
    packages: [
      {
        type: "Túi",
        length: 25,
        width: 18,
        height: 10,
        weight: 1.2,
      },
    ],
  },
  {
    id: "3",
    trackingNumber: "NNL11223344",
    senderName: "Lê Văn C",
    receiverName: "Emma Wilson",
    receiverAddress: "789 High Street, London, UK",
    serviceType: "Chuyên tuyến",
    shippingService: "Nhanh",
    status: "exported",
    createdAt: "2024-01-20T09:15:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "exported",
        location: "Sân bay Tân Sơn Nhất, TP.HCM",
        description: "Đã xuất khẩu - Hàng đã rời Việt Nam",
        timestamp: "2024-01-22T15:30:00Z",
      },
      {
        id: "2",
        status: "created",
        location: "TP.HCM, Việt Nam",
        description: "Đã tạo đơn",
        timestamp: "2024-01-20T09:15:00Z",
      },
    ],
  },
  {
    id: "4",
    trackingNumber: "NNL99887766",
    senderName: "Phạm Thị D",
    receiverName: "Sophie Martin",
    receiverAddress: "321 Rue de la Paix, Paris, France",
    serviceType: "Epacket",
    shippingService: "Thường",
    status: "created",
    createdAt: "2024-01-22T11:00:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "created",
        location: "Hà Nội, Việt Nam",
        description: "Đã tạo đơn",
        timestamp: "2024-01-22T11:00:00Z",
      },
    ],
  },
];

export function getShipmentsByUserId(userId: string): Shipment[] {
  // In production, this would filter by userId from database
  return MOCK_SHIPMENTS;
}

export function getShipmentByTrackingNumber(trackingNumber: string): Shipment | undefined {
  return MOCK_SHIPMENTS.find((s) => s.trackingNumber === trackingNumber);
}

export function createShipment(shipment: Omit<Shipment, "id" | "trackingNumber" | "createdAt">): Shipment {
  const newShipment: Shipment = {
    ...shipment,
    id: Date.now().toString(),
    trackingNumber: `NNL${Date.now().toString().slice(-8)}`,
    createdAt: new Date().toISOString(),
  };
  MOCK_SHIPMENTS.unshift(newShipment);
  return newShipment;
}
