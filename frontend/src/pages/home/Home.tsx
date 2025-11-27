import "@ui5/webcomponents-icons/dist/AllIcons.js"
import "@ui5/webcomponents/dist/DatePicker.js"
import { Title, Select, Option, Button, DatePicker } from "@ui5/webcomponents-react"
import { pageWrapperStyle, pageContainerStyle, pageTitleStyle } from "styles/styles"
import AveragePremiumChart from "../../components/analytics/AveragePremiumChart"
import DailyCreatedChart from "../../components/analytics/DailyCreatedChart"
import { useState } from "react"

export default function Home() {

  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined)
  const [startDate, setStartDate] = useState<string | undefined>(undefined)
  const [endDate, setEndDate] = useState<string | undefined>(undefined)
  
  const [appliedStatus, setAppliedStatus] = useState<string | undefined>(undefined)
  const [appliedStartDate, setAppliedStartDate] = useState<string | undefined>(undefined)
  const [appliedEndDate, setAppliedEndDate] = useState<string | undefined>(undefined)

  const applyPremium = () => setAppliedStatus(statusFilter)
  const applyDaily = () => {
    const parseToIso = (s?: string | null) => {
      if (!s) return undefined
      let str = String(s).trim()
      str = str.replace(/\.+$/g, '').trim()
      if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str
      const dmy = str.match(/^(\d{1,2})\D+(\d{1,2})\D+(\d{4})$/)
      if (dmy) {
        const d = dmy[1].padStart(2, '0')
        const m = dmy[2].padStart(2, '0')
        const y = dmy[3]
        return `${y}-${m}-${d}`
      }
      const ymd = str.match(/^(\d{4})\D+(\d{1,2})\D+(\d{1,2})$/)
      if (ymd) {
        const y = ymd[1]
        const m = ymd[2].padStart(2, '0')
        const d = ymd[3].padStart(2, '0')
        return `${y}-${m}-${d}`
      }
      const parsed = new Date(str)
      if (!isNaN(parsed.getTime())) {
        return parsed.toISOString().slice(0, 10)
      }
      return undefined
    }

    const ps = parseToIso(startDate ?? undefined)
    const pe = parseToIso(endDate ?? undefined)
      setAppliedStartDate(ps ?? (startDate ?? undefined))
      setAppliedEndDate(pe ?? (endDate ?? undefined))
  }

  return (
    <div style={pageWrapperStyle}>
      <div style={pageContainerStyle}>
        <Title style={pageTitleStyle}>Home Page - Analytics</Title>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
          gap: 24,
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(31,59,138,0.08)",
          }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <Title level="H4" style={{ marginBottom: 0, color: "#0f2a57" }}>Average Premium by Status</Title>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Select value={statusFilter ?? ""} onChange={(e: any) => setStatusFilter(e?.detail?.selectedOption?.value ?? undefined)} style={{ minWidth: 160 }}>
                  <Option value="">All statuses</Option>
                  <Option value="ACTIVE">ACTIVE</Option>
                  <Option value="INACTIVE">INACTIVE</Option>
                  <Option value="DRAFT">DRAFT</Option>
                </Select>
                <Button design="Emphasized" onClick={applyPremium}>Apply</Button>
                <Button
                  design="Transparent"
                  onClick={() => { 
                    setStatusFilter(undefined)
                    setAppliedStatus(undefined)
                  }}>
                    Clear
                </Button>
              </div>
            </div>

            <AveragePremiumChart status={appliedStatus} />
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(31,59,138,0.08)",
          }}
        >
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Title level="H4" style={{ marginBottom: 0, color: "#0f2a57" }}>Propositions Created Per Day</Title>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Button design="Emphasized" onClick={applyDaily}>Apply</Button>
                <Button
                  design="Transparent"
                  onClick={() => {
                    setStartDate(undefined)
                    setEndDate(undefined)
                    setAppliedStartDate(undefined)
                    setAppliedEndDate(undefined)
                  }}
                >
                  Clear
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
              <DatePicker
                value={startDate ?? ""}
                onChange={(e: any) => setStartDate(e?.detail?.value || undefined)}
                placeholder="Start date"
                style={{ minWidth: 140 }}
              />
              <span style={{ color: "#888" }}>—</span>
              <DatePicker
                value={endDate ?? ""}
                onChange={(e: any) => setEndDate(e?.detail?.value || undefined)}
                placeholder="End date"
                style={{ minWidth: 140 }}
              />
            </div>
          </div>

          <DailyCreatedChart startDate={appliedStartDate} endDate={appliedEndDate} />
        </div>
      </div>
      </div>
    </div>
  )
}