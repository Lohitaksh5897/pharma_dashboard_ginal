"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Thermometer,
  Droplets,
  Gauge,
  AlertTriangle,
  PackageCheck,
  Truck,
  Bell,
  CheckCircle,
} from "lucide-react";
import { InfoCard } from "@/components/dashboard/info-card";
import { GpsMap } from "@/components/dashboard/gps-map";
import { ActiveAlerts } from "@/components/dashboard/active-alerts";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";

// Constants for simulation
const TEMP_THRESHOLD_HIGH = 25;
const TEMP_THRESHOLD_LOW = 15;
const HUMIDITY_THRESHOLD_HIGH = 60;
const INITIAL_LOCATION = { lat: 28.6139, lon: 77.2090 }; // New Delhi, India

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [sensorData, setSensorData] = useState({
    temperature: 20,
    humidity: 50,
    pressure: 1012,
    sealBroken: false,
  });
  const [location, setLocation] = useState(INITIAL_LOCATION);

  const activeAlerts = useMemo(() => {
    const newAlerts: string[] = [];
    if (sensorData.temperature > TEMP_THRESHOLD_HIGH) {
      newAlerts.push(`High Temperature: ${sensorData.temperature.toFixed(1)}°C (Threshold: ${TEMP_THRESHOLD_HIGH}°C)`);
    }
    if (sensorData.temperature < TEMP_THRESHOLD_LOW) {
      newAlerts.push(`Low Temperature: ${sensorData.temperature.toFixed(1)}°C (Threshold: ${TEMP_THRESHOLD_LOW}°C)`);
    }
    if (sensorData.humidity > HUMIDITY_THRESHOLD_HIGH) {
      newAlerts.push(`High Humidity: ${sensorData.humidity.toFixed(1)}% (Threshold: ${HUMIDITY_THRESHOLD_HIGH}%)`);
    }
    if (sensorData.sealBroken) {
      newAlerts.push("Security seal broken! Shipment may be compromised.");
    }
    return newAlerts;
  }, [sensorData]);

  useEffect(() => {
    const sensorInterval = setInterval(() => {
      setSensorData(prev => {
        // Simulate more noticeable but bounded changes
        const tempChange = (Math.random() - 0.5) * 2; // Change between -1 and 1
        const newTemp = Math.max(10, Math.min(35, prev.temperature + tempChange));

        const humidityChange = (Math.random() - 0.5) * 5; // Change between -2.5 and 2.5
        const newHumidity = Math.max(30, Math.min(80, prev.humidity + humidityChange));
        
        const pressureChange = (Math.random() - 0.5) * 4; // Change between -2 and 2
        const newPressure = Math.max(980, Math.min(1050, prev.pressure + pressureChange));

        // Let's make seal breaking a rarer but possible event
        const breakSeal = !prev.sealBroken && Math.random() < 0.05; // 5% chance to break if not already broken

        return {
          temperature: newTemp,
          humidity: newHumidity,
          pressure: newPressure,
          sealBroken: prev.sealBroken || breakSeal,
        }
      });
    }, 5000);

    const locationInterval = setInterval(() => {
      setLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.49) * 0.01,
        lon: prev.lon + (Math.random() - 0.49) * 0.01,
      }));
    }, 10000);

    const timer = setTimeout(() => setLoading(false), 1500);

    return () => {
      clearInterval(sensorInterval);
      clearInterval(locationInterval);
      clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="flex-1">
      <div className="container mx-auto p-4 md:p-6 lg:p-8 space-y-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <InfoCard title="Temperature" value={`${sensorData.temperature.toFixed(1)} °C`} icon={<Thermometer className="h-5 w-5" />} description={`Range: ${TEMP_THRESHOLD_LOW}-${TEMP_THRESHOLD_HIGH}°C`} />
            <InfoCard title="Humidity" value={`${sensorData.humidity.toFixed(1)} %`} icon={<Droplets className="h-5 w-5" />} description={`Max: ${HUMIDITY_THRESHOLD_HIGH}%`} />
            <InfoCard title="Air Pressure" value={`${sensorData.pressure.toFixed(0)} hPa`} icon={<Gauge className="h-5 w-5" />} />
            <InfoCard title="Seal Status" value={sensorData.sealBroken ? "Broken" : "Intact"} icon={sensorData.sealBroken ? <AlertTriangle className="h-5 w-5" /> : <CheckCircle className="h-5 w-5" />} colorClass={sensorData.sealBroken ? "text-destructive" : "text-green-500"} />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <InfoCard title="Approved Batches" value="1,204" icon={<PackageCheck className="h-5 w-5" />} />
             <InfoCard title="Shipments In Transit" value="87" icon={<Truck className="h-5 w-5" />} />
             <InfoCard title="Active Alerts" value={activeAlerts.length} icon={<Bell className="h-5 w-5" />} colorClass={activeAlerts.length > 0 ? "text-destructive" : "text-primary"} />
        </div>
        
        <div className="grid gap-6 lg:grid-cols-3">
          <GpsMap location={location} />
          <ActiveAlerts alerts={activeAlerts} />
        </div>
      </div>
    </div>
  );
}
