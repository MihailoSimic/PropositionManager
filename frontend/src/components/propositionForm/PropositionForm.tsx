import { useState } from "react"
import {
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
	Button,
	MessageStrip,
} from "@ui5/webcomponents-react"
import { formFieldContainerStyle, formLabelStyle } from "styles/styles"

type PlanInput = {
	id?: number;
	tempId?: string;
	name: string;
	basePremium: number;
}

type Props = {
	title?: string;
	formState: any;
	setFormState: (s: any) => void;
	plans: PlanInput[];
	setPlans: (plans: PlanInput[]) => void;
	editMode: boolean;
} 	

export default function PropositionForm({
	title = "Proposition",
	formState, setFormState,
	plans,
	setPlans,
	editMode
}: Props) {
  
	const [planDialogOpen, setPlanDialogOpen] = useState(false)
	const [editingPlan, setEditingPlan] = useState<PlanInput | null>(null)
	const [newPlan, setNewPlan] = useState({ name: "", basePremium: 0 })
	const [planErrors, setPlanErrors] = useState<{ name?: string; basePremium?: string }>({})

	const handleAddPlan = () => {
		const errors: { name?: string; basePremium?: string } = {}
		if (!newPlan.name || newPlan.name.trim() === "") errors.name = "Name is required"
		if (!newPlan.basePremium || newPlan.basePremium <= 0) errors.basePremium = "Base premium must be greater than 0"
		if (Object.keys(errors).length > 0) {
			setPlanErrors(errors)
			return
		}
		setPlanErrors({})
		setPlans([...plans, { ...newPlan, tempId: `temp-${Date.now()}` } as PlanInput])
		setNewPlan({ name: "", basePremium: 0 })
		setPlanDialogOpen(false)
	}

	const handleRemovePlan = (tempId: string | number) => {
		setPlans(plans.filter((p) => (p.id ? p.id !== tempId : p.tempId !== tempId)))
	}

	const handleEditPlan = (plan: any) => {
		setEditingPlan(plan)
		setNewPlan({ name: plan.name, basePremium: plan.basePremium })
		setPlanErrors({})
		setPlanDialogOpen(true)
	}

	const handleUpdatePlan = () => {
		if (!editingPlan) return
		const errors: { name?: string; basePremium?: string } = {}
		if (!newPlan.name || newPlan.name.trim() === "") errors.name = "Name is required"
		if (!newPlan.basePremium || newPlan.basePremium <= 0) errors.basePremium = "Base premium must be greater than 0"
		if (Object.keys(errors).length > 0) {
			setPlanErrors(errors)
			return
		}
		setPlanErrors({})
		const updated = plans.map((p: any) => {
			const match = p.id ? p.id === editingPlan.id : p.tempId === editingPlan.tempId
			return match ? { ...p, ...newPlan } : p
		})
		setPlans(updated)
		setEditingPlan(null)
		setNewPlan({ name: "", basePremium: 0 })
		setPlanDialogOpen(false)
	}

	const readSelectValue = (e: any): string => {
		const detail = e?.detail
		if (detail?.selectedOption?.value != null) return String(detail.selectedOption.value)
		return ""
	}

	const plansData = plans.map((p) => ({
		id: p.id || p.tempId,
		name: p.name,
		basePremium: `$${p.basePremium.toFixed(2)}`,
		_original: p
	}))

	return (
		<div style={{ display: "flex", gap: 20, marginTop: 8, flexDirection: "row", flexWrap: "wrap" }}>
			<div style={{ flex: 1, minWidth: 300, maxWidth: "100%" }}>
				<Form style={{ background: "transparent" }}>
					<Title level="H4" style={{ marginBottom: 8, color: "#0f2a57" }}>{title}</Title>

					<FormItem>
						<div style={formFieldContainerStyle}>
							<Label style={formLabelStyle}>Name *</Label>
							<Input
								value={formState.name ?? ""}
								style={{ width: "100%", boxSizing: "border-box" }}
								disabled={!editMode}
								onInput={(e: any) => setFormState((s: any) => ({ ...s, name: e.target.value }))}
							/>
						</div>
					</FormItem>

					<FormItem>
						<div style={formFieldContainerStyle}>
							<Label style={formLabelStyle}>Line of Business</Label>
							<Select
								value={formState.lineOfBusiness ?? ""}
								disabled={!editMode}
								onChange={(e: any) => setFormState((s: any) => ({ ...s, lineOfBusiness: readSelectValue(e) }))}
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
						<div style={formFieldContainerStyle}>
							<Label style={formLabelStyle}>Status</Label>
							<Select
								value={formState.status ?? ""}
								disabled={!editMode}
								onChange={(e: any) => setFormState((s: any) => ({ ...s, status: readSelectValue(e) }))}
								style={{ width: "100%", boxSizing: "border-box" }}
							>
								<Option value="ACTIVE">ACTIVE</Option>
								<Option value="INACTIVE">INACTIVE</Option>
								<Option value="DRAFT">DRAFT</Option>
							</Select>
						</div>
					</FormItem>

					<FormItem>
						<div style={formFieldContainerStyle}>
							<Label style={formLabelStyle}>Description</Label>
							<TextArea
								value={formState.description ?? ""}
								style={{ width: "100%", boxSizing: "border-box" }}
								disabled={!editMode}
								onInput={(e: any) => setFormState((s: any) => ({ ...s, description: e.target.value }))}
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
						<Button 
							design="Transparent"
							icon="add"
							onClick={() => {
								setEditingPlan(null)
								setNewPlan({ name: "", basePremium: 0 })
								setPlanDialogOpen(true)
							}}
						>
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
						maxWidth: "100%" 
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
									)
								}] : [])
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

				<Dialog open={planDialogOpen} headerText={editingPlan ? "Edit Plan" : "Add New Plan"} footer={
					<Bar endContent={(
						<>
							<Button 
								design="Transparent"
								onClick={() => { 
									setPlanDialogOpen(false)
									setEditingPlan(null)
									setPlanErrors({})
								}}
							>
								Cancel
							</Button>
							<Button 
								design="Emphasized"
								onClick={editingPlan ? handleUpdatePlan : handleAddPlan}>{editingPlan ? "Update" : "Add"}
							</Button>
						</>
					)} />
				}>
					<div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: 16 }}>
						{Object.keys(planErrors).length > 0 && (
							<MessageStrip design="Negative" style={{ marginBottom: 8 }}>
								{Object.values(planErrors).join(' • ')}
							</MessageStrip>
						)}
						<div>
							<Label style={formLabelStyle}>Plan Name</Label>
							<Input 
								value={newPlan.name}
								onInput={(e: any) => setNewPlan((s) => ({ ...s, name: e.target.value }))}
								placeholder="e.g. Basic Plan"
								style={{ width: "100%" }}
							/>
						</div>
						<div>
							<Label style={formLabelStyle}>Base Premium ($)</Label>
							<Input
								value={newPlan.basePremium.toString()}
								type="Number"
								onInput={(e: any) => setNewPlan((s) => ({ ...s, basePremium: parseFloat(e.target.value) || 0 }))}
								placeholder="0.00" style={{ width: "100%" }}
							/>
						</div>
					</div>
				</Dialog>
			</div>
		</div>
	)
}
