import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "On Track": "bg-emerald-100 text-emerald-800 border-emerald-200",
  Green: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Expired: "bg-gray-100 text-gray-700 border-gray-200",
  "Expired/Inactive": "bg-gray-100 text-gray-700 border-gray-200",
  Inactive: "bg-gray-100 text-gray-700 border-gray-200",
  Renewed: "bg-blue-100 text-blue-800 border-blue-200",
  "Pending Renewal": "bg-amber-100 text-amber-800 border-amber-200",
  Amber: "bg-amber-100 text-amber-800 border-amber-200",
  "Potential Risk": "bg-amber-100 text-amber-800 border-amber-200",
  "Slight Delay": "bg-amber-100 text-amber-800 border-amber-200",
  Red: "bg-red-100 text-red-800 border-red-200",
  "Big Delay": "bg-red-100 text-red-800 border-red-200",
  Blocked: "bg-red-100 text-red-800 border-red-200",
  Delayed: "bg-red-100 text-red-800 border-red-200",
  High: "bg-red-100 text-red-800 border-red-200",
  Medium: "bg-amber-100 text-amber-800 border-amber-200",
  Low: "bg-emerald-100 text-emerald-800 border-emerald-200",
  None: "bg-gray-100 text-gray-600 border-gray-200",
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
};

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium text-[11px] border",
        statusColors[status] || "bg-gray-100 text-gray-700 border-gray-200",
        className
      )}
    >
      {status}
    </Badge>
  );
}
