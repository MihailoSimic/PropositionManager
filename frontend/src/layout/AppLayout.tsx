import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import { Button } from "@ui5/webcomponents-react"
import {
  headerButtonStyle,
  mainStyle,
  appRootStyle,
  appHeaderStyle,
  brandStyle,
  logoStyle,
  logoTextStyle,
  brandTextStyle,
  appHeaderTitleStyle,
  appHeaderSubtitleStyle,
  headerButtonsContainerStyle,
} from "styles/styles"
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
    <div style={appRootStyle}>
      <header style={appHeaderStyle}>
        <div style={brandStyle} onClick={() => navigate("/")}>
          <div aria-hidden style={logoStyle}>
            <span style={logoTextStyle}>FP</span>
          </div>

          <div style={brandTextStyle}>
            <span style={appHeaderTitleStyle}>FinPro — Engagement Hub</span>
            <small style={appHeaderSubtitleStyle}>Propositions & Plans</small>
          </div>
        </div>

        <div style={headerButtonsContainerStyle}>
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