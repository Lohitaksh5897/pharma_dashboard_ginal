"use client";

import { List } from "lucide-react";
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

export function RecentBatches() {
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
              <TableHead>Status</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Owner</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* This is where batch data would be mapped */}
          </TableBody>
        </Table>
        <div className="text-center p-8 space-y-4 text-muted-foreground">
            <p>Loading batches...</p>
            <Progress value={45} className="w-full" />
        </div>
      </CardContent>
    </Card>
  );
}
