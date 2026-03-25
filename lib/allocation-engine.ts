import type { BloodType, Hospital, BloodStock } from "./types"

interface AllocationCriteria {
  bloodType: BloodType
  quantity: number
  requestingHospitalId: string
  urgencyLevel: "urgent" | "normal" | "scheduled"
  requestedDeliveryTime?: string
}

interface AllocationResult {
  success: boolean
  supplying_hospital_id?: string
  estimated_delivery_time?: string
  distance_km?: number
  reason?: string
}

// Mock function to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// Mock function to get compatible blood types
function getCompatibleBloodTypes(requestedType: BloodType): BloodType[] {
  const compatibility: Record<BloodType, BloodType[]> = {
    "A+": ["A+", "A-", "O+", "O-"],
    "A-": ["A-", "O-"],
    "B+": ["B+", "B-", "O+", "O-"],
    "B-": ["B-", "O-"],
    "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    "AB-": ["A-", "B-", "AB-", "O-"],
    "O+": ["O+", "O-"],
    "O-": ["O-"],
  }
  return compatibility[requestedType] || [requestedType]
}

export class SmartAllocationEngine {
  /**
   * Find the best hospital to fulfill a blood request
   * Considers: blood type compatibility, distance, stock quantity, expiry dates
   */
  static async findBestMatch(
    criteria: AllocationCriteria,
    hospitals: Hospital[],
    stockData: BloodStock[],
  ): Promise<AllocationResult> {
    const { bloodType, quantity, requestingHospitalId, urgencyLevel } = criteria

    // Get compatible blood types
    const compatibleTypes = getCompatibleBloodTypes(bloodType)

    // Find requesting hospital for location
    const requestingHospital = hospitals.find((h) => h.id === requestingHospitalId)
    if (!requestingHospital || !requestingHospital.latitude || !requestingHospital.longitude) {
      return { success: false, reason: "Requesting hospital location not found" }
    }

    // Find potential suppliers
    const potentialSuppliers = hospitals
      .filter((h) => h.id !== requestingHospitalId && h.is_verified)
      .map((hospital) => {
        // Get available stock for this hospital
        const hospitalStock = stockData.filter(
          (stock) =>
            stock.hospital_id === hospital.id &&
            compatibleTypes.includes(stock.blood_type) &&
            new Date(stock.expiry_date) > new Date(), // Not expired
        )

        // Calculate total available quantity
        const totalAvailable = hospitalStock.reduce((sum, stock) => sum + stock.quantity, 0)

        if (totalAvailable < quantity) {
          return null // Not enough stock
        }

        // Calculate distance
        const distance =
          hospital.latitude && hospital.longitude
            ? calculateDistance(
                requestingHospital.latitude!,
                requestingHospital.longitude!,
                hospital.latitude,
                hospital.longitude,
              )
            : Number.POSITIVE_INFINITY

        // Calculate priority score based on multiple factors
        let score = 0

        // Distance factor (closer is better)
        score += Math.max(0, 100 - distance * 2)

        // Stock abundance factor (more stock is better)
        const stockRatio = totalAvailable / quantity
        score += Math.min(50, stockRatio * 10)

        // Expiry factor (prioritize older stock to reduce waste)
        const oldestStock = hospitalStock.reduce((oldest, stock) =>
          new Date(stock.expiry_date) < new Date(oldest.expiry_date) ? stock : oldest,
        )
        const daysToExpiry = Math.ceil(
          (new Date(oldestStock.expiry_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
        )
        if (daysToExpiry <= 7)
          score += 30 // Bonus for using soon-to-expire stock
        else if (daysToExpiry <= 14) score += 15

        // Urgency factor
        if (urgencyLevel === "urgent") {
          score += distance < 10 ? 25 : 0 // Bonus for nearby hospitals in urgent cases
        }

        return {
          hospital,
          distance,
          totalAvailable,
          score,
          oldestExpiryDate: oldestStock.expiry_date,
        }
      })
      .filter(Boolean)
      .sort((a, b) => b!.score - a!.score) // Sort by score descending

    if (potentialSuppliers.length === 0) {
      return { success: false, reason: "No suitable suppliers found with sufficient stock" }
    }

    const bestSupplier = potentialSuppliers[0]!

    // Calculate estimated delivery time based on distance and urgency
    const baseDeliveryTime = Math.max(15, bestSupplier.distance * 2) // 2 minutes per km, minimum 15 minutes
    const urgencyMultiplier = urgencyLevel === "urgent" ? 0.7 : 1.0
    const estimatedMinutes = Math.ceil(baseDeliveryTime * urgencyMultiplier)

    const estimatedDeliveryTime = new Date(Date.now() + estimatedMinutes * 60000).toISOString()

    return {
      success: true,
      supplying_hospital_id: bestSupplier.hospital.id,
      estimated_delivery_time: estimatedDeliveryTime,
      distance_km: Math.round(bestSupplier.distance * 10) / 10,
      reason: `Best match: ${bestSupplier.hospital.name} (${Math.round(bestSupplier.distance)}km away, ${bestSupplier.totalAvailable} units available)`,
    }
  }

  /**
   * Validate if a request can be fulfilled
   */
  static validateRequest(criteria: AllocationCriteria): { valid: boolean; errors: string[] } {
    const errors: string[] = []

    if (!criteria.bloodType) {
      errors.push("Blood type is required")
    }

    if (!criteria.quantity || criteria.quantity <= 0) {
      errors.push("Quantity must be greater than 0")
    }

    if (criteria.quantity > 10) {
      errors.push("Single request cannot exceed 10 units")
    }

    if (!criteria.requestingHospitalId) {
      errors.push("Requesting hospital ID is required")
    }

    if (criteria.requestedDeliveryTime) {
      const requestedTime = new Date(criteria.requestedDeliveryTime)
      const now = new Date()
      if (requestedTime <= now) {
        errors.push("Requested delivery time must be in the future")
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  }
}
