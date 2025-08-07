'use client';

import CardWrapper from '@/components/card-wrapper';
import { ChartRadial } from '@/components/chart-radial';
import ClientsTable from '@/components/clients-table';
import GraphData from '@/components/graph-data';
import PlanningItem from '@/components/planning-item';

export default function Clients() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-5">
            <CardWrapper
                title="Alinhamento com planejamento"
                className="lg:col-span-4 col-span-1"
            >
                <div className="px-4 py-5 flex flex-col gap-2.5">
                    <PlanningItem
                        className="bg-[#68C04F] w-[14%] shadow-[0_0_10px_3px_rgba(104,192,79,0.6)]"
                        value={14}
                        label="Superior a 90%"
                    />
                    <PlanningItem
                        className="bg-[#CCC04F] w-[20%] shadow-[0_0_10px_3px_rgba(204,192,79,0.5)]"
                        value={20}
                        label="90% a 70%"
                    />
                    <PlanningItem
                        className="bg-[#DC943C] w-[45%] shadow-[0_0_10px_3px_rgba(220,148,60,0.5)]"
                        value={45}
                        label="70% a 50%"
                    />
                    <PlanningItem
                        className="bg-[#D24B4B] w-[21%] shadow-[0_0_10px_3px_rgba(210,75,75,0.5)]"
                        value={21}
                        label="Inferior a 50%"
                    />
                </div>
            </CardWrapper>
            <CardWrapper
                title="Clientes com planejamento"
                className="lg:col-span-4 col-span-1"
            >
                <div className="flex items-center justify-center px-9 py-6 gap-6">
                    <div className="relative w-[200px] h-[200px]">
                        <ChartRadial
                            percentage={75}
                            color="#93FD67"
                            radialRadius={[64, 104]}
                            polarRadius={[70, 58]}
                            polarColor="first:fill-[#2E2E2E] last:fill-[#353535]"
                            insideItemType="icon"
                        />
                        <div className="bg-green-500/30 blur-3xl h-28 w-28 absolute top-6 right-6"></div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <span className="text-5xl font-bold text-white">
                            75%
                        </span>
                        <span className="text-muted-foreground text-3xl">
                            219 clientes
                        </span>
                    </div>
                </div>
            </CardWrapper>
            <CardWrapper
                title="Perfis com seguro pelo total"
                className="lg:col-span-3 lg:row-span-2 col-span-1"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 px-4 py-8">
                    <GraphData percentage={60} label="Com filho" />
                    <GraphData percentage={50} label="Solteiro" />
                    <GraphData
                        percentage={40}
                        label="Com dependentes"
                        className="md:col-span-2 lg:col-span-1"
                    />
                </div>
            </CardWrapper>
            <CardWrapper
                title="Atualização do planejamento"
                className="lg:col-span-8 col-span-1"
            >
                <ClientsTable />
            </CardWrapper>
        </div>
    );
}
