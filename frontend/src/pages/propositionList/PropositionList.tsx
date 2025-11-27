import "@ui5/webcomponents-icons/dist/AllIcons.js"
import "@ui5/webcomponents-fiori/dist/illustrations/NoData.js"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { searchPropositions, deleteProposition, PropositionSearchParams } from "api/api"
import {
  AnalyticalTable,
  BusyIndicator,
  MessageStrip,
  Button,
  Tag,
  Dialog,
  Bar,
  Select,
  Option,
  Input,
  FlexBox,
  Title,
  IllustratedMessage
} from "@ui5/webcomponents-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { pageWrapperStyle, pageContainerStyle, pageTitleStyle } from "styles/styles"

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

const getColumns = (
  navigate: any, 
  openDeleteDialog: (id: number, name: string) => void,
  sortBy: string,
  sortDirection: string,
  onSortClick: (column: string) => void
) => [
  { 
    Header: () => (
      <div onClick={() => onSortClick("id")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
        ID {sortBy === "id" && (sortDirection === "asc" ? "↑" : "↓")}
      </div>
    ),
    accessor: "id", 
    minWidth: 30, 
    maxWidth: 50,
    disableSortBy: true
  },
  { 
    Header: () => (
      <div onClick={() => onSortClick("name")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
        Name {sortBy === "name" && (sortDirection === "asc" ? "↑" : "↓")}
      </div>
    ),
    accessor: "name", 
    minWidth: 230,
    disableSortBy: true
  },
  { 
    Header: () => (
      <div onClick={() => onSortClick("lineOfBusiness")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
        Line of Business {sortBy === "lineOfBusiness" && (sortDirection === "asc" ? "↑" : "↓")}
      </div>
    ),
    accessor: "lineOfBusiness", 
    minWidth: 180,
    disableSortBy: true
  },
  { Header: "Plans", accessor: "numPlans", minWidth: 80, disableSortBy: true },
  { Header: "Min. Premium", accessor: "minPremium", minWidth: 130, disableSortBy: true },
  {
    Header: () => (
      <div onClick={() => onSortClick("status")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
        Status {sortBy === "status" && (sortDirection === "asc" ? "↑" : "↓")}
      </div>
    ),
    accessor: "status",
    minWidth: 120,
    disableSortBy: true,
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
  
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [sortBy, setSortBy] = useState("id")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")
  
  const [searchBy, setSearchBy] = useState("name")
  const [searchValue, setSearchValue] = useState("")
  
  const [activeSearchBy, setActiveSearchBy] = useState("")
  const [activeSearchValue, setActiveSearchValue] = useState("")

  const searchParams: PropositionSearchParams = {
    page,
    size: pageSize,
    sortBy,
    sortDirection,
    ...(activeSearchValue ? { search_by: activeSearchBy, search_value: activeSearchValue } : {}),
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["propositions", page, pageSize, sortBy, sortDirection, activeSearchValue, activeSearchBy],
    queryFn: () => searchPropositions(searchParams),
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

  const handleSortClick = (column: string) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortDirection("asc")
    }
    setPage(0)
  }

  const handleSearch = () => {
    setActiveSearchBy(searchBy)
    setActiveSearchValue(searchValue)
    setPage(0)
  }

  const handleClearSearch = () => {
    setSearchValue("")
    setActiveSearchBy("")
    setActiveSearchValue("")
    setPage(0)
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

  const tableData = data?.content.map((prop: any) => ({
    id: prop.id,
    name: prop.name,
    lineOfBusiness: prop.lineOfBusiness,
    numPlans: prop.plans?.length || 0,
    minPremium: prop.plans?.length > 0 
      ? `$${Math.min(...prop.plans.map((p: any) => p.basePremium)).toFixed(2)}`
      : "$0.00",
    status: prop.status,
  })) || []

  const columns = getColumns(navigate, openDeleteDialog, sortBy, sortDirection, handleSortClick)

  return (
    <div style={pageWrapperStyle}>
      <div style={pageContainerStyle}>
        <Title style={pageTitleStyle}>
          Proposition List
        </Title>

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

      <FlexBox 
        alignItems="Center" 
        style={{ 
          marginBottom: 16, 
          padding: 16, 
          background: "white", 
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          gap: 12
        }}
      >
        <Select 
          style={{ width: "180px" }}
          onChange={(e: any) => setSearchBy(e.detail.selectedOption.value)}
        >
          <Option value="name" selected={searchBy === "name"}>Name</Option>
          <Option value="status" selected={searchBy === "status"}>Status</Option>
          <Option value="lineOfBusiness" selected={searchBy === "lineOfBusiness"}>Line of Business</Option>
        </Select>
        
        <Input 
          value={searchValue}
          onInput={(e: any) => setSearchValue(e.target.value)}
          placeholder="Search..."
          style={{ flexGrow: 1, minWidth: "200px" }}
          onKeyDown={(e: any) => {
            if (e.key === "Enter") handleSearch()
          }}
        />
        
        <Button design="Emphasized" onClick={handleSearch}>
          Search
        </Button>
        
        {activeSearchValue && (
          <Button design="Transparent" onClick={handleClearSearch}>
            Clear
          </Button>
        )}
      </FlexBox>
      
      {tableData.length === 0 ? (
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center",
          minHeight: "300px",
          background: "white",
          borderRadius: 8,
          marginTop: 16
        }}>
          <IllustratedMessage
            name="NoData"
            titleText={activeSearchValue ? "No results found" : "No propositions yet"}
            subtitleText={
              activeSearchValue 
                ? "Try adjusting your search criteria." 
                : "Create your first proposition to get started."
            }
          />
        </div>
      ) : (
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
            minRows={5}
            visibleRowCountMode="Fixed"
            alternateRowColor
          />
        </div>
      )}

      {data && data.totalPages > 0 && (
        <div style={{ 
          marginTop: 16, 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          padding: 16,
          background: "white",
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div>
              Showing {data.content.length} of {data.totalElements} results
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span>Rows per page:</span>
              <Select 
                style={{ width: "80px" }}
                onChange={(e: any) => {
                  setPageSize(Number(e.detail.selectedOption.value))
                  setPage(0)
                }}
              >
                <Option value="5" selected={pageSize === 5}>5</Option>
                <Option value="10" selected={pageSize === 10}>10</Option>
                <Option value="20" selected={pageSize === 20}>20</Option>
                <Option value="50" selected={pageSize === 50}>50</Option>
                <Option value="100" selected={pageSize === 100}>100</Option>
              </Select>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>Page {data.number + 1} of {data.totalPages}</span>
            <Button 
              design="Transparent" 
              icon="navigation-left-arrow"
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
            />
            <Button 
              design="Transparent" 
              icon="navigation-right-arrow"
              onClick={() => setPage(Math.min(data.totalPages - 1, page + 1))}
              disabled={page >= data.totalPages - 1}
            />
          </div>
        </div>
        )}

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
    </div>
  )
}