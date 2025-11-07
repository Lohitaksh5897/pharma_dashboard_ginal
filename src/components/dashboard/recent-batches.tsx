
"use client";

import { List, MoreHorizontal, ShipWheel } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { batches, type Batch } from "@/lib/batch-data";
import { cn } from "@/lib/utils";

const statusStyles: { [key: string]: string } = {
  "In Transit": "bg-orange-500/20 text-orange-600",
  "Approved": "bg-green-500/20 text-green-600",
  "Active Alert": "bg-red-500/20 text-red-600 animate-pulse",
};

export function RecentBatches() {
  const [data, setData] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    const timer = setTimeout(() => {
      setData(batches);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="lg:col-span-2 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <List className="w-5 h-5" />
          <CardTitle className="text-lg font-semibold">Recent Batches</CardTitle>
        </div>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Batch ID</TableHead>
              <TableHead>Drug Name</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell colSpan={5} className="p-2">
                     <Progress value={(i + 1) * 20} className="w-full h-2" />
                  </TableCell>
                </TableRow>
              ))
            ) : data.length > 0 ? (
              data.map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell className="font-mono text-xs">{batch.id}</TableCell>
                  <TableCell className="font-medium">{batch.drugName}</TableCell>
                  <TableCell className="text-center">
                    <Badge
                      className={cn(
                        "text-xs font-semibold",
                        statusStyles[batch.status]
                      )}
                    >
                      {batch.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {batch.currentCity} &#8594; {batch.destinationCity}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
               <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                    <ShipWheel className="mx-auto h-10 w-10 mb-2" />
                    No batches found.
                  </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        {loading && (
             <div className="text-center p-8 space-y-4 text-muted-foreground">
                <p>Loading batches...</p>
                <Progress value={45} className="w-full" />
            </div>
        )}
      </CardContent>
    </Card>
  );
}
