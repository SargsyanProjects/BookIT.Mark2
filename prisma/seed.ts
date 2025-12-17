import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Starting seed...")

  // Hash password for all users
  const hashedPassword = await bcrypt.hash("password123", 12)

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: "admin@bookit.am" },
    update: {},
    create: {
      email: "admin@bookit.am",
      password: hashedPassword,
      firstName: "Admin",
      lastName: "User",
      role: "ADMIN",
      phone: "+374 10 123456",
    },
  })
  console.log("Created admin:", admin.email)

  // Create Drivers
  const driver1 = await prisma.user.upsert({
    where: { email: "driver1@bookit.am" },
    update: {},
    create: {
      email: "driver1@bookit.am",
      password: hashedPassword,
      firstName: "Aram",
      lastName: "Petrosyan",
      role: "DRIVER",
      phone: "+374 91 111111",
      driverProfile: {
        create: {
          licenseNumber: "DL123456",
          isAvailable: true,
          vehicle: {
            create: {
              make: "Toyota",
              model: "Camry",
              year: 2020,
              color: "White",
              licensePlate: "12AB3456",
              capacity: 4,
            },
          },
        },
      },
    },
  })
  console.log("Created driver 1:", driver1.email)

  const driver2 = await prisma.user.upsert({
    where: { email: "driver2@bookit.am" },
    update: {},
    create: {
      email: "driver2@bookit.am",
      password: hashedPassword,
      firstName: "Karen",
      lastName: "Martirosyan",
      role: "DRIVER",
      phone: "+374 91 222222",
      driverProfile: {
        create: {
          licenseNumber: "DL789012",
          isAvailable: true,
          vehicle: {
            create: {
              make: "Mercedes",
              model: "Vito",
              year: 2021,
              color: "Black",
              licensePlate: "34CD7890",
              capacity: 8,
            },
          },
        },
      },
    },
  })
  console.log("Created driver 2:", driver2.email)

  // Create Locations
  const locations = [
    {
      name: "Yerevan",
      nameEn: "Yerevan",
      nameRu: "Ереван",
      description: "Capital city of Armenia",
      latitude: 40.1812,
      longitude: 44.5146,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Garni",
      nameEn: "Garni",
      nameRu: "Гарни",
      description: "Ancient pagan temple",
      latitude: 40.1125,
      longitude: 44.7303,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Geghard",
      nameEn: "Geghard",
      nameRu: "Гегард",
      description: "Medieval monastery",
      latitude: 40.1404,
      longitude: 44.8184,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Lake Sevan",
      nameEn: "Lake Sevan",
      nameRu: "Озеро Севан",
      description: "Largest lake in Armenia",
      latitude: 40.5500,
      longitude: 45.0111,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Dilijan",
      nameEn: "Dilijan",
      nameRu: "Дилижан",
      description: "Armenian Switzerland",
      latitude: 40.7406,
      longitude: 44.8631,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Tatev",
      nameEn: "Tatev",
      nameRu: "Татев",
      description: "Monastery and Wings of Tatev cable car",
      latitude: 39.3797,
      longitude: 46.2500,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Jermuk",
      nameEn: "Jermuk",
      nameRu: "Джермук",
      description: "Mineral water resort town",
      latitude: 39.8417,
      longitude: 45.6731,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Gyumri",
      nameEn: "Gyumri",
      nameRu: "Гюмри",
      description: "Second largest city",
      latitude: 40.7894,
      longitude: 43.8475,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Khor Virap",
      nameEn: "Khor Virap",
      nameRu: "Хор Вирап",
      description: "Monastery with view of Mount Ararat",
      latitude: 39.8781,
      longitude: 44.5761,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
    {
      name: "Tsaghkadzor",
      nameEn: "Tsaghkadzor",
      nameRu: "Цахкадзор",
      description: "Ski resort town",
      latitude: 40.5325,
      longitude: 44.7200,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
    },
  ]

  const createdLocations = []
  for (const loc of locations) {
    let location = await prisma.location.findFirst({
      where: { name: loc.name },
    })
    if (!location) {
      location = await prisma.location.create({
        data: loc,
      })
      console.log("Created location:", location.name)
    } else {
      console.log("Location already exists:", location.name)
    }
    createdLocations.push(location)
  }

  // Create Tours
  const yerevan = createdLocations.find((l) => l.name === "Yerevan")!
  const garni = createdLocations.find((l) => l.name === "Garni")!
  const geghard = createdLocations.find((l) => l.name === "Geghard")!
  const sevan = createdLocations.find((l) => l.name === "Lake Sevan")!
  const dilijan = createdLocations.find((l) => l.name === "Dilijan")!
  const tatev = createdLocations.find((l) => l.name === "Tatev")!
  const jermuk = createdLocations.find((l) => l.name === "Jermuk")!
  const khorVirap = createdLocations.find((l) => l.name === "Khor Virap")!
  const tsaghkadzor = createdLocations.find((l) => l.name === "Tsaghkadzor")!

  const tour1 = await prisma.tour.create({
    data: {
      slug: "yerevan-city-tour",
      name: "Yerevan City Tour",
      nameEn: "Yerevan City Tour",
      description: "Explore the capital city of Armenia with visits to Republic Square, Cascade Complex, and Matenadaran.",
      duration: 1,
      price: 15000,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
      isActive: true,
      locations: {
        create: {
          locationId: yerevan.id,
          order: 0,
        },
      },
    },
  })
  console.log("Created tour:", tour1.name)

  const tour2 = await prisma.tour.create({
    data: {
      slug: "garni-geghard-temple-tour",
      name: "Garni & Geghard Temple Tour",
      nameEn: "Garni & Geghard Temple Tour",
      description: "Visit the ancient pagan temple of Garni and the medieval monastery of Geghard.",
      duration: 1,
      price: 20000,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
      isActive: true,
      locations: {
        create: [
          { locationId: garni.id, order: 0 },
          { locationId: geghard.id, order: 1 },
        ],
      },
    },
  })
  console.log("Created tour:", tour2.name)

  const tour3 = await prisma.tour.create({
    data: {
      slug: "sevan-dilijan-nature-tour",
      name: "Lake Sevan & Dilijan Nature Tour",
      nameEn: "Lake Sevan & Dilijan Nature Tour",
      description: "Experience the beauty of Lake Sevan and the forested town of Dilijan.",
      duration: 1,
      price: 25000,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
      isActive: true,
      locations: {
        create: [
          { locationId: sevan.id, order: 0 },
          { locationId: dilijan.id, order: 1 },
        ],
      },
    },
  })
  console.log("Created tour:", tour3.name)

  const tour4 = await prisma.tour.create({
    data: {
      slug: "tatev-monastery-adventure",
      name: "Tatev Monastery Adventure",
      nameEn: "Tatev Monastery Adventure",
      description: "Ride the Wings of Tatev cable car and explore the historic Tatev Monastery.",
      duration: 1,
      price: 35000,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
      isActive: true,
      locations: {
        create: [{ locationId: tatev.id, order: 0 }],
      },
    },
  })
  console.log("Created tour:", tour4.name)

  const tour5 = await prisma.tour.create({
    data: {
      slug: "comprehensive-armenia-tour",
      name: "Comprehensive Armenia Tour",
      nameEn: "Comprehensive Armenia Tour",
      description: "A comprehensive 3-day tour covering Yerevan, Garni, Geghard, Lake Sevan, and more.",
      duration: 3,
      price: 75000,
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=800",
      isActive: true,
      locations: {
        create: [
          { locationId: yerevan.id, order: 0 },
          { locationId: garni.id, order: 1 },
          { locationId: geghard.id, order: 2 },
          { locationId: sevan.id, order: 3 },
          { locationId: khorVirap.id, order: 4 },
        ],
      },
    },
  })
  console.log("Created tour:", tour5.name)

  // Create Transfer Routes
  const route1 = await prisma.transferRoute.create({
    data: {
      name: "Zvartnots Airport to Yerevan",
      nameEn: "Zvartnots Airport to Yerevan",
      fromLocation: "Zvartnots Airport",
      fromLocationEn: "Zvartnots Airport",
      toLocation: "Yerevan City Center",
      toLocationEn: "Yerevan City Center",
      distance: 12,
      duration: 20,
      isActive: true,
      pricing: {
        create: [
          { vehicleType: "Sedan", price: 5000 },
          { vehicleType: "SUV", price: 7000 },
          { vehicleType: "Van", price: 10000 },
        ],
      },
    },
  })
  console.log("Created route:", route1.name)

  const route2 = await prisma.transferRoute.create({
    data: {
      name: "Zvartnots Airport to Dilijan",
      nameEn: "Zvartnots Airport to Dilijan",
      fromLocation: "Zvartnots Airport",
      fromLocationEn: "Zvartnots Airport",
      toLocation: "Dilijan",
      toLocationEn: "Dilijan",
      distance: 100,
      duration: 90,
      isActive: true,
      pricing: {
        create: [
          { vehicleType: "Sedan", price: 30000 },
          { vehicleType: "SUV", price: 35000 },
          { vehicleType: "Van", price: 45000 },
        ],
      },
    },
  })
  console.log("Created route:", route2.name)

  // Create Banners
  const banner1 = await prisma.banner.create({
    data: {
      title: "Discover Armenia",
      titleEn: "Discover Armenia",
      description: "Explore ancient history, stunning landscapes, and vibrant culture",
      descriptionEn: "Explore ancient history, stunning landscapes, and vibrant culture",
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=1200",
      isActive: true,
      displayOrder: 1,
    },
  })
  console.log("Created banner 1")

  const banner2 = await prisma.banner.create({
    data: {
      title: "Book Your Adventure",
      titleEn: "Book Your Adventure",
      description: "Tour packages for every traveler",
      descriptionEn: "Tour packages for every traveler",
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=1200",
      isActive: true,
      displayOrder: 2,
    },
  })
  console.log("Created banner 2")

  const banner3 = await prisma.banner.create({
    data: {
      title: "Reliable Transfers",
      titleEn: "Reliable Transfers",
      description: "Safe and comfortable airport transfers",
      descriptionEn: "Safe and comfortable airport transfers",
      imageUrl: "https://images.unsplash.com/photo-1584810359583-96fc3448bfaa?w=1200",
      isActive: true,
      displayOrder: 3,
    },
  })
  console.log("Created banner 3")

  console.log("Seed completed successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })



