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
  avgPremium: number
}

export type DailyCountData = {
  date: string
  count: number
}

export type PagedPropositions = {
  content: Proposition[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export type PropositionSearchParams = {
  search_by?: string
  search_value?: string
  status?: string
  lineOfBusiness?: string
  page?: number
  size?: number
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

const BASE = "http://localhost:8080"

export const fetchPropositions = async (): Promise<Proposition[]> => {
  const res = await fetch(`${BASE}/propositions`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP ${res.status}`)
  }
  return res.json()
}

export const searchPropositions = async (params: PropositionSearchParams): Promise<PagedPropositions> => {
  const searchParams = new URLSearchParams()
  
  if (params.search_by) searchParams.append('search_by', params.search_by)
  if (params.search_value) searchParams.append('search_value', params.search_value)
  if (params.status) searchParams.append('status', params.status)
  if (params.lineOfBusiness) searchParams.append('lineOfBusiness', params.lineOfBusiness)
  if (params.page !== undefined) searchParams.append('page', params.page.toString())
  if (params.size !== undefined) searchParams.append('size', params.size.toString())
  if (params.sortBy) searchParams.append('sortBy', params.sortBy)
  if (params.sortDirection) searchParams.append('sortDirection', params.sortDirection)
  
  const res = await fetch(`${BASE}/propositions/search?${searchParams.toString()}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP ${res.status}`)
  }
  return res.json()
}

export const fetchPropositionById = async (id: string): Promise<Proposition> => {
  const res = await fetch(`${BASE}/propositions/${id}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP ${res.status}`)
  }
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
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `Failed to update proposition, HTTP ${res.status}`)
  }
  return res.json();
};

export const deleteProposition = async (id: string): Promise<void> => {
  const res = await fetch(`${BASE}/propositions/${id}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `Failed to delete proposition, HTTP ${res.status}`)
  }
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
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `Failed to create proposition, HTTP ${res.status}`)
  }
  return res.json()
}

export const fetchAveragePremiumByStatus = async (status?: string): Promise<AveragePremiumData[]> => {
  const params = new URLSearchParams()
  if (status) params.append('status', status)
  const url = `${BASE}/api/analytics/average-premium-by-status${params.toString() ? `?${params.toString()}` : ''}`
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `Failed to fetch average premium data, HTTP ${res.status}`)
  }
  return res.json()
}
export const fetchDailyCreatedCount = async (startDate?: string, endDate?: string): Promise<DailyCountData[]> => {
  const params = new URLSearchParams()
  if (startDate) params.append('startDate', startDate)
  if (endDate) params.append('endDate', endDate)
  const url = `${BASE}/api/analytics/daily-created-propositions${params.toString() ? `?${params.toString()}` : ''}`
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.message || `Failed to fetch daily created data, HTTP ${res.status}`)
  }
  return res.json()
}