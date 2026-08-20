import * as React from "react";
import {
  ArrowUpDown, ArrowUp, ArrowDown, Search, Download, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
} from "@/components/ui/table";
import type { LucideIcon } from "lucide-react";

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  cell: (row: T) => React.ReactNode;
  className?: string;
  headerClassName?: string;
}

export interface DataTableFilter<T> {
  key: string;
  label: string;
  options: { value: string; label: string }[];
  match: (row: T, value: string) => boolean;
}

interface DataTableProps<T> {
  title?: string;
  description?: string;
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  searchable?: (row: T) => string;
  filters?: DataTableFilter<T>[];
  selectable?: boolean;
  onExport?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: LucideIcon;
  pageSize?: number;
  loading?: boolean;
  loadingRows?: React.ReactNode;
  toolbar?: React.ReactNode;
  onRowClick?: (row: T) => void;
}

export function DataTable<T>({
  title,
  description,
  columns,
  data,
  rowKey,
  searchable,
  filters = [],
  selectable = false,
  onExport,
  emptyTitle = "No results found",
  emptyDescription = "Try adjusting your search or filters.",
  emptyIcon,
  pageSize = 10,
  loading = false,
  loadingRows,
  toolbar,
  onRowClick,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState("");
  const [activeFilters, setActiveFilters] = React.useState<Record<string, string>>({});
  const [sortKey, setSortKey] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  const filtered = React.useMemo(() => {
    let rows = data;
    if (searchable && query.trim()) {
      const q = query.trim().toLowerCase();
      rows = rows.filter((r) => searchable(r).toLowerCase().includes(q));
    }
    filters.forEach((f) => {
      const value = activeFilters[f.key];
      if (value) rows = rows.filter((r) => f.match(r, value));
    });
    if (sortKey) {
      const column = columns.find((c) => c.key === sortKey);
      const getter = column?.sortValue ?? ((r: T) => String((r as Record<string, unknown>)[sortKey] ?? ""));
      rows = [...rows].sort((a, b) => {
        const av = getter(a);
        const bv = getter(b);
        const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return rows;
  }, [data, query, activeFilters, sortKey, sortDir, columns, searchable, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelected((prev) =>
      prev.size === pageRows.length ? new Set() : new Set(pageRows.map((r) => rowKey(r)))
    );
  };

  const reset = () => {
    setQuery("");
    setActiveFilters({});
    setPage(1);
  };

  return (
    <div className="rounded-2xl border border-border bg-card shadow-card">
      {(title || toolbar || searchable || filters.length > 0 || onExport) && (
        <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
          <div>
            {title && <h3 className="font-semibold text-foreground">{title}</h3>}
            {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {toolbar}
            {filters.map((f) => (
              <Select
                key={f.key}
                aria-label={f.label}
                value={activeFilters[f.key] || ""}
                onChange={(e) => {
                  setActiveFilters((prev) => ({ ...prev, [f.key]: e.target.value }));
                  setPage(1);
                }}
                className="h-9 w-auto min-w-[130px]"
              >
                <option value="">{f.label}</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </Select>
            ))}
            {searchable && (
              <div className="relative">
                <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search…"
                  aria-label="Search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                  className="h-9 w-48 pl-8"
                />
              </div>
            )}
            {onExport && (
              <Button variant="outline" size="sm" onClick={onExport} className="gap-1.5">
                <Download size={14} /> Export
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              {selectable && (
                <TableHead className="w-10 pl-4">
                  <Checkbox checked={pageRows.length > 0 && selected.size === pageRows.length} onCheckedChange={toggleAll} aria-label="Select all" />
                </TableHead>
              )}
              {columns.map((col) => (
                <TableHead key={col.key} className={col.headerClassName}>
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1 uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {col.header}
                      {sortKey === col.key ? (
                        sortDir === "asc" ? <ArrowUp size={13} className="text-primary" /> : <ArrowDown size={13} className="text-primary" />
                      ) : (
                        <ArrowUpDown size={13} className="opacity-40" />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              loadingRows || (
                <TableRow>
                  <TableCell colSpan={columns.length + (selectable ? 1 : 0)} className="p-8 text-center text-muted-foreground">
                    Loading…
                  </TableCell>
                </TableRow>
              )
            ) : pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + (selectable ? 1 : 0)} className="p-6">
                  <EmptyState
                    icon={emptyIcon}
                    title={emptyTitle}
                    description={emptyDescription}
                    action={
                      (query || Object.keys(activeFilters).some((k) => activeFilters[k])) ? (
                        <Button variant="outline" size="sm" onClick={reset}>Clear filters</Button>
                      ) : undefined
                    }
                  />
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((row) => {
                const id = rowKey(row);
                const isSelected = selected.has(id);
                return (
                  <TableRow
                    key={id}
                    className={cn(onRowClick && "cursor-pointer", isSelected && "bg-primary/5")}
                    onClick={() => onRowClick?.(row)}
                  >
                    {selectable && (
                      <TableCell className="w-10 pl-4" onClick={(e) => e.stopPropagation()}>
                        <Checkbox checked={isSelected} onCheckedChange={() => toggleRow(id)} aria-label="Select row" />
                      </TableCell>
                    )}
                    {columns.map((col) => (
                      <TableCell key={col.key} className={col.className}>{col.cell(row)}</TableCell>
                    ))}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-4 py-3 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          {filtered.length === 0 ? "0 results" : (
            <>
              Showing <span className="font-medium text-foreground">{(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)}</span> of{" "}
              <span className="font-medium text-foreground">{filtered.length}</span>
              {selected.size > 0 && <> · <span className="font-medium text-primary">{selected.size}</span> selected</>}
            </>
          )}
        </p>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="icon-sm" onClick={() => setPage(1)} disabled={safePage === 1} aria-label="First page">
            <ChevronsLeft size={15} />
          </Button>
          <Button variant="outline" size="icon-sm" onClick={() => setPage(safePage - 1)} disabled={safePage === 1} aria-label="Previous page">
            <ChevronLeft size={15} />
          </Button>
          <span className="min-w-[80px] text-center text-sm text-muted-foreground">
            Page <span className="font-medium text-foreground">{safePage}</span> of {totalPages}
          </span>
          <Button variant="outline" size="icon-sm" onClick={() => setPage(safePage + 1)} disabled={safePage === totalPages} aria-label="Next page">
            <ChevronRight size={15} />
          </Button>
          <Button variant="outline" size="icon-sm" onClick={() => setPage(totalPages)} disabled={safePage === totalPages} aria-label="Last page">
            <ChevronsRight size={15} />
          </Button>
        </div>
      </div>
    </div>
  );
}