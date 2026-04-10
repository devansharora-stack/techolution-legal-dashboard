import { Header } from "@/components/shared/header";
import { KPICard } from "@/components/shared/kpi-card";
import { ContractTable } from "@/components/contracts/contract-table";
import {
  CategoryChart,
  StatusPieChart,
  RiskChart,
} from "@/components/dashboard/overview-charts";
import { getContracts, getContractStats } from "@/lib/data";
import {
  FileText,
  Clock,
  AlertTriangle,
  FileX,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

export default function ContractsPage() {
  const contracts = getContracts();
  const stats = getContractStats(contracts);

  return (
    <div className="min-h-screen bg-muted/30">
      <Header title="Contract Dashboard" />
      <div className="p-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <KPICard
            title="Total"
            value={stats.total}
            subtitle={`${stats.active} active`}
            icon={FileText}
          />
          <KPICard
            title="Expiring 30d"
            value={stats.expiringIn30}
            icon={Clock}
            variant={stats.expiringIn30 > 0 ? "danger" : "default"}
          />
          <KPICard
            title="Expiring 60d"
            value={stats.expiringIn60}
            icon={Clock}
            variant={stats.expiringIn60 > 0 ? "warning" : "default"}
          />
          <KPICard
            title="High Risk"
            value={stats.highRisk}
            icon={AlertTriangle}
            variant={stats.highRisk > 0 ? "danger" : "default"}
          />
          <KPICard
            title="Missing Docs"
            value={stats.missingDocs}
            icon={FileX}
            variant={stats.missingDocs > 0 ? "warning" : "default"}
          />
          <KPICard
            title="Auto-Renewal"
            value={stats.autoRenewal}
            icon={RefreshCw}
            variant="default"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <CategoryChart data={stats.byCategory} />
          <StatusPieChart data={stats.byStatus} />
          <RiskChart data={stats.byRisk} />
        </div>

        {/* Full Table */}
        <ContractTable contracts={contracts} />
      </div>
    </div>
  );
}
