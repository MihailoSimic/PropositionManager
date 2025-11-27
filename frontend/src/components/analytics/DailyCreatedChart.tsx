import { useQuery } from "@tanstack/react-query"
import { BusyIndicator, MessageStrip } from "@ui5/webcomponents-react"
import { DailyCountData, fetchDailyCreatedCount } from "api/api"
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts"

type Props = {
    startDate?: string | undefined
    endDate?: string | undefined
}

function normalizeDate(raw: any) {
    if (Array.isArray(raw) && raw.length >= 3) {
        return `${raw[0]}-${String(raw[1]).padStart(2, "0")}-${String(raw[2]).padStart(2, "0")}`
    }
    return raw
}

export default function DailyCreatedChart({ startDate, endDate }: Props) {
    const { data, isLoading, isError } = useQuery<DailyCountData[], Error>({
        queryKey: ["dailyCreated", startDate, endDate],
        queryFn: () => fetchDailyCreatedCount(startDate, endDate),
    })

    if (isLoading) {
        return (
            <div style={{ minHeight: 350, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BusyIndicator active />
            </div>
        )
    }

    if (isError) {
        return (
            <MessageStrip design="Negative" style={{ marginBottom: 16 }}>
                Failed to load daily created data
            </MessageStrip>
        )
    }

    const lineChartData = Array.isArray(data)
        ? data.map((item) => ({ date: normalizeDate((item as any).date), count: item.count }))
        : []

    if (lineChartData.length === 0) {
        return <div style={{ padding: 60, textAlign: "center", color: "#667085" }}>No data available</div>
    }

    return (
        <ResponsiveContainer width="100%" height={350}>
            <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                    dataKey="date"
                    tick={{ fill: "#486582", fontSize: 11 }}
                    axisLine={{ stroke: "#ccc" }}
                    angle={-15}
                    textAnchor="end" 
                    height={60}
                />
                <YAxis 
                    tick={{ fill: "#486582", fontSize: 12 }}
                    axisLine={{ stroke: "#ccc" }}
                    label={{ value: "Count", angle: -90, position: "insideLeft", fill: "#486582" }}
                    allowDecimals={false}
                />
                <Tooltip 
                    contentStyle={{ background: "#fff", border: "1px solid #ccc", borderRadius: 8, fontSize: 14 }} 
                    formatter={(value: number) => [value, "Created"]} 
                />
                <Legend wrapperStyle={{ fontSize: 14, color: "#486582" }} />
                <Line 
                    type="monotone"
                    dataKey="count"
                    stroke="#1f3b8a"
                    strokeWidth={3}
                    dot={{ fill: "#3760b6", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Created Propositions"
                />
            </LineChart>
        </ResponsiveContainer>
    )
}
