"use client";

import { Activity, Thermometer, Droplets, Wind, Dot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SensorData = {
  temperature: number;
  humidity: number;
  pressure: number;
};

type Thresholds = {
    TEMP_THRESHOLD_HIGH: number;
    TEMP_THRESHOLD_LOW: number;
    HUMIDITY_THRESHOLD_HIGH: number;
}

const IoTReading = ({ icon: Icon, value, unit, label, status }: { icon: any; value: string; unit: string; label: string; status: "Normal" | "Alert" }) => (
  <div className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-muted/30">
    <div className="p-3 bg-white dark:bg-card rounded-lg border shadow-sm">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <div className="flex-1">
        <div className="flex items-baseline gap-1">
             <span className="text-3xl font-bold">{value}</span>
             <span className="text-xl font-medium text-muted-foreground">{unit}</span>
        </div>
        <p className="text-sm text-muted-foreground">{label}</p>
    </div>
     <Badge variant={status === 'Normal' ? 'secondary' : 'destructive'} className="mt-1">{status}</Badge>
  </div>
);

export function IoTCard({ sensorData, thresholds }: { sensorData: SensorData; thresholds: Thresholds }) {
    const { temperature, humidity, pressure } = sensorData;
    const { TEMP_THRESHOLD_HIGH, TEMP_THRESHOLD_LOW, HUMIDITY_THRESHOLD_HIGH } = thresholds;

    const tempStatus = temperature > TEMP_THRESHOLD_HIGH || temperature < TEMP_THRESHOLD_LOW ? "Alert" : "Normal";
    const humidityStatus = humidity > HUMIDITY_THRESHOLD_HIGH ? "Alert" : "Normal";

  return (
    <Card className="lg:col-span-1 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Activity className="w-5 h-5" />
          IoT Live Readings
        </CardTitle>
        <div className="flex items-center gap-1.5 text-sm text-green-500 font-semibold">
            <Dot className="animate-pulse" />
            Live
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <IoTReading icon={Thermometer} value={temperature.toFixed(1)} unit="°C" label="Temperature" status={tempStatus} />
        <IoTReading icon={Droplets} value={humidity.toFixed(1)} unit="%" label="Humidity" status={humidityStatus} />
        <IoTReading icon={Wind} value={pressure.toFixed(0)} unit="hPa" label="Pressure" status="Normal" />
      </CardContent>
    </Card>
  );
}
