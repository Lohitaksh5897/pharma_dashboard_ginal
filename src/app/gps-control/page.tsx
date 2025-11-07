
"use client"
import Image from 'next/image'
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
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                <h1 className="text-4xl font-bold mb-4">GPS Control</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {batches.filter(b => b.status === 'In Transit').map(batch => (
                         <div key={batch.id} className="bg-black/50 backdrop-blur-sm p-4 rounded-lg">
                            <h3 className="font-bold">{batch.drugName}</h3>
                            <p className="text-sm">{batch.id}</p>
                            <p className="text-xs text-neutral-300">{batch.currentCity} to {batch.destinationCity}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
