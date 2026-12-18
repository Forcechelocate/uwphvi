// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import "server-only"

import { request } from "@/shared/api/request"
import { MOCK_ACCOUNT_NAMES } from "../mocks/accounts"

const accountNames = [...MOCK_ACCOUNT_NAMES]

export const getAccountNames = () => request([...accountNames])

export const saveAccountName = (name: string) => {
  accountNames.push(name)
}
