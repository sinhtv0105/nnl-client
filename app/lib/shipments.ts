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
  status: "pending" | "in_transit" | "delivered" | "cancelled";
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
export const MOCK_SHIPMENTS: Shipment[] = [
  {
    id: "1",
    trackingNumber: "NNL12345678",
    senderName: "Nguyễn Văn Admin",
    receiverName: "Trần Văn A",
    receiverAddress: "123 Đường ABC, Quận 1, TP.HCM",
    serviceType: "Chuyên tuyến",
    shippingService: "Nhanh",
    status: "in_transit",
    createdAt: "2024-01-15T10:30:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "delivered",
        location: "TP.HCM",
        description: "Đã giao hàng thành công",
        timestamp: "2024-01-18T14:30:00Z",
      },
      {
        id: "2",
        status: "in_transit",
        location: "Trung tâm phân phối TP.HCM",
        description: "Đang giao hàng",
        timestamp: "2024-01-18T08:00:00Z",
      },
      {
        id: "3",
        status: "in_transit",
        location: "Kho Hà Nội",
        description: "Đã rời kho, đang vận chuyển",
        timestamp: "2024-01-17T15:20:00Z",
      },
      {
        id: "4",
        status: "in_transit",
        location: "Kho Hà Nội",
        description: "Đã nhận hàng vào kho",
        timestamp: "2024-01-16T10:00:00Z",
      },
      {
        id: "5",
        status: "pending",
        location: "Hà Nội",
        description: "Đơn hàng đã được tạo",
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
    senderName: "Nguyễn Văn Admin",
    receiverName: "Lê Thị B",
    receiverAddress: "456 Đường DEF, Quận 2, TP.HCM",
    serviceType: "Epacket",
    shippingService: "Thường",
    status: "delivered",
    createdAt: "2024-01-10T14:20:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "delivered",
        location: "TP.HCM",
        description: "Đã giao hàng thành công",
        timestamp: "2024-01-12T16:45:00Z",
      },
      {
        id: "2",
        status: "in_transit",
        location: "Trung tâm phân phối TP.HCM",
        description: "Đang giao hàng",
        timestamp: "2024-01-12T09:00:00Z",
      },
      {
        id: "3",
        status: "in_transit",
        location: "Kho Hà Nội",
        description: "Đã rời kho, đang vận chuyển",
        timestamp: "2024-01-11T14:30:00Z",
      },
      {
        id: "4",
        status: "pending",
        location: "Hà Nội",
        description: "Đơn hàng đã được tạo",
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
    senderName: "Nguyễn Văn Admin",
    receiverName: "Phạm Văn C",
    receiverAddress: "789 Đường GHI, Quận 3, TP.HCM",
    serviceType: "Chuyên tuyến",
    shippingService: "Nhanh",
    status: "pending",
    createdAt: "2024-01-20T09:15:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "pending",
        location: "Hà Nội",
        description: "Đơn hàng đã được tạo",
        timestamp: "2024-01-20T09:15:00Z",
      },
    ],
  },
  {
    id: "4",
    trackingNumber: "NNL99887766",
    senderName: "Trần Thị User",
    receiverName: "Hoàng Văn D",
    receiverAddress: "321 Đường JKL, Quận 5, TP.HCM",
    serviceType: "Epacket",
    shippingService: "Thường",
    status: "in_transit",
    createdAt: "2024-01-22T11:00:00Z",
    trackingHistory: [
      {
        id: "1",
        status: "in_transit",
        location: "Kho Hà Nội",
        description: "Đã nhận hàng vào kho",
        timestamp: "2024-01-22T15:30:00Z",
      },
      {
        id: "2",
        status: "pending",
        location: "Hà Nội",
        description: "Đơn hàng đã được tạo",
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
