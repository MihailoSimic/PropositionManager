import { useNavigate } from "react-router-dom"
import { Button, Avatar, Title } from "@ui5/webcomponents-react"

export default function PageNotFound(): JSX.Element {
  const navigate = useNavigate()

  return (
    <div
      style={{
        height: "100%",
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 840,
          width: "100%",
          background: "#fff",
          borderRadius: 12,
          padding: "48px 32px",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
          display: "flex",
          gap: 24,
          alignItems: "center",
        }}
      >
        <Avatar
          initials="404"
          style={{
            width: 110,
            height: 110,
            fontSize: 44,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, rgba(55,96,182,1) 0%, rgba(31,59,138,1) 100%)",
            boxShadow: "0 6px 18px rgba(31,59,138,0.12)",
          }}
        />

        <div style={{ flex: 1 }}>
          <Title level="H2" style={{ margin: 0, color: "#102a43" }}>
            Page Not Found
          </Title>

          <p style={{ marginTop: 12, marginBottom: 20, color: "#334e68", lineHeight: 1.5 }}>
            The page you are looking for does not exist or has been moved. Please check the URL or return to
            the home page.
          </p>

          <div style={{ display: "flex", gap: 12 }}>
            <Button design="Emphasized" onClick={() => navigate("/")}>
              Home
            </Button>
            <Button design="Transparent" onClick={() => navigate("/propositions")}>
              List
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}