import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { z } from "zod"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"

const driverCreateSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().optional(),
  licenseNumber: z.string().min(1),
  isAvailable: z.boolean().default(true),
  vehicle: z.object({
    make: z.string().min(1),
    model: z.string().min(1),
    year: z.number(),
    color: z.string().min(1),
    licensePlate: z.string().min(1),
    capacity: z.number().min(1),
  }),
})

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAuth(request, ["ADMIN"])
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = driverCreateSchema.parse(body)

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validated.email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      )
    }

    // Check if license plate already exists
    const existingVehicle = await prisma.vehicle.findUnique({
      where: { licensePlate: validated.vehicle.licensePlate },
    })

    if (existingVehicle) {
      return NextResponse.json(
        { error: "Vehicle with this license plate already exists" },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(validated.password, 10)

    // Create user with driver role
    const user = await prisma.user.create({
      data: {
        email: validated.email,
        password: hashedPassword,
        firstName: validated.firstName,
        lastName: validated.lastName,
        phone: validated.phone,
        role: "DRIVER",
        driverProfile: {
          create: {
            licenseNumber: validated.licenseNumber,
            isAvailable: validated.isAvailable,
            vehicle: {
              create: validated.vehicle,
            },
          },
        },
      },
      include: {
        driverProfile: {
          include: {
            vehicle: true,
          },
        },
      },
    })

    return NextResponse.json({
      id: user.driverProfile!.id,
      licenseNumber: user.driverProfile!.licenseNumber,
      isAvailable: user.driverProfile!.isAvailable,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
      },
      vehicle: user.driverProfile!.vehicle,
    })
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to create driver" },
      { status: 500 }
    )
  }
}


