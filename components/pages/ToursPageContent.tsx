"use client"

import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

interface ToursPageContentProps {
  tours: any[]
}

export default function ToursPageContent({ tours }: ToursPageContentProps) {
  const { t } = useLanguage()

  return (
    <div className="container py-8 sm:py-12 md:py-16 px-4">
      <div className="text-center mb-8 sm:mb-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{t("toursInArmenia")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-4">
          {t("discoverCurated")}
        </p>
      </div>

      {tours.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{t("noToursAvailable")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {tour.imageUrl && (
                <div className="relative h-48 w-full">
                  <Image
                    src={tour.imageUrl}
                    alt={tour.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{tour.name}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {tour.description}
                </p>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground mb-1">
                    {t("duration")}: {tour.duration} {t("days")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("locations")}: {tour.locations.length}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <p className="text-xl sm:text-2xl font-bold text-primary">
                    {tour.price.toLocaleString()} AMD
                  </p>
                  <Link href={`/tours/${tour.slug}`} className="w-full sm:w-auto">
                    <Button className="w-full sm:w-auto">{t("viewDetails")}</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}



