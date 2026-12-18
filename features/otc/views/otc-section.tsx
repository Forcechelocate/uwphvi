// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getOtcDashboardData } from "../api/otc"
import { OtcView } from "./otc-view"

export async function OtcSection() {
  const data = await getOtcDashboardData()

  return <OtcView initialData={data} />
}
