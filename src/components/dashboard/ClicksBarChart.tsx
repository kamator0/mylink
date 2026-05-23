"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { type LinkItem } from "@/data/links";

const chartConfig = {
  clickCount: {
    label: "클릭 수",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

interface ClicksBarChartProps {
  links: LinkItem[];
}

export function ClicksBarChart({ links }: ClicksBarChartProps) {
  const data = links.map((link) => ({
    title: link.title,
    clickCount: link.clickCount ?? 0,
  }));

  if (data.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        등록된 링크가 없습니다.
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <BarChart data={data} margin={{ top: 20, right: 12, left: 0, bottom: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="title"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tick={{ fontSize: 12 }}
        />
        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 12 }}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="clickCount" fill="var(--color-clickCount)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}