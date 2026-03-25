"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DashboardLayout } from "@/components/dashboard-layout"
import { MapPin, Clock, CheckCircle, Truck, Phone, Navigation, QrCode } from "lucide-react"
import type { BloodType } from "@/lib/types"

export default function DeliveriesPage() {
  const [statusFilter, setStatusFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data - in a real app, this would come from your database
  const deliveries = [
    {
      id: "DEL-001",
      bloodType: "O+" as BloodType,
      quantity: 3,
      status: "in_transit" as const,
      rider: {
        name: "John Doe",
        phone: "+1234567890",
        vehicle: "Motorcycle",
        rating: 4.8,
      },
      pickup: {
        hospital: "Central Blood Bank",
        address: "123 Medical Center Dr",
        time: "2025-01-10T10:45:00Z",
      },
      delivery: {
        hospital: "City General Hospital",
        address: "456 Emergency Ave",
        estimatedTime: "2025-01-10T11:30:00Z",
      },
      trackingUrl: "https://track.bdms.com/DEL-001",
      verificationCode: "ABC123",
      created_at: "2025-01-10T10:00:00Z",
    },
    {
      id: "DEL-002",
      bloodType: "A-" as BloodType,
      quantity: 2,
      status: "assigned" as const,
      rider: {
        name: "Sarah Wilson",
        phone: "+1234567891",
        vehicle: "Van",
        rating: 4.9,
      },
      pickup: {
        hospital: "Regional Medical Center",
        address: "789 Health Plaza",
        time: null,
      },
      delivery: {
        hospital: "Emergency Hospital",
        address: "321 Urgent Care Blvd",
        estimatedTime: "2025-01-10T15:30:00Z",
      },
      trackingUrl: null,
      verificationCode: "XYZ789",
      created_at: "2025-01-10T09:45:00Z",
    },
    {
      id: "DEL-003",
      bloodType: "AB-" as BloodType,
      quantity: 1,
      status: "delivered" as const,
      rider: {
        name: "Mike Johnson",
        phone: "+1234567892",
        vehicle: "Motorcycle",
        rating: 4.7,
      },
      pickup: {
        hospital: "University Hospital",
        address: "555 Campus Dr",
        time: "2025-01-09T16:00:00Z",
      },
      delivery: {
        hospital: "Trauma Center",
        address: "777 Emergency St",
        estimatedTime: "2025-01-09T16:45:00Z",
      },
      trackingUrl: "https://track.bdms.com/DEL-003",
      verificationCode: "DEF456",
      created_at: "2025-01-09T15:30:00Z",
    },
  ]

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
      case "cancelled":
        return "bg-red-100 text-red-800"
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

  const filteredDeliveries = deliveries.filter((delivery) => {
    const matchesStatus = statusFilter === "all" || delivery.status === statusFilter
    const matchesSearch =
      searchTerm === "" ||
      delivery.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.rider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.pickup.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.delivery.hospital.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesSearch
  })

  const activeDeliveries = deliveries.filter((d) => ["assigned", "picked_up", "in_transit"].includes(d.status)).length
  const completedDeliveries = deliveries.filter((d) => d.status === "delivered").length
  const totalDeliveries = deliveries.length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-balance">Deliveries</h1>
          <p className="text-muted-foreground">Track and manage blood deliveries in real-time</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Deliveries</CardTitle>
              <Truck className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{activeDeliveries}</div>
              <p className="text-xs text-muted-foreground">Currently in progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedDeliveries}</div>
              <p className="text-xs text-muted-foreground">Successfully delivered</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Deliveries</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalDeliveries}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filter Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by delivery ID, rider, or hospital..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="assigned">Assigned</SelectItem>
                  <SelectItem value="picked_up">Picked Up</SelectItem>
                  <SelectItem value="in_transit">In Transit</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Deliveries List */}
        <div className="space-y-4">
          {filteredDeliveries.map((delivery) => (
            <Card key={delivery.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-bold text-primary text-sm">{delivery.bloodType}</span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{delivery.id}</CardTitle>
                      <CardDescription>
                        {delivery.quantity} unit{delivery.quantity > 1 ? "s" : ""} • {delivery.rider.name}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(delivery.status)}>
                    {getStatusIcon(delivery.status)}
                    <span className="ml-1 capitalize">{delivery.status.replace("_", " ")}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Route Information */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">PICKUP</h4>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium">{delivery.pickup.hospital}</p>
                          <p className="text-sm text-muted-foreground">{delivery.pickup.address}</p>
                          {delivery.pickup.time && (
                            <p className="text-xs text-muted-foreground">
                              Picked up: {new Date(delivery.pickup.time).toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">DELIVERY</h4>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-red-600 mt-0.5" />
                        <div>
                          <p className="font-medium">{delivery.delivery.hospital}</p>
                          <p className="text-sm text-muted-foreground">{delivery.delivery.address}</p>
                          <p className="text-xs text-muted-foreground">
                            ETA: {new Date(delivery.delivery.estimatedTime).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rider & Actions */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">RIDER</h4>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{delivery.rider.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {delivery.rider.vehicle} • ⭐ {delivery.rider.rating}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      {delivery.trackingUrl && (
                        <Button variant="outline" size="sm" className="w-full bg-transparent">
                          <Navigation className="h-4 w-4 mr-2" />
                          Track Live
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <QrCode className="h-4 w-4 mr-2" />
                        Verification: {delivery.verificationCode}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDeliveries.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <Truck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No deliveries found matching your criteria.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
