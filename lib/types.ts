export interface User {
  id: string
  email: string
  role: "hospital" | "admin" | "rider"
  name: string
  phone?: string
  is_active: boolean
  created_at: string
}

export interface Hospital {
  id: string
  user_id: string
  name: string
  address: string
  latitude?: number
  longitude?: number
  phone?: string
  license_number?: string
  hospital_type: "hospital" | "blood_bank"
  is_verified: boolean
  created_at: string
}

export interface BloodStock {
  id: string
  hospital_id: string
  blood_type: BloodType
  quantity: number
  expiry_date: string
  batch_number?: string
  created_at: string
  updated_at: string
}

export interface DeliveryRequest {
  id: string
  requesting_hospital_id: string
  supplying_hospital_id?: string
  blood_type: BloodType
  quantity: number
  urgency_level: "urgent" | "normal" | "scheduled"
  status: "pending" | "matched" | "assigned" | "in_transit" | "delivered" | "cancelled"
  requested_delivery_time?: string
  estimated_delivery_time?: string
  actual_delivery_time?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface Rider {
  id: string
  user_id: string
  name: string
  phone: string
  vehicle_type?: string
  license_number?: string
  is_available: boolean
  current_latitude?: number
  current_longitude?: number
  rating: number
  total_deliveries: number
  created_at: string
}

export interface Delivery {
  id: string
  request_id: string
  rider_id?: string
  pickup_hospital_id: string
  delivery_hospital_id: string
  status: "assigned" | "picked_up" | "in_transit" | "delivered" | "cancelled"
  pickup_time?: string
  delivery_time?: string
  verification_code?: string
  qr_code_data?: string
  tracking_url?: string
  created_at: string
  updated_at: string
}

export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"

export interface AuditLog {
  id: string
  user_id?: string
  action: string
  resource_type?: string
  resource_id?: string
  details?: Record<string, any>
  ip_address?: string
  user_agent?: string
  created_at: string
}
