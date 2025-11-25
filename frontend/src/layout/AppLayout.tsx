import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import { Button } from "@ui5/webcomponents-react"
import { headerButtonStyle, mainStyle } from "styles/styles"
export default function AppLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    const prev = document.body.style.margin
    document.body.style.margin = "0"
    return () => {
      document.body.style.margin = prev
    }
  }, []) 

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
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
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            cursor: "pointer",
            minWidth: 0,
          }}
          onClick={() => navigate("/")}
        >
          <div
            aria-hidden
            style={{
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
            }}
          >
            <span style={{ fontWeight: 700, color: "#1b1f3a" }}>FP</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#fff",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                overflow: "hidden",
              }}
            >
              FinPro — Engagement Hub
            </span>
            <small style={{ color: "rgba(255,255,255,0.75)", marginTop: 2 }}>
              Propositions & Plans
            </small>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Button
            design="Transparent"
            icon="add"
            onClick={() => navigate("/propositions/new")}
            style={headerButtonStyle}
          >
            Create Proposition
          </Button>

          <Button
            design="Transparent"
            icon="navigation-right-arrow"
            onClick={() => navigate("/propositions")}
            style={headerButtonStyle}
          >
            List
          </Button>
        </div>
      </header>

      <main
        style={mainStyle}
      >
        <Outlet />
      </main>
    </div>
  )
}