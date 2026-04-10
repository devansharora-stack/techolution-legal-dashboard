"use client";

import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  ExternalLink,
  Filter,
  ChevronDown,
  ChevronUp,
  FileWarning,
} from "lucide-react";
import type { Contract, ContractCategory, RiskLevel } from "@/types";

type SortField = "clientOrVendor" | "daysLeft" | "endDate" | "riskLevel" | "category";
type SortDir = "asc" | "desc";

const categoryOptions: ContractCategory[] = [
  "GCP Master",
  "Vendor MSA",
  "Client MSA",
  "Client SOW",
];

const riskOptions: RiskLevel[] = ["High", "Medium", "Low", "None"];

const statusOptions = ["Active", "Expired", "Inactive"];

export function ContractTable({ contracts }: { contracts: Contract[] }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expiryFilter, setExpiryFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("daysLeft");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const filtered = useMemo(() => {
    let result = [...contracts];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.contractName.toLowerCase().includes(q) ||
          c.clientOrVendor.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q) ||
          c.notes.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((c) => c.category === categoryFilter);
    }

    if (riskFilter !== "all") {
      result = result.filter((c) => c.riskLevel === riskFilter);
    }

    if (statusFilter !== "all") {
      if (statusFilter === "Active") {
        result = result.filter((c) => c.isActive);
      } else {
        result = result.filter((c) => !c.isActive);
      }
    }

    if (expiryFilter !== "all") {
      const days = parseInt(expiryFilter);
      result = result.filter(
        (c) => c.daysLeft !== null && c.daysLeft > 0 && c.daysLeft <= days
      );
    }

    // Sort
    result.sort((a, b) => {
      let aVal: number | string = "";
      let bVal: number | string = "";

      switch (sortField) {
        case "clientOrVendor":
          aVal = a.clientOrVendor.toLowerCase();
          bVal = b.clientOrVendor.toLowerCase();
          break;
        case "daysLeft":
          aVal = a.daysLeft ?? 99999;
          bVal = b.daysLeft ?? 99999;
          break;
        case "endDate":
          aVal = a.endDate || "9999";
          bVal = b.endDate || "9999";
          break;
        case "riskLevel":
          const riskOrder = { High: 0, Medium: 1, Low: 2, None: 3 };
          aVal = riskOrder[a.riskLevel] ?? 4;
          bVal = riskOrder[b.riskLevel] ?? 4;
          break;
        case "category":
          aVal = a.category;
          bVal = b.category;
          break;
      }

      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [contracts, search, categoryFilter, riskFilter, statusFilter, expiryFilter, sortField, sortDir]);

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return null;
    return sortDir === "asc" ? (
      <ChevronUp className="h-3 w-3 inline ml-1" />
    ) : (
      <ChevronDown className="h-3 w-3 inline ml-1" />
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">
            All Contracts ({filtered.length})
          </CardTitle>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search contracts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 w-72 h-9"
            />
          </div>
        </div>
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mt-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs border rounded-md px-2 py-1.5 bg-background"
          >
            <option value="all">All Categories</option>
            {categoryOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="text-xs border rounded-md px-2 py-1.5 bg-background"
          >
            <option value="all">All Risk Levels</option>
            {riskOptions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs border rounded-md px-2 py-1.5 bg-background"
          >
            <option value="all">All Status</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            value={expiryFilter}
            onChange={(e) => setExpiryFilter(e.target.value)}
            className="text-xs border rounded-md px-2 py-1.5 bg-background"
          >
            <option value="all">All Expiry</option>
            <option value="7">Expiring in 7 days</option>
            <option value="15">Expiring in 15 days</option>
            <option value="30">Expiring in 30 days</option>
            <option value="60">Expiring in 60 days</option>
            <option value="90">Expiring in 90 days</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  className="cursor-pointer select-none"
                  onClick={() => toggleSort("clientOrVendor")}
                >
                  Name <SortIcon field="clientOrVendor" />
                </TableHead>
                <TableHead
                  className="cursor-pointer select-none"
                  onClick={() => toggleSort("category")}
                >
                  Category <SortIcon field="category" />
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead
                  className="cursor-pointer select-none"
                  onClick={() => toggleSort("endDate")}
                >
                  End Date <SortIcon field="endDate" />
                </TableHead>
                <TableHead
                  className="cursor-pointer select-none text-right"
                  onClick={() => toggleSort("daysLeft")}
                >
                  Days Left <SortIcon field="daysLeft" />
                </TableHead>
                <TableHead
                  className="cursor-pointer select-none"
                  onClick={() => toggleSort("riskLevel")}
                >
                  Risk <SortIcon field="riskLevel" />
                </TableHead>
                <TableHead>Flags</TableHead>
                <TableHead>Links</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((c) => (
                <TableRow
                  key={c.id}
                  className={
                    c.daysLeft !== null && c.daysLeft > 0 && c.daysLeft <= 30
                      ? "bg-red-50/50"
                      : ""
                  }
                >
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">
                        {c.clientOrVendor}
                      </p>
                      {c.projectName && (
                        <p className="text-xs text-muted-foreground">
                          {c.projectName}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[11px]">
                      {c.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      status={c.isActive ? "Active" : c.status}
                    />
                  </TableCell>
                  <TableCell className="text-sm">
                    {c.endDate || "N/A"}
                  </TableCell>
                  <TableCell className="text-right">
                    {c.daysLeft !== null ? (
                      <span
                        className={
                          c.daysLeft <= 0
                            ? "text-gray-400"
                            : c.daysLeft <= 30
                              ? "text-red-600 font-bold"
                              : c.daysLeft <= 60
                                ? "text-amber-600 font-medium"
                                : "text-emerald-600"
                        }
                      >
                        {c.daysLeft <= 0 ? "Expired" : `${c.daysLeft}d`}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={c.riskLevel} />
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {c.missingDocuments && (
                        <span title="Missing documents"><FileWarning className="h-3.5 w-3.5 text-amber-500" /></span>
                      )}
                      {c.autoRenewal && (
                        <Badge
                          variant="outline"
                          className="text-[10px] bg-blue-50 text-blue-700 border-blue-200"
                        >
                          Auto
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {c.contractLink &&
                      c.contractLink !== "Not available" && (
                        <a
                          href={c.contractLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No contracts match your filters
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
