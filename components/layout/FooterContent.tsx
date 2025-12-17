"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export default function FooterContent() {
  const { t } = useLanguage()

  return (
    <footer className="border-t bg-background">
      <div className="container py-8 sm:py-12 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">BOOKIT</h3>
            <p className="text-sm text-muted-foreground">
              {t("yourTrustedPartner")}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("services")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/tours" className="hover:text-primary">
                  {t("tours")}
                </Link>
              </li>
              <li>
                <Link href="/transfers" className="hover:text-primary">
                  {t("transfers")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("company")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary">
                  {t("aboutUs")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t("contact")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{t("yerevanArmenia")}</li>
              <li>+374 XX XXX XXX</li>
              <li>info@bookit.am</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t text-center text-xs sm:text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BOOKIT. {t("allRightsReserved")}</p>
        </div>
      </div>
    </footer>
  )
}



