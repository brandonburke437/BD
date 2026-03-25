"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Plus, Clock, CheckCircle, XCircle, Truck, AlertCircle } from "lucide-react"
import type { BloodType } from "@/lib/types"

export default function RequestsPage() {
  const [showNewRequest, setShowNewRequest] = useState(false)
  const [newRequest, setNewRequest] = useState({
    bloodType: "" as BloodType,
    quantity: "",
    urgencyLevel: "normal" as "urgent" | "normal" | "scheduled",
    requestedDeliveryTime: "",
    notes: "",
  })

  // Mock data - in a real app, this would come from your database
  const requests = [
    {
      id: "1",
      bloodType: "O+" as BloodType,
      quantity: 3,
      urgencyLevel: "urgent" as const,
      status: "in_transit" as const,
      requestedTime: "2025-01-10T10:30:00Z",
      estimatedDeliveryTime: "2025-01-10T11:15:00Z",
      supplyingHospital: "Central Blood Bank",
      notes: "Emergency surgery patient",
      created_at: "2025-01-10T10:00:00Z",
    },
    {
      id: "2",
      bloodType: "A-" as BloodType,
      quantity: 2,
      urgencyLevel: "normal" as const,
      status: "matched" as const,
      requestedTime: "2025-01-10T14:00:00Z",
      estimatedDeliveryTime: "2025-01-10T15:30:00Z",
      supplyingHospital: "Regional Medical Center",
      notes: "Scheduled surgery preparation",
      created_at: "2025-01-10T09:45:00Z",
    },
    {
      id: "3",
      bloodType: "B+" as BloodType,
      quantity: 1,
      urgencyLevel: "scheduled" as const,
      status: "pending" as const,
      requestedTime: "2025-01-11T09:00:00Z",
      estimatedDeliveryTime: null,
      supplyingHospital: null,
      notes: "Routine inventory replenishment",
      created_at: "2025-01-10T08:30:00Z",
    },
    {
      id: "4",
      bloodType: "AB-" as BloodType,
      quantity: 1,
      urgencyLevel: "urgent" as const,
      status: "delivered" as const,
      requestedTime: "2025-01-09T16:00:00Z",
      estimatedDeliveryTime: "2025-01-09T16:45:00Z",
      supplyingHospital: "University Hospital",
      notes: "Trauma patient",
      created_at: "2025-01-09T15:30:00Z",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "in_transit":
        return "bg-blue-100 text-blue-800"
      case "matched":
        return "bg-purple-100 text-purple-800"
      case "pending":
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
      case "matched":
        return <AlertCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "normal":
        return "bg-blue-100 text-blue-800"
      case "scheduled":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleCreateRequest = async () => {
    // In a real app, this would:
    // 1. Validate the request
    // 2. Use the SmartAllocationEngine to find a match
    // 3. Create the request in the database
    // 4. Notify the supplying hospital and assign a rider

    console.log("Creating request:", newRequest)

    // Mock allocation logic
    const mockAllocation = {
      success: true,
      supplying_hospital_id: "hospital-123",
      estimated_delivery_time: new Date(Date.now() + 45 * 60000).toISOString(),
      distance_km: 5.2,
      reason: "Best match: Central Blood Bank (5km away, 15 units available)",
    }

    if (mockAllocation.success) {
      // Request would be created and matched
      setShowNewRequest(false)
      setNewRequest({
        bloodType: "" as BloodType,
        quantity: "",
        urgencyLevel: "normal",
        requestedDeliveryTime: "",
        notes: "",
      })
      // Show success message or refresh data
    }
  }

  const pendingRequests = requests.filter((r) => r.status === "pending").length
  const activeRequests = requests.filter((r) => ["matched", "in_transit"].includes(r.status)).length
  const completedRequests = requests.filter((r) => r.status === "delivered").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Blood Requests</h1>
            <p className="text-muted-foreground">Manage your blood delivery requests and track their status</p>
          </div>
          <Dialog open={showNewRequest} onOpenChange={setShowNewRequest}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create Blood Request</DialogTitle>
                <DialogDescription>Request blood delivery from available hospitals</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <Select
                      value={newRequest.bloodType}
                      onValueChange={(value) => setNewRequest((prev) => ({ ...prev, bloodType: value as BloodType }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="Units"
                      min="1"
                      max="10"
                      value={newRequest.quantity}
                      onChange={(e) => setNewRequest((prev) => ({ ...prev, quantity: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select
                    value={newRequest.urgencyLevel}
                    onValueChange={(value) => setNewRequest((prev) => ({ ...prev, urgencyLevel: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="urgent">Urgent (Emergency)</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deliveryTime">Requested Delivery Time (Optional)</Label>
                  <Input
                    id="deliveryTime"
                    type="datetime-local"
                    value={newRequest.requestedDeliveryTime}
                    onChange={(e) => setNewRequest((prev) => ({ ...prev, requestedDeliveryTime: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional information about this request..."
                    value={newRequest.notes}
                    onChange={(e) => setNewRequest((prev) => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                  />
                </div>

                <Button onClick={handleCreateRequest} className="w-full">
                  Create Request
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingRequests}</div>
              <p className="text-xs text-muted-foreground">Awaiting allocation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Deliveries</CardTitle>
              <Truck className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{activeRequests}</div>
              <p className="text-xs text-muted-foreground">In progress</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{completedRequests}</div>
              <p className="text-xs text-muted-foreground">Successfully delivered</p>
            </CardContent>
          </Card>
        </div>

        {/* Requests List */}
        <Card>
          <CardHeader>
            <CardTitle>All Requests</CardTitle>
            <CardDescription>Your blood delivery requests and their current status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-bold text-primary">{request.bloodType}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium">
                          {request.quantity} unit{request.quantity > 1 ? "s" : ""}
                        </p>
                        <Badge className={getUrgencyColor(request.urgencyLevel)}>{request.urgencyLevel}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {request.supplyingHospital ? `From: ${request.supplyingHospital}` : "Awaiting allocation"}
                      </p>
                      {request.notes && <p className="text-xs text-muted-foreground mt-1">"{request.notes}"</p>}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(request.status)}>
                      {getStatusIcon(request.status)}
                      <span className="ml-1 capitalize">{request.status.replace("_", " ")}</span>
                    </Badge>
                    {request.estimatedDeliveryTime && (
                      <p className="text-xs text-muted-foreground mt-1">
                        ETA: {new Date(request.estimatedDeliveryTime).toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
