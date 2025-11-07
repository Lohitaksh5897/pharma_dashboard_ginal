
"use client"
import Image from 'next/image';
import NextLink from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { batches } from '@/lib/batch-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const mapBackground = PlaceHolderImages.find(p => p.id === 'map-background');

export default function GpsControlPage() {
    return (
      <div className="relative h-[calc(100vh-4rem)] w-full">
        {mapBackground && (
          <Image
            src={mapBackground.imageUrl}
            alt={mapBackground.description}
            fill
            style={{ objectFit: 'cover' }}
            className="opacity-70"
            data-ai-hint={mapBackground.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
           <div>
             <Button asChild variant="secondary" size="sm" className="mb-4 bg-black/30 text-white hover:bg-black/50">
              <NextLink href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </NextLink>
            </Button>
            <h1 className="text-4xl font-bold mb-4">GPS Control</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {batches
              .filter((b) => b.status === 'In Transit')
              .map((batch) => (
                <div
                  key={batch.id}
                  className="bg-black/50 backdrop-blur-sm p-4 rounded-lg border border-white/20"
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
