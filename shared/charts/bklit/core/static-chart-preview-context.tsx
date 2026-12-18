// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"use client"

import { createContext, type ReactNode, useContext } from "react"

const StaticChartPreviewContext = createContext(false)

export function StaticChartPreviewProvider({
  children,
}: {
  children: ReactNode
}) {
  return (
    <StaticChartPreviewContext.Provider value={true}>
      {children}
    </StaticChartPreviewContext.Provider>
  )
}

export function useStaticChartPreview() {
  return useContext(StaticChartPreviewContext)
}
