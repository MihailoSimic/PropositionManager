import "@ui5/webcomponents-icons/dist/AllIcons.js"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { fetchPropositions, deleteProposition } from "api/api"
import {
  AnalyticalTable,
  BusyIndicator,
  MessageStrip,
  Button,
  Tag,
  Dialog,
  Bar,
} from "@ui5/webcomponents-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

const mapStatusToDesign = (status?: string) => {
  switch ((status || "").toUpperCase()) {
    case "ACTIVE":
      return "Positive"
    case "DRAFT":
      return "Critical"
    case "INACTIVE":
      return "Negative"
    default:
      return "Neutral"
  }
}

const getColumns = (navigate: any, openDeleteDialog: (id: number, name: string) => void) => [
  { Header: "ID", accessor: "id", minWidth: 30, maxWidth: 50 },
  { Header: "Name", accessor: "name", minWidth: 230 },
  { Header: "Line of Business", accessor: "lineOfBusiness", minWidth: 180 },
  { Header: "Plans", accessor: "numPlans", minWidth: 80 },
  { Header: "Min. Premium", accessor: "minPremium", minWidth: 130 },
  {
    Header: "Status",
    accessor: "status",
    minWidth: 120,
    Cell: (row: any) => <Tag design={mapStatusToDesign(row.value)}>{row.value}</Tag>,
  },
  {
    Header: "Actions",
    accessor: "actions",
    minWidth: 150,
    disableSortBy: true,
    Cell: (row: any) => (
      <div style={{ display: "flex", gap: 8 }}>
        <Button
          design="Transparent"
          icon="navigation-right-arrow"
          onClick={() => navigate(`/propositions/${row.row.original.id}`)}
        />
        <Button
          design="Transparent"
          icon="delete"
          onClick={() => openDeleteDialog(row.row.original.id, row.row.original.name)}
        />
      </div>
    ),
  },
]

export default function PropositionsList() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedProposition, setSelectedProposition] = useState<{ id: number; name: string } | null>(null)

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["propositions"],
    queryFn: fetchPropositions,
  })

  const openDeleteDialog = (id: number, name: string) => {
    setSelectedProposition({ id, name })
    setDeleteDialogOpen(true)
  }

  const closeDeleteDialog = () => {
    setDeleteDialogOpen(false)
    setSelectedProposition(null)
  }

  const confirmDelete = async () => {
    if (!selectedProposition) return

    try {
      await deleteProposition(selectedProposition.id.toString())
      closeDeleteDialog()
      
      setDeleteSuccess(`Proposition "${selectedProposition.name}" deleted successfully!`)
      setDeleteError(null)
      
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["propositions"] })
      }, 100)
      
      setTimeout(() => setDeleteSuccess(null), 3000)
    } catch (e) {
      console.error(e)
      closeDeleteDialog()
      setDeleteError("Failed to delete proposition. Please try again.")
      setTimeout(() => setDeleteError(null), 3000)
    }
  }

  if (isLoading)
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
        <BusyIndicator active={true} />
      </div>
    )

  if (isError)
    return (
      <MessageStrip design="Negative" hideCloseButton>
        Error loading propositions: {error?.message}
      </MessageStrip>
    )

  if (!data || data.length === 0)
    return (
      <MessageStrip design="Information" hideCloseButton>
        No propositions found. Create one to get started.
      </MessageStrip>
    )

  const tableData = data.map((prop: any) => ({
    id: prop.id,
    name: prop.name,
    lineOfBusiness: prop.lineOfBusiness,
    numPlans: prop.plans?.length || 0,
    minPremium: prop.plans?.length > 0 
      ? `$${Math.min(...prop.plans.map((p: any) => p.basePremium)).toFixed(2)}`
      : "$0.00",
    status: prop.status,
  }))

  const columns = getColumns(navigate, openDeleteDialog)

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {deleteSuccess && (
        <MessageStrip design="Positive" hideCloseButton style={{ marginBottom: 16 }}>
          {deleteSuccess}
        </MessageStrip>
      )}

      {deleteError && (
        <MessageStrip design="Negative" hideCloseButton style={{ marginBottom: 16 }}>
          {deleteError}
        </MessageStrip>
      )}
      
      <div
        style={{
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 6px 20px rgba(31,59,138,0.15)",
          border: "1px solid rgba(31,59,138,0.15)",
          background: "#f7f9fc",
        }}
      >
        <AnalyticalTable
          data={tableData}
          columns={columns}
          visibleRows={tableData.length || 1}
          minRows={tableData.length || 1}
          visibleRowCountMode="Fixed"
          alternateRowColor
        />
      </div>

      <Dialog
        open={deleteDialogOpen}
        headerText="Delete Proposition"
        footer={
          <Bar
            endContent={
              <>
                <Button design="Transparent" onClick={closeDeleteDialog}>
                  Cancel
                </Button>
                <Button design="Negative" onClick={confirmDelete}>
                  Delete
                </Button>
              </>
            }
          />
        }
      >
        <div style={{ padding: "1rem" }}>
          Are you sure you want to delete proposition <strong>{selectedProposition?.name}</strong>? 
          This action cannot be undone.
        </div>
      </Dialog>
    </div>
  )
}