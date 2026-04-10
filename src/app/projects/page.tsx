import { Header } from "@/components/shared/header";
import { KPICard } from "@/components/shared/kpi-card";
import { ProjectCards } from "@/components/projects/project-cards";
import { ProjectHealthChart } from "@/components/dashboard/overview-charts";
import { getProjects } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FolderKanban,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Users,
} from "lucide-react";

export default function ProjectsPage() {
  const projects = getProjects();
  const green = projects.filter((p) => p.health === "Green").length;
  const amber = projects.filter((p) => p.health === "Amber").length;
  const red = projects.filter((p) => p.health === "Red").length;
  const withBlockers = projects.filter((p) => p.challenges).length;

  // Unique owners
  const owners = [...new Set(projects.map((p) => p.successOwner).filter(Boolean))];

  return (
    <div className="min-h-screen bg-muted/30">
      <Header title="Project Health Dashboard" />
      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <KPICard
            title="Total Projects"
            value={projects.length}
            icon={FolderKanban}
          />
          <KPICard
            title="On Track"
            value={green}
            icon={CheckCircle}
            variant="success"
          />
          <KPICard
            title="At Risk"
            value={amber}
            icon={AlertTriangle}
            variant={amber > 0 ? "warning" : "success"}
          />
          <KPICard
            title="Delayed"
            value={red}
            icon={XCircle}
            variant={red > 0 ? "danger" : "success"}
          />
          <KPICard
            title="With Blockers"
            value={withBlockers}
            icon={AlertTriangle}
            variant={withBlockers > 0 ? "warning" : "default"}
          />
        </div>

        {/* Health Summary + Owner Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ProjectHealthChart green={green} amber={amber} red={red} />
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Projects by Success Owner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {owners.map((owner) => {
                  const ownerProjects = projects.filter(
                    (p) => p.successOwner === owner
                  );
                  return (
                    <div key={owner} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm font-medium">{owner}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {ownerProjects.map((p) => (
                          <div
                            key={p.id}
                            className={`h-2.5 w-2.5 rounded-full ${
                              p.health === "Green"
                                ? "bg-emerald-500"
                                : p.health === "Amber"
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                            }`}
                            title={p.projectName}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({ownerProjects.length})
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Cards */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
            All Projects
          </h2>
          <ProjectCards projects={projects} />
        </div>
      </div>
    </div>
  );
}
