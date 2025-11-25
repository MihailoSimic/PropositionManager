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