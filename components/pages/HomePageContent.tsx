"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

interface HomePageContentProps {
  tours: any[]
  banners: any[]
}

export default function HomePageContent({ tours, banners }: HomePageContentProps) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col">
      {/* Hero Banners */}
      {banners.length > 0 && (
        <section className="relative h-[400px] sm:h-[500px] w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
          <div className="relative container h-full flex items-center justify-center text-center text-white px-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                {banners[0].title || t("discoverArmenia")}
              </h1>
              <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 px-4">
                {banners[0].description || t("exploreHistory")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <Link href="/tours" className="w-full sm:w-auto">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    {t("exploreTours")}
                  </Button>
                </Link>
                <Link href="/transfers" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="bg-white/10 w-full sm:w-auto">
                    {t("bookTransfer")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Tours */}
      <section className="container py-8 sm:py-12 md:py-16 px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">{t("featuredTours")}</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            {t("discoverBest")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {tour.description}
                </p>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-primary">
                      {tour.price.toLocaleString()} AMD
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {tour.duration} {t("days")}
                    </p>
                  </div>
                  <Link href={`/tours/${tour.slug}`} className="w-full sm:w-auto">
                    <Button className="w-full sm:w-auto">{t("viewDetails")}</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/tours">
            <Button variant="outline" size="lg">
              {t("viewAllTours")}
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/10 py-8 sm:py-12 md:py-16">
        <div className="container text-center px-4">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">{t("readyToExplore")}</h2>
          <p className="text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base">
            {t("bookTourTransfer")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/tours" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">{t("browseTours")}</Button>
            </Link>
            <Link href="/transfers" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                {t("bookTransfer")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}



