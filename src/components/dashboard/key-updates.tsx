import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

export function KeyUpdates({ updates }: { updates: string[] }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Info className="h-4 w-4 text-blue-500" />
          Key Updates (DSM - April 9, 2026)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {updates.map((update, i) => (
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
  );
}
