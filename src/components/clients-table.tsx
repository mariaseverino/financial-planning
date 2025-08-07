'use client';

import { ArrowLeft, ArrowRight, MoreHorizontal } from 'lucide-react';
import { useState } from 'react';

export default function ClientsTable() {
    const clients = [
        {
            id: 1,
            nome: 'Matheus Lima',
            foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
            patrimonio: 'R$ 45.678.910',
            ultimaAtualizacao: 15, // dias atrás
        },
        {
            id: 2,
            nome: 'Emerson da Rocha',
            foto: 'https://images.unsplash.com/photo-1502767089025-6572583495b0',
            patrimonio: 'R$ 12.345.678',
            ultimaAtualizacao: 95, // mais de 3 meses
        },
        {
            id: 3,
            nome: 'Gisele Bulhões',
            foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
            patrimonio: 'R$ 89.012.345',
            ultimaAtualizacao: 210, // mais de 6 meses
        },
        {
            id: 4,
            nome: 'Carmen Ferreira',
            foto: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
            patrimonio: 'R$ 56.789.012',
            ultimaAtualizacao: 10, // dias atrás
        },
        {
            id: 5,
            nome: 'Larissa Moura',
            foto: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
            patrimonio: 4760000,
            ultimaAtualizacao: 120, // mais de 3 meses
        },
    ];

    const rowsPerPage = 4;
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(clients.length / rowsPerPage);
    const start = (currentPage - 1) * rowsPerPage;
    const currentClients = clients.slice(start, start + rowsPerPage);

    const handlePrevious = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    const handleNext = () => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    };

    return (
        <div className="flex flex-col items-center justify-center pb-6 gap-6">
            <table className="min-w-full text-sm text-center">
                <thead className="bg-[#262626] text-[#7F7F7F]  text-base font-medium">
                    <tr>
                        <th className="py-3">Nome</th>
                        <th className="py-3 hidden md:table-cell">
                            Patrimônio
                        </th>
                        <th className="py-3">Última atualização</th>

                        <th className="py-3 w-10"></th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#292929] last:border-b border-[#292929] text-[#DADADA]">
                    {currentClients.map(
                        ({ nome, foto, patrimonio, ultimaAtualizacao, id }) => (
                            <tr key={id} className="hover:bg-[#262626]/80">
                                <td className="px-6 py-4">
                                    <div className="flex gap-2 items-center">
                                        <img
                                            src={foto}
                                            alt=""
                                            className="rounded-full size-8"
                                        />
                                        <span>{nome}</span>
                                    </div>
                                </td>
                                <td className="py-4 hidden md:table-cell">
                                    R$ {patrimonio}
                                </td>
                                <td className="py-4">
                                    <span
                                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                                            ultimaAtualizacao / 30 >= 6
                                                ? 'bg-[#AB4343]/14 text-[#FF5D5D]'
                                                : ultimaAtualizacao / 30 >= 3
                                                ? 'bg-[#FF9343]/14 text-[#FF9343]'
                                                : 'bg-[#408E37]/14 text-[#408E37]'
                                        }`}
                                    >
                                        {ultimaAtualizacao / 30 >= 6
                                            ? '+ 6 meses'
                                            : ultimaAtualizacao / 30 >= 3
                                            ? '+ 3 meses'
                                            : '- 3 meses'}
                                    </span>
                                </td>

                                <td className="py-3 w-10">
                                    <MoreHorizontal className="text-[#444444] cursor-pointer" />
                                </td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
            <PaginationTable
                handlePrevious={handlePrevious}
                handleNext={handleNext}
                currentPage={currentPage}
                totalPages={totalPages}
            />
        </div>
    );
}

export function PaginationTable({
    handlePrevious,
    handleNext,
    currentPage,
    totalPages,
}: {
    handlePrevious: () => void;
    handleNext: () => void;
    currentPage: number;
    totalPages: number;
}) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="flex gap-3 items-center">
                <button
                    onClick={handlePrevious}
                    disabled={currentPage === 1}
                    className={`p-1 border rounded-full bg-[#2E2E2E] ${
                        currentPage === 1
                            ? 'text-[#414141] border-[#414141] cursor-not-allowed'
                            : 'text-white border-blue-300 hover:bg-[#2E2E2E]/50 cursor-pointer'
                    }`}
                >
                    <ArrowLeft size={14} />
                </button>

                <p className="text-base text-[#777777]">
                    Página {currentPage} de {totalPages}
                </p>

                <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className={`p-1 border rounded-full bg-[#2E2E2E] ${
                        currentPage === totalPages
                            ? 'text-[#414141] border-[#414141] cursor-not-allowed '
                            : 'text-white border-[#414141] hover:bg-[#2E2E2E]/50 cursor-pointer'
                    }`}
                >
                    <ArrowRight size={14} />
                </button>
            </div>
        </div>
    );
}
