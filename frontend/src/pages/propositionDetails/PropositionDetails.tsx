import { useEffect, useState } from "react"
import "@ui5/webcomponents-icons/dist/AllIcons.js"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import {
  BusyIndicator,
  MessageStrip,
  Button,
  Title,
  Avatar,
  Tag,
  
} from "@ui5/webcomponents-react"
import PropositionForm from "components/propositionForm/PropositionForm"
import { fetchPropositionById, Proposition, updateProposition } from "api/api"
import { pageWrapperStyle, pageContainerStyle } from "styles/styles"

export default function PropositionDetails(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["proposition", id],
    queryFn: () => fetchPropositionById(id!),
    enabled: !!id,
    refetchOnWindowFocus: false,
  });

  const [editMode, setEditMode] = useState(false)
  const [formState, setFormState] = useState<Partial<Proposition>>({})
  const [successMessage, setSuccessMessage] = useState(false)
  const [createdMessage, setCreatedMessage] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    if (location.state?.showSuccessMessage) {
      setCreatedMessage(true)
      window.history.replaceState({}, document.title)
    }
  }, [location])

  useEffect(() => {
    if (data) {
      setFormState({
        name: data.name,
        lineOfBusiness: data.lineOfBusiness,
        status: data.status,
        description: data.description,
        plans: data.plans,
      })
    }
  }, [data])

  const mapStatusToDesign = (status?: string) => {
    switch ((status || "").toUpperCase()) {
      case "ACTIVE":
        return "Positive";
      case "DRAFT":
        return "Neutral";
      case "INACTIVE":
        return "Negative";
      default:
        return "Neutral";
    }
  }

  const saveChanges = async () => {
    if (!id) return

    if (!formState.plans || formState.plans.length === 0) {
      setErrorMessage("A proposition must have at least one plan")
      return
    }

    try {
      setEditMode(false)

      const payload = {
        ...data,
        ...formState,
        plans: (formState.plans || []).map((p: any) => ({
          ...(p.id ? { id: p.id } : {}),
          name: p.name,
          basePremium: p.basePremium,
        }))
      }

      await updateProposition(id, payload);
      queryClient.invalidateQueries({ queryKey: ["proposition", id] })
      queryClient.invalidateQueries({ queryKey: ["propositions"] })

      setSuccessMessage(true)
    } catch (e: any) {
      setEditMode(true)
      setErrorMessage(e?.message || "Failed to save changes")
    }
  };

  if (isLoading) return <div style={{ padding: 24 }}><BusyIndicator active /></div>
  if (isError) return <MessageStrip design="Negative" hideCloseButton>Error: {String(error)}</MessageStrip>
  if (!data) return <MessageStrip design="Information" hideCloseButton>Proposition not found</MessageStrip>

  return (
    <div style={{ ...pageWrapperStyle }}>
      <div style={pageContainerStyle}>
        {createdMessage && (
          <MessageStrip
            design="Positive"
            onClose={() => setCreatedMessage(false)}
            style={{ marginBottom: 16 }}
          >
            Proposition created successfully!
          </MessageStrip>
        )}

        {successMessage && (
          <MessageStrip
            design="Positive"
            onClose={() => setSuccessMessage(false)}
            style={{ marginBottom: 16 }}
          >
            Changes saved successfully!
          </MessageStrip>
        )}

        {errorMessage && (
          <MessageStrip
            design="Negative"
            onClose={() => setErrorMessage(null)}
            style={{ marginBottom: 16 }}
          >
            {errorMessage}
          </MessageStrip>
        )}

        <div
          style={{
            marginBottom: 12,
            width: "100%",
            background: "rgba(0,255,0,0.03)",
            padding: 8,
          }}
        >
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, width: "100%" }}>
              <Avatar
                initials={(data.name || "P").slice(0, 2).toUpperCase()}
                style={{
                  width: 72,
                  height: 72,
                  fontSize: 22,
                  background: "linear-gradient(135deg,#3760b6 0%,#1f3b8a 100%)",
                  boxShadow: "0 8px 24px rgba(31,59,138,0.12)",
                }}
              />

              <div style={{ flex: 1, minWidth: 0 }}>
                <Title level="H2" style={{ margin: 0, color: "#0f2a57" }}>
                  {data.name}
                </Title>

                <div style={{ display: "flex", gap: 12, marginTop: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <Tag design={mapStatusToDesign(data.status)}>{data.status}</Tag>
                  <div style={{ color: "#486582" }}>{data.lineOfBusiness}</div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 4,
                alignItems: "center",
                position: "absolute",
                right: 16,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
              }}
            >
              {editMode ? (
                <>
                  <Button design="Emphasized" icon="save" onClick={saveChanges}>
                    Save
                  </Button>
                  <Button
                    design="Negative"
                    icon="decline"
                    onClick={() => {
                      setEditMode(false);
                      setFormState({ ...data });
                    }}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button design="Transparent" icon="edit" onClick={() => setEditMode(true)}>
                    Edit
                  </Button>
                  <Button design="Transparent" icon="navigation-left-arrow" onClick={() => navigate("/propositions")}>
                    Back
                  </Button>
                </>
              )}
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <PropositionForm
              title="Proposition"
              formState={formState}
              setFormState={setFormState}
              plans={formState.plans || []}
              setPlans={(plans: any[]) => setFormState((s) => ({ ...s, plans }))}
              editMode={editMode}
            />
          </div>
        </div>
      </div>
    </div>
  )
}