
"use client";
import { useMemo } from 'react';
import { ActiveAlerts } from '@/components/dashboard/active-alerts-new';
import { batches } from '@/lib/batch-data';

export default function AlertsPage() {

    const allAlerts = useMemo(() => {
    const newAlerts: { message: string, type: 'warning' | 'error' }[] = [];
    
    batches.forEach(batch => {
      if(batch.status === 'Active Alert') {
        if(batch.sealStatus === 'BROKEN') {
          newAlerts.push({ message: `Seal broken on ${batch.id}!`, type: 'error' });
        }
        if(batch.temperature > 30) { 
           newAlerts.push({ message: `High temp on ${batch.id}: ${batch.temperature}°C`, type: 'error' });
        }
         if(batch.humidity > 60) {
           newAlerts.push({ message: `High Humidity on ${batch.id}: ${batch.humidity.toFixed(1)}%`, type: 'warning' });
        }
      }
    });
    return newAlerts;
  }, []);


  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
        <h1 className="text-3xl font-bold mb-6">All Alerts</h1>
        <div className="max-w-2xl">
            <ActiveAlerts alerts={allAlerts} />
        </div>
    </div>
  );
}
