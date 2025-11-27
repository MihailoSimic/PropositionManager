import { CSSProperties } from "react"

export const headerButtonStyle: CSSProperties & Record<string, any> = {
  color: "#fff",
  fontFamily: "Inter, Roboto, 'Helvetica Neue', Arial, sans-serif",
  fontWeight: 600,
  background: "transparent",
  ["--sapContent_IconColor"]: "#fff",
}

export const appRootStyle: CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
}

export const appHeaderStyle: CSSProperties & Record<string, any> = {
  position: "sticky",
  top: 0,
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  padding: "0.6rem 1rem",
  background: "linear-gradient(90deg,#1f3b8a 0%, #3760b6 100%)",
  boxShadow: "0 6px 18px rgba(19,41,75,0.18)",
}

export const brandStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  cursor: "pointer",
  minWidth: 0,
}

export const logoStyle: CSSProperties = {
  width: 44,
  height: 44,
  borderRadius: 10,
  background:
    "radial-gradient(circle at 30% 30%, #ffd166 0%, #f5a623 40%, #e76f51 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  flexShrink: 0,
}

export const logoTextStyle: CSSProperties = {
  fontWeight: 700,
  color: "#1b1f3a",
}

export const brandTextStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
}

export const appHeaderTitleStyle: CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: "#fff",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
  overflow: "hidden",
}

export const appHeaderSubtitleStyle: CSSProperties = {
  color: "rgba(255,255,255,0.75)",
  marginTop: 2,
}

export const headerButtonsContainerStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
}

export const mainStyle: CSSProperties & Record<string, any> = {
  flex: 1,
  padding: 24,
  boxSizing: "border-box",
  background: "linear-gradient(135deg, #d9eefc 0%, #f3fbff 100%)",
  backgroundBlendMode: "normal",
  minHeight: 0,
  overflow: 'auto',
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
  minHeight: "80vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
  padding: 24,
  boxSizing: "border-box",
  marginBottom: 48,
}

export const pageContainerStyle: CSSProperties = {
  width: "100%",
  maxWidth: 1400,
  background: "linear-gradient(180deg, rgba(243,250,255,0.6), rgba(245,250,255,0.95))",
  borderRadius: 12,
  boxShadow: "0 10px 30px rgba(31,59,138,0.08)",
  padding: 32,
  border: "1px solid rgba(31,59,138,0.08)",
  display: 'flex',
  flexDirection: 'column',
  height: 'auto',
  flex: 1,
  minHeight: 0,
  outline: '2px dashed rgba(0,0,255,0.35)',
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