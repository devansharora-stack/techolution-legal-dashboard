"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  AlertTriangle,
  Calendar,
  Clock,
  User,
  Users,
  MessageSquare,
} from "lucide-react";
import type { Project } from "@/types";

const healthColors = {
  Green: "border-l-emerald-500",
  Amber: "border-l-amber-500",
  Red: "border-l-red-500",
};

const healthDot = {
  Green: "bg-emerald-500",
  Amber: "bg-amber-500",
  Red: "bg-red-500",
};

export function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {projects.map((project) => (
        <Card
          key={project.id}
          className={`border-l-4 ${healthColors[project.health]}`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-base font-semibold">
                  {project.projectName}
                </CardTitle>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {project.projectManager}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {project.successOwner}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className={`h-3 w-3 rounded-full ${healthDot[project.health]}`}
                />
                <StatusBadge status={project.health} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Timeline */}
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" />
                {project.startDate || "TBD"} &rarr;{" "}
                {project.estimatedEndDate || "TBD"}
              </span>
              {project.duration && (
                <Badge variant="outline" className="text-[10px]">
                  {project.duration}
                </Badge>
              )}
            </div>

            {/* Delay Status */}
            {project.delayStatus && (
              <div className="flex items-start gap-2">
                <Clock className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-800 bg-amber-50 rounded px-2 py-1 flex-1">
                  <span className="font-medium">Status:</span>{" "}
                  {project.delayStatus}
                </p>
              </div>
            )}

            {/* Challenges */}
            {project.challenges && (
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-3.5 w-3.5 text-red-500 mt-0.5 shrink-0" />
                <p className="text-xs text-red-800 bg-red-50 rounded px-2 py-1.5 flex-1">
                  <span className="font-medium">Challenges:</span>{" "}
                  {project.challenges}
                </p>
              </div>
            )}

            {/* Reasons for Delays */}
            {project.reasonsForDelays && (
              <div className="flex items-start gap-2">
                <MessageSquare className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
                <p className="text-xs text-muted-foreground bg-muted rounded px-2 py-1.5 flex-1">
                  {project.reasonsForDelays}
                </p>
              </div>
            )}

            {/* Legal Comments */}
            {project.legalComments && (
              <div className="rounded bg-blue-50 px-3 py-2">
                <p className="text-[10px] font-semibold text-blue-600 uppercase mb-0.5">
                  Legal Comments
                </p>
                <p className="text-xs text-blue-900">
                  {project.legalComments}
                </p>
              </div>
            )}

            {/* Update Status */}
            {project.updateStatus && (
              <div className="rounded bg-gray-50 px-3 py-2">
                <p className="text-[10px] font-semibold text-gray-500 uppercase mb-0.5">
                  Latest Update
                </p>
                <p className="text-xs text-gray-700">
                  {project.updateStatus}
                </p>
              </div>
            )}

            {/* RM SPOC */}
            {project.rmSpoc && (
              <p className="text-[11px] text-muted-foreground">
                RM SPOC: <span className="font-medium">{project.rmSpoc}</span>
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
