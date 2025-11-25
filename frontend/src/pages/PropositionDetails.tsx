import { useEffect, useState } from "react"
import "@ui5/webcomponents-icons/dist/AllIcons.js"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useParams, useNavigate } from "react-router-dom"
import {
  BusyIndicator,
  MessageStrip,
  Button,
  Form,
  FormItem,
  Input,
  TextArea,
  Title,
  Avatar,
  Tag,
  AnalyticalTable,
  FlexBox,
  FlexBoxDirection,
  Label,
  Select,
  Option,
} from "@ui5/webcomponents-react"
import { fetchPropositionById, Proposition, Plan, updateProposition } from "api/api"

export default function PropositionDetails(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["proposition", id],
    queryFn: () => fetchPropositionById(id!),
    enabled: !!id,
    refetchOnWindowFocus: false,
  })

  const [editMode, setEditMode] = useState(false)
  const [formState, setFormState] = useState<Partial<Proposition>>({})
  const [successMessage, setSuccessMessage] = useState(false)

  const mapStatusToDesign = (status?: string) => {
    switch ((status || "").toUpperCase()) {
      case "ACTIVE":
        return "Positive"
      case "DRAFT":
        return "Neutral"
      case "INACTIVE":
        return "Negative"
      default:
        return "Neutral"
    }
  }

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

  const saveChanges = async () => {
    if (!id) return
    try {
      setEditMode(false)
      await updateProposition(id, { ...data, ...formState })
      queryClient.invalidateQueries({ queryKey: ["proposition", id] })
      queryClient.invalidateQueries({ queryKey: ["propositions"] })
      
      setSuccessMessage(true)
      setTimeout(() => setSuccessMessage(false), 3000)
    } catch (e) {
      setEditMode(true)
      console.error(e)
      alert("Failed to save changes")
    }
  }

  if (isLoading) return <div style={{ padding: 24 }}><BusyIndicator active /></div>
  if (isError) return <MessageStrip design="Negative" hideCloseButton>Error: {String(error)}</MessageStrip>
  if (!data) return <MessageStrip design="Information" hideCloseButton>Proposition not found</MessageStrip>

  const plansData = (data.plans || []).map((p: Plan) => ({
    id: p.id,
    name: p.name,
    basePremium: `$${p.basePremium.toFixed(2)}`,
  }))

  const readSelectValue = (e: any) =>
    e?.target?.value ?? e?.detail?.selectedOption?.value ?? e?.detail?.selected?.value ?? ""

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
        {successMessage && (
          <MessageStrip 
            design="Positive" 
            hideCloseButton
            style={{ marginBottom: 16 }}
          >
            Changes saved successfully!
          </MessageStrip>
        )}
        
        <FlexBox
          direction={FlexBoxDirection.Row}
          style={{ alignItems: "center", gap: 16, marginBottom: 12 }}
        >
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
            <Title level="H2" style={{ margin: 0, color: "#0f2a57" }}>{data.name}</Title>
            <div style={{ display: "flex", gap: 12, marginTop: 8, alignItems: "center" }}>
              <Tag design={mapStatusToDesign(data.status)}>
                {data.status}
              </Tag>
              <div style={{ color: "#486582" }}>{data.lineOfBusiness}</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            {editMode ? (
              <>
                <Button design="Emphasized" icon="save" onClick={saveChanges}>Save</Button>
                <Button design="Negative" icon="decline" onClick={() => { setEditMode(false); setFormState({ ...data }) }}>Cancel</Button>
              </>
            ) : (
              <>
                <Button design="Transparent" icon="edit" onClick={() => setEditMode(true)}>Edit</Button>
                <Button design="Transparent" icon="navigation-left-arrow" onClick={() => navigate("/propositions")}>Back</Button>
              </>
            )}
          </div>
        </FlexBox>

        <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
          <div style={{ flex: 1, minWidth: 360 }}>
            <Form style={{ background: "transparent" }}>
              <Title level="H4" style={{ marginBottom: 8, color: "#0f2a57" }}>
                Proposition
              </Title>

              <FormItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 2 }}>
                    Name
                  </Label>
                  <Input
                    value={formState.name ?? ""}
                    style={{ width: "100%", boxSizing: "border-box" }}
                    disabled={!editMode}
                    onInput={(e: any) => setFormState(s => ({ ...s, name: e.target.value }))}
                  />
                </div>
              </FormItem>

              <FormItem>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Label style={{ fontSize: "0.75rem", color: "#667085", marginBottom: 2 }}>
                    Line of Business
                  </Label>
                  <Select
                    value={formState.lineOfBusiness ?? ""}
                    disabled={!editMode}
                    onChange={(e: any) => setFormState(s => ({ ...s, lineOfBusiness: readSelectValue(e) }))}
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
                    value={formState.status ?? ""}
                    disabled={!editMode}
                    onChange={(e: any) => setFormState(s => ({ ...s, status: readSelectValue(e) }))}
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
                    value={formState.description ?? ""}
                    style={{ width: "100%", boxSizing: "border-box" }}
                    disabled={!editMode}
                    onInput={(e: any) => setFormState(s => ({ ...s, description: e.target.value }))}
                    rows={4}
                  />
                </div>
              </FormItem>
            </Form>
          </div>

          <div style={{ flex: 1, minWidth: 360 }}>
            <Title level="H4" style={{ marginTop: 6, color: "#0f2a57" }}>Plans</Title>
            <div
              style={{
                marginTop: 8,
                background: "#fff",
                borderRadius: 8,
                padding: 8,
                boxShadow: "0 4px 12px rgba(31,59,138,0.04)",
                border: "1px solid rgba(31,59,138,0.06)",
              }}
            >
              <AnalyticalTable
                data={plansData}
                columns={[
                  { Header: "ID", accessor: "id", minWidth: 60 },
                  { Header: "Name", accessor: "name", minWidth: 200 },
                  { Header: "Base Premium", accessor: "basePremium", minWidth: 120 },
                ]}
                visibleRows={plansData.length || 1}
                minRows={plansData.length || 1}
                visibleRowCountMode="Fixed"
                alternateRowColor
              />
              {editMode && (
                <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                  <Button design="Transparent" icon="add" onClick={() => alert("Add plan UI not implemented")}>Add Plan</Button>
                  <Button design="Transparent" icon="delete" onClick={() => alert("Manage plans UI not implemented")}>Manage Plans</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}