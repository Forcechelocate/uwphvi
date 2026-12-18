// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from "next"
import { DashboardView } from "@/features/dashboard"

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Get an overview of your portfolio and the latest market movements.",
}

export default function Page() {
  return <DashboardView />
}
