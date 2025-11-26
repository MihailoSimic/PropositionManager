import { useNavigate } from "react-router-dom"
import { Button, Avatar, Title } from "@ui5/webcomponents-react"
import {
  notFoundWrapperStyle,
  notFoundContainerStyle,
  notFoundAvatarStyle,
  notFoundContentStyle,
  notFoundTitleStyle,
  notFoundTextStyle,
  notFoundButtonContainerStyle,
} from "styles/styles"

export default function PageNotFound(): JSX.Element {
  const navigate = useNavigate()

  return (
    <div style={notFoundWrapperStyle}>
      <div style={notFoundContainerStyle}>
        <Avatar initials="404" style={notFoundAvatarStyle} />

        <div style={notFoundContentStyle}>
          <Title level="H2" style={notFoundTitleStyle}>
            Page Not Found
          </Title>

          <p style={notFoundTextStyle}>
            The page you are looking for does not exist or has been moved. Please check the URL or return to
            the home page.
          </p>

          <div style={notFoundButtonContainerStyle}>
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