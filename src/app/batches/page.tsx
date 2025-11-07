import { RecentBatches } from "@/components/dashboard/recent-batches";

export default function BatchesPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-6">All Batches</h1>
      <RecentBatches />
    </div>
  );
}
