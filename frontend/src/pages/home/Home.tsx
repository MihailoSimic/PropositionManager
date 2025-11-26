import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BusyIndicator, MessageStrip, Title } from "@ui5/webcomponents-react";
import "@ui5/webcomponents-icons/dist/AllIcons.js";
import { fetchAveragePremiumByStatus, fetchDailyCreatedCount } from "api/api";
import { pageWrapperStyle, pageContainerStyle, pageTitleStyle } from "styles/styles";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [showError, setShowError] = useState(true);

  const { data: premiumData, isLoading: loadingPremium, isError: errorPremium } = useQuery({
    queryKey: ["averagePremium"],
    queryFn: fetchAveragePremiumByStatus,
  });

  const { data: dailyData, isLoading: loadingDaily, isError: errorDaily } = useQuery({
    queryKey: ["dailyCreated"],
    queryFn: fetchDailyCreatedCount,
  });

  if (loadingPremium || loadingDaily) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
        <BusyIndicator active />
      </div>
    );
  }

  const hasError = errorPremium || errorDaily;

  const barChartData = (premiumData || []).map((item) => ({
    status: item.status,
    premium: item.avgPremium || 0,
  }));

  const lineChartData = (dailyData || []).map((item) => {
  const [y, m, d] = item.date;
  const dateStr = new Date(Number(y), Number(m) - 1, Number(d)).toISOString().slice(0, 10);
  
  return {
    date: dateStr,
    count: item.count,
  };
});

  return (
    <div style={pageWrapperStyle}>
      <div style={pageContainerStyle}>
        {hasError && showError && (
          <MessageStrip 
            design="Negative" 
            onClose={() => setShowError(false)}
            style={{ marginBottom: 16 }}
          >
            Failed to load analytics data
          </MessageStrip>
        )}

        <Title style={pageTitleStyle}>
          Home Page - Analytics
        </Title>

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
          <Title level="H4" style={{ marginBottom: 16, color: "#0f2a57" }}>
            Average Premium by Status
          </Title>
          {barChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis
                  dataKey="status"
                  tick={{ fill: "#486582", fontSize: 12 }}
                  axisLine={{ stroke: "#ccc" }}
                />
                <YAxis
                  tick={{ fill: "#486582", fontSize: 12 }}
                  axisLine={{ stroke: "#ccc" }}
                  label={{ value: "Premium ($)", angle: -90, position: "insideLeft", fill: "#486582" }}
                />
                <Tooltip
                  contentStyle={{
                    background: "#fff",
                    border: "1px solid #ccc",
                    borderRadius: 8,
                    fontSize: 14,
                  }}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, "Avg Premium"]}
                />
                <Legend wrapperStyle={{ fontSize: 14, color: "#486582" }} />
                <Bar
                  dataKey="premium"
                  fill="#3760b6"
                  radius={[8, 8, 0, 0]}
                  name="Average Premium"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ padding: 60, textAlign: "center", color: "#667085" }}>
              No data available
            </div>
          )}
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            padding: 24,
            boxShadow: "0 4px 12px rgba(31,59,138,0.08)",
          }}
        >
          <Title level="H4" style={{ marginBottom: 16, color: "#0f2a57" }}>
            Propositions Created Per Day
          </Title>
          {lineChartData.length > 0 ? (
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
                  contentStyle={{
                    background: "#fff",
                    border: "1px solid #ccc",
                    borderRadius: 8,
                    fontSize: 14,
                  }}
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
          ) : (
            <div style={{ padding: 60, textAlign: "center", color: "#667085" }}>
              No data available
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}