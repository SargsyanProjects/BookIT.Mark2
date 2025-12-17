import { NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { z } from "zod"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"

const driverUpdateSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  phone: z.string().optional(),
  licenseNumber: z.string().optional(),
  isAvailable: z.boolean().optional(),
  vehicle: z
    .object({
      make: z.string(),
      model: z.string(),
      year: z.number(),
      color: z.string(),
      licensePlate: z.string(),
      capacity: z.number(),
    })
    .optional(),
})

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await requireAuth(request, ["ADMIN"])
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validated = driverUpdateSchema.parse(body)

    const driver = await prisma.driverProfile.findUnique({
      where: { id: params.id },
      include: { user: true, vehicle: true },
    })

    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }

    // Update user data
    const userUpdateData: any = {}
    if (validated.firstName) userUpdateData.firstName = validated.firstName
    if (validated.lastName) userUpdateData.lastName = validated.lastName
    if (validated.phone) userUpdateData.phone = validated.phone
    if (validated.email) {
      const existingUser = await prisma.user.findUnique({
        where: { email: validated.email },
      })
      if (existingUser && existingUser.id !== driver.userId) {
        return NextResponse.json(
          { error: "Email already in use" },
          { status: 400 }
        )
      }
      userUpdateData.email = validated.email
    }
    if (validated.password) {
      userUpdateData.password = await bcrypt.hash(validated.password, 10)
    }

    if (Object.keys(userUpdateData).length > 0) {
      await prisma.user.update({
        where: { id: driver.userId },
        data: userUpdateData,
      })
    }

    // Update driver profile
    const driverUpdateData: any = {}
    if (validated.licenseNumber)
      driverUpdateData.licenseNumber = validated.licenseNumber
    if (validated.isAvailable !== undefined)
      driverUpdateData.isAvailable = validated.isAvailable

    if (Object.keys(driverUpdateData).length > 0) {
      await prisma.driverProfile.update({
        where: { id: params.id },
        data: driverUpdateData,
      })
    }

    // Update or create vehicle
    if (validated.vehicle) {
      if (driver.vehicle) {
        await prisma.vehicle.update({
          where: { id: driver.vehicle.id },
          data: validated.vehicle,
        })
      } else {
        await prisma.vehicle.create({
          data: {
            ...validated.vehicle,
            driverId: params.id,
          },
        })
      }
    }

    const updatedDriver = await prisma.driverProfile.findUnique({
      where: { id: params.id },
      include: { user: true, vehicle: true },
    })

    return NextResponse.json({
      id: updatedDriver!.id,
      licenseNumber: updatedDriver!.licenseNumber,
      isAvailable: updatedDriver!.isAvailable,
      user: {
        id: updatedDriver!.user.id,
        email: updatedDriver!.user.email,
        firstName: updatedDriver!.user.firstName,
        lastName: updatedDriver!.user.lastName,
        phone: updatedDriver!.user.phone,
      },
      vehicle: updatedDriver!.vehicle,
    })
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: error.message || "Failed to update driver" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await requireAuth(request, ["ADMIN"])
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const driver = await prisma.driverProfile.findUnique({
      where: { id: params.id },
      include: { user: true },
    })

    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }

    // Delete driver (cascade will delete user and vehicle)
    await prisma.driverProfile.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }
    return NextResponse.json(
      { error: error.message || "Failed to delete driver" },
      { status: 500 }
    )
  }
}


