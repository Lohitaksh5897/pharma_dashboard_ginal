"use client";

import type { ElementType, FC } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface InfoCardProps {
  title: string;
  value: string | number;
  icon: ElementType;
  iconBgColor?: string;
}

export const InfoCard: FC<InfoCardProps> = ({
  title,
  value,
  icon: Icon,
  iconBgColor = "bg-primary",
}) => (
  <Card className="shadow-sm hover:shadow-md transition-shadow">
    <CardContent className="p-4 flex items-center gap-4">
      <div
        className={cn(
          "h-12 w-12 rounded-lg flex items-center justify-center text-white",
          iconBgColor
        )}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </CardContent>
  </Card>
);
