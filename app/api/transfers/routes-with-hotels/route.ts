import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

const ZVARTNOTS_AIRPORT = {
  name: "Zvartnots International Airport",
  nameEn: "Zvartnots International Airport",
  nameRu: "Международный аэропорт Звартноц",
  latitude: 40.1471,
  longitude: 44.3958,
}

export async function GET() {
  try {
    // Get all active hotels
    const hotels = await prisma.hotel.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
    })

    // Get existing static routes
    const staticRoutes = await prisma.transferRoute.findMany({
      where: { 
        isActive: true,
        isHotelRoute: false,
      },
      include: {
        pricing: true,
      },
      orderBy: { name: "asc" },
    })

    // Generate dynamic hotel routes
    const hotelRoutes = hotels.flatMap((hotel) => {
      // Calculate distance (simplified - in production, use Google Distance Matrix API)
      const distance = calculateDistance(
        ZVARTNOTS_AIRPORT.latitude,
        ZVARTNOTS_AIRPORT.longitude,
        hotel.latitude,
        hotel.longitude
      )
      const duration = Math.round(distance * 1.5) // Approximate: 1.5 min per km

      // Airport to Hotel
      const airportToHotel = {
        id: `airport-hotel-${hotel.id}`,
        name: `${ZVARTNOTS_AIRPORT.name} → ${hotel.name}`,
        nameEn: `${ZVARTNOTS_AIRPORT.nameEn} → ${hotel.name}`,
        nameRu: `${ZVARTNOTS_AIRPORT.nameRu} → ${hotel.name}`,
        fromLocation: ZVARTNOTS_AIRPORT.name,
        fromLocationEn: ZVARTNOTS_AIRPORT.nameEn,
        fromLocationRu: ZVARTNOTS_AIRPORT.nameRu,
        toLocation: hotel.name,
        toLocationEn: hotel.name,
        toLocationRu: hotel.name,
        distance: Math.round(distance * 10) / 10,
        duration,
        isHotelRoute: true,
        fromHotelId: null,
        toHotelId: hotel.id,
        hotel: hotel,
        pricing: [], // Will be populated from default pricing or route-specific pricing
      }

      // Hotel to Airport
      const hotelToAirport = {
        id: `hotel-airport-${hotel.id}`,
        name: `${hotel.name} → ${ZVARTNOTS_AIRPORT.name}`,
        nameEn: `${hotel.name} → ${ZVARTNOTS_AIRPORT.nameEn}`,
        nameRu: `${hotel.name} → ${ZVARTNOTS_AIRPORT.nameRu}`,
        fromLocation: hotel.name,
        fromLocationEn: hotel.name,
        fromLocationRu: hotel.name,
        toLocation: ZVARTNOTS_AIRPORT.name,
        toLocationEn: ZVARTNOTS_AIRPORT.nameEn,
        toLocationRu: ZVARTNOTS_AIRPORT.nameRu,
        distance: Math.round(distance * 10) / 10,
        duration,
        isHotelRoute: true,
        fromHotelId: hotel.id,
        toHotelId: null,
        hotel: hotel,
        pricing: [],
      }

      return [airportToHotel, hotelToAirport]
    })

    // Get default pricing for hotel routes (you can create a default pricing route or use a base route)
    const defaultPricingRoute = await prisma.transferRoute.findFirst({
      where: { isActive: true },
      include: { pricing: true },
    })

    // Apply default pricing to hotel routes if available
    if (defaultPricingRoute?.pricing) {
      hotelRoutes.forEach((route) => {
        route.pricing = defaultPricingRoute.pricing.map((p) => ({
          vehicleType: p.vehicleType,
          price: p.price, // You can adjust pricing based on distance if needed
        }))
      })
    }

    return NextResponse.json({
      staticRoutes,
      hotelRoutes,
      allRoutes: [...staticRoutes, ...hotelRoutes],
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch routes" },
      { status: 500 }
    )
  }
}

// Haversine formula to calculate distance between two coordinates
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



