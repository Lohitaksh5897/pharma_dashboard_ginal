
import NextLink from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RecentBatches } from "@/components/dashboard/recent-batches";

export default function BatchesPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
       <Button asChild variant="outline" size="sm" className="mb-4">
          <NextLink href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </NextLink>
        </Button>
      <h1 className="text-3xl font-bold mb-6">All Batches</h1>
      <RecentBatches />
    </div>
  );
}
