import { Header } from "@/components/shared/header";
import { KPICard } from "@/components/shared/kpi-card";
import {
  TaskBoard,
  RiskBoard,
} from "@/components/legal-workload/task-board";
import { LegalWorkloadChart } from "@/components/dashboard/overview-charts";
import { getDSM } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Scale,
  CheckCircle,
  Clock,
  AlertTriangle,
  XCircle,
  Users,
  Layers,
} from "lucide-react";

export default function LegalWorkloadPage() {
  const dsm = getDSM();
  const { overallStatus, tasks, risks, keyUpdates } = dsm;

  const onTrack = tasks.filter((t) => t.status === "On Track").length;
  const delayed = tasks.filter(
    (t) => t.status === "Slight Delay" || t.status === "Big Delay"
  ).length;
  const blocked = tasks.filter((t) => t.status === "Blocked").length;

  // Workload by assignee
  const byAssignee = tasks.reduce(
    (acc, t) => {
      acc[t.assignee] = (acc[t.assignee] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <Header title="Legal Workload Dashboard" />
      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <KPICard
            title="Active Tasks"
            value={overallStatus.activeAssignments}
            icon={Scale}
          />
          <KPICard
            title="On Track"
            value={overallStatus.onTrack}
            icon={CheckCircle}
            variant="success"
          />
          <KPICard
            title="Delayed"
            value={overallStatus.delayed}
            icon={Clock}
            variant={overallStatus.delayed > 0 ? "warning" : "success"}
          />
          <KPICard
            title="Blocked"
            value={overallStatus.blocked}
            icon={XCircle}
            variant={overallStatus.blocked > 0 ? "danger" : "success"}
          />
          <KPICard
            title="Backlog"
            value={overallStatus.backlog}
            icon={Layers}
          />
          <KPICard
            title="Open Risks"
            value={risks.length}
            icon={AlertTriangle}
            variant={risks.length > 0 ? "danger" : "default"}
          />
        </div>

        {/* Chart + Team Capacity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <LegalWorkloadChart
            onTrack={onTrack}
            delayed={delayed}
            blocked={blocked}
          />
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4" />
                Team Workload Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(byAssignee).map(([name, count]) => {
                  const memberTasks = tasks.filter((t) => t.assignee === name);
                  return (
                    <div key={name}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium">{name}</span>
                        <span className="text-xs text-muted-foreground">
                          {count} task{count > 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        {memberTasks.map((t) => (
                          <StatusBadge
                            key={t.id}
                            status={t.status}
                            className="text-[10px]"
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Pipeline Updates */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Executive Briefing - Key Pipeline Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {keyUpdates.map((update, i) => (
                <div
                  key={i}
                  className="flex gap-3 rounded-md bg-blue-50 px-3 py-2.5 text-sm text-blue-900"
                >
                  <span className="text-blue-500 font-bold shrink-0">
                    {i + 1}.
                  </span>
                  <span>{update}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Tasks */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
            Current Focus - Legal Tasks
          </h2>
          <TaskBoard tasks={tasks} />
        </div>

        {/* Risks */}
        <div>
          <h2 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-4 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Active Risks
          </h2>
          <RiskBoard risks={risks} />
        </div>
      </div>
    </div>
  );
}
