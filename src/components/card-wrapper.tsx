import { MoreHorizontal } from 'lucide-react';

export default function CardWrapper({
    className,
    title,
    children,
}: {
    className?: string;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className={`${className} rounded-4xl bg-[#1B1B1B] flex flex-col`}>
            <div className="flex justify-between border-b border-[#444444] px-9 items-center py-5">
                <label className="font-semibold text-[#DADADA] text-xl">
                    {title}
                </label>
                <MoreHorizontal className="text-[#444444] cursor-pointer" />
            </div>
            <div>{children}</div>
        </div>
    );
}
