"use client";

import { Bell, CheckCircle, AlertTriangle, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Alert = {
  message: string;
  type: "warning" | "error";
};

export function ActiveAlerts({ alerts }: { alerts: Alert[] }) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Bell className="w-5 h-5" />
          Real-time Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 h-[250px] overflow-y-auto">
        {alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <div key={index} className="flex items-start gap-3">
              <div
                className={cn(
                  "w-5 h-5 rounded-full flex items-center justify-center mt-0.5",
                  alert.type === "error"
                    ? "bg-red-500/20"
                    : "bg-yellow-500/20"
                )}
              >
                <div
                  className={cn(
                    "w-2 h-2 rounded-full",
                    alert.type === "error" ? "bg-red-500" : "bg-yellow-500"
                  )}
                />
              </div>
              <p className="text-sm text-foreground">{alert.message}</p>
            </div>
          ))
        ) : (
          <div className="flex items-center gap-3 text-muted-foreground p-4 rounded-lg bg-muted/50">
            <div className="w-5 h-5 rounded-full flex items-center justify-center bg-red-500/20">
               <Circle className="h-4 w-4 text-red-500" fill="white" />
            </div>
            <p className="text-sm font-medium">No active alerts</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
