'use client';

import {
    Label,
    PolarGrid,
    PolarRadiusAxis,
    RadialBar,
    RadialBarChart,
} from 'recharts';

import { ChartConfig, ChartContainer } from '@/components/ui/chart';
import { ArrowUpRight } from 'lucide-react';
import React from 'react';

export const description = 'A radial chart with text';

const chartConfig = {
    percentage: {
        label: 'Percentage',
    },
} satisfies ChartConfig;

export function ChartRadial({
    percentage,
    color,
    radialRadius,
    polarRadius,
    polarColor,
    insideItemType = 'none',
}: {
    percentage: number;
    color: string;
    radialRadius: number[];
    polarRadius: number[];
    polarColor?: string;
    insideItemType?: 'icon' | 'text' | 'none';
}) {
    const chartData = [
        {
            percentage: percentage,
            fill: color,
        },
    ];

    return (
        <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[250px]"
        >
            <RadialBarChart
                data={chartData}
                startAngle={90}
                endAngle={90 - 360 * (chartData[0].percentage / 100)}
                innerRadius={radialRadius[0]}
                outerRadius={radialRadius[1]}
            >
                <PolarGrid
                    gridType="circle"
                    radialLines={false}
                    stroke="none"
                    className={`${polarColor}`}
                    polarRadius={polarRadius}
                />
                <RadialBar dataKey="percentage" background cornerRadius={10} />
                <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                    {insideItemType === 'icon' && (
                        <Label
                            content={({ viewBox }) => {
                                if (
                                    !viewBox ||
                                    !('cx' in viewBox) ||
                                    !('cy' in viewBox)
                                ) {
                                    return null;
                                }

                                return (
                                    <foreignObject
                                        x={viewBox.cx! - 40}
                                        y={viewBox.cy! - 40}
                                        width={80}
                                        height={80}
                                    >
                                        <div className="flex items-center justify-center w-full h-full">
                                            <ArrowUpRight className="text-[#93FD67] size-12" />
                                        </div>
                                    </foreignObject>
                                );
                            }}
                        />
                    )}
                </PolarRadiusAxis>
            </RadialBarChart>
        </ChartContainer>
    );
}
