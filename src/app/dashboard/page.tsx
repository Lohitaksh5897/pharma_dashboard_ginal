"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Thermometer,
  Droplets,
  Wind,
  AlertTriangle,
  Package,
  Truck,
  CheckCircle,
  List,
  Activity,
  Bell,
} from "lucide-react";
import { InfoCard } from "@/components/dashboard/info-card-new";
import { ActiveAlerts } from "@/components/dashboard/active-alerts-new";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { IoTCard } from "@/components/dashboard/iot-card";
import { RecentBatches } from "@/components/dashboard/recent-batches";

// Constants for simulation
const TEMP_THRESHOLD_HIGH = 25;
const TEMP_THRESHOLD_LOW = 15;
const HUMIDITY_THRESHOLD_HIGH = 60;

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [sensorData, setSensorData] = useState({
    temperature: 20,
    humidity: 50,
    pressure: 1012,
    sealBroken: false,
  });

  const activeAlerts = useMemo(() => {
    const newAlerts: { message: string, type: 'warning' | 'error' }[] = [];
    if (sensorData.temperature > TEMP_THRESHOLD_HIGH) {
      newAlerts.push({ message: `High Temperature: ${sensorData.temperature.toFixed(1)}°C`, type: 'error' });
    }
    if (sensorData.temperature < TEMP_THRESHOLD_LOW) {
       newAlerts.push({ message: `Low Temperature: ${sensorData.temperature.toFixed(1)}°C`, type: 'error' });
    }
    if (sensorData.humidity > HUMIDITY_THRESHOLD_HIGH) {
       newAlerts.push({ message: `High Humidity: ${sensorData.humidity.toFixed(1)}%`, type: 'warning' });
    }
    if (sensorData.sealBroken) {
       newAlerts.push({ message: "Security seal broken!", type: 'error' });
    }
    return newAlerts;
  }, [sensorData]);

  useEffect(() => {
    const sensorInterval = setInterval(() => {
      setSensorData((prev) => {
        const tempChange = (Math.random() - 0.5) * 2;
        const newTemp = Math.max(10, Math.min(35, prev.temperature + tempChange));
        const humidityChange = (Math.random() - 0.5) * 5;
        const newHumidity = Math.max(30, Math.min(80, prev.humidity + humidityChange));
        const pressureChange = (Math.random() - 0.5) * 4;
        const newPressure = Math.max(980, Math.min(1050, prev.pressure + pressureChange));
        const breakSeal = !prev.sealBroken && Math.random() < 0.05;

        return {
          temperature: newTemp,
          humidity: newHumidity,
          pressure: newPressure,
          sealBroken: prev.sealBroken || breakSeal,
        };
      });
    }, 5000);

    const timer = setTimeout(() => setLoading(false), 1500);

    return () => {
      clearInterval(sensorInterval);
      clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex-1">
      <div className="container mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <InfoCard
            title="Total Batches"
            value={0}
            icon={Package}
            iconBgColor="bg-blue-500"
          />
          <InfoCard
            title="Approved"
            value={0}
            icon={CheckCircle}
            iconBgColor="bg-green-500"
          />
          <InfoCard
            title="In Transit"
            value={0}
            icon={Truck}
            iconBgColor="bg-orange-500"
          />
          <InfoCard
            title="Active Alerts"
            value={activeAlerts.length}
            icon={AlertTriangle}
            iconBgColor="bg-red-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <RecentBatches />
          <IoTCard sensorData={sensorData} thresholds={{TEMP_THRESHOLD_HIGH, TEMP_THRESHOLD_LOW, HUMIDITY_THRESHOLD_HIGH}} />
          <ActiveAlerts alerts={activeAlerts} />
        </div>
      </div>
    </div>
  );
}
