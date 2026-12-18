// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { getAutomationsData } from "../api/automations"
import { AutomationsView } from "./automations-view"

export async function AutomationsSection() {
  const data = await getAutomationsData()

  return <AutomationsView initialData={data} />
}
