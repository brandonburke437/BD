"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Mock data for charts
const deliveryTrends = [
  { date: "Jan 1", deliveries: 12, urgent: 3 },
  { date: "Jan 2", deliveries: 15, urgent: 5 },
  { date: "Jan 3", deliveries: 8, urgent: 2 },
  { date: "Jan 4", deliveries: 22, urgent: 7 },
  { date: "Jan 5", deliveries: 18, urgent: 4 },
  { date: "Jan 6", deliveries: 25, urgent: 8 },
  { date: "Jan 7", deliveries: 20, urgent: 6 },
]

const bloodTypeDistribution = [
  { type: "O+", requests: 45, color: "#ef4444" },
  { type: "A+", requests: 32, color: "#3b82f6" },
  { type: "B+", requests: 28, color: "#10b981" },
  { type: "AB+", requests: 15, color: "#f59e0b" },
  { type: "O-", requests: 12, color: "#8b5cf6" },
  { type: "A-", requests: 10, color: "#ec4899" },
  { type: "B-", requests: 8, color: "#06b6d4" },
  { type: "AB-", requests: 5, color: "#84cc16" },
]

const hospitalPerformance = [
  { hospital: "City General", deliveries: 45, avgTime: 32 },
  { hospital: "Central Blood Bank", deliveries: 38, avgTime: 28 },
  { hospital: "Regional Medical", deliveries: 35, avgTime: 35 },
  { hospital: "Emergency Center", deliveries: 28, avgTime: 25 },
  { hospital: "University Hospital", deliveries: 22, avgTime: 40 },
]

export function DeliveryTrendsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Delivery Trends</CardTitle>
        <CardDescription>Daily delivery volume and urgent requests</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            deliveries: {
              label: "Total Deliveries",
              color: "hsl(var(--chart-1))",
            },
            urgent: {
              label: "Urgent Requests",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={deliveryTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="deliveries"
                stroke="var(--color-deliveries)"
                strokeWidth={2}
                name="Total Deliveries"
              />
              <Line
                type="monotone"
                dataKey="urgent"
                stroke="var(--color-urgent)"
                strokeWidth={2}
                name="Urgent Requests"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function BloodTypeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Blood Type Distribution</CardTitle>
        <CardDescription>Requests by blood type this month</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            requests: {
              label: "Requests",
              color: "hsl(var(--chart-1))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={bloodTypeDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="requests"
                label={({ type, requests }) => `${type}: ${requests}`}
              >
                {bloodTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function HospitalPerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hospital Performance</CardTitle>
        <CardDescription>Delivery volume and average delivery time</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            deliveries: {
              label: "Deliveries",
              color: "hsl(var(--chart-1))",
            },
            avgTime: {
              label: "Avg Time (min)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hospitalPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hospital" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="deliveries" fill="var(--color-deliveries)" name="Deliveries" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
