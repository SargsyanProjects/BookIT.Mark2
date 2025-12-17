import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { transferBookingSchema } from "@/lib/validations"
import { transitionOrderStatus } from "@/lib/order-service"
import { prisma } from "@/lib/prisma"

// Haversine formula to calculate distance
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180)
  const dLon = (lon2 - lon1) * (Math.PI / 180)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request, ["USER"])
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = transferBookingSchema.parse(body)

    // Check if this is a hotel route (dynamic route)
    let route = null
    if (validated.routeId.startsWith("airport-hotel-") || validated.routeId.startsWith("hotel-airport-")) {
      // This is a dynamic hotel route - we need to find or create it
      const hotelId = validated.routeId.replace("airport-hotel-", "").replace("hotel-airport-", "")
      const hotel = await prisma.hotel.findUnique({ where: { id: hotelId } })
      
      if (!hotel || !hotel.isActive) {
        return NextResponse.json({ error: "Hotel not found" }, { status: 404 })
      }

      // Check if route already exists
      const isAirportToHotel = validated.routeId.startsWith("airport-hotel-")
      route = await prisma.transferRoute.findFirst({
        where: {
          isHotelRoute: true,
          fromHotelId: isAirportToHotel ? null : hotelId,
          toHotelId: isAirportToHotel ? hotelId : null,
        },
        include: { pricing: true },
      })

      // If route doesn't exist, create it with default pricing
      if (!route) {
        const ZVARTNOTS_AIRPORT = "Zvartnots International Airport"
        const distance = calculateDistance(40.1471, 44.3958, hotel.latitude, hotel.longitude)
        const duration = Math.round(distance * 1.5)

        // Get default pricing from a base route
        const defaultRoute = await prisma.transferRoute.findFirst({
          where: { isActive: true },
          include: { pricing: true },
        })

        route = await prisma.transferRoute.create({
          data: {
            name: isAirportToHotel 
              ? `${ZVARTNOTS_AIRPORT} → ${hotel.name}`
              : `${hotel.name} → ${ZVARTNOTS_AIRPORT}`,
            fromLocation: isAirportToHotel ? ZVARTNOTS_AIRPORT : hotel.name,
            toLocation: isAirportToHotel ? hotel.name : ZVARTNOTS_AIRPORT,
            distance: Math.round(distance * 10) / 10,
            duration,
            isHotelRoute: true,
            fromHotelId: isAirportToHotel ? null : hotelId,
            toHotelId: isAirportToHotel ? hotelId : null,
            isActive: true,
            pricing: {
              create: defaultRoute?.pricing.map(p => ({
                vehicleType: p.vehicleType,
                price: p.price,
              })) || [
                { vehicleType: "Sedan", price: 5000 },
                { vehicleType: "SUV", price: 7000 },
                { vehicleType: "Van", price: 10000 },
              ],
            },
          },
          include: { pricing: true },
        })
      }
    } else {
      // Regular route
      route = await prisma.transferRoute.findUnique({
        where: { id: validated.routeId },
        include: { pricing: true },
      })
    }

    if (!route || !route.isActive) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 })
    }

    const pricing = route.pricing.find(
      (p) => p.vehicleType === validated.vehicleType
    )

    if (!pricing) {
      return NextResponse.json(
        { error: "Invalid vehicle type" },
        { status: 400 }
      )
    }

    const transferDate = new Date(validated.transferDate)
    const pickupTime = new Date(validated.pickupTime)

    const order = await prisma.order.create({
      data: {
        userId: user.userId,
        type: "TRANSFER",
        status: "PENDING",
        totalAmount: pricing.price,
        transferItems: {
          create: {
            routeId: route.id,
            vehicleType: validated.vehicleType,
            price: pricing.price,
            transferDate,
            pickupTime,
            flightNumber: validated.flightNumber,
            passengerName: validated.passengerName,
          },
        },
      },
    })

    await prisma.orderStatusHistory.create({
      data: {
        orderId: order.id,
        status: "PENDING",
        changedBy: user.userId,
        notes: "Order created",
      },
    })

    // Auto-confirm
    await transitionOrderStatus({
      orderId: order.id,
      newStatus: "CONFIRMED",
      actorId: "SYSTEM",
      actorRole: "ADMIN",
      notes: "Auto-confirmed",
    })

    return NextResponse.json({ orderId: order.id })
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Booking failed" },
      { status: 500 }
    )
  }
}



