"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

export default function AboutPageContent() {
  const { t } = useLanguage()

  return (
    <div className="container py-8 sm:py-12 md:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center">{t("aboutBookit")}</h1>

        <div className="prose prose-lg max-w-none mb-8 sm:mb-12">
          <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6">
            {t("welcomeBookit")}
          </p>

          <h2 className="text-xl sm:text-2xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-4">
            {t("ourMission")}
          </h2>
          <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
            {t("missionText")}
          </p>

          <h2 className="text-xl sm:text-2xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-4">{t("whyChooseUs")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {t("expertGuides")}
                </h3>
                <p className="text-muted-foreground">
                  {t("expertGuidesText")}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {t("reliableTransfers")}
                </h3>
                <p className="text-muted-foreground">
                  {t("reliableTransfersText")}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {t("customizableTours")}
                </h3>
                <p className="text-muted-foreground">
                  {t("customizableToursText")}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {t("support247")}
                </h3>
                <p className="text-muted-foreground">
                  {t("support247Text")}
                </p>
              </CardContent>
            </Card>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-4">
            {t("aboutArmenia")}
          </h2>
          <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
            {t("armeniaText")}
          </p>

          <p className="text-muted-foreground text-sm sm:text-base">
            {t("armeniaText2")}
          </p>
        </div>
      </div>
    </div>
  )
}



