import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Clock, FileX, RefreshCw } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Contract } from "@/types";
import type { DSMRisk } from "@/types";

export function AlertsPanel({
  contracts,
  risks,
}: {
  contracts: Contract[];
  risks: DSMRisk[];
}) {
  const urgentRenewals = contracts
    .filter((c) => c.daysLeft !== null && c.daysLeft > 0 && c.daysLeft <= 30)
    .sort((a, b) => (a.daysLeft || 0) - (b.daysLeft || 0));

  const missingDocs = contracts.filter((c) => c.missingDocuments);

  const blockedRisks = risks.filter(
    (r) => r.status === "Blocked" || r.status === "Big Delay"
  );

  return (
    <Card className="border-red-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-red-500" />
          Alerts & Action Items
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Urgent Renewals */}
        {urgentRenewals.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <Clock className="h-3 w-3" />
              Expiring Within 30 Days
            </h4>
            <div className="space-y-2">
              {urgentRenewals.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-md bg-red-50 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-red-900 truncate max-w-[200px]">
                    {c.clientOrVendor}
                  </span>
                  <span className="text-red-700 font-mono text-xs">
                    {c.daysLeft}d left
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Missing Documents */}
        {missingDocs.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <FileX className="h-3 w-3" />
              Missing Documents ({missingDocs.length})
            </h4>
            <div className="space-y-1.5">
              {missingDocs.slice(0, 5).map((c) => (
                <div
                  key={c.id}
                  className="text-xs text-amber-800 bg-amber-50 rounded px-3 py-1.5"
                >
                  {c.contractName}
                </div>
              ))}
              {missingDocs.length > 5 && (
                <p className="text-xs text-muted-foreground">
                  +{missingDocs.length - 5} more
                </p>
              )}
            </div>
          </div>
        )}

        {/* Blocked Risks */}
        {blockedRisks.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <AlertTriangle className="h-3 w-3" />
              Blocked Risks
            </h4>
            <div className="space-y-2">
              {blockedRisks.map((r) => (
                <div
                  key={r.id}
                  className="rounded-md bg-red-50 px-3 py-2 text-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-red-900">
                      {r.title}
                    </span>
                    <StatusBadge status={r.severity} />
                  </div>
                  {r.action && (
                    <p className="text-xs text-red-700 mt-1">{r.action}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {urgentRenewals.length === 0 &&
          missingDocs.length === 0 &&
          blockedRisks.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              No critical alerts at this time
            </p>
          )}
      </CardContent>
    </Card>
  );
}
