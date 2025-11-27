import { useState } from "react"
import "@ui5/webcomponents-icons/dist/AllIcons.js"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import { MessageStrip, Button, Title } from "@ui5/webcomponents-react"
import { createProposition } from "api/api"
import { pageWrapperStyle, pageContainerStyle, pageTitleStyle } from "styles/styles"
import PropositionForm from "components/propositionForm/PropositionForm"

type PlanInput = {
  tempId?: string;
  name: string;
  basePremium: number;
}

export default function PropositionCreate(): JSX.Element {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [formState, setFormState] = useState({
    name: "",
    lineOfBusiness: "TRAVEL",
    status: "DRAFT",
    description: "",
  })

  const [plans, setPlans] = useState<PlanInput[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const createMutation = useMutation({
    mutationFn: createProposition,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["propositions"] })
      navigate(`/propositions/${data.id}`, { 
        state: { showSuccessMessage: true } 
      })
    },
    onError: (error: any) => {
      setErrorMessage(error?.message || "Failed to create proposition")
    },
  })


  const handleSubmit = () => {
    if (!formState.name.trim()) {
      setErrorMessage("Proposition name is required")
      return
    }

    if (plans.length === 0) {
      setErrorMessage("A proposition must have at least one plan")
      return
    }

    const payload = {
      ...formState,
      plans: plans.map((p) => ({ name: p.name, basePremium: p.basePremium })),
    }

    createMutation.mutate(payload)
  }

  return (
    <div style={{ ...pageWrapperStyle, marginBottom: 32 }}>
      <div style={pageContainerStyle}>
        {errorMessage && (
          <MessageStrip design="Negative" onClose={() => setErrorMessage(null)} style={{ marginBottom: 16 }}>
            {errorMessage}
          </MessageStrip>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
          <Title level="H2" style={pageTitleStyle}>
            Create New Proposition
          </Title>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Button design="Emphasized" icon="save" onClick={handleSubmit} disabled={createMutation.isPending}>
              {createMutation.isPending ? "Creating..." : "Create"}
            </Button>
            <Button design="Transparent" icon="decline" onClick={() => navigate("/propositions")}>
              Cancel
            </Button>
          </div>
        </div>

        <PropositionForm
          title="Proposition Details"
          formState={formState}
          setFormState={setFormState}
          plans={plans}
          setPlans={setPlans}
          editMode={true}
        />
      </div>
    </div>
  )
}