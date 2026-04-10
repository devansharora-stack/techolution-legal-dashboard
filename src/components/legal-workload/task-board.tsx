"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { User, Calendar, AlertTriangle, ArrowRight } from "lucide-react";
import type { DSMTask, DSMRisk } from "@/types";

const statusOrder = ["Blocked", "Big Delay", "Slight Delay", "Potential Risk", "On Track"];

export function TaskBoard({ tasks }: { tasks: DSMTask[] }) {
  const sorted = [...tasks].sort(
    (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status)
  );

  return (
    <div className="space-y-3">
      {sorted.map((task) => (
        <Card
          key={task.id}
          className={
            task.status === "Blocked"
              ? "border-l-4 border-l-red-500"
              : task.status === "Slight Delay" || task.status === "Big Delay"
                ? "border-l-4 border-l-amber-500"
                : "border-l-4 border-l-emerald-500"
          }
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-[10px] font-mono"
                  >
                    #{task.priority}
                  </Badge>
                  <h3 className="text-sm font-semibold">{task.task}</h3>
                </div>
                <p className="text-xs text-muted-foreground">
                  {task.description}
                </p>
              </div>
              <StatusBadge status={task.status} />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs mt-3">
              <span className="flex items-center gap-1 text-muted-foreground">
                <User className="h-3 w-3" />
                {task.assignee}
              </span>
              {task.owner && (
                <span className="text-muted-foreground">
                  Owner: <span className="font-medium">{task.owner}</span>
                </span>
              )}
              {task.type && (
                <Badge variant="outline" className="text-[10px]">
                  {task.type}
                </Badge>
              )}
              {task.dueDate && (
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  Due: {task.dueDate}
                </span>
              )}
            </div>

            {task.blocker && task.blocker !== "None" && (
              <div className="mt-2 flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-red-500 mt-0.5 shrink-0" />
                <p className="text-xs text-red-800 bg-red-50 rounded px-2 py-1 flex-1">
                  <span className="font-medium">Blocker:</span> {task.blocker}
                </p>
              </div>
            )}

            {task.pathToGreen && task.pathToGreen !== "NA" && (
              <div className="mt-2 flex items-start gap-2">
                <ArrowRight className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                <p className="text-xs text-emerald-800 bg-emerald-50 rounded px-2 py-1 flex-1">
                  <span className="font-medium">Path to Green:</span>{" "}
                  {task.pathToGreen}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function RiskBoard({ risks }: { risks: DSMRisk[] }) {
  return (
    <div className="space-y-3">
      {risks.map((risk) => (
        <Card
          key={risk.id}
          className={
            risk.severity === "High"
              ? "border-l-4 border-l-red-500"
              : "border-l-4 border-l-amber-500"
          }
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-sm font-semibold">{risk.title}</h3>
              <div className="flex gap-1.5">
                <StatusBadge status={risk.status} />
                <StatusBadge status={risk.severity} />
              </div>
            </div>

            {risk.action && (
              <p className="text-xs text-muted-foreground mb-2">
                {risk.action}
              </p>
            )}

            {risk.reason && (
              <p className="text-xs text-blue-800 bg-blue-50 rounded px-2 py-1.5 mb-2">
                <span className="font-medium">Why:</span> {risk.reason}
              </p>
            )}

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>
                Impact:{" "}
                <span className="font-medium text-red-600">
                  {risk.delayImpact}
                </span>
              </span>
              <span>
                Assigned: <span className="font-medium">{risk.assignedTo}</span>
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
