"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, Clock } from "lucide-react"

interface DeliveryMapProps {
  delivery: {
    id: string
    status: string
    current_location?: string
    estimated_delivery_time?: string
    requests: {
      hospitals: {
        name: string
        address: string
      }
    }
    riders: {
      name: string
      vehicle_type: string
      license_plate: string
    }
  }
}

export function DeliveryMap({ delivery }: DeliveryMapProps) {
  const [currentLocation, setCurrentLocation] = useState(delivery.current_location || "Location updating...")
  const [estimatedTime, setEstimatedTime] = useState(delivery.estimated_delivery_time)

  // Simulate real-time location updates
  useEffect(() => {
    if (delivery.status === "in_transit") {
      const interval = setInterval(() => {
        // Simulate location updates
        const locations = ["Main Street & 1st Ave", "Highway 101 North", "Medical District", "Hospital Parking"]
        const randomLocation = locations[Math.floor(Math.random() * locations.length)]
        setCurrentLocation(randomLocation)
      }, 10000) // Update every 10 seconds

      return () => clearInterval(interval)
    }
  }, [delivery.status])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "assigned":
        return "bg-blue-100 text-blue-800"
      case "picked_up":
        return "bg-yellow-100 text-yellow-800"
      case "in_transit":
        return "bg-orange-100 text-orange-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Navigation className="h-5 w-5" />
          Live Tracking
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge className={getStatusColor(delivery.status)}>{delivery.status.replace("_", " ").toUpperCase()}</Badge>
          {estimatedTime && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              ETA: {new Date(estimatedTime).toLocaleTimeString()}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-medium">Current Location</p>
              <p className="text-sm text-muted-foreground">{currentLocation}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium">Destination</p>
              <p className="text-sm text-muted-foreground">{delivery.requests.hospitals.name}</p>
              <p className="text-sm text-muted-foreground">{delivery.requests.hospitals.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Navigation className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium">{delivery.riders.name}</p>
              <p className="text-sm text-muted-foreground">
                {delivery.riders.vehicle_type} • {delivery.riders.license_plate}
              </p>
            </div>
          </div>
        </div>

        {/* Simulated map placeholder */}
        <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Interactive map would be displayed here</p>
            <p className="text-xs text-gray-400">Integration with Google Maps or similar service</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
