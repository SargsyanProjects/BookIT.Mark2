"use client"

import { useLanguage } from "@/lib/language-context"
import { ReactNode } from "react"

interface TranslatedContentProps {
  children: (t: (key: string) => string) => ReactNode
}

export default function TranslatedContent({ children }: TranslatedContentProps) {
  const { t } = useLanguage()
  return <>{children(t)}</>
}



