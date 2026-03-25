import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const cookieStore = cookies()
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
    },
  })

  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status")
  const riderId = searchParams.get("rider_id")

  let query = supabase.from("deliveries").select(`
      *,
      requests (
        id,
        blood_type,
        quantity,
        urgency_level,
        hospitals!requests_hospital_id_fkey (name, address)
      ),
      riders (name, phone, vehicle_type)
    `)

  if (status) {
    query = query.eq("status", status)
  }
  if (riderId) {
    query = query.eq("rider_id", riderId)
  }

  const { data, error } = await query.order("created_at", { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  const cookieStore = cookies()
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
    },
  })

  const body = await request.json()
  const { request_id, rider_id, estimated_delivery_time } = body

  const { data, error } = await supabase
    .from("deliveries")
    .insert({
      request_id,
      rider_id,
      status: "assigned",
      estimated_delivery_time,
      tracking_code: `BD${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Update request status
  await supabase.from("requests").update({ status: "assigned" }).eq("id", request_id)

  return NextResponse.json(data)
}
