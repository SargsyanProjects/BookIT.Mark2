import { z } from "zod"

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

export const tourBookingSchema = z.object({
  tourId: z.string().min(1, "Tour is required"),
  startDate: z.string().datetime(),
  quantity: z.number().int().positive(),
})

export const transferBookingSchema = z.object({
  routeId: z.string().min(1, "Route is required"),
  vehicleType: z.string().min(1, "Vehicle type is required"),
  transferDate: z.string().datetime(),
  pickupTime: z.string().datetime(),
  flightNumber: z.string().optional(),
  passengerName: z.string().optional(),
})

export const orderStatusUpdateSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "ASSIGNED",
    "IN_PROGRESS",
    "COMPLETED",
    "CANCELED",
  ]),
  notes: z.string().optional(),
})

export const tourCreateSchema = z.object({
  name: z.string().min(1, "Name is required"),
  nameEn: z.string().optional(),
  nameRu: z.string().optional(),
  description: z.string().min(1, "Description is required"),
  descriptionEn: z.string().optional(),
  descriptionRu: z.string().optional(),
  duration: z.number().int().positive(),
  price: z.number().positive(),
  imageUrl: z.string().optional(),
  locationIds: z.array(z.string()),
  isActive: z.boolean().default(true),
})

export const transferRouteCreateSchema = z.object({
  name: z.string().min(1, "Name is required"),
  fromLocation: z.string().min(1, "From location is required"),
  toLocation: z.string().min(1, "To location is required"),
  distance: z.number().positive(),
  duration: z.number().int().positive(),
  pricing: z.array(
    z.object({
      vehicleType: z.string(),
      price: z.number().positive(),
    })
  ),
})

export const bannerCreateSchema = z.object({
  title: z.string().min(1, "Title is required"),
  titleEn: z.string().optional(),
  titleRu: z.string().optional(),
  description: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionRu: z.string().optional(),
  imageUrl: z.string().min(1, "Image URL is required"),
  linkUrl: z.string().optional(),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
})

export const hotelCreateSchema = z.object({
  name: z.string().min(1, "Hotel name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().default("Yerevan"),
  latitude: z.number(),
  longitude: z.number(),
  googlePlaceId: z.string().optional(),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  rating: z.number().min(0).max(5).optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
  isActive: z.boolean().default(true),
})

export const hotelUpdateSchema = hotelCreateSchema.partial().extend({
  name: z.string().min(1, "Hotel name is required").optional(),
  address: z.string().min(1, "Address is required").optional(),
})

export const transferPricingUpdateSchema = z.object({
  routeId: z.string(),
  pricing: z.array(
    z.object({
      vehicleType: z.string(),
      price: z.number().positive(),
    })
  ),
})



