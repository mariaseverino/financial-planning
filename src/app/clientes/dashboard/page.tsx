import { MoreHorizontal } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="grid grid-cols-5">
            <Card title="Alinhamento com planejamento">
                <div></div>
            </Card>
        </div>
    );
}

function Card({
    className,
    title,
    children,
}: {
    className?: string;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className={`${className} rounded-4xl bg-[#1B1B1B]`}>
            <div className="flex justify-between border-b border-[#444444] px-9">
                <label className="font-semibold text-[#DADADA]">{title}</label>
                <MoreHorizontal className="text-[#444444] cursor-pointer" />
            </div>
            <div>{children}</div>
        </div>
    );
}
