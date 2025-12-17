import { OrderStatus, UserRole } from "@prisma/client"
import { prisma } from "./prisma"

export interface OrderTransition {
  orderId: string
  newStatus: OrderStatus
  actorId: string
  actorRole: UserRole
  notes?: string
}

const validTransitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELED"],
  CONFIRMED: ["ASSIGNED", "CANCELED"],
  ASSIGNED: ["IN_PROGRESS", "CANCELED"],
  IN_PROGRESS: ["COMPLETED", "CANCELED"],
  COMPLETED: [],
  CANCELED: [],
}

const rolePermissions: Record<UserRole, OrderStatus[]> = {
  USER: ["CANCELED"], // Users can only cancel
  ADMIN: [
    "CONFIRMED",
    "ASSIGNED",
    "IN_PROGRESS",
    "COMPLETED",
    "CANCELED",
  ],
  DRIVER: ["IN_PROGRESS", "COMPLETED"], // Drivers can only progress their assigned orders
}

export async function transitionOrderStatus({
  orderId,
  newStatus,
  actorId,
  actorRole,
  notes,
}: OrderTransition) {
  // Get current order
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { driver: true },
  })

  if (!order) {
    throw new Error("Order not found")
  }

  // Validate transition
  const allowedStatuses = validTransitions[order.status]
  if (!allowedStatuses.includes(newStatus)) {
    throw new Error(
      `Invalid status transition from ${order.status} to ${newStatus}`
    )
  }

  // Validate role permissions
  const allowedStatusesForRole = rolePermissions[actorRole]
  if (!allowedStatusesForRole.includes(newStatus)) {
    throw new Error(
      `Role ${actorRole} cannot transition to status ${newStatus}`
    )
  }

  // Driver can only update their own assigned orders
  if (actorRole === "DRIVER") {
    // Get driver profile to check if the actor is the assigned driver
    const driverProfile = await prisma.driverProfile.findUnique({
      where: { userId: actorId },
    })
    
    if (!driverProfile) {
      throw new Error("Driver profile not found")
    }
    
    if (order.driverId !== driverProfile.id) {
      throw new Error("Driver can only update their assigned orders")
    }
    if (order.status !== "ASSIGNED" && newStatus === "IN_PROGRESS") {
      throw new Error("Driver can only start assigned orders")
    }
  }

  // Update order status
  const updatedOrder = await prisma.order.update({
    where: { id: orderId },
    data: { status: newStatus },
  })

  // Create status history
  await prisma.orderStatusHistory.create({
    data: {
      orderId,
      status: newStatus,
      changedBy: actorId,
      notes: notes || `Status changed to ${newStatus} by ${actorRole}`,
    },
  })

  return updatedOrder
}



