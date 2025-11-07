
"use client"
import Image from 'next/image';
import NextLink from 'next/link';
import { useState } from 'react';
import { ArrowLeft, Layers, MapIcon, Minus, Plus, Satellite } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { batches } from '@/lib/batch-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const mapSatellite = PlaceHolderImages.find(p => p.id === 'map-satellite');
const mapStreets = PlaceHolderImages.find(p => p.id === 'map-streets');


export default function GpsControlPage() {
    const [zoom, setZoom] = useState(1);
    const [mapType, setMapType] = useState<'satellite' | 'street'>('satellite');

    const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 5));
    const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 1));
    const currentMap = mapType === 'satellite' ? mapSatellite : mapStreets;

    return (
      <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden bg-gray-200">
        {currentMap && (
          <Image
            src={currentMap.imageUrl}
            alt={currentMap.description}
            fill
            style={{ 
              objectFit: 'cover',
              transform: `scale(${zoom})`,
              transition: 'transform 0.3s ease-out'
            }}
            className="opacity-90"
            data-ai-hint={currentMap.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-start">
            <div className="flex flex-col gap-4">
                 <Button asChild variant="secondary" size="sm" className="mb-4 bg-white/80 text-black hover:bg-white/90 backdrop-blur-sm">
                  <NextLink href="/dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                  </NextLink>
                </Button>
                <h1 className="text-4xl font-bold text-white [text-shadow:_0_2px_4px_rgb(0_0_0_/_50%)]">GPS Control</h1>
            </div>
        </div>

        {/* Controls */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-2">
            <Button variant="secondary" size="icon" onClick={handleZoomIn} className="bg-white/80 hover:bg-white/90 backdrop-blur-sm shadow-lg">
                <Plus className="h-5 w-5"/>
            </Button>
            <Button variant="secondary" size="icon" onClick={handleZoomOut} className="bg-white/80 hover:bg-white/90 backdrop-blur-sm shadow-lg">
                <Minus className="h-5 w-5"/>
            </Button>
        </div>
        
        <TooltipProvider>
          <div className="absolute left-4 bottom-24">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="relative w-20 h-20 rounded-lg overflow-hidden border-2 border-white shadow-lg cursor-pointer group">
                  <Image src={mapType === 'satellite' ? mapStreets?.imageUrl ?? '' : mapSatellite?.imageUrl ?? ''} alt="map layer thumbnail" layout="fill" objectFit="cover" />
                  <div 
                    onClick={() => setMapType(prev => prev === 'satellite' ? 'street' : 'satellite')}
                    className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Layers className="h-6 w-6"/>
                    <span className="text-xs">{mapType === 'satellite' ? 'Street' : 'Satellite'}</span>
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>Change map layer</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>

        {/* Batch Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {batches
              .filter((b) => b.status === 'In Transit')
              .map((batch) => (
                <div
                  key={batch.id}
                  className="bg-black/60 backdrop-blur-md p-4 rounded-lg border border-white/20 text-white"
                >
                  <h3 className="font-bold">{batch.drugName}</h3>
                  <p className="text-sm font-mono">{batch.id}</p>
                  <p className="text-xs text-neutral-300 mt-2">
                    {batch.currentCity} to {batch.destinationCity}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
}
