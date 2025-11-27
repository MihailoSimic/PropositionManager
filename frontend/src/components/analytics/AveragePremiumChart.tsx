import { useQuery } from "@tanstack/react-query"
import { BusyIndicator, MessageStrip } from "@ui5/webcomponents-react"
import { AveragePremiumData, fetchAveragePremiumByStatus } from "api/api"
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts"

type Props = {
    status?: string | undefined
}

export default function AveragePremiumChart({ status }: Props) {
    const { data, isLoading, isError } = useQuery<AveragePremiumData[], Error>({
        queryKey: ["averagePremium", status],
        queryFn: () => fetchAveragePremiumByStatus(status),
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
                Failed to load average premium data
            </MessageStrip>
        )
    }

    const barChartData = Array.isArray(data) ? data.map((item) => ({ status: item.status, premium: item.avgPremium || 0 })) : []

    if (barChartData.length === 0) {
        return <div style={{ padding: 60, textAlign: "center", color: "#667085" }}>No data available</div>
    }

    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="status" tick={{ fill: "#486582", fontSize: 12 }} axisLine={{ stroke: "#ccc" }} />
                <YAxis tick={{ fill: "#486582", fontSize: 12 }} axisLine={{ stroke: "#ccc" }} label={{ value: "Premium ($)", angle: -90, position: "insideLeft", fill: "#486582" }} />
                <Tooltip
                    contentStyle={{ background: "#fff", border: "1px solid #ccc", borderRadius: 8, fontSize: 14 }}
                    formatter={(value: number) => [`$${value.toFixed(2)}`, "Avg Premium"]}
                />
                <Legend wrapperStyle={{ fontSize: 14, color: "#486582" }} />
                <Bar dataKey="premium" fill="#3760b6" radius={[8, 8, 0, 0]} name="Average Premium" />
            </BarChart>
        </ResponsiveContainer>
    )
}
