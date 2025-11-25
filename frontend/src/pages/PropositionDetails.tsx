import { useEffect, useState } from "react";
import "@ui5/webcomponents-icons/dist/AllIcons.js";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate, useLocation } from "react-router-dom";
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
  Dialog,
  Bar,
} from "@ui5/webcomponents-react";
import { fetchPropositionById, Proposition, Plan, updateProposition } from "api/api";

type PlanInput = {
  id?: number;
  tempId?: string;
  name: string;
  basePremium: number;
};

export default function PropositionDetails(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["proposition", id],
    queryFn: () => fetchPropositionById(id!),
    enabled: !!id,
    refetchOnWindowFocus: false,
  });

  const [editMode, setEditMode] = useState(false);
  const [formState, setFormState] = useState<Partial<Proposition>>({});
  const [successMessage, setSuccessMessage] = useState(false);
  const [createdMessage, setCreatedMessage] = useState(false);
  const [planDialogOpen, setPlanDialogOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<PlanInput | null>(null);
  const [newPlan, setNewPlan] = useState({ name: "", basePremium: 0 });

  useEffect(() => {
    if (location.state?.showSuccessMessage) {
      setCreatedMessage(true);
      setTimeout(() => setCreatedMessage(false), 4000);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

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
  };

  useEffect(() => {
    if (data) {
      setFormState({
        name: data.name,
        lineOfBusiness: data.lineOfBusiness,
        status: data.status,
        description: data.description,
        plans: data.plans,
      });
    }
  }, [data]);

  const handleAddPlan = () => {
    if (!newPlan.name || newPlan.basePremium <= 0) {
      alert("Please provide a valid plan name and premium");
      return;
    }

    const updatedPlans = [
      ...(formState.plans || []),
      { ...newPlan, tempId: `temp-${Date.now()}` } as PlanInput,
    ];

    setFormState((s) => ({ ...s, plans: updatedPlans as Plan[] }));
    setNewPlan({ name: "", basePremium: 0 });
    setPlanDialogOpen(false);
  };

  const handleRemovePlan = (planId: number | string) => {
    const updatedPlans = (formState.plans || []).filter((p: any) => 
      p.id ? p.id !== planId : p.tempId !== planId
    );
    setFormState((s) => ({ ...s, plans: updatedPlans }));
  };

  const handleEditPlan = (plan: Plan) => {
    setEditingPlan(plan);
    setNewPlan({ name: plan.name, basePremium: plan.basePremium });
    setPlanDialogOpen(true);
  };

  const handleUpdatePlan = () => {
    if (!editingPlan || !newPlan.name || newPlan.basePremium <= 0) {
      alert("Please provide a valid plan name and premium");
      return;
    }

    const updatedPlans = (formState.plans || []).map((p: any) => {
      const matchId = p.id ? p.id === editingPlan.id : p.tempId === editingPlan.tempId;
      return matchId ? { ...p, ...newPlan } : p;
    });

    setFormState((s) => ({ ...s, plans: updatedPlans }));
    setEditingPlan(null);
    setNewPlan({ name: "", basePremium: 0 });
    setPlanDialogOpen(false);
  };

  const saveChanges = async () => {
    if (!id) return;
    try {
      setEditMode(false);
      
      const payload = {
        ...data,
        ...formState,
        plans: (formState.plans || []).map((p: any) => ({
          ...(p.id ? { id: p.id } : {}),
          name: p.name,
          basePremium: p.basePremium,
        })),
      };

      await updateProposition(id, payload);
      queryClient.invalidateQueries({ queryKey: ["proposition", id] });
      queryClient.invalidateQueries({ queryKey: ["propositions"] });
      
      setSuccessMessage(true);
      setTimeout(() => setSuccessMessage(false), 3000);
    } catch (e) {
      setEditMode(true);
      console.error(e);
      alert("Failed to save changes");
    }
  };

  if (isLoading) return <div style={{ padding: 24 }}><BusyIndicator active /></div>;
  if (isError) return <MessageStrip design="Negative" hideCloseButton>Error: {String(error)}</MessageStrip>;
  if (!data) return <MessageStrip design="Information" hideCloseButton>Proposition not found</MessageStrip>;

  const plansData = (formState.plans || []).map((p: any) => ({
    id: p.id || p.tempId,
    name: p.name,
    basePremium: `$${p.basePremium.toFixed(2)}`,
    _original: p,
  }));

  const readSelectValue = (e: any) =>
    e?.target?.value ?? e?.detail?.selectedOption?.value ?? e?.detail?.selected?.value ?? "";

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
        {createdMessage && (
          <MessageStrip 
            design="Positive" 
            hideCloseButton
            style={{ marginBottom: 16 }}
          >
            Proposition created successfully!
          </MessageStrip>
        )}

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
          style={{ alignItems: "center", gap: 16, marginBottom: 12, flexWrap: "wrap" }}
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
            <div style={{ display: "flex", gap: 12, marginTop: 8, alignItems: "center", flexWrap: "wrap" }}>
              <Tag design={mapStatusToDesign(data.status)}>
                {data.status}
              </Tag>
              <div style={{ color: "#486582" }}>{data.lineOfBusiness}</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {editMode ? (
              <>
                <Button design="Emphasized" icon="save" onClick={saveChanges}>Save</Button>
                <Button design="Negative" icon="decline" onClick={() => { setEditMode(false); setFormState({ ...data }); }}>Cancel</Button>
              </>
            ) : (
              <>
                <Button design="Transparent" icon="edit" onClick={() => setEditMode(true)}>Edit</Button>
                <Button design="Transparent" icon="navigation-left-arrow" onClick={() => navigate("/propositions")}>Back</Button>
              </>
            )}
          </div>
        </FlexBox>

        <div style={{ display: "flex", gap: 20, marginTop: 8, flexDirection: "row", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 300, maxWidth: "100%" }}>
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

          <div style={{ flex: 1, minWidth: 300, maxWidth: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <Title level="H4" style={{ marginTop: 6, color: "#0f2a57" }}>Plans</Title>
              {editMode && (
                <Button design="Transparent" icon="add" onClick={() => { setEditingPlan(null); setNewPlan({ name: "", basePremium: 0 }); setPlanDialogOpen(true); }}>
                  Add Plan
                </Button>
              )}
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
              {plansData.length > 0 ? (
                <AnalyticalTable
                  data={plansData}
                  columns={[
                    { Header: "Name", accessor: "name", minWidth: 150 },
                    { Header: "Base Premium", accessor: "basePremium", minWidth: 100 },
                    ...(editMode ? [{
                      Header: "Actions",
                      accessor: "actions",
                      minWidth: 80,
                      Cell: (row: any) => (
                        <div style={{ display: "flex", gap: 8 }}>
                          <Button
                            design="Transparent"
                            icon="edit"
                            onClick={() => handleEditPlan(row.row.original._original)}
                          />
                          <Button
                            design="Transparent"
                            icon="delete"
                            onClick={() => handleRemovePlan(row.row.original.id)}
                          />
                        </div>
                      ),
                    }] : []),
                  ]}
                  visibleRows={plansData.length || 1}
                  minRows={plansData.length || 1}
                  visibleRowCountMode="Fixed"
                  alternateRowColor
                  style={{ width: "100%" }}
                />
              ) : (
                <div style={{ padding: 16, textAlign: "center", color: "#667085" }}>
                  No plans available. {editMode && 'Click "Add Plan" to create one.'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={planDialogOpen}
        headerText={editingPlan ? "Edit Plan" : "Add New Plan"}
        footer={
          <Bar
            endContent={
              <>
                <Button design="Transparent" onClick={() => { setPlanDialogOpen(false); setEditingPlan(null); }}>
                  Cancel
                </Button>
                <Button design="Emphasized" onClick={editingPlan ? handleUpdatePlan : handleAddPlan}>
                  {editingPlan ? "Update" : "Add"}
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