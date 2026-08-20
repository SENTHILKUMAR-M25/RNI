import { Link } from "react-router-dom";
import { Plus, Building2, MapPin, Eye, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataTable, type Column, type DataTableFilter } from "@/components/dashboard/data-table";
import { useGetPublicPropertiesQuery, useDeletePropertyMutation } from "@/store/api/propertyApi";
import { formatCurrency, formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import type { Property } from "@/types";

const statusVariant = (status: string) =>
  status === "APPROVED"
    ? "success"
    : status === "PENDING_APPROVAL"
      ? "warning"
      : status === "REJECTED"
        ? "destructive"
        : "outline";

export default function PropertiesDashboard() {
  const { data, isLoading } = useGetPublicPropertiesQuery({ page: "1", limit: "200" });
  const [deleteProperty] = useDeletePropertyMutation();

  const properties = data?.data ?? [];

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this property?")) return;
    try {
      await deleteProperty(id).unwrap();
      toast.success("Property deleted");
    } catch {
      toast.error("Failed to delete property");
    }
  };

  const handleExport = () => {
    const rows = properties.map((p) => [
      p.title,
      p.type || "",
      `${p.locality || p.city}, ${p.city}`,
      p.bedrooms != null ? `${p.bedrooms} BHK` : "",
      `${p.area ?? ""} ${p.areaUnit ?? ""}`,
      p.status,
      p.price != null ? Number(p.price).toFixed(0) : "",
      p.createdAt ? formatDate(p.createdAt) : "",
    ]);
    const csv = [
      ["Title", "Type", "Location", "Configuration", "Area", "Status", "Price", "Listed"],
      ...rows,
    ]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rni-properties-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const columns: Column<Property>[] = [
    {
      key: "title",
      header: "Property",
      sortable: true,
      sortValue: (p) => p.title,
      cell: (p) => (
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
            {p.images && p.images[0] ? (
              <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
            ) : (
              <Building2 size={18} />
            )}
          </div>
          <div className="min-w-0">
            <Link
              to={`/properties/${p.slug}`}
              className="block max-w-[220px] truncate font-medium text-foreground transition-colors hover:text-primary"
            >
              {p.title}
            </Link>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin size={11} /> {p.locality || p.city}, {p.city}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      sortable: true,
      cell: (p) => <Badge variant="outline">{p.type || "—"}</Badge>,
    },
    {
      key: "config",
      header: "Configuration",
      cell: (p) => (
        <span className="text-sm text-muted-foreground">
          {p.bedrooms != null ? `${p.bedrooms} BHK` : "—"} · {p.area ?? "—"} {p.areaUnit ?? ""}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (p) => p.status,
      cell: (p) => <Badge variant={statusVariant(p.status)}>{p.status?.replace(/_/g, " ")}</Badge>,
    },
    {
      key: "price",
      header: "Price",
      sortable: true,
      sortValue: (p) => Number(p.price || 0),
      cell: (p) => <span className="font-semibold text-foreground">{formatCurrency(Number(p.price || 0))}</span>,
      className: "text-right",
      headerClassName: "text-right",
    },
    {
      key: "createdAt",
      header: "Listed",
      sortable: true,
      sortValue: (p) => p.createdAt,
      cell: (p) => <span className="text-sm text-muted-foreground">{formatDate(p.createdAt)}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      cell: (p) => (
        <div className="flex items-center justify-end gap-0.5" onClick={(e) => e.stopPropagation()}>
          <Link
            to={`/properties/${p.slug}`}
            aria-label="View property"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Eye size={15} />
          </Link>
          <Button variant="ghost" size="icon-sm" aria-label="Edit property">
            <Pencil size={15} />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => handleDelete(p.id)} aria-label="Delete property">
            <Trash2 size={15} className="text-red-500" />
          </Button>
        </div>
      ),
      className: "text-right",
      headerClassName: "text-right",
    },
  ];

  const filters: DataTableFilter<Property>[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "APPROVED", label: "Approved" },
        { value: "PENDING_APPROVAL", label: "Pending Approval" },
        { value: "DRAFT", label: "Draft" },
        { value: "REJECTED", label: "Rejected" },
      ],
      match: (p, value) => p.status === value,
    },
    {
      key: "type",
      label: "Type",
      options: [
        { value: "APARTMENT", label: "Apartment" },
        { value: "VILLA", label: "Villa" },
        { value: "PLOT", label: "Plot" },
        { value: "COMMERCIAL", label: "Commercial" },
        { value: "SHOP", label: "Shop" },
      ],
      match: (p, value) => p.type === value,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Properties"
        description={`${properties.length} listings in your portfolio`}
        crumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Properties" }]}
        actions={
          <Button className="gap-1.5 bg-[#1F6FEB] hover:bg-[#1F6FEB]/90">
            <Plus size={16} /> Add Property
          </Button>
        }
      />

      <DataTable<Property>
        title="All Properties"
        description="Manage, filter and export your property listings"
        columns={columns}
        data={properties}
        rowKey={(p) => p.id}
        searchable={(p) => `${p.title} ${p.locality ?? ""} ${p.city} ${p.type ?? ""}`}
        filters={filters}
        selectable
        onExport={handleExport}
        loading={isLoading}
        pageSize={10}
        emptyIcon={Building2}
        emptyTitle="No properties found"
        emptyDescription="Add your first property listing to get started."
        onRowClick={(p) => window.open(`/properties/${p.slug}`, "_blank")}
        toolbar={
          <Badge variant="success" className="gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-current" /> {properties.filter((p) => p.status === "APPROVED").length} live
          </Badge>
        }
      />
    </div>
  );
}