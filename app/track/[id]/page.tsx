"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Heart, MapPin, Clock, CheckCircle, Truck, Phone, Navigation, QrCode } from "lucide-react"
import type { BloodType } from "@/lib/types"

interface TrackingPageProps {
  params: {
    id: string
  }
}

export default function TrackingPage({ params }: TrackingPageProps) {
  const [delivery, setDelivery] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())

  // Mock data - in a real app, this would fetch from your database
  useEffect(() => {
    const fetchDelivery = async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setDelivery({
        id: params.id,
        bloodType: "O+" as BloodType,
        quantity: 3,
        status: "in_transit" as const,
        rider: {
          name: "John Doe",
          phone: "+1234567890",
          vehicle: "Motorcycle",
          rating: 4.8,
          currentLocation: {
            lat: 40.7128,
            lng: -74.006,
          },
        },
        pickup: {
          hospital: "Central Blood Bank",
          address: "123 Medical Center Dr, New York, NY",
          time: "2025-01-10T10:45:00Z",
          completed: true,
        },
        delivery: {
          hospital: "City General Hospital",
          address: "456 Emergency Ave, New York, NY",
          estimatedTime: "2025-01-10T11:30:00Z",
          completed: false,
        },
        route: {
          totalDistance: 8.5,
          remainingDistance: 3.2,
          estimatedArrival: "2025-01-10T11:25:00Z",
        },
        verificationCode: "ABC123",
        created_at: "2025-01-10T10:00:00Z",
      })
      setLoading(false)
    }

    fetchDelivery()
  }, [params.id])

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading delivery information...</p>
        </div>
      </div>
    )
  }

  if (!delivery) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <Truck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Delivery Not Found</h2>
            <p className="text-muted-foreground">The delivery with ID "{params.id}" could not be found.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "in_transit":
        return "bg-blue-100 text-blue-800"
      case "picked_up":
        return "bg-purple-100 text-purple-800"
      case "assigned":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-4 w-4" />
      case "in_transit":
        return <Truck className="h-4 w-4" />
      case "picked_up":
        return <Navigation className="h-4 w-4" />
      case "assigned":
        return <Clock className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const progressPercentage = delivery.pickup.completed ? (delivery.delivery.completed ? 100 : 75) : 25

  const timeToArrival = new Date(delivery.route.estimatedArrival).getTime() - currentTime.getTime()
  const minutesToArrival = Math.max(0, Math.ceil(timeToArrival / (1000 * 60)))

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">BDMS Tracking</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Delivery Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-primary">{delivery.bloodType}</span>
                  </div>
                  <div>
                    <CardTitle>Delivery {delivery.id}</CardTitle>
                    <CardDescription>
                      {delivery.quantity} unit{delivery.quantity > 1 ? "s" : ""} of {delivery.bloodType} blood
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getStatusColor(delivery.status)}>
                  {getStatusIcon(delivery.status)}
                  <span className="ml-1 capitalize">{delivery.status.replace("_", " ")}</span>
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Progress Tracker */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Progress</CardTitle>
              <CardDescription>Real-time tracking of your blood delivery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span>{progressPercentage}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    className={`p-4 rounded-lg border ${delivery.pickup.completed ? "bg-green-50 border-green-200" : "bg-muted"}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle
                        className={`h-4 w-4 ${delivery.pickup.completed ? "text-green-600" : "text-muted-foreground"}`}
                      />
                      <span className="font-medium text-sm">Pickup</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {delivery.pickup.completed
                        ? `Completed at ${new Date(delivery.pickup.time).toLocaleTimeString()}`
                        : "Pending"}
                    </p>
                  </div>

                  <div
                    className={`p-4 rounded-lg border ${delivery.status === "in_transit" ? "bg-blue-50 border-blue-200" : "bg-muted"}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Truck
                        className={`h-4 w-4 ${delivery.status === "in_transit" ? "text-blue-600" : "text-muted-foreground"}`}
                      />
                      <span className="font-medium text-sm">In Transit</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {delivery.status === "in_transit" ? `ETA: ${minutesToArrival} minutes` : "Not started"}
                    </p>
                  </div>

                  <div
                    className={`p-4 rounded-lg border ${delivery.delivery.completed ? "bg-green-50 border-green-200" : "bg-muted"}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin
                        className={`h-4 w-4 ${delivery.delivery.completed ? "text-green-600" : "text-muted-foreground"}`}
                      />
                      <span className="font-medium text-sm">Delivery</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {delivery.delivery.completed
                        ? "Completed"
                        : `Expected: ${new Date(delivery.delivery.estimatedTime).toLocaleTimeString()}`}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Route Information */}
            <Card>
              <CardHeader>
                <CardTitle>Route Details</CardTitle>
                <CardDescription>Pickup and delivery locations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Pickup Location</h4>
                        <p className="text-sm font-medium text-green-600">{delivery.pickup.hospital}</p>
                        <p className="text-sm text-muted-foreground">{delivery.pickup.address}</p>
                        {delivery.pickup.completed && (
                          <p className="text-xs text-muted-foreground mt-1">
                            ✓ Completed at {new Date(delivery.pickup.time).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="border-l-2 border-dashed border-muted ml-1.5 h-8"></div>

                  <div>
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-3 h-3 rounded-full mt-2 ${delivery.delivery.completed ? "bg-green-500" : "bg-red-500"}`}
                      ></div>
                      <div>
                        <h4 className="font-medium">Delivery Location</h4>
                        <p className="text-sm font-medium text-red-600">{delivery.delivery.hospital}</p>
                        <p className="text-sm text-muted-foreground">{delivery.delivery.address}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          ETA: {new Date(delivery.delivery.estimatedTime).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-muted rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Total Distance:</span>
                    <span className="font-medium">{delivery.route.totalDistance} km</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Remaining:</span>
                    <span className="font-medium">{delivery.route.remainingDistance} km</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Rider Information */}
            <Card>
              <CardHeader>
                <CardTitle>Rider Information</CardTitle>
                <CardDescription>Your delivery rider details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{delivery.rider.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {delivery.rider.vehicle} • ⭐ {delivery.rider.rating}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-1" />
                      Call Rider
                    </Button>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-3">Verification Code</h4>
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <QrCode className="h-6 w-6 text-primary" />
                      <div>
                        <p className="font-mono text-lg font-bold">{delivery.verificationCode}</p>
                        <p className="text-xs text-muted-foreground">Show this code to the rider for verification</p>
                      </div>
                    </div>
                  </div>

                  {delivery.status === "in_transit" && (
                    <div className="border-t pt-4">
                      <Button className="w-full">
                        <Navigation className="h-4 w-4 mr-2" />
                        View Live Location
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Updates */}
          {delivery.status === "in_transit" && (
            <Card>
              <CardHeader>
                <CardTitle>Live Updates</CardTitle>
                <CardDescription>Real-time delivery status updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium">Rider is en route</p>
                      <p className="text-xs text-muted-foreground">
                        {minutesToArrival} minutes remaining • Last updated: {currentTime.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium">Blood picked up successfully</p>
                      <p className="text-xs text-muted-foreground">{new Date(delivery.pickup.time).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
