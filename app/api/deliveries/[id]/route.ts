import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const cookieStore = cookies()
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
    },
  })

  const { data, error } = await supabase
    .from("deliveries")
    .select(`
      *,
      requests (
        id,
        blood_type,
        quantity,
        urgency_level,
        special_requirements,
        hospitals!requests_hospital_id_fkey (name, address, phone)
      ),
      riders (name, phone, vehicle_type, license_plate)
    `)
    .eq("id", params.id)
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const cookieStore = cookies()
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
    },
  })

  const body = await request.json()
  const { status, current_location, verification_code } = body

  const updateData: any = { status }

  if (current_location) {
    updateData.current_location = current_location
  }

  if (verification_code) {
    updateData.verification_code = verification_code
  }

  if (status === "delivered") {
    updateData.delivered_at = new Date().toISOString()
  }

  const { data, error } = await supabase.from("deliveries").update(updateData).eq("id", params.id).select().single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Update request status if delivery is completed
  if (status === "delivered") {
    await supabase.from("requests").update({ status: "completed" }).eq("id", data.request_id)
  }

  return NextResponse.json(data)
}
