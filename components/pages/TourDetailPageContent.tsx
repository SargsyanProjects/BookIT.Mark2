"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import BookingForm from "@/components/tours/BookingForm"
import { useLanguage } from "@/lib/language-context"

interface TourDetailPageContentProps {
  tour: any
}

export default function TourDetailPageContent({ tour }: TourDetailPageContentProps) {
  const { t } = useLanguage()

  return (
    <div className="container py-8 sm:py-12 md:py-16 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2">
          {tour.imageUrl && (
            <div className="relative h-64 sm:h-80 md:h-96 w-full mb-6 rounded-lg overflow-hidden">
              <Image
                src={tour.imageUrl}
                alt={tour.name}
                fill
                className="object-cover"
              />
            </div>
          )}

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">{tour.name}</h1>
          <p className="text-muted-foreground text-base sm:text-lg mb-6 md:mb-8">
            {tour.description}
          </p>

          <div className="mb-6 md:mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">{t("tourDetails")}</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">{t("duration")}</p>
                  <p className="text-xl font-semibold">{tour.duration} {t("days")}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">{t("price")}</p>
                  <p className="text-xl font-semibold text-primary">
                    {tour.price.toLocaleString()} AMD
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {tour.locations.length > 0 && (
            <div className="mb-6 md:mb-8">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">
                {t("includedLocations")}
              </h2>
              <div className="space-y-4">
                {tour.locations.map((tl: any, index: number) => (
                  <Card key={tl.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">
                            {tl.location.name}
                          </h3>
                          {tl.location.description && (
                            <p className="text-muted-foreground mt-1">
                              {tl.location.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20 lg:top-24">
            <CardContent className="p-4 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4">{t("bookThisTour")}</h2>
              <div className="mb-4 sm:mb-6">
                <p className="text-2xl sm:text-3xl font-bold text-primary mb-2">
                  {tour.price.toLocaleString()} AMD
                </p>
                <p className="text-muted-foreground text-sm sm:text-base">{t("perPerson")}</p>
              </div>
              <BookingForm tourId={tour.id} price={tour.price} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

