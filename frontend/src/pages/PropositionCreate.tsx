import { useState } from "react"
import "@ui5/webcomponents-icons/dist/AllIcons.js"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import {
  MessageStrip,
  Button,
  Form,
  FormItem,
  Input,
  TextArea,
  Title,
  Label,
  Select,
  Option,
  AnalyticalTable,
  Dialog,
  Bar,
} from "@ui5/webcomponents-react"
import { createProposition } from "api/api"

type PlanInput = {
  tempId: string;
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
  const [planDialogOpen, setPlanDialogOpen] = useState(false)
  const [newPlan, setNewPlan] = useState({ name: "", basePremium: 0 })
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
      setTimeout(() => setErrorMessage(null), 3000)
    },
  })

  const handleAddPlan = () => {
    if (!newPlan.name || newPlan.basePremium <= 0) {
      alert("Please provide a valid plan name and premium")
      return
    }
    setPlans([...plans, { ...newPlan, tempId: `temp-${Date.now()}` }])
    setNewPlan({ name: "", basePremium: 0 })
    setPlanDialogOpen(false)
  }

  const handleRemovePlan = (tempId: string) => {
    setPlans(plans.filter((p) => p.tempId !== tempId))
  }

  const handleSubmit = () => {
    if (!formState.name.trim()) {
      setErrorMessage("Proposition name is required")
      setTimeout(() => setErrorMessage(null), 3000)
      return
    }

    const payload = {
      ...formState,
      plans: plans.map((p) => ({ name: p.name, basePremium: p.basePremium })),
    }

    createMutation.mutate(payload)
  }

  const readSelectValue = (e: any) =>
    e?.target?.value ?? e?.detail?.selectedOption?.value ?? e?.detail?.selected?.value ?? ""

  const plansData = plans.map((p) => ({
    tempId: p.tempId,
    name: p.name,
    basePremium: `$${p.basePremium.toFixed(2)}`,
  }))

  return (
    <div
      style={{
        minHeight: "100%",
        display: "flex",
        justifyContent: "center",
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          background: "linear-gradient(180deg, rgba(243,250,255,0.6), rgba(245,250,255,0.95))",
          borderRadius: 12,
          boxShadow: "0 10px 30px rgba(31,59,138,0.08)",
          padding: 20,
          border: "1px solid rgba(31,59,138,0.08)",
        }}
      >
        {errorMessage && (
          <MessageStrip design="Negative" hideCloseButton style={{ marginBottom: 16 }}>
            {errorMessage}
          </MessageStrip>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
          <Title level="H2" style={{ margin: 0, color: "#0f2a57" }}>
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

        <div style={{ display: "flex", gap: 20, marginTop: 8, flexDirection: "row", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 300, maxWidth: "100%" }}>
            <Form style={{ background: "transparent" }}>
              <Title level="H4" style={{ marginBottom: 8, color: "#0f2a57" }}>
                Proposition Details
              </Title>

              <FormItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 2 }}>
                    Name *
                  </Label>
                  <Input
                    value={formState.name}
                    style={{ width: "100%", boxSizing: "border-box" }}
                    onInput={(e: any) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Enter proposition name"
                  />
                </div>
              </FormItem>

              <FormItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 2 }}>
                    Line of Business
                  </Label>
                  <Select
                    value={formState.lineOfBusiness}
                    onChange={(e: any) => setFormState((s) => ({ ...s, lineOfBusiness: readSelectValue(e) }))}
                    style={{ width: "100%", boxSizing: "border-box" }}
                  >
                    <Option value="TRAVEL">TRAVEL</Option>
                    <Option value="AUTO">AUTO</Option>
                    <Option value="HOME">HOME</Option>
                    <Option value="GADGET">GADGET</Option>
                    <Option value="HEALTH">HEALTH</Option>
                  </Select>
                </div>
              </FormItem>

              <FormItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 2 }}>
                    Status
                  </Label>
                  <Select
                    value={formState.status}
                    onChange={(e: any) => setFormState((s) => ({ ...s, status: readSelectValue(e) }))}
                    style={{ width: "100%", boxSizing: "border-box" }}
                  >
                    <Option value="ACTIVE">ACTIVE</Option>
                    <Option value="INACTIVE">INACTIVE</Option>
                    <Option value="DRAFT">DRAFT</Option>
                  </Select>
                </div>
              </FormItem>

              <FormItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 2 }}>
                    Description
                  </Label>
                  <TextArea
                    value={formState.description}
                    style={{ width: "100%", boxSizing: "border-box" }}
                    onInput={(e: any) => setFormState((s) => ({ ...s, description: e.target.value }))}
                    rows={4}
                    placeholder="Enter description"
                  />
                </div>
              </FormItem>
            </Form>
          </div>

          <div style={{ flex: 1, minWidth: 300, maxWidth: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <Title level="H4" style={{ marginTop: 6, color: "#0f2a57" }}>Plans</Title>
              <Button design="Transparent" icon="add" onClick={() => setPlanDialogOpen(true)}>
                Add Plan
              </Button>
            </div>
            <div
              style={{
                marginTop: 8,
                background: "#fff",
                borderRadius: 8,
                padding: 8,
                boxShadow: "0 4px 12px rgba(31,59,138,0.04)",
                border: "1px solid rgba(31,59,138,0.06)",
                overflow: "auto",
                maxWidth: "100%",
              }}
            >
              {plans.length > 0 ? (
                <AnalyticalTable
                  data={plansData}
                  columns={[
                    { Header: "Name", accessor: "name", minWidth: 150 },
                    { Header: "Base Premium", accessor: "basePremium", minWidth: 100 },
                    {
                      Header: "Actions",
                      accessor: "actions",
                      minWidth: 80,
                      Cell: (row: any) => (
                        <Button
                          design="Transparent"
                          icon="delete"
                          onClick={() => handleRemovePlan(row.row.original.tempId)}
                        />
                      ),
                    },
                  ]}
                  visibleRows={plansData.length || 1}
                  minRows={plansData.length || 1}
                  visibleRowCountMode="Fixed"
                  alternateRowColor
                  style={{ width: "100%" }}
                />
              ) : (
                <div style={{ padding: 16, textAlign: "center", color: "#667085" }}>
                  No plans added yet. Click "Add Plan" to create one.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={planDialogOpen}
        headerText="Add New Plan"
        footer={
          <Bar
            endContent={
              <>
                <Button design="Transparent" onClick={() => setPlanDialogOpen(false)}>
                  Cancel
                </Button>
                <Button design="Emphasized" onClick={handleAddPlan}>
                  Add
                </Button>
              </>
            }
          />
        }
      >
        <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 4 }}>Plan Name</Label>
            <Input
              value={newPlan.name}
              onInput={(e: any) => setNewPlan((s) => ({ ...s, name: e.target.value }))}
              placeholder="e.g. Basic Plan"
              style={{ width: "100%" }}
            />
          </div>
          <div>
            <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 4 }}>Base Premium ($)</Label>
            <Input
              value={newPlan.basePremium.toString()}
              type="Number"
              onInput={(e: any) => setNewPlan((s) => ({ ...s, basePremium: parseFloat(e.target.value) || 0 }))}
              placeholder="0.00"
              style={{ width: "100%" }}
            />
          </div>
        </div>
      </Dialog>
    </div>
  )
}