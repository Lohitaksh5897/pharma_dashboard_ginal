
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
import { batches } from "@/lib/batch-data";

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

  const summary = useMemo(() => {
    const totalBatches = batches.length;
    const approved = batches.filter(b => b.status === 'Approved').length;
    const inTransit = batches.filter(b => b.status === 'In Transit').length;
    const activeAlertsCount = batches.filter(b => b.status === 'Active Alert').length;
    return { totalBatches, approved, inTransit, activeAlertsCount };
  }, []);

  const activeAlerts = useMemo(() => {
    const newAlerts: { message: string, type: 'warning' | 'error' }[] = [];
    
    // Static alerts from batch data
    batches.forEach(batch => {
      if(batch.status === 'Active Alert') {
        if(batch.sealStatus === 'BROKEN') {
          newAlerts.push({ message: `Seal broken on ${batch.id}!`, type: 'error' });
        }
        if(batch.temperature > 30) { // Example threshold
           newAlerts.push({ message: `High temp on ${batch.id}: ${batch.temperature}°C`, type: 'error' });
        }
      }
    });

    // Simulated alerts from live sensor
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
       newAlerts.push({ message: "Live sensor: Security seal broken!", type: 'error' });
    }
    return newAlerts;
  }, [sensorData]);

  useEffect(() => {
    const sensorInterval = setInterval(() => {
      setSensorData((prev) => {
        const tempChange = (Math.random() - 0.5) * 4;
        const newTemp = Math.max(10, Math.min(40, prev.temperature + tempChange));
        const humidityChange = (Math.random() - 0.5) * 10;
        const newHumidity = Math.max(25, Math.min(90, prev.humidity + humidityChange));
        const pressureChange = (Math.random() - 0.5) * 5;
        const newPressure = Math.max(970, Math.min(1060, prev.pressure + pressureChange));
        const breakSeal = !prev.sealBroken && Math.random() < 0.02;

        return {
          temperature: newTemp,
          humidity: newHumidity,
          pressure: newPressure,
          sealBroken: prev.sealBroken || breakSeal,
        };
      });
    }, 2000);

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
            value={summary.totalBatches}
            icon={Package}
            iconBgColor="bg-blue-500"
          />
          <InfoCard
            title="Approved"
            value={summary.approved}
            icon={CheckCircle}
            iconBgColor="bg-green-500"
          />
          <InfoCard
            title="In Transit"
            value={summary.inTransit}
            icon={Truck}
            iconBgColor="bg-orange-500"
          />
          <InfoCard
            title="Active Alerts"
            value={summary.activeAlertsCount}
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
