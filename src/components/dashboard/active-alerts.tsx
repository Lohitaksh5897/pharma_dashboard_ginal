import { AlertTriangle, Bell, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ActiveAlerts({ alerts }: { alerts: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          Active Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 h-[calc(100%-4rem)] lg:h-auto lg:max-h-[350px] overflow-y-auto">
        {alerts.length > 0 ? (
          alerts.map((alert, index) => (
            <Alert key={index} variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Alert!</AlertTitle>
              <AlertDescription>{alert}</AlertDescription>
            </Alert>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-center p-4">
            <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
            <p className="font-semibold">All Systems Normal</p>
            <p className="text-sm">No active alerts to display.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
