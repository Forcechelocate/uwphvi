// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"use client"

import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

export function PathSwitch({
  routes,
  fallback,
}: {
  routes: Record<string, ReactNode>
  fallback: ReactNode
}) {
  const pathname = usePathname()
  const match = Object.keys(routes).find((path) => pathname.startsWith(path))

  return match ? routes[match] : fallback
}
