'use client';
import {
    ChevronDown,
    ClockFading,
    LayoutDashboard,
    MoreHorizontal,
    PanelLeft,
    TrendingUp,
    User,
    UserPlus,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                className="lg:hidden fixed top-8 left-5 z-50 md:left-12"
                onClick={() => setIsOpen(true)}
            >
                <PanelLeft size={25} className="text-white" />
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
            <aside
                className={`fixed h-screen w-80 flex flex-col border-r border-[#444444] py-6 justify-between px-4 bg-[#101010] z-50 transform transition-transform duration-300 ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0`}
            >
                <div className="w-full gap-10 flex flex-col items-center px-5">
                    <div>
                        <Image
                            className="mt-8"
                            src="/logo.svg"
                            alt="Logo"
                            width={143}
                            height={32}
                            priority
                        />
                    </div>
                    <nav className="flex-1 space-y-2 text-base py-4 flex flex-col items-start w-full">
                        <NavSelect
                            icon={<User className="size-5" />}
                            label="Clientes"
                            baseHref="/clientes"
                            items={[
                                {
                                    label: 'Dashboard',
                                    href: '/clientes/dashboard',
                                    icon: (
                                        <LayoutDashboard className="size-5" />
                                    ),
                                },
                                {
                                    label: 'Projeção',
                                    href: '/clientes/projecao',
                                    icon: <TrendingUp className="size-5" />,
                                },
                                {
                                    label: 'Histórico',
                                    href: '/clientes/historico',
                                    icon: <ClockFading className="size-5" />,
                                },
                            ]}
                        />

                        <NavSelect
                            icon={<UserPlus className="size-5" />}
                            label="Prospects"
                            baseHref="/prospects"
                            items={[]}
                        />
                    </nav>
                </div>

                <div
                    className="flex items-center gap-3 px-4 py-4 rounded-xl bg-gradient-to-r from-[#F6F6F6]/50 via-[#E49F8C]/50 to-[#CF330A]/50 justify-between "
                    style={{ padding: '1px' }}
                >
                    <div className="flex items-center gap-3 rounded-xl bg-[#101010]/90 w-full px-4 py-4 justify-between">
                        <div className="flex gap-3">
                            <div className="bg-[#D97263] text-white rounded-lg w-10 h-10 flex items-center justify-center font-semibold">
                                PA
                            </div>
                            <div className="flex flex-col">
                                <span className="font-medium text-[#FFFFFF]">
                                    Paulo Alberto
                                </span>
                                <span className="text-xs text-[#6D6D6D]">
                                    p.alberto@gmail.com
                                </span>
                            </div>
                        </div>
                        <button>
                            <MoreHorizontal className="text-[#6D6D6D] cursor-pointer" />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}

function NavSelect({
    icon,
    label,
    baseHref,
    items,
}: {
    icon: React.ReactNode;
    label: string;
    baseHref: string;
    items: { label: string; href: string; icon: React.ReactNode }[];
}) {
    const pathname = usePathname();
    const startsWithBase = pathname.startsWith(baseHref);

    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (startsWithBase) {
            setOpen(true);
        }
    }, [startsWithBase]);

    return (
        <div className="w-full text-[#9F9F9F]">
            <div
                className={`flex items-center justify-between w-full py-3 transition rounded-full ${
                    pathname === baseHref ? 'bg-[#303030]' : ''
                }`}
            >
                <Link
                    href={baseHref}
                    className={`flex items-center gap-3 px-6 cursor-pointer w-full`}
                >
                    {icon}
                    <span className="text-[#9F9F9F] font-medium">{label}</span>
                </Link>

                {items.length > 0 && (
                    <button
                        onClick={() => setOpen(!open)}
                        className="mr-4 p-1 cursor-pointer"
                        aria-label={`Abrir submenu de ${label}`}
                    >
                        <ChevronDown
                            className={`size-4 text-[#9F9F9F] transition-transform ${
                                open ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                )}
            </div>

            {open && (
                <div className="mt-2 flex flex-col gap-2 pl-3">
                    {items.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-6 py-3 transition w-full rounded-full ml-2 ${
                                    active ? 'bg-[#303030]' : ''
                                }`}
                            >
                                {item.icon}
                                <span className="text-[#9F9F9F] font-medium">
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
