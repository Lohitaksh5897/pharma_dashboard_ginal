"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Skeleton } from "@/components/ui/skeleton";

export function GpsMap({ location }: { location: { lat: number; lon: number } }) {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');
  
  if (!mapImage || !mapImage.imageUrl) {
    return <Skeleton className="w-full h-full min-h-[400px]" />;
  }

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Real-time GPS Tracking
        </CardTitle>
      </CardHeader>
      <CardContent className="relative aspect-video">
        <Image
          src={mapImage.imageUrl}
          alt={mapImage.description}
          data-ai-hint={mapImage.imageHint}
          fill
          className="object-cover rounded-md"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <MapPin className="h-10 w-10 text-accent animate-pulse drop-shadow-lg" fill="hsl(var(--accent))" />
        </div>
        <div className="absolute bottom-4 left-4 bg-background/80 p-2 rounded-lg backdrop-blur-sm text-sm border shadow-lg">
          <p className="font-semibold text-foreground">Current Location:</p>
          <p className="text-muted-foreground font-mono text-xs">Lat: {location.lat.toFixed(4)}, Lon: {location.lon.toFixed(4)}</p>
        </div>
      </CardContent>
    </Card>
  );
};
