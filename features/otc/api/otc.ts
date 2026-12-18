// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import "server-only"

import { request } from "@/shared/api/request"
import { MOCK_OTC_DATA } from "../mocks/otc-data"

export const getOtcDashboardData = () => request(MOCK_OTC_DATA)
