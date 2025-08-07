import { ChartRadial } from './chart-radial';

export default function GraphData({
    percentage,
    label,
}: {
    percentage: number;
    label: string;
}) {
    return (
        <div className="flex items-center pl-5 py-8 gap-4 bg-[#262626] rounded-4xl">
            <div className="relative w-[110px] h-[110px]">
                <ChartRadial
                    percentage={percentage}
                    color="#69BBEE"
                    radialRadius={[44, 84]}
                    polarRadius={[50, 38]}
                    polarColor="first:fill-[#353535] last:fill-[#353535]"
                />
            </div>
            <div className="flex flex-col gap-3">
                <span className="text-3xl font-semibold text-[#69BBEE]">
                    {percentage}%
                </span>
                <span className="text-[#DADADA] text-xl">{label}</span>
            </div>
        </div>
    );
}
