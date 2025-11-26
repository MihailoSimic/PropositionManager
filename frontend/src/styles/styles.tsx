import { CSSProperties } from "react"

export const headerButtonStyle: CSSProperties & Record<string, any> = {
  color: "#fff",
  fontFamily: "Inter, Roboto, 'Helvetica Neue', Arial, sans-serif",
  fontWeight: 600,
  background: "transparent",
  ["--sapContent_IconColor"]: "#fff",
}

export const mainStyle: CSSProperties & Record<string, any> = {
  flex: 1,
  padding: 24,
  boxSizing: "border-box",
  background: "linear-gradient(135deg, #d9eefc 0%, #f3fbff 100%)",
  backgroundBlendMode: "normal",
  minHeight: "calc(100vh - 72px)",
}

export const tableStyle: CSSProperties & Record<string, any> = {
  width: "100%",
  borderRadius: 12,
  overflow: "hidden",
  boxShadow: "0 4px 16px rgba(31,59,138,0.12)",
  border: "1px solid rgba(31,59,138,0.15)",
  ["--sapTableHeaderBackground"]: "linear-gradient(90deg, #0A3D62, #1F3B8A)",
  ["--sapTableHeaderColor"]: "#ECF0F1",
  ["--sapTableRowHoverBackground"]: "rgba(55,96,182,0.12)",
  ["--sapTableRowBackgroundAlt"]: "rgba(55,96,182,0.05)",
  ["--sapTableCellColor"]: "#0A3D62",
}

export const pageWrapperStyle: CSSProperties = {
  minHeight: "100%",
  display: "flex",
  justifyContent: "center",
  padding: 24,
  boxSizing: "border-box",
}

export const pageContainerStyle: CSSProperties = {
  width: "100%",
  maxWidth: 1400,
  background: "linear-gradient(180deg, rgba(243,250,255,0.6), rgba(245,250,255,0.95))",
  borderRadius: 12,
  boxShadow: "0 10px 30px rgba(31,59,138,0.08)",
  padding: 32,
  border: "1px solid rgba(31,59,138,0.08)",
}

export const pageTitleStyle: CSSProperties = {
  margin: "0 0 20px 0",
  fontSize: "2rem",
  fontWeight: 600,
  color: "#0f2a57",
  letterSpacing: "-0.01em",
}

export const formFieldContainerStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
}

export const formLabelStyle: CSSProperties = {
  fontSize: "0.75rem",
  color: "#667085",
  marginBottom: 2,
}

export const notFoundWrapperStyle: CSSProperties = {
  height: "100%",
  minHeight: "60vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  boxSizing: "border-box",
}

export const notFoundContainerStyle: CSSProperties = {
  maxWidth: 840,
  width: "100%",
  background: "#fff",
  borderRadius: 12,
  padding: "48px 32px",
  boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
  display: "flex",
  gap: 24,
  alignItems: "center",
}

export const notFoundAvatarStyle: CSSProperties = {
  width: 110,
  height: 110,
  fontSize: 44,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, rgba(55,96,182,1) 0%, rgba(31,59,138,1) 100%)",
  boxShadow: "0 6px 18px rgba(31,59,138,0.12)",
}

export const notFoundContentStyle: CSSProperties = {
  flex: 1,
}

export const notFoundTitleStyle: CSSProperties = {
  margin: 0,
  color: "#102a43",
}

export const notFoundTextStyle: CSSProperties = {
  marginTop: 12,
  marginBottom: 20,
  color: "#334e68",
  lineHeight: 1.5,
}

export const notFoundButtonContainerStyle: CSSProperties = {
  display: "flex",
  gap: 12,
}