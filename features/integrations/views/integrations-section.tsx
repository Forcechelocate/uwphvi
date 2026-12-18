// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getIntegrationsData } from "../api/integrations"
import { IntegrationsView } from "./integrations-view"

export async function IntegrationsSection() {
  const data = await getIntegrationsData()

  return <IntegrationsView initialData={data} />
}
