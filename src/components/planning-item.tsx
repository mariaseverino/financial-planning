export default function PlanningItem({
    value,
    className,
    label,
}: {
    value: number;
    className: string;
    label: string;
}) {
    return (
        <div className="flex justify-between items-center">
            <label className="text-[#949494]">{label}</label>
            <div className="h-9 w-72 bg-[#353535] rounded-4xl">
                <div
                    className={`h-full ${className} rounded-4xl flex items-center text-white pl-1.5`}
                >
                    <span>{value}%</span>
                </div>
            </div>
        </div>
    );
}
