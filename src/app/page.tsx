import { Header } from "@/components/shared/header";
import { KPICard } from "@/components/shared/kpi-card";
import { AlertsPanel } from "@/components/dashboard/alerts-panel";
import { KeyUpdates } from "@/components/dashboard/key-updates";
import {
  CategoryChart,
  StatusPieChart,
  RiskChart,
  ProjectHealthChart,
  LegalWorkloadChart,
} from "@/components/dashboard/overview-charts";
import { getContracts, getProjects, getDSM, getContractStats } from "@/lib/data";
import {
  FileText,
  AlertTriangle,
  Clock,
  FolderKanban,
  Scale,
  FileX,
  ShieldAlert,
} from "lucide-react";

export default function DashboardPage() {
  const contracts = getContracts();
  const projects = getProjects();
  const dsm = getDSM();
  const stats = getContractStats(contracts);

  const greenProjects = projects.filter((p) => p.health === "Green").length;
  const amberProjects = projects.filter((p) => p.health === "Amber").length;
  const redProjects = projects.filter((p) => p.health === "Red").length;

  const dsmOnTrack = dsm.tasks.filter((t) => t.status === "On Track").length;
  const dsmDelayed = dsm.tasks.filter(
    (t) => t.status === "Slight Delay" || t.status === "Big Delay"
  ).length;
  const dsmBlocked = dsm.tasks.filter((t) => t.status === "Blocked").length;

  return (
    <div className="min-h-screen bg-muted/30">
      <Header title="Executive Dashboard" />
      <div className="p-6 space-y-6">
        {/* Top KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Contracts"
            value={stats.total}
            subtitle={`${stats.active} active`}
            icon={FileText}
          />
          <KPICard
            title="Expiring in 30 Days"
            value={stats.expiringIn30}
            subtitle={`${stats.expiringIn60} in 60 days`}
            icon={Clock}
            variant={stats.expiringIn30 > 0 ? "danger" : "default"}
          />
          <KPICard
            title="High Risk"
            value={stats.highRisk}
            subtitle={`${stats.mediumRisk} medium risk`}
            icon={AlertTriangle}
            variant={stats.highRisk > 0 ? "danger" : "default"}
          />
          <KPICard
            title="Missing Documents"
            value={stats.missingDocs}
            subtitle="Contracts without signed docs"
            icon={FileX}
            variant={stats.missingDocs > 0 ? "warning" : "default"}
          />
        </div>

        {/* Second KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Projects"
            value={projects.length}
            subtitle={`${greenProjects} on track`}
            icon={FolderKanban}
            variant="success"
          />
          <KPICard
            title="Delayed Projects"
            value={redProjects}
            subtitle={`${amberProjects} at risk`}
            icon={ShieldAlert}
            variant={redProjects > 0 ? "danger" : "success"}
          />
          <KPICard
            title="Legal Active Tasks"
            value={dsm.overallStatus.activeAssignments}
            subtitle={`${dsm.overallStatus.onTrack} on track`}
            icon={Scale}
          />
          <KPICard
            title="Blocked Items"
            value={dsm.overallStatus.blocked}
            subtitle={`${dsm.overallStatus.delayed} delayed`}
            icon={AlertTriangle}
            variant={dsm.overallStatus.blocked > 0 ? "danger" : "success"}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <CategoryChart data={stats.byCategory} />
          <StatusPieChart data={stats.byStatus} />
          <RiskChart data={stats.byRisk} />
        </div>

        {/* Second Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ProjectHealthChart
            green={greenProjects}
            amber={amberProjects}
            red={redProjects}
          />
          <LegalWorkloadChart
            onTrack={dsmOnTrack}
            delayed={dsmDelayed}
            blocked={dsmBlocked}
          />
        </div>

        {/* Key Updates + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <KeyUpdates updates={dsm.keyUpdates} />
          <AlertsPanel contracts={contracts} risks={dsm.risks} />
        </div>
      </div>
    </div>
  );
}
