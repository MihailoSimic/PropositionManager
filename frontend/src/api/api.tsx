export type Plan = {
  id: number
  name: string
  basePremium: number
}

export type PlanInput = {
  name: string
  basePremium: number
}

export type Proposition = {
  id: number
  name: string
  lineOfBusiness: string
  status: string
  description?: string
  createdAt?: any
  plans?: Plan[]
}

export type PropositionInput = {
  name: string
  lineOfBusiness: string
  status: string
  description?: string
  plans?: PlanInput[]
}

export type AveragePremiumData = {
  status: string
  averagePremium: number
}

export type DailyCountData = {
  createdDate: string
  count: number
}

const BASE = "http://localhost:8080"

export const fetchPropositions = async (): Promise<Proposition[]> => {
  const res = await fetch(`${BASE}/propositions`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export const fetchPropositionById = async (id: string): Promise<Proposition> => {
  const res = await fetch(`${BASE}/propositions/${id}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

export const updateProposition = async (
  id: string,
  payload: any
): Promise<Proposition> => {
  const res = await fetch(`${BASE}/propositions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to update proposition, HTTP ${res.status}`);
  return res.json();
};

export const deleteProposition = async (id: string): Promise<void> => {
  const res = await fetch(`${BASE}/propositions/${id}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Failed to delete proposition, HTTP ${res.status}`)
}

export const createProposition = async (
  payload: PropositionInput
): Promise<Proposition> => {
  const res = await fetch(`${BASE}/propositions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Failed to create proposition, HTTP ${res.status}`)
  return res.json()
}

export const fetchAveragePremiumByStatus = async (): Promise<AveragePremiumData[]> => {
  const res = await fetch(`${BASE}/api/analytics/average-premium-by-status`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Failed to fetch average premium data, HTTP ${res.status}`)
  return res.json()
}
export const fetchDailyCreatedCount = async (): Promise<DailyCountData[]> => {
  const res = await fetch(`${BASE}/api/analytics/daily-created-propositions`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Failed to fetch daily created data, HTTP ${res.status}`)
  return res.json()
}